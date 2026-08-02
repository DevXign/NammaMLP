import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Language, ThemeMode, ActiveFilters, CartItem, FoodMenuItem, ComingSoonModuleId, User, Restaurant } from '../types';
import { translations } from '../data/translations';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  t: (key: keyof typeof translations['en']) => string;

  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;

  activeTab: 'home' | 'food' | 'offers' | 'orders' | 'profile' | 'admin';
  setActiveTab: (tab: 'home' | 'food' | 'offers' | 'orders' | 'profile' | 'admin') => void;

  activeRestaurantId: string | null;
  setActiveRestaurantId: (id: string | null) => void;

  activeComingSoonId: ComingSoonModuleId | null;
  setActiveComingSoonId: (id: ComingSoonModuleId | null) => void;

  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filters: ActiveFilters;
  setFilters: React.Dispatch<React.SetStateAction<ActiveFilters>>;
  resetFilters: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: FoodMenuItem, restaurantId: string, restaurantName: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, qty: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Favorites
  favorites: string[];
  toggleFavorite: (restaurantId: string) => void;

  // Notifications
  notificationCount: number;
  showNotificationToast: (msg: string) => void;
  toastMessage: string | null;

  // Device view
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  // Auth
  isAuthenticated: boolean;
  user: User | null;
  login: (userData: { email?: string, phone?: string, name?: string }) => void;
  logout: () => void;

  restaurants: Restaurant[];
  isRestaurantsLoading: boolean;

  mediaLibrary: Record<string, { url: string; titleEn?: string; subtitleEn?: string; badgePosition?: string }>;
}

const initialFilters: ActiveFilters = {
  isVeg: false,
  isNonVeg: false,
  fastDelivery: false,
  hasOffers: false,
  under199: false,
  topRated: false,
  openNow: false,
  nearMe: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [selectedLocation, setSelectedLocation] = useState<string>('mainRoad');
  const [activeTab, setActiveTab] = useState<'home' | 'food' | 'offers' | 'orders' | 'profile' | 'admin'>('home');
  
  const [activeRestaurantId, setActiveRestaurantId] = useState<string | null>(null);
  const [activeComingSoonId, setActiveComingSoonId] = useState<ComingSoonModuleId | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filters, setFilters] = useState<ActiveFilters>(initialFilters);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const [favorites, setFavorites] = useState<string[]>(['tiramisu']);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [notificationCount, setNotificationCount] = useState<number>(3);
  const [isMobileFrame, setIsMobileFrame] = useState(true);
  const [mediaLibrary, setMediaLibrary] = useState<Record<string, { url: string; titleEn?: string; subtitleEn?: string; badgePosition?: string }>>({});

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Restaurants live data
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isRestaurantsLoading, setIsRestaurantsLoading] = useState(true);

  // Fetch restaurants and media from Firebase
  useEffect(() => {
    let unsubscribeRestaurants: any;
    let unsubscribeMedia: any;
    import('firebase/firestore').then(({ collection, onSnapshot }) => {
      import('../lib/firebase').then(({ db }) => {
        if (!db) return;
        unsubscribeRestaurants = onSnapshot(collection(db, 'restaurants'), (snapshot) => {
          const data: any[] = [];
          snapshot.forEach(doc => {
            data.push({ id: doc.id, ...doc.data() });
          });
          setRestaurants(data);
          setIsRestaurantsLoading(false);
        }, (error) => {
          console.error("Error fetching restaurants:", error);
          setIsRestaurantsLoading(false);
        });

        // Sync Media Library
        unsubscribeMedia = onSnapshot(collection(db, 'media'), (snapshot) => {
          const mediaMap: Record<string, { url: string; titleEn?: string; subtitleEn?: string; badgePosition?: string }> = {};
          snapshot.forEach(doc => {
            const data = doc.data();
            if (data.url) {
              mediaMap[doc.id] = {
                url: data.url,
                titleEn: data.titleEn,
                subtitleEn: data.subtitleEn,
                badgePosition: data.badgePosition
              };
            }
          });
          setMediaLibrary(mediaMap);
        }, (err) => {
          console.error("Error fetching media from Firebase:", err);
        });
      });
    });
    return () => { 
      if (unsubscribeRestaurants) unsubscribeRestaurants(); 
      if (unsubscribeMedia) unsubscribeMedia();
    };
  }, []);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setIsAuthenticated(true);
        setUser({
          id: firebaseUser.uid,
          phone: firebaseUser.phoneNumber || '',
          email: firebaseUser.email || '',
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || '',
          joinedAt: firebaseUser.metadata.creationTime || new Date().toISOString()
        });
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const login = (userData: { email?: string, phone?: string, name?: string }) => {
    // This function will remain temporarily for compatibility, but actual login logic 
    // should move to LoginPage using Firebase Auth methods directly.
    showNotificationToast('Please use the Login page to authenticate via Firebase.');
  };

  const logout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      setActiveTab('home');
      showNotificationToast('Logged out');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  // Sync theme to document class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = (key: keyof typeof translations['en']) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const addToCart = (foodItem: FoodMenuItem, restaurantId: string, restaurantName: string) => {
    setCart(prev => {
      // Check if cart has items from another restaurant
      if (prev.length > 0 && prev[0].restaurantId !== restaurantId) {
        // Simple replace for clean demo experience
        showNotificationToast(`Cart updated with items from ${restaurantName}`);
        return [{ foodItem, restaurantId, restaurantName, quantity: 1 }];
      }
      const existing = prev.find(item => item.foodItem.id === foodItem.id);
      if (existing) {
        return prev.map(item =>
          item.foodItem.id === foodItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      showNotificationToast(`Added ${foodItem.name[language]} to cart`);
      return [...prev, { foodItem, restaurantId, restaurantName, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.foodItem.id !== itemId));
  };

  const updateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.foodItem.id === itemId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.foodItem.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleFavorite = (restaurantId: string) => {
    setFavorites(prev =>
      prev.includes(restaurantId)
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  const showNotificationToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        t,
        selectedLocation,
        setSelectedLocation,
        activeTab,
        setActiveTab,
        activeRestaurantId,
        setActiveRestaurantId,
        activeComingSoonId,
        setActiveComingSoonId,
        searchQuery,
        setSearchQuery,
        filters,
        setFilters,
        resetFilters,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
        favorites,
        toggleFavorite,
        notificationCount,
        showNotificationToast,
        toastMessage,
        isMobileFrame,
        setIsMobileFrame,
        // Auth
        isAuthenticated,
        user,
        login,
        logout,
        restaurants,
        isRestaurantsLoading,
        mediaLibrary,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
