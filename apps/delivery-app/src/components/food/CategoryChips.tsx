import React from 'react';
import { useApp } from '../../context/AppContext';

export const CategoryChips: React.FC = () => {
  const { filters, setFilters, language } = useApp();

  const chips = [
    { key: 'isVeg', labelEn: 'Veg Only', labelKn: 'ಸಸ್ಯಾಹಾರಿ', emoji: '🟢' },
    { key: 'isNonVeg', labelEn: 'Non-Veg', labelKn: 'ಮಾಂಸಾಹಾರಿ', emoji: '🔴' },
    { key: 'fastDelivery', labelEn: 'Fast Delivery', labelKn: 'ವೇಗ', emoji: '⚡' },
    { key: 'hasOffers', labelEn: 'Offers', labelKn: 'ಕೊಡುಗೆ', emoji: '🏷️' },
    { key: 'under199', labelEn: 'Under ₹199', labelKn: '₹199 ಕೆಳಗೆ', emoji: '💰' },
    { key: 'topRated', labelEn: 'Top Rated', labelKn: 'ಉನ್ನತ', emoji: '⭐' },
    { key: 'openNow', labelEn: 'Open Now', labelKn: 'ತೆರೆದಿದೆ', emoji: '🕐' },
    { key: 'nearMe', labelEn: 'Near Me', labelKn: 'ಹತ್ತಿರ', emoji: '📍' },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
      {chips.map(chip => {
        const isActive = filters[chip.key as keyof typeof filters];
        const label = language === 'kn' ? chip.labelKn : chip.labelEn;
        return (
          <button
            key={chip.key}
            onClick={() =>
              setFilters(prev => ({ ...prev, [chip.key]: !prev[chip.key as keyof typeof filters] }))
            }
            className={`shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
              isActive
                ? 'bg-[#1B6B4F] text-white border-[#1B6B4F]'
                : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-[#1B6B4F] hover:text-[#1B6B4F]'
            }`}
          >
            <span className="text-[10px]">{chip.emoji}</span>
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};
