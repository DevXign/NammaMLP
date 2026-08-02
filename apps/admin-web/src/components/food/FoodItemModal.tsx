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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden max-w-md w-full border border-slate-100 dark:border-slate-800 shadow-2xl relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-900/60 text-white backdrop-blur-md hover:bg-slate-900 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Item Image Header */}
        <div className="relative h-52 w-full bg-slate-100 dark:bg-slate-800">
          <img src={item.image} alt={itemName} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
                item.isVeg
                  ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40'
                  : 'bg-rose-950/80 text-rose-400 border-rose-500/40'
              }`}
            >
              {item.isVeg ? 'VEG' : 'NON-VEG'}
            </span>
            {item.rating && (
              <div className="flex items-center gap-1 bg-amber-500 text-white text-xs font-extrabold px-2 py-0.5 rounded-lg shadow-xs">
                <Star className="w-3 h-3 fill-current text-white" />
                <span>{item.rating} ({item.votesCount})</span>
              </div>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {itemName}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {itemDesc}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Price</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-[#1B6B4F] dark:text-emerald-400">
                  ₹{item.price}
                </span>
                {item.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    ₹{item.originalPrice}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-xl bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-xs shadow-xs"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-extrabold text-slate-800 dark:text-white w-4 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-xl bg-[#1B6B4F] text-white flex items-center justify-center font-bold text-xs shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleAdd}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#1B6B4F] to-teal-600 hover:from-[#2A8563] hover:to-teal-500 text-white font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-[#1B6B4F]/30 flex items-center justify-center gap-2 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t('addToCart')} • ₹{item.price * quantity}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
