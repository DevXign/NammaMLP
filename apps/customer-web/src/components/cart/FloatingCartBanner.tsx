import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingCartBanner: React.FC = () => {
  const { cart, setIsCartOpen, t } = useApp();

  if (cart.length === 0) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.foodItem.price * item.quantity), 0);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-[72px] left-0 right-0 px-4 z-40"
      >
        <button
          onClick={() => setIsCartOpen(true)}
          className="w-full bg-[#1B6B4F] text-white rounded-2xl p-4 shadow-lg flex items-center justify-between"
        >
          <div className="flex flex-col items-start">
            <span className="text-[12px] font-medium text-emerald-100">
              {totalItems} {totalItems === 1 ? 'ITEM' : 'ITEMS'}
            </span>
            <span className="text-[16px] font-bold">
              ₹{totalPrice}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-bold tracking-wide">View Cart</span>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <ChevronRight className="w-4 h-4 text-white" />
            </div>
          </div>
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
