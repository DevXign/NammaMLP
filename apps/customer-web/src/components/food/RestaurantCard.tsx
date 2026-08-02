import React from 'react';
import { Restaurant } from '../../types';
import { useApp } from '../../context/AppContext';
import { Star, Clock, Navigation } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onSelect: (restaurant: Restaurant) => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onSelect }) => {
  const { language } = useApp();
  const offerText = restaurant.offerBadge
    ? restaurant.offerBadge[language] || restaurant.offerBadge['en']
    : null;
  const name = language === 'kn' ? restaurant.kannadaName : restaurant.name;

  return (
    <div
      onClick={() => onSelect(restaurant)}
      className="bg-white dark:bg-zinc-900 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col relative"
    >
      {/* Banner Image Section */}
      <div className="relative h-[200px] w-full rounded-t-[32px] overflow-hidden">
        <img
          loading="lazy"
          src={restaurant.bannerImage}
          alt={name}
          className="w-full h-full object-cover"
        />

        {/* Offer Badge Top Left */}
        {offerText && (
          <div className="absolute top-0 left-0 bg-[#F59E0B] text-white px-3 py-1 text-[10px] font-bold rounded-br-[16px] shadow-sm z-10">
            {offerText}
          </div>
        )}
      </div>

      {/* Overlapping Logo */}
      <div className="absolute top-[150px] left-5 z-20">
        <div className="w-[100px] h-[100px] rounded-full border-[6px] border-white dark:border-zinc-900 bg-white dark:bg-zinc-800 shadow-lg overflow-hidden flex items-center justify-center">
          <img 
            loading="lazy"
            src={restaurant.logoImage || restaurant.bannerImage} 
            alt={`${name} logo`} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Info Section */}
      <div className="pt-[64px] pb-5 px-5 bg-white dark:bg-zinc-900 rounded-b-[32px]">
        {/* Title and Rating Row */}
        <div className="flex items-center justify-between mb-0.5">
          <h3 className="text-[17px] font-bold text-zinc-900 dark:text-white truncate pr-2">
            {name}
          </h3>
          <div className="bg-[#10B981] text-white font-bold text-[11px] px-1.5 py-0.5 rounded flex items-center gap-0.5 shrink-0">
            {restaurant.rating.toFixed(1)}
            <Star className="w-3 h-3 fill-white text-white" />
          </div>
        </div>

        {/* Cuisines */}
        <p className="text-[12px] text-zinc-500 dark:text-zinc-400 truncate mb-3">
          {restaurant.cuisines.join(', ')}
        </p>

        {/* Time and Distance */}
        <div className="flex items-center gap-3 text-[12px] text-zinc-600 dark:text-zinc-400 font-medium">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-zinc-400" strokeWidth={2.5} />
            {restaurant.deliveryTime}
          </span>
          <span className="text-zinc-300 dark:text-zinc-600 text-[10px]">●</span>
          <span className="flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-zinc-400 rotate-45 transform origin-center -mt-0.5" strokeWidth={2.5} />
            {restaurant.distance}
          </span>
        </div>
      </div>
    </div>
  );
};
