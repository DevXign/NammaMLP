import React from 'react';
import { useApp } from '../../context/AppContext';

export const FOOD_CATEGORIES = [
  { id: 'all', emoji: '🍽', labelEn: 'All', labelKn: 'ಎಲ್ಲಾ' },
  { id: 'cakes', emoji: '🍰', labelEn: 'Cakes', labelKn: 'ಕೇಕ್ಗಳು' },
  { id: 'waffles', emoji: '🧇', labelEn: 'Waffles', labelKn: 'ವಾಫಲ್ಸ್' },
  { id: 'momos', emoji: '🥟', labelEn: 'Momos', labelKn: 'ಮೊಮೊಸ್' },
  { id: 'pizza', emoji: '🍕', labelEn: 'Pizza', labelKn: 'ಪಿಜ್ಜಾ' },
  { id: 'burgers', emoji: '🍔', labelEn: 'Burgers', labelKn: 'ಬರ್ಗರ್ಸ್' },
  { id: 'drinks', emoji: '🍹', labelEn: 'Drinks', labelKn: 'ಪಾನೀಯಗಳು' },
  { id: 'icecream', emoji: '🍦', labelEn: 'Ice Cream', labelKn: 'ಐಸ್ ಕ್ರೀಮ್' },
  { id: 'snacks', emoji: '🍟', labelEn: 'Snacks', labelKn: 'ಸ್ನ್ಯಾಕ್ಸ್' },
  { id: 'coffee', emoji: '☕', labelEn: 'Coffee', labelKn: 'ಕಾಫಿ' },
];

interface FoodCategoriesProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export const FoodCategories: React.FC<FoodCategoriesProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const { language } = useApp();

  return (
    <div className="py-3">
      <div className="flex gap-4 overflow-x-auto px-4 pb-2 no-scrollbar snap-x">
        {FOOD_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="flex flex-col items-center gap-2 snap-center shrink-0 group transition-transform hover:scale-105"
            >
              <div
                className={`w-[60px] h-[60px] rounded-full overflow-hidden flex items-center justify-center text-3xl shadow-sm transition-all duration-300 ${
                  isActive
                    ? 'bg-[#1B6B4F] shadow-md shadow-[#1B6B4F]/30 scale-105'
                    : 'bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                }`}
              >
                {cat.emoji}
              </div>
              <span
                className={`text-[12px] font-bold tracking-tight transition-colors ${
                  isActive
                    ? 'text-[#1B6B4F] dark:text-emerald-400'
                    : 'text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white'
                }`}
              >
                {language === 'kn' ? cat.labelKn : cat.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
