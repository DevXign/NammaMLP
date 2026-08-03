import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
// eslint-disable-next-line @typescript-eslint/no-var-requires
const monitoring = require("@google-cloud/monitoring");

admin.initializeApp();

const projectId = process.env.GCLOUD_PROJECT || process.env.GCP_PROJECT || "nammamlp-2026";

/**
 * Queries Google Cloud Monitoring for a specific metric and returns the latest value.
 */
async function getMetricValue(
  client: any,
  metricType: string,
  resourceFilter?: string
): Promise<number> {
  const now = Date.now() / 1000;
  const startTime = now - 86400; // last 24 hours

  let filter = `metric.type="${metricType}"`;
  if (resourceFilter) {
    filter += ` AND ${resourceFilter}`;
  }

  try {
    const [timeSeries] = await client.listTimeSeries({
      name: `projects/${projectId}`,
      filter,
      interval: {
        startTime: { seconds: Math.floor(startTime) },
        endTime: { seconds: Math.floor(now) },
      },
      view: "FULL" as any,
    });

    if (timeSeries && timeSeries.length > 0) {
      // Get the latest data point
      const latest = timeSeries[0];
      if (latest.points && latest.points.length > 0) {
        const point = latest.points[0];
        return (
          point.value?.int64Value as unknown as number ||
          point.value?.doubleValue ||
          0
        );
      }
    }
  } catch (err: any) {
    console.warn(`Could not fetch metric ${metricType}:`, err.message);
  }
  return 0;
}

/**
 * Counts total documents across all Firestore collections.
 */
async function countFirestoreDocuments(): Promise<{ collections: number; documents: number }> {
  const db = admin.firestore();
  const collections = await db.listCollections();
  let totalDocs = 0;

  for (const col of collections) {
    try {
      const snapshot = await col.count().get();
      totalDocs += snapshot.data().count;
    } catch (err: any) {
      console.warn(`Could not count collection ${col.id}:`, err.message);
    }
  }

  return { collections: collections.length, documents: totalDocs };
}

/**
 * Gets total Cloud Storage usage in bytes for the default bucket.
 */
async function getStorageUsage(
  client: any
): Promise<number> {
  // Try the Cloud Storage metric
  const bytes = await getMetricValue(
    client,
    "storage.googleapis.com/storage/total_bytes"
  );
  return bytes;
}

/**
 * Gets Firestore storage usage in bytes.
 */
async function getFirestoreStorageUsage(
  client: any
): Promise<number> {
  // Firestore document storage size
  const bytes = await getMetricValue(
    client,
    "firestore.googleapis.com/document/storage/size"
  );
  return bytes;
}

/**
 * Gets the total API request count for a specific API service in the last 24h.
 */
async function getApiRequestCount(
  client: any,
  serviceName: string
): Promise<number> {
  const now = Date.now() / 1000;
  const startTime = now - 86400; // last 24 hours

  const filter = `metric.type="serviceruntime.googleapis.com/api/request_count" AND resource.labels.service="${serviceName}"`;

  try {
    const [timeSeries] = await client.listTimeSeries({
      name: `projects/${projectId}`,
      filter,
      interval: {
        startTime: { seconds: Math.floor(startTime) },
        endTime: { seconds: Math.floor(now) },
      },
      view: "FULL" as any,
    });

    let totalCount = 0;
    if (timeSeries) {
      for (const series of timeSeries) {
        if (series.points) {
          for (const point of series.points) {
            totalCount += Number(point.value?.int64Value || 0);
          }
        }
      }
    }
    return totalCount;
  } catch (err: any) {
    console.warn(`Could not fetch API request count for ${serviceName}:`, err.message);
  }
  return 0;
}

/**
 * Gets the number of registered Firebase Auth users.
 */
async function getAuthUserCount(): Promise<number> {
  let count = 0;
  let nextPageToken: string | undefined;

  try {
    do {
      const listResult = await admin.auth().listUsers(1000, nextPageToken);
      count += listResult.users.length;
      nextPageToken = listResult.pageToken;
    } while (nextPageToken);
  } catch (err: any) {
    console.warn("Could not count auth users:", err.message);
  }

  return count;
}

