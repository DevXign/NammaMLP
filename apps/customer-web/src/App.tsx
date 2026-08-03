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
import { Footer } from './components/layout/Footer';

import { CartDrawer } from './components/cart/CartDrawer';
import { FoodCategories } from './components/food/FoodCategories';
import { FloatingCartBanner } from './components/cart/FloatingCartBanner';
import { SectionHeader } from './components/discovery/SectionHeader';
import { AdminPanel } from './components/admin/AdminPanel';
import { ProfileDashboard } from './components/profile/ProfileDashboard';
import { OrdersPage } from './components/orders/OrdersPage';
import { comingSoonModules } from './data/comingSoon';
import { Restaurant, ComingSoonModule, FoodMenuItem } from './types';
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
    restaurants,
    isRestaurantsLoading,
    setActiveTab,
    showNotificationToast,
  } = useApp();
  
  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const filteredRestaurants = restaurants.filter((r: Restaurant) => {
    const q = searchQuery.toLowerCase();
    const nameMatch = r.name.toLowerCase().includes(q) || r.kannadaName.includes(q) || r.cuisines.some((c: string) => c.toLowerCase().includes(q));
    if (!nameMatch) return false;
    if (filters.isVeg && !r.menu.some((m: FoodMenuItem) => m.isVeg)) return false;
    
    if (selectedCategory !== 'all') {
      const catMatches = r.categories?.includes(selectedCategory) || r.cuisines.some((c: string) => c.toLowerCase().includes(selectedCategory));
      // Remove this comment to enforce strict category matching
      // if (!catMatches) return false;
    }
    return true;
  });

  const featured = filteredRestaurants.filter(r => r.rating >= 4.5);
  const recommended = filteredRestaurants.slice(0, 4);
  const trending = [...filteredRestaurants].sort((a,b) => b.rating - a.rating).slice(0, 5);
  const offers = filteredRestaurants.filter(r => r.offerBadge);
  const recentlyAdded = [...filteredRestaurants].reverse().slice(0, 4);
  const nearby = filteredRestaurants.filter(r => parseFloat(r.distance) <= 2.0);

  return (
    <div className="pb-32 bg-zinc-50 dark:bg-zinc-950">
      {/* Food Delivery Header */}
      <div className="flex items-center px-4 py-3 bg-white dark:bg-zinc-900 sticky top-[60px] z-30 shadow-sm border-b border-zinc-100 dark:border-zinc-800">
        <button 
          onClick={() => setActiveTab('home')}
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors mr-1"
        >
          <ArrowLeft className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
        </button>
        <div className="flex items-center gap-2 flex-1">
           <span className="text-[18px]">🍽️</span>
           <h1 className="text-[16px] font-extrabold text-zinc-900 dark:text-white tracking-tight">
             {t('food')}
           </h1>
        </div>
      </div>

      <div className="mt-4">
        <HeroCarousel placement="Food Delivery" />
      </div>

      <FoodCategories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

      {isRestaurantsLoading ? (
        <div className="flex justify-center p-10"><div className="w-8 h-8 rounded-full border-4 border-zinc-200 border-t-[#1B6B4F] animate-spin" /></div>
      ) : (
        <div className="space-y-8 mt-6">
        {/* Featured Restaurants */}
        <section>
          <SectionHeader title="Featured Restaurants" icon={Sparkles} onViewAll={() => showNotificationToast('Viewing all Featured Restaurants')} />
          <div className="px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featured.map(r => (
              <RestaurantCard key={r.id} restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
            ))}
          </div>
        </section>

        {/* Recommended For You */}
        <section>
          <SectionHeader title="Recommended For You" icon={Heart} onViewAll={() => showNotificationToast('Viewing all Recommendations')} />
          <div className="flex gap-4 overflow-x-auto px-4 pb-4 no-scrollbar snap-x">
            {recommended.map(r => (
              <div key={r.id} className="w-[280px] shrink-0 snap-center">
                 <RestaurantCard restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
              </div>
            ))}
          </div>
        </section>

        {/* Trending Today */}
        <section>
          <SectionHeader title="Trending Today" icon={Flame} onViewAll={() => showNotificationToast('Viewing all Trending')} />
          <div className="flex gap-4 overflow-x-auto px-4 pb-4 no-scrollbar snap-x">
            {trending.map(r => (
              <div key={r.id} className="w-[280px] shrink-0 snap-center">
                 <RestaurantCard restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
              </div>
            ))}
          </div>
        </section>

        {/* Best Offers */}
        {offers.length > 0 && (
          <section>
            <SectionHeader title="Best Offers" icon={Tag} onViewAll={() => setActiveTab('offers')} />
            <div className="flex gap-4 overflow-x-auto px-4 pb-4 no-scrollbar snap-x">
              {offers.map(r => (
                <div key={r.id} className="w-[280px] shrink-0 snap-center">
                   <RestaurantCard restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recently Added */}
        <section>
          <SectionHeader title="Recently Added" icon={Zap} onViewAll={() => showNotificationToast('Viewing all Recently Added')} />
          <div className="flex gap-4 overflow-x-auto px-4 pb-4 no-scrollbar snap-x">
            {recentlyAdded.map(r => (
              <div key={r.id} className="w-[280px] shrink-0 snap-center">
                 <RestaurantCard restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
              </div>
            ))}
          </div>
        </section>

        {/* Nearby Restaurants */}
        <section>
          <SectionHeader title="Nearby Restaurants" icon={Globe} onViewAll={() => showNotificationToast('Viewing all Nearby')} />
          <div className="px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {nearby.map(r => (
              <RestaurantCard key={r.id} restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
            ))}
          </div>
        </section>
      </div>
      )}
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
  const { t, language, searchQuery, filters, restaurants, mediaLibrary } = useApp();

  return (
    <div className="bg-white dark:bg-black min-h-screen">
      {/* Hero Carousel */}
      <HeroCarousel compact={true} placement="General / All" />

      {/* Explore Services Grid (Tiny Icons) */}
      <ServicesGrid onSelectModule={onSelectComingSoon} />

      {/* Upcoming Services Bento Grid */}
      <div className="px-4 mt-6">
        <h3 className="text-[14px] font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 mb-3">
          <Sparkles className="w-4 h-4 text-[#1B6B4F]" />
          Coming Soon
        </h3>
        
        <div className="grid grid-cols-2 auto-rows-[130px] gap-3">
          {comingSoonModules.map((mod: ComingSoonModule, idx: number) => {
            // Determine grid span based on index for a bento-box layout
            let gridClass = 'col-span-1 row-span-1';
            if (idx === 0) gridClass = 'col-span-2 row-span-1 flex-row items-center'; // Top wide
            else if (idx === 1) gridClass = 'col-span-1 row-span-2 flex-col'; // Tall left
            else if (idx === 4) gridClass = 'col-span-2 row-span-1 flex-row items-center'; // Middle wide
            else gridClass = 'col-span-1 row-span-1 flex-col'; // Squares

            const isWide = gridClass.includes('col-span-2');
            const customBadgePos = mediaLibrary[mod.id]?.badgePosition || 'default';
            
            const renderBadge = (positionClass: string = '') => {
              if (customBadgePos === 'hidden') return null;
              return (
                <span className={`inline-block px-2.5 py-0.5 bg-black/40 backdrop-blur-md rounded border border-white/20 text-[8px] font-extrabold tracking-wider uppercase ${positionClass}`}>
                  Soon
                </span>
              );
            };

            return (
              <div 
                key={mod.id}
                onClick={() => onSelectComingSoon(mod)}
                className={`${gridClass} rounded-[28px] p-4 text-white bg-zinc-900 shadow-sm relative overflow-hidden cursor-pointer hover:shadow-md transition-all flex group`}
              >
                 {/* Background Image */}
                 <img 
                   src={mediaLibrary[mod.id]?.url || `/images/services/${mod.id}.png`} 
                   alt={mediaLibrary[mod.id]?.titleEn || mod.title.en} 
                   className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                 />
                 {/* Gradient Overlay for Text Readability */}
                 <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10`} />
                 
                 {customBadgePos !== 'default' && customBadgePos !== 'hidden' && (
                   <div className="absolute inset-0 p-4 pointer-events-none">
                     {customBadgePos === 'top-left' && renderBadge('absolute top-4 left-4')}
                     {customBadgePos === 'top-right' && renderBadge('absolute top-4 right-4')}
                     {customBadgePos === 'bottom-left' && renderBadge('absolute bottom-4 left-4')}
                     {customBadgePos === 'bottom-right' && renderBadge('absolute bottom-4 right-4')}
                   </div>
                 )}

                 <div className={`relative z-10 flex w-full ${isWide ? 'justify-between items-center' : 'flex-col justify-between h-full'}`}>
                   
                   {customBadgePos === 'default' && !isWide && (
                     <div className="mb-2">
                       {renderBadge()}
                     </div>
                   )}

                   <div className={isWide ? 'flex-1 pr-2 mt-auto' : 'mt-auto'}>
                     <h4 className={`${isWide ? 'text-xl' : 'text-lg'} font-black leading-tight drop-shadow-md text-white`}>
                       {mediaLibrary[mod.id]?.titleEn !== undefined ? mediaLibrary[mod.id].titleEn : mod.title.en}
                     </h4>
                     <p className={`text-[10px] text-white/90 font-medium mt-1 leading-snug drop-shadow-md line-clamp-2`}>
                       {mediaLibrary[mod.id]?.subtitleEn !== undefined ? mediaLibrary[mod.id].subtitleEn : mod.subtitle.en}
                     </p>
                   </div>

                   {customBadgePos === 'default' && isWide && (
                     <div className="shrink-0 pl-2">
                       {renderBadge()}
                     </div>
                   )}

                 </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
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
    restaurants,
  } = useApp();
  const currentRestaurant = restaurants.find((r: Restaurant) => r.id === activeRestaurantId);
  const selectedComingSoonModule = comingSoonModules.find((m: ComingSoonModule) => m.id === activeComingSoonId);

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
        <div className="flex items-center gap-2 mb-2">
           <button 
             onClick={() => setActiveTab('home')}
             className="w-10 h-10 rounded-full bg-white dark:bg-zinc-800 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-700 shadow-sm transition-colors shrink-0"
           >
             <ArrowLeft className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
           </button>
           <div className="bg-[#1B6B4F] rounded-2xl p-4 text-white flex-1 flex items-center gap-3">
             <Tag className="w-6 h-6" />
             <div>
               <h1 className="text-[15px] font-extrabold leading-tight">{t('specialOffers')}</h1>
               <p className="text-[10px] mt-0.5 text-white/80">Exclusive town discounts</p>
             </div>
           </div>
        </div>
        {restaurants.map((r: Restaurant) => (
          <RestaurantCard key={r.id} restaurant={r} onSelect={(rest) => setActiveRestaurantId(rest.id)} />
        ))}
      </div>
    );
  }

  // Orders Tab
  if (activeTab === 'orders') {
    return <OrdersPage />;
  }

  // Profile Tab
  if (activeTab === 'profile') {
    return <ProfileDashboard />;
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
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors relative">
          <ToastNotification />
          <Header />
          <MainContent />
          <BottomNav />
          <FloatingCartBanner />
          <CartDrawer />
        </div>
      </AdminProvider>
    </AppProvider>
  );
}

export default App;
