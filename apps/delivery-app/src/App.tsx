import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AdminProvider } from './context/AdminContext';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { HeroCarousel } from './components/carousel/HeroCarousel';
import { CategoryChips } from './components/food/CategoryChips';
import { RestaurantCard } from './components/food/RestaurantCard';
import { RestaurantDetail } from './components/food/RestaurantDetail';
import { ServicesGrid } from './components/comingSoon/ServicesGrid';
import { ComingSoonPage } from './components/comingSoon/ComingSoonPage';
import { LoginPage } from './components/auth/LoginPage';

import { CartDrawer } from './components/cart/CartDrawer';
import { AdminPanel } from './components/admin/AdminPanel';
import { initialRestaurants } from './data/restaurants';
import { comingSoonModules } from './data/comingSoon';
import { Restaurant, ComingSoonModule } from './types';
import {
  Sparkles,
  Flame,
  Zap,
  Tag,
  ShoppingBag,
  Heart,
  Search,
  ArrowLeft,
  Globe,
  Sun,
  Moon,
} from 'lucide-react';
import { motion } from 'framer-motion';

/* =============================================================
   FOOD DELIVERY PAGE  (matches Stitch "Food Delivery" screen)
   ============================================================= */
const FoodDeliveryPage: React.FC = () => {
  const {
    setActiveRestaurantId,
    searchQuery,
    filters,
    language,
    t,
  } = useApp();

  const filteredRestaurants = initialRestaurants.filter(r => {
    const q = searchQuery.toLowerCase();
    const nameMatch = r.name.toLowerCase().includes(q) || r.kannadaName.includes(q) || r.cuisines.some(c => c.toLowerCase().includes(q));
    if (!nameMatch) return false;
    if (filters.isVeg && !r.menu.some(m => m.isVeg)) return false;
    if (filters.isNonVeg && !r.menu.some(m => !m.isVeg)) return false;
    if (filters.fastDelivery && !r.deliveryTime.includes('15') && !r.deliveryTime.includes('20')) return false;
    if (filters.hasOffers && !r.offerBadge) return false;
    if (filters.under199 && !r.menu.some(m => m.price <= 199)) return false;
    if (filters.topRated && r.rating < 4.7) return false;
    if (filters.openNow && !r.isOpen) return false;
    if (filters.nearMe && parseFloat(r.distance) > 1.2) return false;
    return true;
  });

  return (
    <div className="pb-20">
      {/* Food Delivery Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="text-base">🍽</span>
          <h1 className="text-[15px] font-bold text-zinc-900 dark:text-white">
            {t('food')}
          </h1>
        </div>
        <button className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
          <Heart className="w-4 h-4 text-zinc-500" />
        </button>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder={language === 'kn' ? 'ರೆಸ್ಟೋರೆಂಟ್ ಹುಡುಕಿ...' : 'Search for restaurants...'}
            className="w-full pl-9 pr-4 py-2.5 text-[13px] bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1B6B4F]/20 focus:border-[#1B6B4F] transition-all"
          />
        </div>
      </div>

      {/* Filters */}
      <CategoryChips />

      {/* Restaurant Cards */}
      <div className="px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRestaurants.map(r => (
          <RestaurantCard
            key={r.id}
            restaurant={r}
            onSelect={(rest) => setActiveRestaurantId(rest.id)}
          />
        ))}
        {filteredRestaurants.length === 0 && (
          <p className="text-center text-[13px] text-zinc-400 py-12">{t('noResults')}</p>
        )}
      </div>
    </div>
  );
};

/* =============================================================
   HOME SCREEN  (matches Stitch "NammaMLP - Home" screen)
   ============================================================= */
