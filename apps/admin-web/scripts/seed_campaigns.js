import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const defaultBanners = [
  {
    id: 'b1',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80',
    title: 'Tiramisu Italian Feast in Mahalingapura!',
    category: 'food',
    ctaText: { en: 'Order from Tiramisu', kn: 'ತಿರಮಿಸುನಿಂದ ಆರ್ಡರ್ ಮಾಡಿ' },
    destinationType: 'food_restaurant',
    destinationTarget: 'tiramisu',
    offerBadge: { en: 'FLAT 20% OFF', kn: '20% ರಿಯಾಯಿತಿ' },
    status: 'active',
    enabled: true,
    placement: 'Food Delivery',
    owner: 'Platform',
    impressions: 4210,
    clicks: 840,
    startDate: '2026-08-01',
    endDate: '2026-12-31',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'b2',
    mediaType: 'video',
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-pizza-being-prepared-42867-large.mp4',
    title: 'Ugadi Special Town Food Festival 🌾',
    category: 'festival',
    ctaText: { en: 'Explore Festival Deals', kn: 'ಕೊಡುಗೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ' },
    destinationType: 'campaign',
    destinationTarget: 'ugadi_fest',
    offerBadge: { en: 'FREE DELIVERY', kn: 'ಉಚಿತ ಡೆಲಿವರಿ' },
    status: 'active',
    enabled: true,
    placement: 'General / All',
    owner: 'Platform',
    impressions: 12500,
    clicks: 3200,
    startDate: '2026-08-01',
    endDate: '2026-12-31',
    image: 'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?w=800&q=80'
  },
  {
    id: 'b3',
    mediaType: 'gif',
    mediaUrl: 'https://media.giphy.com/media/l41K3tokBUbBPJKnS/giphy.gif',
    title: 'QuickMart 10-Min Groceries Coming Soon!',
    category: 'quickmart',
    ctaText: { en: 'Register for VIP Early Access', kn: 'ಆರಂಭಿಕ ಪ್ರವೇಶಕ್ಕಾಗಿ ನೋಂದಾಯಿಸಿ' },
    destinationType: 'coming_soon',
    destinationTarget: 'quickmart',
    offerBadge: { en: 'COMING SOON', kn: 'ಶೀಘ್ರದಲ್ಲೇ' },
    status: 'active',
    enabled: true,
    placement: 'QuickMart',
    owner: 'Platform',
    impressions: 8900,
    clicks: 1200,
    startDate: '2026-08-01',
    endDate: '2026-12-31',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80'
  },
  {
    id: 'b4',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=80',
    title: 'Hot Belgian Waffles & Sundaes 🧇',
    category: 'food',
    ctaText: { en: 'Order Warm Waffles', kn: 'ವಾಫಲ್ಸ್ ಆರ್ಡರ್ ಮಾಡಿ' },
    destinationType: 'food_restaurant',
    destinationTarget: 'waffles',
    offerBadge: { en: 'SAVE ₹75 NOW', kn: '₹75 ಉಳಿಸಿ' },
    status: 'active',
    enabled: true,
    placement: 'Food Delivery',
    owner: 'Platform',
    impressions: 5400,
    clicks: 650,
    startDate: '2026-08-01',
    endDate: '2026-12-31',
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'b5',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1200&q=80',
    title: 'Momos Fest: Buy 1 Get 1 FREE! 🥟',
    category: 'food',
    ctaText: { en: 'Grab Momos Deal', kn: 'ಮೊಮೊಸ್ ಪಡೆಯಿರಿ' },
    destinationType: 'food_restaurant',
    destinationTarget: 'momos_court',
    offerBadge: { en: 'BUY 1 GET 1 FREE', kn: '1+1 ಉಚಿತ' },
    status: 'active',
    enabled: true,
    placement: 'Food Delivery',
    owner: 'Platform',
    impressions: 6700,
    clicks: 1400,
    startDate: '2026-08-01',
    endDate: '2026-12-31',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1200&q=80'
  }
];

async function seedCampaigns() {
  try {
    for (const b of defaultBanners) {
      await setDoc(doc(db, 'campaigns', b.id), {
        ...b,
        createdAt: serverTimestamp()
      });
      console.log(`Seeded campaign: ${b.title}`);
    }
    console.log("All campaigns seeded to Firestore successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding campaigns:", error);
    process.exit(1);
  }
}

seedCampaigns();
