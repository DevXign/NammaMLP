import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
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

const merchants = [
  {
    id: 'tiramisu',
    name: 'Tiramisu Italian Bakery',
    password: 'password123',
    owner: 'kavyashankarhuggi@gmail.com'
  },
  {
    id: 'momos_court',
    name: 'Momos Food Court',
    password: 'password123',
    owner: 'pallavijadar07@gmail.com'
  },
  {
    id: 'waffles',
    name: 'Belgian Waffles & Sundaes',
    password: 'password123',
    owner: 'kavyashankarhuggi@gmail.com'
  }
];

async function seedMerchants() {
  try {
    for (const m of merchants) {
      await setDoc(doc(db, 'merchants', m.id), m);
      console.log(`Seeded merchant account: ${m.id}`);
    }
    console.log("Merchant accounts ready for login!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding merchants:", error);
    process.exit(1);
  }
}

seedMerchants();
