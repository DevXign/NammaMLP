import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};

console.log("Connecting to Firebase Project:", firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const initialRestaurants = [
  {
    id: 'tiramisu',
    name: 'Tiramisu Italian Bakery',
    kannadaName: 'ಟಿರಾಮಿಸು ಇಟಾಲಿಯನ್ ಬೇಕರಿ',
    ownerPhone: '+919380801462',
    ownerEmail: 'kavyashankarhuggi@gmail.com',
    tagline: {
      en: 'Authentic Italian Desserts, Cakes & Pastries',
      kn: 'ಅಸಲಿ ಇಟಾಲಿಯನ್ ಸಿಹಿತಿಂಡಿಗಳು ಮತ್ತು ಕೇಕ್‌ಗಳು',
    },
    bannerImage: 'https://images.unsplash.com/photo-1559598467-f8b76c8155d0?auto=format&fit=crop&w=1200&q=80',
    logoImage: 'https://images.unsplash.com/photo-1486427944299-d1955d23934b?auto=format&fit=crop&w=300&q=80',
    rating: 4.8,
    reviewCount: 156,
    deliveryTime: '20-25 min',
    distance: '1.2 km',
    priceForTwo: 350,
    cuisines: ['Italian', 'Bakery', 'Desserts', 'Beverages'],
    categories: ['Cakes', 'Pastries', 'Desserts'],
    isVerified: true,
    isOpen: true,
    offerBadge: {
      en: '20% OFF up to ₹100',
      kn: '₹100 ವರೆಗೆ 20% ರಿಯಾಯಿತಿ',
    },
    address: 'Near Gandhi Chowk, Main Road, Mahalingapura',
    menu: [
      {
        id: '1',
        name: {
          en: 'Classic Italian Tiramisu',
          kn: 'ಕ್ಲಾಸಿಕ್ ಇಟಾಲಿಯನ್ ಟಿರಾಮಿಸು',
        },
        description: {
          en: 'Our signature espresso-soaked ladyfingers layered with mascarpone cream.',
          kn: 'ನಮ್ಮ ವಿಶೇಷ ಕಾಫಿ ಮತ್ತು ಮಸ್ಕಾರ್ಪೋನ್ ಕ್ರೀಮ್ ಸಿಹಿತಿಂಡಿ.',
        },
        price: 220,
        originalPrice: 250,
        isVeg: true,
        isBestSeller: true,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        votesCount: 89,
      },
      {
        id: '2',
        name: {
          en: 'Dark Chocolate Truffle Cake',
          kn: 'ಡಾರ್ಕ್ ಚಾಕೊಲೇಟ್ ಟ್ರಫಲ್ ಕೇಕ್',
        },
        description: {
          en: 'Rich and gooey dark chocolate cake slice with premium cocoa.',
          kn: 'ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಚಾಕೊಲೇಟ್ ನಿಂದ ಮಾಡಿದ ರುಚಿಯಾದ ಕೇಕ್.',
        },
        price: 180,
        originalPrice: 200,
        isVeg: true,
        isBestSeller: true,
        category: 'Cakes',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
        rating: 4.7,
        votesCount: 124,
      }
    ],
    reviews: []
  },
  {
    id: 'momos_court',
    name: 'Momos Food Court',
    kannadaName: 'ಮೊಮೊಸ್ ಫುಡ್ ಕೋರ್ಟ್',
    ownerPhone: '+919535915055',
    ownerEmail: 'pallavijadar07@gmail.com',
    tagline: {
      en: 'Steamed, Kurkure Fried & Tandoori Momos with Fiery Chutney',
      kn: 'ಬಿಸಿ ಮೊಮೊಸ್ ಮತ್ತು ಖಾರದ ಚಟ್ನಿ',
    },
    bannerImage: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1200&q=80',
    logoImage: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=300&q=80',
    rating: 4.7,
    reviewCount: 512,
    deliveryTime: '25-30 min',
    distance: '1.5 km',
    priceForTwo: 220,
    cuisines: ['Momos', 'Chinese', 'Street Food', 'Snacks'],
    categories: ['Kurkure Momos', 'Steamed Momos', 'Gravy Momos', 'Beverages'],
    isVerified: true,
    isOpen: true,
    offerBadge: {
      en: 'Buy 1 Get 1 Free on Steamed Momos',
      kn: '1 ತೆಗೆದುಕೊಂಡರೆ 1 ಉಚಿತ',
    },
    address: 'Near Old Bus Stand, Mudhol Road, Mahalingapura',
    menu: [
      {
        id: 'm1',
        name: {
          en: 'Crispy Kurkure Veg Momos (8 Pcs)',
          kn: 'ಕುರುಕುರು ವೆಜ್ ಮೊಮೊಸ್ (8 ಪೀಸ್)',
        },
        description: {
          en: 'Crunchy cornflakes coated fried momos filled with seasoned veggies.',
          kn: 'ಚೆನ್ನಾಗಿ ಕರಿದ ತರಕಾರಿ ಮೊಮೊಸ್.',
        },
        price: 159,
        originalPrice: 189,
        isVeg: true,
        isBestSeller: true,
        category: 'Kurkure Momos',
        image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        votesCount: 310,
      }
    ],
    reviews: []
  },
  {
    id: 'waffles',
    name: 'Belgian Waffles & Sundaes',
    kannadaName: 'ಬೆಲ್ಜಿಯನ್ ವಾಫಲ್ಸ್',
    ownerPhone: '+918310261838',
    ownerEmail: 'kavyashankarhuggi@gmail.com',
    tagline: {
      en: 'Crispy Warm Waffles, Sundaes & Pancake Pops',
      kn: 'ಬಿಸಿ ವಾಫಲ್ಸ್ ಮತ್ತು ಐಸ್ ಕ್ರೀಮ್',
    },
    bannerImage: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=80',
    logoImage: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=300&q=80',
    rating: 4.6,
    reviewCount: 289,
    deliveryTime: '15-20 min',
    distance: '0.8 km',
    priceForTwo: 280,
    cuisines: ['Waffles', 'Desserts', 'Ice Cream', 'Pancakes'],
    categories: ['Waffle Sandwiches', 'Pancake Pops', 'Ice Cream Sundaes'],
    isVerified: true,
    isOpen: true,
    offerBadge: {
      en: 'FLAT ₹175 OFF on Orders > ₹1299',
      kn: '₹1299 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಆರ್ಡರ್ ಮಾಡಿದರೆ ₹175 ರಿಯಾಯಿತಿ',
    },
    address: 'Opposite APMC Complex, Banahatti Circle, Mahalingapura',
    menu: [
      {
        id: 'w1',
        name: {
          en: 'Triple Chocolate Overload Waffle',
          kn: 'ಮೂರು ಚಾಕೊಲೇಟ್ ವಾಫಲ್',
        },
        description: {
          en: 'Crispy dark waffle loaded with milk, white and dark Belgian chocolate.',
          kn: 'ಮೂರು ಬಗೆಯ ಚಾಕೊಲೇಟ್ ಹೊಂದಿರುವ ಬಿಸಿ ವಾಫಲ್.',
        },
        price: 169,
        originalPrice: 199,
        isVeg: true,
        isBestSeller: true,
        category: 'Waffle Sandwiches',
        image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        votesCount: 210,
      }
    ],
    reviews: []
  }
];

async function seed() {
  try {
    const restaurantsRef = collection(db, 'restaurants');
    for (const r of initialRestaurants) {
      await setDoc(doc(restaurantsRef, r.id), r);
      console.log(`Seeded restaurant: ${r.name}`);
    }
    console.log("Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding:", error);
    process.exit(1);
  }
}

seed();
