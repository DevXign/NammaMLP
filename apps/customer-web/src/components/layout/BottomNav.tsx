import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, UtensilsCrossed, Tag, ShoppingBag, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, setActiveRestaurantId, setActiveComingSoonId } = useApp();

  const navItems = [
    { id: 'home', label: 'HOME', icon: Home },
    { id: 'food', label: 'FOOD DELIVERY', icon: UtensilsCrossed },
    { id: 'offers', label: 'OFFERS', icon: Tag },
    { id: 'orders', label: 'MY ORDERS', icon: ShoppingBag },
    { id: 'profile', label: 'PROFILE', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center justify-around py-2 px-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                if (setActiveRestaurantId) setActiveRestaurantId(null);
                if (setActiveComingSoonId) setActiveComingSoonId(null);
              }}
              className="flex flex-col items-center gap-0.5 py-0.5 px-1 min-w-[52px]"
            >
              <Icon
                className={`w-[18px] h-[18px] transition-colors ${
                  isActive
                    ? 'text-[#1B6B4F] dark:text-emerald-400'
                    : 'text-zinc-400 dark:text-zinc-500'
                }`}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span
                className={`text-[8px] font-bold tracking-wider leading-none transition-colors ${
                  isActive
                    ? 'text-[#1B6B4F] dark:text-emerald-400'
                    : 'text-zinc-400 dark:text-zinc-500'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <div className="w-4 h-0.5 rounded-full bg-[#1B6B4F] dark:bg-emerald-400 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
