import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

import { db } from '../../lib/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import {
  ChevronRight,
  MapPin,
  Heart,
  ShoppingBag,
  Tag,
  CreditCard,
  HelpCircle,
  Settings,
  LogOut,
  Gift,
  Building2,
  Bike,
  Globe,
  Moon,
  Sun,
  Bell,
  ShieldCheck,
  FileText,
  Clock,
  RefreshCw,
  Edit2,
  Plus,
  Trash2,
  ArrowLeft
} from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Data for Addresses (until Backend is ready)
const MOCK_ADDRESSES = [
  { id: '1', type: 'Home', address: 'Near City Central Park, Main Road', isDefault: true },
  { id: '2', type: 'Work', address: '2nd Floor, APMC Complex, Banahatti Circle', isDefault: false }
];

export const ProfileDashboard: React.FC = () => {
  const { user, logout, language, setLanguage, theme, toggleTheme, restaurants, setActiveTab, showNotificationToast } = useApp();
  const [liveOrders, setLiveOrders] = useState<any[]>([]);

  useEffect(() => {
    if (!user?.id || !db) return;

    const q = query(
      collection(db, 'orders'),
      where('customer.uid', '==', user.id),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched: any[] = [];
      snapshot.forEach(doc => {
        fetched.push({ id: doc.id, ...doc.data() });
      });
      setLiveOrders(fetched);
    }, (error) => {
      console.error("Error fetching live orders: ", error);
      // Fallback if index is missing
      if (error.message.includes('index')) {
         const fallbackQ = query(collection(db, 'orders'), where('customer.uid', '==', user.id));
         onSnapshot(fallbackQ, (snap) => {
           const fallbacks: any[] = [];
           snap.forEach(d => fallbacks.push({ id: d.id, ...d.data() }));
           fallbacks.sort((a,b) => {
             const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : Date.parse(a.createdAt);
             const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : Date.parse(b.createdAt);
             return timeB - timeA;
           });
           setLiveOrders(fallbacks);
         });
      }
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <div className="pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      
      {/* 1. Profile Header */}
      <div className="bg-[#1B6B4F] text-white pt-10 pb-16 px-5 relative overflow-hidden rounded-b-[40px] shadow-lg shadow-[#1B6B4F]/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('home')}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="w-16 h-16 rounded-full bg-white text-[#1B6B4F] font-black text-2xl flex items-center justify-center shadow-md border-2 border-white/20">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'M'}
            </div>
            <div>
              <h2 className="text-xl font-black">{user?.name || 'Mahalingapura User'}</h2>
              <p className="text-sm text-emerald-100 font-medium mt-0.5">+91 {user?.phone || '9380801462'}</p>
              <p className="text-[10px] text-emerald-200 mt-1 uppercase tracking-wider font-bold">
                Member since {new Date(user?.joinedAt || Date.now()).getFullYear()}
              </p>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors">
            <Edit2 className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      <div className="px-5 -mt-8 relative z-20 space-y-5">
        
        {/* 2. Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={ShoppingBag} label="Total Orders" value={liveOrders.length.toString()} color="bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" />
          <StatCard icon={Heart} label="Wishlist" value="5" color="bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400" />
          <StatCard icon={Tag} label="Saved Offers" value="3" color="bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" />
          <StatCard icon={Gift} label="Reward Points" value="150" color="bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" sub="Coming Soon" />
        </div>

        {/* 3. My Addresses */}
        <Section title="My Addresses" action="Add New" onActionClick={() => showNotificationToast('Add Address coming soon')}>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x">
            {MOCK_ADDRESSES.map((addr) => (
              <div key={addr.id} className="w-[260px] shrink-0 snap-center bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm relative group">
                {addr.isDefault && (
                  <span className="absolute top-4 right-4 text-[9px] font-black uppercase tracking-wider text-[#1B6B4F] bg-[#1B6B4F]/10 px-2 py-0.5 rounded-full">
                    Default
                  </span>
                )}
                <div className="flex items-center gap-2 mb-2 text-zinc-900 dark:text-white">
                  <MapPin className="w-4 h-4 text-[#1B6B4F]" />
                  <h4 className="font-bold text-sm">{addr.type}</h4>
                </div>
                <p className="text-xs text-zinc-500 line-clamp-2 pr-12">{addr.address}</p>
                <div className="flex gap-3 mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <button className="text-[11px] font-bold text-zinc-400 hover:text-[#1B6B4F] uppercase tracking-wider">Edit</button>
                  <button className="text-[11px] font-bold text-zinc-400 hover:text-rose-500 uppercase tracking-wider">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 4. Recent Orders */}
        <Section title="Recent Orders" action="View All" onActionClick={() => setActiveTab('orders')}>
          <div className="space-y-3">
            {liveOrders.map((order) => {
              const restaurant = restaurants.find(r => r.id === order.restaurantId);
              
              // Reorder Logic Assessment
              let reorderState: 'REORDER' | 'CUSTOMIZE' | 'UNAVAILABLE' = 'REORDER';
              if (!restaurant?.isOpen) {
                reorderState = 'UNAVAILABLE';
              } else {
                // Check if items still exist
                const allItemsExist = order.items.every((oi: any) => restaurant.menu.some((rm: any) => rm.id === oi.id));
                if (!allItemsExist) reorderState = 'CUSTOMIZE';
              }

              return (
                <div key={order.id} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <img src={restaurant?.logoImage} alt={restaurant?.name} className="w-12 h-12 rounded-xl object-cover bg-zinc-100" />
                      <div>
                        <h4 className="font-bold text-sm text-zinc-900 dark:text-white line-clamp-1">{restaurant?.name}</h4>
                        <p className="text-[11px] text-zinc-400 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {new Date(order.createdAt?.seconds ? order.createdAt.seconds * 1000 : order.createdAt || Date.now()).toLocaleDateString()} • ₹{order.totalAmount}
                        </p>
                        <p className="text-[10px] text-zinc-500 mt-1 line-clamp-1">
                          {order.items?.map((i: any) => `${i.quantity} x ${i.name}`).join(', ')}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-1">
                    <button className="flex-1 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Rate Order
                    </button>
                    {reorderState === 'REORDER' && (
                      <button className="flex-1 py-2.5 rounded-xl bg-[#1B6B4F]/10 text-[#1B6B4F] dark:text-emerald-400 text-xs font-bold flex items-center justify-center gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5" /> Reorder
                      </button>
                    )}
                    {reorderState === 'CUSTOMIZE' && (
                      <button className="flex-1 py-2.5 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-900/20 text-xs font-bold">
                        Customize
                      </button>
                    )}
                    {reorderState === 'UNAVAILABLE' && (
                      <button disabled className="flex-1 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-400 text-xs font-bold">
                        Currently Closed
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* 8. & 9. Settings & Support List */}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-2 shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
          <ListMenu icon={CreditCard} title="Payment Methods" subtitle="Manage UPI & Cards" />
          <ListMenu icon={Heart} title="Wishlist" subtitle="Your favorite spots" />
          <ListMenu icon={Tag} title="Saved Offers" subtitle="Coupons & Promos" />
          <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-2 mx-4" />
          
          <div onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')} className="cursor-pointer">
            <ListMenu icon={Globe} title="Language" subtitle={language === 'en' ? 'English' : 'ಕನ್ನಡ'} actionText="Change" />
          </div>
          <div onClick={toggleTheme} className="cursor-pointer">
            <ListMenu icon={theme === 'dark' ? Moon : Sun} title="Theme" subtitle={theme === 'dark' ? 'Dark Mode' : 'Light Mode'} actionText="Toggle" />
          </div>
          <ListMenu icon={Bell} title="Notifications" subtitle="Push & SMS alerts" />
          <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-2 mx-4" />

          <ListMenu icon={HelpCircle} title="Help & Support" subtitle="FAQs & Contact" />
          <ListMenu icon={ShieldCheck} title="Privacy Policy" />
          <ListMenu icon={FileText} title="Terms & Conditions" />
        </div>

        {/* 10. Partner With Us */}
        <div className="rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#1B6B4F] blur-[60px] rounded-full -mr-10 -mt-10" />
          <h3 className="text-lg font-black relative z-10">Own a Business?</h3>
          <p className="text-xs text-zinc-300 mt-1 mb-5 relative z-10 max-w-[200px]">
            Partner with NammaMLP and grow your reach in Mahalingapura.
          </p>
          <div className="flex flex-col gap-2 relative z-10">
            <button className="w-full bg-white text-zinc-900 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2">
              <Building2 className="w-4 h-4" /> List Your Business
            </button>
            <button className="w-full bg-white/10 text-white backdrop-blur-md py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border border-white/20">
              <Bike className="w-4 h-4" /> Become a Rider
            </button>
          </div>
        </div>

        {/* 11. Logout */}
        <button 
          onClick={logout}
          className="w-full py-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 text-rose-500 font-bold flex items-center justify-center gap-2 mt-4 active:scale-95 transition-transform"
        >
          <LogOut className="w-4 h-4" /> Logout from Account
        </button>

      </div>
    </div>
  );
};

// Sub-components for cleaner code
const StatCard = ({ icon: Icon, label, value, color, sub }: any) => (
  <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col items-start gap-3">
    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${color}`}>
      <Icon className="w-4 h-4" />
    </div>
    <div>
      <div className="flex items-end gap-2">
        <h3 className="text-xl font-black text-zinc-900 dark:text-white leading-none">{value}</h3>
        {sub && <span className="text-[9px] font-bold uppercase tracking-wider text-purple-500 mb-0.5">{sub}</span>}
      </div>
      <p className="text-[11px] font-semibold text-zinc-500 mt-1">{label}</p>
    </div>
  </div>
);

const Section = ({ title, action, onActionClick, children }: { title: string, action?: string, onActionClick?: () => void, children: React.ReactNode }) => (
  <div className="pt-2">
    <div className="flex justify-between items-center mb-3 px-1">
      <h3 className="font-black text-zinc-900 dark:text-white text-lg">{title}</h3>
      {action && <button onClick={onActionClick} className="text-xs font-bold text-[#1B6B4F] dark:text-emerald-400">{action}</button>}
    </div>
    {children}
  </div>
);

const ListMenu = ({ icon: Icon, title, subtitle, actionText }: any) => (
  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center border border-zinc-100 dark:border-zinc-800 group-hover:bg-white dark:group-hover:bg-zinc-800 transition-colors">
        <Icon className="w-5 h-5 text-zinc-500 group-hover:text-[#1B6B4F] dark:group-hover:text-emerald-400 transition-colors" />
      </div>
      <div>
        <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{title}</h4>
        {subtitle && <p className="text-[11px] text-zinc-400">{subtitle}</p>}
      </div>
    </div>
    <div className="flex items-center gap-2">
      {actionText && <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B6B4F] dark:text-emerald-400">{actionText}</span>}
      <ChevronRight className="w-4 h-4 text-zinc-300 dark:text-zinc-600 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors" />
    </div>
  </div>
);
