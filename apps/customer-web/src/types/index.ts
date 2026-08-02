export type Language = 'en' | 'kn';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface User {
  id: string;
  phone: string;
  name?: string;
  email?: string;
  joinedAt: string;
}

export type BannerDestinationType = 
  | 'food_restaurant'
  | 'campaign'
  | 'coming_soon'
  | 'business_profile'
  | 'external_url';

export type ComingSoonModuleId = 
  | 'quickmart'
  | 'medicine'
  | 'rentals'
  | 'services'
  | 'buy_sell'
  | 'jobs'
  | 'events';

export interface BannerSlide {
  id: string;
  mediaType: 'image' | 'gif' | 'video';
  mediaUrl: string;
  headline: {
    en: string;
    kn: string;
  };
  subheading: {
    en: string;
    kn: string;
  };
  ctaText: {
    en: string;
    kn: string;
  };
  destinationType: BannerDestinationType;
  destinationTarget: string; // restaurantId | moduleId | custom URL | campaignId
  placement?: string;
  textPlacement?: 'bottom-left' | 'bottom-right' | 'center' | 'hidden';
  offerBadge?: {
    en: string;
    kn: string;
  };
  countdownEnd?: string; // ISO string for countdown timer
  startDate?: string;
  endDate?: string;
  enabled: boolean;
  tag: 'food' | 'festival' | 'seasonal' | 'business' | 'quickmart' | 'medicine';
  accentColor?: string;
}

export interface FoodMenuItem {
  id: string;
  name: {
    en: string;
    kn: string;
  };
  description: {
    en: string;
    kn: string;
  };
  price: number;
  originalPrice?: number;
  isVeg: boolean;
  isBestSeller?: boolean;
  category: string;
  image: string;
  rating?: number;
  votesCount?: number;
}

export interface RestaurantReview {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Restaurant {
  id: string;
  name: string;
  kannadaName: string;
  tagline: {
    en: string;
    kn: string;
  };
  bannerImage: string;
  logoImage: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string; // e.g. "15-20 min"
  distance: string; // e.g. "1.2 km"
  priceForTwo: number;
  cuisines: string[];
  categories: string[];
  isVerified: boolean;
  isOpen: boolean;
  offerBadge?: {
    en: string;
    kn: string;
  };
  address: string;
  hasFreeDelivery?: boolean;
  ownerName?: string;
  ownerPhone?: string;
  ownerEmail?: string;
  menu: FoodMenuItem[];
  reviews: RestaurantReview[];
}

export interface ComingSoonModule {
  id: ComingSoonModuleId;
  title: {
    en: string;
    kn: string;
  };
  subtitle: {
    en: string;
    kn: string;
  };
  description: {
    en: string;
    kn: string;
  };
  iconName: string;
  badge: {
    en: string;
    kn: string;
  };
  gradient: string;
  expectedLaunch: string;
  subscribersCount: number;
  features: {
    en: string[];
    kn: string[];
  };
}

export interface CartItem {
  foodItem: FoodMenuItem;
  restaurantId: string;
  restaurantName: string;
  quantity: number;
  customization?: string;
}

export interface ActiveFilters {
  isVeg: boolean;
  isNonVeg: boolean;
  fastDelivery: boolean;
  hasOffers: boolean;
  under199: boolean;
  topRated: boolean;
  openNow: boolean;
  nearMe: boolean;
}
