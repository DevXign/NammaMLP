import React, { useState } from 'react';
import { FoodCategoriesManager } from './FoodCategoriesManager';
import { LayoutGrid, UtensilsCrossed, ShoppingCart, Pill } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AllCategoriesManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState('food');

  const tabs = [
    { id: 'food', label: 'Food Section', icon: UtensilsCrossed, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
    { id: 'quickmart', label: 'Quickmart Section', icon: ShoppingCart, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { id: 'medicine', label: 'Medicine Section', icon: Pill, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1B6B4F] to-[#124d38] rounded-3xl p-6 text-white shadow-xl flex items-center gap-4">
        <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
          <LayoutGrid className="w-6 h-6 text-emerald-100" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-white">All Categories Management</h1>
          <p className="text-xs text-emerald-100/70 mt-1 font-medium">
            Manage carousel categories across different platform modules
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all whitespace-nowrap ${
                isActive 
                  ? `${tab.bg} ${tab.color} shadow-sm border border-transparent` 
                  : 'bg-white dark:bg-zinc-900 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="pt-2">
        <AnimatePresence mode="wait">
          {activeTab === 'food' && (
            <motion.div
              key="food"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <FoodCategoriesManager hideHeader />
            </motion.div>
          )}

          {activeTab === 'quickmart' && (
            <motion.div
              key="quickmart"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-12 text-center border border-zinc-200 dark:border-zinc-800"
            >
              <ShoppingCart className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Quickmart Categories</h3>
              <p className="text-zinc-500 text-sm mt-2 max-w-sm mx-auto">
                Quickmart category management interface will be implemented here. Similar to food, you'll be able to manage grocery and convenience items.
              </p>
            </motion.div>
          )}

          {activeTab === 'medicine' && (
            <motion.div
              key="medicine"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-12 text-center border border-zinc-200 dark:border-zinc-800"
            >
              <Pill className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Medicine Categories</h3>
              <p className="text-zinc-500 text-sm mt-2 max-w-sm mx-auto">
                Medicine category management interface will be implemented here. Manage pharmacy items and essentials.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
