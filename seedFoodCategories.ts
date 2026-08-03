import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc } from "firebase/firestore";

// Read from `.env.local` if available
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve('c:/DevXign/NammaMLP/apps/admin-web/.env') });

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

const FOOD_CATEGORIES = [
  { id: 'all', emoji: '🍽', labelEn: 'All', labelKn: 'ಎಲ್ಲಾ', sortOrder: 1, isActive: true },
  { id: 'cakes', emoji: '🍰', labelEn: 'Cakes', labelKn: 'ಕೇಕ್ಗಳು', sortOrder: 2, isActive: true },
  { id: 'waffles', emoji: '🧇', labelEn: 'Waffles', labelKn: 'ವಾಫಲ್ಸ್', sortOrder: 3, isActive: true },
  { id: 'momos', emoji: '🥟', labelEn: 'Momos', labelKn: 'ಮೊಮೊಸ್', sortOrder: 4, isActive: true },
  { id: 'pizza', emoji: '🍕', labelEn: 'Pizza', labelKn: 'ಪಿಜ್ಜಾ', sortOrder: 5, isActive: true },
  { id: 'burgers', emoji: '🍔', labelEn: 'Burgers', labelKn: 'ಬರ್ಗರ್ಸ್', sortOrder: 6, isActive: true },
  { id: 'drinks', emoji: '🍹', labelEn: 'Drinks', labelKn: 'ಪಾನೀಯಗಳು', sortOrder: 7, isActive: true },
  { id: 'icecream', emoji: '🍦', labelEn: 'Ice Cream', labelKn: 'ಐಸ್ ಕ್ರೀಮ್', sortOrder: 8, isActive: true },
  { id: 'snacks', emoji: '🍟', labelEn: 'Snacks', labelKn: 'ಸ್ನ್ಯಾಕ್ಸ್', sortOrder: 9, isActive: true },
  { id: 'coffee', emoji: '☕', labelEn: 'Coffee', labelKn: 'ಕಾಫಿ', sortOrder: 10, isActive: true },
];

async function seed() {
  console.log("Seeding Food Categories...");
  
  for (const cat of FOOD_CATEGORIES) {
    const docRef = doc(db, 'food_categories', cat.id);
    await setDoc(docRef, {
      emoji: cat.emoji,
      labelEn: cat.labelEn,
      labelKn: cat.labelKn,
      sortOrder: cat.sortOrder,
      isActive: cat.isActive,
    });
    console.log(`Seeded: ${cat.id}`);
  }
  
  console.log("Done seeding.");
  process.exit(0);
}

seed().catch(console.error);
