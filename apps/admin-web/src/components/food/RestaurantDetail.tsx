import React, { useState } from 'react';
import { Restaurant, FoodMenuItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { FoodItemModal } from './FoodItemModal';
import { ArrowLeft, Star, Clock, MapPin, Heart, Share2, Plus, Minus, ShieldCheck } from 'lucide-react';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  onBack: () => void;
}

export const RestaurantDetail: React.FC<RestaurantDetailProps> = ({ restaurant, onBack }) => {
  const { language, favorites, toggleFavorite, addToCart, removeFromCart, cart, cartTotal, cartCount, setIsCartOpen, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItemForModal, setActiveItemForModal] = useState<FoodMenuItem | null>(null);

  const isFav = favorites.includes(restaurant.id);
  const name = language === 'kn' ? restaurant.kannadaName : restaurant.name;
  const tagline = restaurant.tagline[language] || restaurant.tagline['en'];
  const categories = ['All', ...restaurant.categories];

  const filteredMenu = restaurant.menu.filter(item =>
    selectedCategory === 'All' || item.category === selectedCategory
  );

  const offerText = restaurant.offerBadge
    ? restaurant.offerBadge[language] || restaurant.offerBadge['en']
    : null;

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pb-28">
      {/* Hero Banner */}
      <div className="relative h-[200px] md:h-[300px] lg:h-[400px] w-full bg-zinc-200 dark:bg-zinc-800">
        <img src={restaurant.bannerImage} alt={name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Back & Actions */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center">
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleFavorite(restaurant.id)}
              className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center"
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Restaurant Info Card */}
      <div className="px-4 -mt-8 relative z-10">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-lg border border-zinc-100 dark:border-zinc-800">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="text-[15px] font-extrabold text-zinc-900 dark:text-white">{name}</h1>
                {restaurant.isVerified && <ShieldCheck className="w-4 h-4 text-[#1B6B4F] shrink-0" />}
              </div>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5 leading-tight">{tagline}</p>
            </div>
            <div className="flex items-center gap-1 bg-[#1B6B4F] text-white font-extrabold text-[11px] px-2.5 py-1.5 rounded-xl shrink-0">
              <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
              {restaurant.rating}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-3 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#1B6B4F]" />
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">{restaurant.deliveryTime}</span>
            </span>
            <span className="w-1 h-1 rounded-full bg-zinc-300" />
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {restaurant.distance}
            </span>
            <span className="w-1 h-1 rounded-full bg-zinc-300" />
            <span>₹{restaurant.priceForTwo} {t('priceForTwo')}</span>
          </div>
        </div>
      </div>

      {/* Special Offers */}
      {offerText && (
        <div className="px-4 mt-4">
          <h3 className="text-[13px] font-bold text-zinc-900 dark:text-white mb-2">Special Offers</h3>
          <div className="bg-[#EDF7F3] dark:bg-emerald-950/20 border border-[#1B6B4F]/20 dark:border-[#1B6B4F]/30 rounded-xl p-3 flex items-center gap-3">
            <span className="text-xl">🏷️</span>
            <div>
              <p className="text-[12px] font-bold text-[#1B6B4F] dark:text-emerald-400">{offerText}</p>
              <p className="text-[10px] text-[#1B6B4F]/80 dark:text-emerald-500/60 mt-0.5">Applied automatically at checkout</p>
            </div>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="mt-4 px-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition-all border ${
                selectedCategory === cat
                  ? 'bg-[#1B6B4F] text-white border-[#1B6B4F]'
                  : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 mt-3">
        <h3 className="text-[13px] font-bold text-zinc-900 dark:text-white mb-3">
          {selectedCategory === 'All' ? 'Best Sellers' : selectedCategory}
        </h3>

        <div className="space-y-0 md:space-y-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4 divide-y md:divide-y-0 divide-zinc-100 dark:divide-zinc-800">
          {filteredMenu.map(item => {
            const itemName = item.name[language] || item.name['en'];
            const itemDesc = item.description[language] || item.description['en'];
            const cartItem = cart.find(ci => ci.foodItem.id === item.id);

            return (
              <div key={item.id} className="flex items-start gap-3 py-3.5 md:p-4 md:bg-white md:dark:bg-zinc-900 md:rounded-2xl md:shadow-sm md:border md:border-zinc-100 md:dark:border-zinc-800">
                {/* Info */}
                <div className="flex-1 min-w-0">
                  {/* Veg/Non-veg dot */}
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`w-3.5 h-3.5 rounded-sm border-2 flex items-center justify-center shrink-0 ${
                      item.isVeg ? 'border-[#1B6B4F]' : 'border-rose-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-[#1B6B4F]' : 'bg-rose-600'}`} />
                    </span>
                    {item.isBestSeller && (
                      <span className="text-[8px] font-extrabold uppercase text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 px-1.5 py-px rounded">
                        Bestseller
                      </span>
                    )}
                  </div>

                  <h4 className="text-[13px] font-bold text-zinc-900 dark:text-white leading-tight">{itemName}</h4>

                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-[13px] font-extrabold text-zinc-900 dark:text-white">₹{item.price}</span>
                    {item.originalPrice && (
                      <span className="text-[11px] text-zinc-400 line-through">₹{item.originalPrice}</span>
                    )}
                  </div>

                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1 line-clamp-2 leading-relaxed">{itemDesc}</p>
                </div>

                {/* Image + ADD button */}
                <div className="relative w-[90px] h-[90px] shrink-0 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <img
                    src={item.image}
                    alt={itemName}
                    className="w-full h-full object-cover"
                  />

                  {cartItem && cartItem.quantity > 0 ? (
                    <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 bg-[#1B6B4F] text-white rounded-lg flex items-center shadow-lg">
                      <button
                        onClick={(e) => { e.stopPropagation(); removeFromCart(item.id); }}
                        className="w-6 h-7 flex items-center justify-center text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[12px] font-extrabold px-1">{cartItem.quantity}</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); addToCart(item, restaurant.id, restaurant.name); }}
                        className="w-6 h-7 flex items-center justify-center text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => { e.stopPropagation(); addToCart(item, restaurant.id, restaurant.name); }}
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 bg-white dark:bg-zinc-800 text-[#1B6B4F] font-extrabold text-[11px] px-5 py-1 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-700 hover:bg-[#EDF7F3] transition-colors"
                    >
                      ADD
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-14 left-0 right-0 px-4 z-30">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3.5 px-5 rounded-xl bg-[#1B6B4F] text-white flex items-center justify-between shadow-xl"
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white text-[#1B6B4F] text-[9px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
              <span className="text-[12px] font-bold">{cartCount} item{cartCount > 1 ? 's' : ''} added</span>
            </div>
            <div className="flex items-center gap-1 text-[13px] font-extrabold">
              View Cart →
            </div>
          </button>
        </div>
      )}

      {activeItemForModal && (
        <FoodItemModal
          item={activeItemForModal}
          restaurantId={restaurant.id}
          restaurantName={restaurant.name}
          onClose={() => setActiveItemForModal(null)}
        />
      )}
    </div>
  );
};
