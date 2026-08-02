import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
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

const allMenuItems = [
  // Tiramisu
  {
    id: 't1', restaurantId: 'tiramisu', isVeg: true, isBestSeller: true, price: 220, originalPrice: 250,
    name: { en: 'Classic Italian Tiramisu', kn: 'ಕ್ಲಾಸಿಕ್ ಇಟಾಲಿಯನ್ ಟಿರಾಮಿಸು' },
    description: { en: 'Our signature espresso-soaked ladyfingers layered with mascarpone cream.', kn: 'ನಮ್ಮ ವಿಶೇಷ ಕಾಫಿ ಮತ್ತು ಮಸ್ಕಾರ್ಪೋನ್ ಕ್ರೀಮ್ ಸಿಹಿತಿಂಡಿ.' },
    category: 'Desserts', image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80', rating: 4.9, votesCount: 89,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  },
  {
    id: 't2', restaurantId: 'tiramisu', isVeg: true, isBestSeller: true, price: 180, originalPrice: 200,
    name: { en: 'Dark Chocolate Truffle Cake', kn: 'ಡಾರ್ಕ್ ಚಾಕೊಲೇಟ್ ಟ್ರಫಲ್ ಕೇಕ್' },
    description: { en: 'Rich and gooey dark chocolate cake slice with premium cocoa.', kn: 'ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಚಾಕೊಲೇಟ್ ನಿಂದ ಮಾಡಿದ ರುಚಿಯಾದ ಕೇಕ್.' },
    category: 'Cakes', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80', rating: 4.7, votesCount: 124,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  },
  // Momos
  {
    id: 'm1', restaurantId: 'momos_court', isVeg: true, isBestSeller: true, price: 159, originalPrice: 189,
    name: { en: 'Crispy Kurkure Veg Momos (8 Pcs)', kn: 'ಕುರುಕುರು ವೆಜ್ ಮೊಮೊಸ್ (8 ಪೀಸ್)' },
    description: { en: 'Crunchy cornflakes coated fried momos filled with seasoned veggies.', kn: 'ಚೆನ್ನಾಗಿ ಕರಿದ ತರಕಾರಿ ಮೊಮೊಸ್.' },
    category: 'Kurkure Momos', image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=600&q=80', rating: 4.9, votesCount: 310,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  },
  // Waffles
  {
    id: 'w1', restaurantId: 'waffles', isVeg: true, isBestSeller: true, price: 169, originalPrice: 199,
    name: { en: 'Triple Chocolate Overload Waffle', kn: 'ಮೂರು ಚಾಕೊಲೇಟ್ ವಾಫಲ್' },
    description: { en: 'Crispy dark waffle loaded with milk, white and dark Belgian chocolate.', kn: 'ಮೂರು ಬಗೆಯ ಚಾಕೊಲೇಟ್ ಹೊಂದಿರುವ ಬಿಸಿ ವಾಫಲ್.' },
    category: 'Waffle Sandwiches', image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80', rating: 4.9, votesCount: 210,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  }
];

async function seedMenuItems() {
  try {
    for (const item of allMenuItems) {
      await setDoc(doc(db, 'menu_items', item.id), item);
      console.log(`Seeded menu item: ${item.name.en}`);
    }
    console.log("Menu items seeded!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding menu items:", error);
    process.exit(1);
  }
}

seedMenuItems();