const HomeScreen: React.FC<{
  onSelectComingSoon: (mod: ComingSoonModule) => void;
  onSelectRestaurant: (r: Restaurant) => void;
}> = ({ onSelectComingSoon, onSelectRestaurant }) => {
  const { t, language, searchQuery, filters } = useApp();

  const filteredRestaurants = initialRestaurants.filter(r => {
    const q = searchQuery.toLowerCase();
    const nameMatch = r.name.toLowerCase().includes(q) || r.kannadaName.includes(q) || r.cuisines.some(c => c.toLowerCase().includes(q));
    if (!nameMatch) return false;
    if (filters.isVeg && !r.menu.some(m => m.isVeg)) return false;
    if (filters.topRated && r.rating < 4.7) return false;
    return true;
  });

  return (
    <div className="pb-20">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Explore Services Grid */}
      <ServicesGrid onSelectModule={onSelectComingSoon} />

      {/* Popular Near You */}
      <div className="mb-4">
        <div className="flex items-center justify-between px-4 mb-2">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#1B6B4F]" />
            {t('popularNearYou')}
          </h3>
          <button className="text-[11px] font-semibold text-[#1B6B4F] dark:text-emerald-400">View All</button>
        </div>

        {/* Horizontal Scroll Cards */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2">
          {filteredRestaurants.map(r => {
            const name = language === 'kn' ? r.kannadaName : r.name;
            return (
              <div
                key={r.id}
                onClick={() => onSelectRestaurant(r)}
                className="shrink-0 w-[160px] bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="h-[100px] bg-zinc-100 dark:bg-zinc-800">
                  <img src={r.bannerImage} alt={name} className="w-full h-full object-cover" />
                </div>
                <div className="p-2.5">
                  <h4 className="text-[11px] font-bold text-zinc-900 dark:text-white truncate">{name}</h4>
                  <p className="text-[9px] text-zinc-400 truncate">{r.cuisines.slice(0, 2).join(' • ')}</p>
                  <div className="flex items-center gap-2 mt-1.5 text-[9px]">
                    <span className="bg-[#1B6B4F] text-white font-bold px-1.5 py-px rounded text-[8px]">
                      ★ {r.rating}
                    </span>
                    <span className="text-zinc-400">{r.deliveryTime}</span>
                    <span className="text-zinc-400">₹{r.priceForTwo}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All Restaurants (vertical list) */}
      <div className="px-4 space-y-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#1B6B4F]" />
            {t('recommended')}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredRestaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} onSelect={onSelectRestaurant} />
          ))}
        </div>
      </div>

      {/* Fast Delivery Section */}
      <div className="px-4 mt-6 space-y-4">
        <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-amber-500" />
          {t('fastDelivery')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredRestaurants
            .filter(r => r.deliveryTime.includes('15') || r.deliveryTime.includes('20'))
            .map(r => (
              <RestaurantCard key={'fast_' + r.id} restaurant={r} onSelect={onSelectRestaurant} />
            ))}
        </div>
      </div>
    </div>
  );
};

/* =============================================================
   MAIN CONTENT ROUTER
   ============================================================= */