// ==========================================
// MAIN SCHEDULED FUNCTION
// Runs every 6 hours automatically
// ==========================================
export const syncSystemMetrics = functions
  .runWith({ timeoutSeconds: 120, memory: "256MB" })
  .pubsub.schedule("every 6 hours")
  .onRun(async () => {
    const client = new monitoring.MetricServiceClient();

    console.log("Starting system metrics sync...");

    // Fetch all metrics in parallel
    const [
      firestoreStorageBytes,
      cloudStorageBytes,
      firestoreStats,
      mapsRequests,
      firestoreRequests,
      authUserCount,
    ] = await Promise.all([
      getFirestoreStorageUsage(client),
      getStorageUsage(client),
      countFirestoreDocuments(),
      getApiRequestCount(client, "maps-backend.googleapis.com"),
      getApiRequestCount(client, "firestore.googleapis.com"),
      getAuthUserCount(),
    ]);

    // Convert bytes to GB
    const firestoreStorageGB = firestoreStorageBytes / (1024 * 1024 * 1024);
    const cloudStorageGB = cloudStorageBytes / (1024 * 1024 * 1024);

    // Read existing quotas doc to preserve user-configured limits
    const existingDoc = await admin.firestore().doc("system_metrics/quotas").get();
    const existingData = existingDoc.exists ? existingDoc.data() : {};

    // Build the metrics payload
    const metrics: Record<string, any> = {
      // Real usage values from Google Cloud Monitoring
      databaseStorageUsedGB: parseFloat(firestoreStorageGB.toFixed(3)) || existingData?.databaseStorageUsedGB || 0,
      cdnUsedGB: parseFloat(cloudStorageGB.toFixed(3)) || existingData?.cdnUsedGB || 0,
      mapsUsed: mapsRequests || existingData?.mapsUsed || 0,

      // Firestore stats (always real)
      firestoreCollections: firestoreStats.collections,
      firestoreDocuments: firestoreStats.documents,
      firestoreRequests: firestoreRequests,

      // Auth stats (always real)
      registeredUsers: authUserCount,

      // Preserve existing limits (admin can update these manually in Firestore)
      databaseStorageLimitGB: existingData?.databaseStorageLimitGB || 1, // Blaze: 1 GiB free
      otpLimit: existingData?.otpLimit || 10000,
      otpUsed: existingData?.otpUsed || 0,
      cdnLimitGB: existingData?.cdnLimitGB || 5, // Blaze: 5 GB free
      mapsLimit: existingData?.mapsLimit || 40000,

      // Metadata
      lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
      lastSyncSource: "cloud-function-v2",
    };

    // Write to Firestore
    await admin.firestore().doc("system_metrics/quotas").set(metrics, { merge: true });

    console.log("System metrics synced successfully!", JSON.stringify({
      firestoreStorageGB: metrics.databaseStorageUsedGB,
      cloudStorageGB: metrics.cdnUsedGB,
      collections: metrics.firestoreCollections,
      documents: metrics.firestoreDocuments,
      mapsRequests: metrics.mapsUsed,
      authUsers: metrics.registeredUsers,
    }));
  });

// ==========================================
// ORDER NOTIFICATION FUNCTION
// Triggers when a new order is created
// ==========================================
export const onOrderCreated = functions
  .runWith({ timeoutSeconds: 60, memory: "256MB" })
  .firestore.document("orders/{orderId}")
  .onCreate(async (snap, context) => {
    const orderData = snap.data();
    if (!orderData) return;

    const restaurantId = orderData.restaurantId;
    if (!restaurantId) return;

    console.log(`New order created for restaurant: ${restaurantId}. Fetching merchant details...`);

    // Fetch the merchant doc
    const merchantDoc = await admin.firestore().doc(`merchants/${restaurantId}`).get();
    if (!merchantDoc.exists) {
      console.log(`No merchant document found for ${restaurantId}`);
      return;
    }

    const merchantData = merchantDoc.data();
    const fcmToken = merchantData?.fcmToken;

    if (!fcmToken) {
      console.log(`No FCM token available for merchant ${restaurantId}. Cannot send push notification.`);
      return;
    }

    // DATA-ONLY FCM payload so Android OS passes it directly to OrderMessagingService onMessageReceived even when app is killed/backgrounded
    const message: admin.messaging.Message = {
      token: fcmToken,
      android: {
        priority: "high",
        ttl: 0,
      },
      apns: {
        payload: {
          aps: {
            contentAvailable: true,
            sound: "default",
            badge: 1,
          },
        },
      },
      data: {
        orderId: String(snap.id),
        restaurantId: String(restaurantId),
        title: "🔔 NEW ORDER ALERT!",
        body: `You have a new order from ${orderData.customer?.name || "a customer"} for ₹${orderData.totalAmount}. Open the app to accept it!`,
      },
    };

    try {
      await admin.messaging().send(message);
      console.log(`Successfully sent push notification to merchant ${restaurantId}`);
    } catch (error) {
      console.error(`Error sending push notification to merchant ${restaurantId}:`, error);
    }
  });
