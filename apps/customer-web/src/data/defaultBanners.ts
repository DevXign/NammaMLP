import { BannerSlide } from '../types';

export const defaultBanners: BannerSlide[] = [
  {
    id: 'b1',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80',
    headline: {
      en: 'Tiramisu Italian Feast in Mahalingapura!',
      kn: 'ಮಹಾಲಿಂಗಪುರದಲ್ಲಿ ಇಟಾಲಿಯನ್ ಸಿಹಿ ತಿಂಡಿ ಸಂಭ್ರಮ!',
    },
    subheading: {
      en: 'Get 20% Instant Discount on Fresh Tiramisu Jars & Thick Nutella Shakes.',
      kn: 'ತಾಜಾ ತಿರಮಿಸು ಮತ್ತು ನುಟೆಲ್ಲಾ ಶೇಕ್‌ಗಳ ಮೇಲೆ 20% ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ.',
    },
    ctaText: {
      en: 'Order from Tiramisu',
      kn: 'ತಿರಮಿಸುನಿಂದ ಆರ್ಡರ್ ಮಾಡಿ',
    },
    destinationType: 'food_restaurant',
    destinationTarget: 'tiramisu',
    offerBadge: {
      en: 'FLAT 20% OFF',
      kn: '20% ರಿಯಾಯಿತಿ',
    },
    countdownEnd: new Date(Date.now() + 4 * 3600 * 1000).toISOString(), // 4 hours from now
    enabled: true,
    placement: 'Food Delivery',
    tag: 'food',
    accentColor: '#10B981',
  },
  {
    id: 'b2',
    mediaType: 'video',
    // High quality HTML5 promo video sample
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-pizza-being-prepared-42867-large.mp4',
    headline: {
      en: 'Ugadi Special Town Food Festival 🌾',
      kn: 'ಯುಗಾದಿ ಹಬ್ಬದ ವಿಶೇಷ ಆಹಾರ ಉತ್ಸವ 🌾',
    },
    subheading: {
      en: 'Free delivery on all food orders across Mahalingapura this week!',
      kn: 'ಈ ವಾರ ಮಹಾಲಿಂಗಪುರದಾದ್ಯಂತ ಎಲ್ಲಾ ಆರ್ಡರ್‌ಗಳಿಗೆ ಉಚಿತ ಡೆಲಿವರಿ!',
    },
    ctaText: {
      en: 'Explore Festival Deals',
      kn: 'ಕೊಡುಗೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    },
    destinationType: 'campaign',
    destinationTarget: 'ugadi_fest',
    offerBadge: {
      en: 'FREE DELIVERY',
      kn: 'ಉಚಿತ ಡೆಲಿವರಿ',
    },
    enabled: true,
    placement: 'General / All',
    tag: 'festival',
    accentColor: '#F59E0B',
  },
  {
    id: 'b3',
    mediaType: 'gif',
    mediaUrl: 'https://media.giphy.com/media/l41K3tokBUbBPJKnS/giphy.gif',
    headline: {
      en: 'QuickMart 10-Min Groceries Coming Soon!',
      kn: 'ಕ್ವಿಕ್‌ಮಾರ್ಟ್ 10-ನಿಮಿಷ ದಿನಸಿ ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ!',
    },
    subheading: {
      en: 'Fresh vegetables, milk & groceries delivered to your home in 10 minutes.',
      kn: 'ತಾಜಾ ಹಾಲು, ತರಕಾರಿ ಮತ್ತು ದಿನಸಿ ಸರಕುಗಳು 10 ನಿಮಿಷಗಳಲ್ಲಿ ಬರುತ್ತವೆ.',
    },
    ctaText: {
      en: 'Register for VIP Early Access',
      kn: 'ಆರಂಭಿಕ ಪ್ರವೇಶಕ್ಕಾಗಿ ನೋಂದಾಯಿಸಿ',
    },
    destinationType: 'coming_soon',
    destinationTarget: 'quickmart',
    offerBadge: {
      en: 'COMING SOON',
      kn: 'ಶೀಘ್ರದಲ್ಲೇ',
    },
    enabled: true,
    placement: 'QuickMart',
    tag: 'quickmart',
    accentColor: '#06B6D4',
  },
  {
    id: 'b4',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=80',
    headline: {
      en: 'Hot Belgian Waffles & Sundaes 🧇',
      kn: 'ಬಿಸಿ ಬೆಲ್ಜಿಯನ್ ವಾಫಲ್ಸ್ & ಸಂಡೇಗಳು 🧇',
    },
    subheading: {
      en: 'Flat ₹75 OFF on crispy warm waffles and pancake pops.',
      kn: 'ಬಿಸಿ ಬಿಸಿ ವಾಫಲ್ಸ್ ಮೇಲೆ ₹75 ನೇರ ರಿಯಾಯಿತಿ.',
    },
    ctaText: {
      en: 'Order Warm Waffles',
      kn: 'ವಾಫಲ್ಸ್ ಆರ್ಡರ್ ಮಾಡಿ',
    },
    destinationType: 'food_restaurant',
    destinationTarget: 'waffles',
    offerBadge: {
      en: 'SAVE ₹75 NOW',
      kn: '₹75 ಉಳಿಸಿ',
    },
    enabled: true,
    placement: 'Food Delivery',
    tag: 'food',
    accentColor: '#F97316',
  },
  {
    id: 'b5',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1200&q=80',
    headline: {
      en: 'Momos Fest: Buy 1 Get 1 FREE! 🥟',
      kn: 'ಮೊಮೊಸ್ ಫೆಸ್ಟ್: 1 ಖರೀದಿಸಿ 1 ಉಚಿತ ಪಡೆದುಕೊಳ್ಳಿ! 🥟',
    },
    subheading: {
      en: 'Crispy Kurkure & Steamed Cheese Momos with spicy garlic chutney.',
      kn: 'ಕುರ್ಕುರೆ ಮತ್ತು ಚೀಸ್ ಮೊಮೊಸ್‌ಗಳ ಮೇಲೆ 1+1 ಉಚಿತ ಕೊಡುಗೆ.',
    },
    ctaText: {
      en: 'Grab Momos Deal',
      kn: 'ಮೊಮೊಸ್ ಪಡೆಯಿರಿ',
    },
    destinationType: 'food_restaurant',
    destinationTarget: 'momos_court',
    offerBadge: {
      en: 'BUY 1 GET 1 FREE',
      kn: '1+1 ಉಚಿತ',
    },
    countdownEnd: new Date(Date.now() + 12 * 3600 * 1000).toISOString(),
    enabled: true,
    placement: 'Food Delivery',
    tag: 'food',
    accentColor: '#EF4444',
  }
];
