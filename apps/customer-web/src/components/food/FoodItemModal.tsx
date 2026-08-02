import React, { useState } from 'react';
import { FoodMenuItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { X, Plus, Minus, Star, ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface FoodItemModalProps {
  item: FoodMenuItem;
  restaurantId: string;
  restaurantName: string;
  onClose: () => void;
}

export const FoodItemModal: React.FC<FoodItemModalProps> = ({
  item,
  restaurantId,
  restaurantName,
  onClose,
}) => {
  const { language, addToCart, t } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selectedAddon, setSelectedAddon] = useState<string>('Standard');

  const itemName = item.name[language] || item.name['en'];
  const itemDesc = item.description[language] || item.description['en'];

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(item, restaurantId, restaurantName);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex flex-col justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Bottom Sheet */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative bg-white dark:bg-zinc-900 w-full max-h-[90vh] overflow-y-auto rounded-t-3xl shadow-2xl flex flex-col mx-auto max-w-2xl"
      >
        {/* Drag Handle & Close Button */}
        <div className="absolute top-0 left-0 right-0 z-20 flex justify-between p-4 pointer-events-none">
          <div className="w-12 h-1.5 bg-white/50 backdrop-blur-md rounded-full mx-auto" />
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/50 text-white backdrop-blur-md flex items-center justify-center hover:bg-black/70 transition-colors pointer-events-auto"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Item Image Header */}
        <div className="relative w-full h-[300px] shrink-0 bg-zinc-100 dark:bg-zinc-800">
          <img src={item.image} alt={itemName} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
            <span
              className={`px-3 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-widest border ${
                item.isVeg
                  ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40'
                  : 'bg-rose-950/80 text-rose-400 border-rose-500/40'
              }`}
            >
              {item.isVeg ? 'VEG' : 'NON-VEG'}
            </span>
            {item.rating && (
              <div className="flex items-center gap-1.5 bg-amber-500 text-white text-[13px] font-extrabold px-3 py-1 rounded-lg shadow-sm">
                <Star className="w-4 h-4 fill-current text-white" />
                <span>{item.rating} ({item.votesCount})</span>
              </div>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 pb-28 flex-1">
          <div className="mb-6">
            <h3 className="text-[22px] font-extrabold text-zinc-900 dark:text-white leading-tight">
              {itemName}
            </h3>
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
              {itemDesc}
            </p>
          </div>
          
          {/* Mock Ingredients or Customizations could go here */}
          <div className="mb-6 space-y-3">
            <h4 className="text-[14px] font-bold text-zinc-900 dark:text-white">Customize</h4>
            <div className="flex flex-col gap-2">
              <label className="flex items-center justify-between p-3 rounded-xl border border-[#1B6B4F] bg-[#EDF7F3] dark:bg-[#1B6B4F]/10 dark:border-[#1B6B4F]/50">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-4 border-[#1B6B4F] bg-white flex shrink-0" />
                  <span className="text-[14px] font-bold text-zinc-900 dark:text-white">Standard Serving</span>
                </div>
                <span className="text-[14px] font-bold text-zinc-900 dark:text-white">Free</span>
              </label>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Actions */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
            
            {/* Price & Quantity Selector */}
            <div className="flex-1">
               <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[20px] font-extrabold text-zinc-900 dark:text-white">
                    ₹{item.price}
                  </span>
                  {item.originalPrice && (
                    <span className="text-[13px] text-zinc-400 line-through">
                      ₹{item.originalPrice}
                    </span>
                  )}
               </div>
               <div className="flex items-center gap-4 bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl w-fit">
                 <button
                   onClick={() => setQuantity(Math.max(1, quantity - 1))}
                   className="w-8 h-8 rounded-xl bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 flex items-center justify-center font-bold shadow-sm"
                 >
                   <Minus className="w-4 h-4" />
                 </button>
                 <span className="text-[16px] font-extrabold text-zinc-900 dark:text-white w-6 text-center">
                   {quantity}
                 </span>
                 <button
                   onClick={() => setQuantity(quantity + 1)}
                   className="w-8 h-8 rounded-xl bg-[#1B6B4F] text-white flex items-center justify-center font-bold shadow-sm"
                 >
                   <Plus className="w-4 h-4" />
                 </button>
               </div>
            </div>

            {/* Add to Cart CTA */}
            <button
              onClick={handleAdd}
              className="flex-1 py-4 px-6 rounded-2xl bg-[#1B6B4F] hover:bg-[#2A8563] text-white font-extrabold text-[15px] shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>{t('addToCart')}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
              <span>₹{item.price * quantity}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
