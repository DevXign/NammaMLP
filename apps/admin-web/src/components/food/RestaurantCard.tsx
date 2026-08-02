import React from 'react';
import { Restaurant } from '../../types';
import { useApp } from '../../context/AppContext';
import { Star, Clock, MapPin, Heart, Zap, Tag } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onSelect: (restaurant: Restaurant) => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onSelect }) => {
  const { language, favorites, toggleFavorite, t } = useApp();
  const isFav = favorites.includes(restaurant.id);
  const offerText = restaurant.offerBadge
    ? restaurant.offerBadge[language] || restaurant.offerBadge['en']
    : null;
  const name = language === 'kn' ? restaurant.kannadaName : restaurant.name;

  return (
    <div
      onClick={() => onSelect(restaurant)}
      className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      {/* Banner Image */}
      <div className="relative h-[150px] w-full bg-zinc-100 dark:bg-zinc-800">
        <img
          src={restaurant.bannerImage}
          alt={name}
          className="w-full h-full object-cover"
        />

        {/* Rating */}
        <div className="absolute top-2.5 left-2.5 bg-[#1B6B4F] text-white font-extrabold text-[11px] px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="w-2.5 h-2.5 fill-amber-300 text-amber-300" />
          {restaurant.rating.toFixed(1)}
        </div>

        {/* Favorite */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(restaurant.id); }}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm flex items-center justify-center"
        >
          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-zinc-500 dark:text-zinc-400'}`} />
        </button>

        {/* Offer Badge */}
        {offerText && (
          <div className="absolute bottom-0 left-0 right-0 bg-[#1B6B4F] py-1 px-3 flex items-center gap-1.5">
            <Tag className="w-3 h-3 text-white" />
            <span className="text-white font-bold text-[10px] uppercase tracking-wide">{offerText}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="text-[13px] font-bold text-zinc-900 dark:text-white leading-tight">{name}</h3>
        <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5 truncate">
          {restaurant.cuisines.join(' • ')}
        </p>
        <div className="flex items-center gap-3 mt-2 text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#1B6B4F] dark:text-emerald-500" />
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">{restaurant.deliveryTime}</span>
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {restaurant.distance}
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          <span>₹{restaurant.priceForTwo} {t('priceForTwo')}</span>
        </div>

        {/* Free delivery chip */}
        {restaurant.hasFreeDelivery && (
          <div className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-[#1B6B4F] dark:text-emerald-500 bg-[#EDF7F3] dark:bg-emerald-900/20 px-2 py-0.5 rounded-full">
            <Zap className="w-2.5 h-2.5" />
            FREE DELIVERY
          </div>
        )}
      </div>
    </div>
  );
};
