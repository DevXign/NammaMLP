import { useEffect } from 'react';
import { PushNotifications } from '@capacitor/push-notifications';
import { useAuthStore } from '../store/useAuthStore';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Capacitor } from '@capacitor/core';

export const usePushNotifications = () => {
  const { businessId } = useAuthStore();

  useEffect(() => {
    if (!businessId || !Capacitor.isNativePlatform()) return;

    const registerPush = async () => {
      try {
        let permStatus = await PushNotifications.checkPermissions();
        
        if (permStatus.receive === 'prompt') {
          permStatus = await PushNotifications.requestPermissions();
        }

        if (permStatus.receive !== 'granted') {
          console.warn('User denied push notification permissions');
          return;
        }

        await PushNotifications.register();
      } catch (err) {
        console.error('Error requesting push permissions:', err);
      }
    };

    const addListeners = async () => {
      await PushNotifications.addListener('registration', async (token) => {
        if (businessId && db) {
          try {
            await updateDoc(doc(db, 'merchants', businessId), {
              fcmToken: token.value,
              lastFCMUpdate: new Date().toISOString()
            });
          } catch (e) {
            console.error('Failed to save FCM token to merchant:', e);
          }
        }
      });

      await PushNotifications.addListener('pushNotificationReceived', async (notification) => {
        console.log('Push received in foreground:', notification);
      });
    };

    registerPush();
    addListeners();

    return () => {
      PushNotifications.removeAllListeners();
    };
  }, [businessId]);
};
