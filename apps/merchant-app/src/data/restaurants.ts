import { Restaurant } from '../types';

export const initialRestaurants: Restaurant[] = [
  {
    id: 'tiramisu',
    name: 'Tiramisu Italian Bakery & Shakes',
    kannadaName: 'ತಿರಮಿಸು ಇಟಾಲಿಯನ್ ಬೇಕರಿ & ಶೇಕ್ಸ್',
    ownerPhone: '+919380801462',
    ownerEmail: 'devxign.tech@gmail.com',
    tagline: {
      en: 'Authentic Italian Desserts, Thick Shakes & Fresh Cakes',
      kn: 'ಅಸಲಿ ಇಟಾಲಿಯನ್ ಸಿಹಿ ತಿಂಡಿಗಳು & ಮಿಲ್ಕ್‌ಶೇಕ್‌ಗಳು',
    },
    bannerImage: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80',
    logoImage: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=300&q=80',
    rating: 4.8,
    reviewCount: 342,
    deliveryTime: '20-25 min',
    distance: '1.2 km',
    priceForTwo: 350,
    cuisines: ['Desserts', 'Bakery', 'Italian', 'Shakes'],
    categories: ['Classic Tiramisu', 'Signature Shakes', 'Cheesecakes', 'Pastries'],
    isVerified: true,
    isOpen: true,
    offerBadge: {
      en: '20% OFF up to ₹100',
      kn: '20% ರಿಯಾಯಿತಿ (₹100 ವರೆಗೆ)',
    },
    address: 'Near City Central Park, Main Road, Mahalingapura',
    menu: [
      {
        id: 't1',
        name: {
          en: 'Classic Coffee Tiramisu Jar',
          kn: 'ಕ್ಲಾಸಿಕ್ ಕಾಫಿ ತಿರಮಿಸು ಜಾರ್',
        },
        description: {
          en: 'Layered espresso-soaked ladyfingers with light mascarpone cheese cream and premium cocoa powder.',
          kn: 'ಅಸಲಿ ಕಾಫಿ ಮತ್ತು ಮಸ್ಕರ್‌ಪೋನ್ ಕ್ರೀಮ್‌ನಿಂದ ಮಾಡಿದ ಟೇಸ್ಟಿ ತಿರಮಿಸು ಜಾರ್.',
        },
        price: 199,
        originalPrice: 249,
        isVeg: true,
        isBestSeller: true,
        category: 'Classic Tiramisu',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        votesCount: 180,
      },
      {
        id: 't2',
        name: {
          en: 'Nutella Ferrero Rocher Shake',
          kn: 'ನುಟೆಲ್ಲಾ ಫೆರೇರೊ ರೋಚರ್ ಶೇಕ್',
        },
        description: {
          en: 'Rich Hazelnut Nutella blended with whole milk, topped with crunchy Ferrero Rocher & whipped cream.',
          kn: 'ನುಟೆಲ್ಲಾ ಮತ್ತು ನಟ್ಸ್‌ನಿಂದ ಮಾಡಿದ ಶ್ರೀಮಂತ ಮಿಲ್ಕ್‌ಶೇಕ್.',
        },
        price: 180,
        originalPrice: 210,
        isVeg: true,
        isBestSeller: true,
        category: 'Signature Shakes',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        votesCount: 140,
      },
      {
        id: 't3',
        name: {
          en: 'New York Blueberry Cheesecake Slice',
          kn: 'ನ್ಯೂಯಾರ್ಕ್ ಬ್ಲೂಬೆರ್ರಿ ಚೀಸ್‌ಕೇಕ್ ಸ್ಲೈಸ್',
        },
        description: {
          en: 'Dense, creamy NYC style cheesecake with wild blueberry compote topping.',
          kn: 'ಬ್ಲೂಬೆರ್ರಿ ಕಾಂಪೋಟ್ ಹೊಂದಿರುವ ಕ್ರೀಮಿ ಚೀಸ್‌ಕೇಕ್.',
        },
        price: 220,
        originalPrice: 260,
        isVeg: true,
        isBestSeller: false,
        category: 'Cheesecakes',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
        rating: 4.7,
        votesCount: 95,
      },
      {
        id: 't4',
        name: {
          en: 'Dark Belgian Truffle Pastry',
          kn: 'ಡಾರ್ಕ್ ಬೆಲ್ಜಿಯನ್ ಟ್ರಫಲ್ ಪೇಸ್ಟ್ರಿ',
        },
        description: {
          en: 'Triple chocolate layered dark truffle cake with ganache icing.',
          kn: 'ಮೂರು ಹಂತದ ಡಾರ್ಕ್ ಚಾಕೊಲೇಟ್ ಪೇಸ್ಟ್ರಿ.',
        },
        price: 149,
        originalPrice: 179,
        isVeg: true,
        isBestSeller: false,
        category: 'Pastries',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        votesCount: 110,
      }
    ],
    reviews: [
      {
        id: 'r1',
        userName: 'Praveen Kulkarni',
        rating: 5,
        date: 'Yesterday',
        comment: 'Best dessert spot in Mahalingapura! The Tiramisu jar was incredibly fresh.',
      },
      {
        id: 'r2',
        userName: 'Shilpa Patil',
        rating: 5,
        date: '3 days ago',
        comment: 'Super fast delivery. Thick Nutella shake came ice cold!',
      }
    ]
  },
  {
    id: 'waffles',
    name: 'Belgian Waffles & Sundaes',
    kannadaName: 'ಬೆಲ್ಜಿಯನ್ ವಾಫಲ್ಸ್ & ಸಂಡೇಸ್',
    ownerPhone: '+918310261838',
    ownerEmail: 'kavyashankarhuggi@gmail.com',
    tagline: {
      en: 'Crispy Warm Waffles, Sundaes & Pancake Pops',
      kn: 'ಬಿಸಿ ಬಿಸಿ ಕರುಕು ವಾಫಲ್ಸ್ ಮತ್ತು ಸಂಡೇಗಳು',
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
      en: 'FLAT ₹75 OFF on Orders > ₹299',
      kn: '₹299 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಆಫರ್‌ಗೆ ₹75 ರಿಯಾಯಿತಿ',
    },
    address: 'Opposite APMC Complex, Banahatti Circle, Mahalingapura',
    menu: [
      {
        id: 'w1',
        name: {
          en: 'Triple Chocolate Overload Waffle',
          kn: 'ಟ್ರಿಪಲ್ ಚಾಕೊಲೇಟ್ ಒವರ್‌ಲೋಡ್ ವಾಫಲ್',
        },
        description: {
          en: 'Crispy dark waffle loaded with milk, white and dark Belgian chocolate ganache.',
          kn: 'ಮೂರು ಬಗೆಯ ಬೆಲ್ಜಿಯನ್ ಚಾಕೊಲೇಟ್‌ಗಳೊಂದಿಗೆ ಕರುಕು ವಾಫಲ್.',
        },
        price: 169,
        originalPrice: 199,
        isVeg: true,
        isBestSeller: true,
        category: 'Waffle Sandwiches',
        image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        votesCount: 210,
      },
      {
        id: 'w2',
        name: {
          en: 'Lotus Biscoff Crunch Waffle',
          kn: 'ಲೋಟಸ್ ಬಿಸ್ಕಾಫ್ ಕ್ರಂಚ್ ವಾಫಲ್',
        },
        description: {
          en: 'Warm waffle layered with smooth Biscoff spread and crushed Biscoff biscuit crumble.',
          kn: 'ಲೋಟಸ್ ಬಿಸ್ಕಾಫ್ ಸ್ಪ್ರೆಡ್ ಮತ್ತು ಬಿಸ್ಕತ್ತು ಕ್ರಂಚ್‌ ಹೊಂದಿರುವ ವಾಫಲ್.',
        },
        price: 189,
        originalPrice: 220,
        isVeg: true,
        isBestSeller: true,
        category: 'Waffle Sandwiches',
        image: 'https://images.unsplash.com/photo-1598214886806-c87b84b7078b?auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        votesCount: 165,
      },
      {
        id: 'w3',
        name: {
          en: 'Mini Dutch Pancakes (10 Pcs)',
          kn: 'ಮಿನಿ ಡಚ್ ಪ್ಯಾನ್‌ಕೇಕ್ಸ್ (10 ತುಂಡುಗಳು)',
        },
        description: {
          en: 'Fluffy mini pancakes drenched in maple syrup and dark chocolate drizzle.',
          kn: 'ಮೆದುವಾದ ಮಿನಿ ಪ್ಯಾನ್‌ಕೇಕ್‌ಗಳು ವಿತ್ ಮೇಪಲ್ ಸಿರಪ್.',
        },
        price: 149,
        originalPrice: 179,
        isVeg: true,
        isBestSeller: false,
        category: 'Pancake Pops',
        image: 'https://images.unsplash.com/photo-1528207776546-384e65d20e3a?auto=format&fit=crop&w=600&q=80',
        rating: 4.6,
        votesCount: 88,
      }
    ],
    reviews: [
      {
        id: 'rw1',
        userName: 'Anand Hosamani',
        rating: 5,
        date: '2 days ago',
        comment: 'Crispy and warm waffle delivered right on time in Mahalingapura!',
      }
    ]
  },
  {
    id: 'momos_court',
    name: 'Momos Food Court',
    kannadaName: 'ಮೋಮೋಸ್ ಜಂಕ್ಷನ್',
    ownerPhone: '+919535915055',
    ownerEmail: 'pallavijadar07@gmail.com',
    tagline: {
      en: 'Steamed, Kurkure Fried & Tandoori Momos with Fiery Chutney',
      kn: 'ಸ್ಟೀಮ್ಡ್, ಕುರ್ಕುರೆ ಮತ್ತು ತಂದೂರಿ ಮೊಮೊಸ್',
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
      kn: '1 ಖರೀದಿಸಿ 1 ಉಚಿತ ಪಡೆಯಿರಿ',
    },
    address: 'Near Old Bus Stand, Mudhol Road, Mahalingapura',
    menu: [
      {
        id: 'm1',
        name: {
          en: 'Crispy Kurkure Veg Momos (8 Pcs)',
          kn: 'ಕ್ರಿಸ್ಪಿ ಕುರ್ಕುರೆ ವೆಜ್ ಮೊಮೊಸ್ (8 ತುಂಡುಗಳು)',
        },
        description: {
          en: 'Crunchy cornflakes coated fried momos filled with seasoned veggies & served with spicy garlic chutney.',
          kn: 'ಕರುಕು ಕ್ರಾಸ್ಟ್ ಹೊಂದಿರುವ ಟೇಸ್ಟಿ ತರಕಾರಿ ಮೊಮೊಸ್.',
        },
        price: 159,
        originalPrice: 189,
        isVeg: true,
        isBestSeller: true,
        category: 'Kurkure Momos',
        image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        votesCount: 310,
      },
      {
        id: 'm2',
        name: {
          en: 'Steamed Paneer Cheese Momos (8 Pcs)',
          kn: 'ಸ್ಟೀಮ್ಡ್ ಪನ್ನೀರ್ ಚೀಸ್ ಮೊಮೊಸ್ (8 ತುಂಡುಗಳು)',
        },
        description: {
          en: 'Juicy steam momos packed with soft cottage cheese, herbs, and melted mozzarella.',
          kn: 'ಪನ್ನೀರ್ ಮತ್ತು ಚೀಸ್ ತುಂಬಿದ ಸಾಫ್ಟ್ ಮೊಮೊಸ್.',
        },
        price: 169,
        originalPrice: 199,
        isVeg: true,
        isBestSeller: true,
        category: 'Steamed Momos',
        image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        votesCount: 240,
      },
      {
        id: 'm3',
        name: {
          en: 'Spicy Schezwan Chicken Momos (8 Pcs)',
          kn: 'ಸ್ಪೈಸಿ ಷೇಜ್ವಾನ್ ಚಿಕನ್ ಮೊಮೊಸ್ (8 ತುಂಡುಗಳು)',
        },
        description: {
          en: 'Tender chicken momos tossed in fiery Schezwan chili paste with spring onions.',
          kn: 'ಚಿಕನ್ ಮೊಮೊಸ್ ಸಾಸ್‌ನಲ್ಲಿ ಫ್ರೈ ಮಾಡಲಾಗಿದೆ.',
        },
        price: 179,
        originalPrice: 209,
        isVeg: false,
        isBestSeller: true,
        category: 'Gravy Momos',
        image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
        rating: 4.7,
        votesCount: 190,
      }
    ],
    reviews: [
      {
        id: 'rm1',
        userName: 'Mahesh Badiger',
        rating: 5,
        date: 'Today',
        comment: 'Kurkure momos are super crisp! The garlic chutney was top notch.',
      }
    ]
  }
];