const MainContent: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    activeRestaurantId,
    setActiveRestaurantId,
    activeComingSoonId,
    setActiveComingSoonId,
    language,
    setLanguage,
    theme,
    toggleTheme,
    t,
    isAuthenticated,
    user,
    logout,
  } = useApp();

  const currentRestaurant = initialRestaurants.find(r => r.id === activeRestaurantId);
  const selectedComingSoonModule = comingSoonModules.find(m => m.id === activeComingSoonId);

  // Auth Guard
  if (!isAuthenticated && (activeTab === 'profile' || activeTab === 'orders')) {
    return <LoginPage />;
  }

  // Coming Soon Page (full screen)
  if (selectedComingSoonModule) {
    return (
      <ComingSoonPage
        module={selectedComingSoonModule}
        onBack={() => setActiveComingSoonId(null)}
      />
    );
  }

  // Restaurant Detail Page
  if (activeRestaurantId && currentRestaurant) {
    return (
      <RestaurantDetail
        restaurant={currentRestaurant}
        onBack={() => setActiveRestaurantId(null)}
      />
    );
  }

  // Admin
  if (activeTab === 'admin') {
    return <AdminPanel />;
  }

  // Offers Tab
  if (activeTab === 'offers') {
    return (
      <div className="px-4 py-4 pb-20 space-y-4">
        <div className="bg-[#1B6B4F] rounded-2xl p-5 text-white">
          <Tag className="w-7 h-7 mb-2" />
          <h1 className="text-lg font-extrabold">{t('specialOffers')}</h1>
          <p className="text-[11px] mt-1 text-white/80">Exclusive town discounts for Mahalingapura</p>
        </div>
        {initialRestaurants.map(r => (
          <RestaurantCard key={r.id} restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
        ))}
      </div>
    );
  }

  // Orders Tab
  if (activeTab === 'orders') {
    return (
      <div className="px-4 py-4 pb-20 space-y-4">
        <h1 className="text-[15px] font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-[#1B6B4F]" />
          {t('orders')}
        </h1>
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-2">
          <span className="text-[9px] font-bold uppercase text-[#1B6B4F] bg-[#EDF7F3] dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
            DELIVERED TODAY
          </span>
          <h3 className="text-[13px] font-bold text-zinc-900 dark:text-white mt-1">Tiramisu Italian Bakery</h3>
          <p className="text-[11px] text-zinc-400">Order #MLP-8924 • 2 items • ₹379</p>
          <p className="text-[11px] text-zinc-400">Delivered to Main Road APMC</p>
        </div>
      </div>
    );
  }

  // Profile Tab
  if (activeTab === 'profile') {
    return (
      <div className="px-4 py-4 pb-20 space-y-4">
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 rounded-full bg-[#1B6B4F] text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                {user?.name || 'Mahalingapura User'}
              </h2>
              <p className="text-[12px] text-zinc-400">Joined {new Date(user?.joinedAt || Date.now()).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
            {/* Phone Number */}
            <div className="bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1 block">Phone Number</label>
              <div className="text-[13px] font-semibold text-zinc-900 dark:text-white">+91 {user?.phone}</div>
            </div>

            {/* Email Address */}
            <div className="bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1 block">Email Address</label>
              <div className="text-[13px] font-semibold text-zinc-900 dark:text-white">{user?.email || 'Add email address...'}</div>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-zinc-100 dark:border-zinc-800 text-[12px]">
            <button
              onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
              className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl"
            >
              <span className="flex items-center gap-2 font-semibold text-zinc-700 dark:text-zinc-200">
                <Globe className="w-4 h-4 text-[#1B6B4F]" />
                Language
              </span>
              <span className="font-bold text-[#1B6B4F]">{language === 'en' ? 'Switch to ಕನ್ನಡ' : 'Switch to English'}</span>
            </button>
            <button
              onClick={toggleTheme}
              className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl"
            >
              <span className="flex items-center gap-2 font-semibold text-zinc-700 dark:text-zinc-200">
                {theme === 'dark' ? <Moon className="w-4 h-4 text-[#1B6B4F]" /> : <Sun className="w-4 h-4 text-[#1B6B4F]" />}
                Theme
              </span>
              <span className="font-bold text-[#1B6B4F]">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
          </div>

          <button
            onClick={logout}
            className="w-full py-3 mt-4 text-[13px] font-bold text-red-600 bg-red-50 dark:bg-red-950/30 rounded-xl hover:bg-red-100 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  // Food Tab
  if (activeTab === 'food') {
    return <FoodDeliveryPage />;
  }

  // Home Tab (default)
  return (
    <HomeScreen
      onSelectComingSoon={(mod) => setActiveComingSoonId(mod.id)}
      onSelectRestaurant={(r) => setActiveRestaurantId(r.id)}
    />
  );
};

/* =============================================================
   TOAST
   ============================================================= */
const ToastNotification: React.FC = () => {
  const { toastMessage } = useApp();
  
  if (!toastMessage) return null;

  return (
    <div className="fixed top-2 left-1/2 -translate-x-1/2 z-50 bg-zinc-900 text-white font-bold text-[11px] px-4 py-2 rounded-full shadow-xl flex items-center gap-2 animate-fadeIn">
      <Sparkles className="w-3.5 h-3.5 text-[#1B6B4F]" />
      {toastMessage}
    </div>
  );
};

/* =============================================================
   APP
   ============================================================= */
export function App() {
  return (
    <AppProvider>
      <AdminProvider>
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
          <ToastNotification />
          <Header />
          <MainContent />
          <BottomNav />
          <CartDrawer />
        </div>
      </AdminProvider>
    </AppProvider>
  );
}

export default App;
