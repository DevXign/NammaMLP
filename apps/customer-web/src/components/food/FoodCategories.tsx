import React from 'react';
import { useApp } from '../../context/AppContext';

import { db } from '../../lib/firebase';
import { collection, onSnapshot } from 'firebase/firestore';
interface FoodCategoriesProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export const FoodCategories: React.FC<FoodCategoriesProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const { language, setActiveTab } = useApp();
  const [categories, setCategories] = React.useState<any[]>([]);

  React.useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'food_categories'), (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      const activeCats = fetched.filter(cat => cat.isActive);
      activeCats.sort((a, b) => a.sortOrder - b.sortOrder);
      setCategories(activeCats);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="py-1">
      <div className="flex gap-4 overflow-x-auto px-4 pt-3 pb-4 no-scrollbar snap-x">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                if (cat.actionType === 'tab' && cat.actionTarget) {
                  setActiveTab(cat.actionTarget);
                } else if (cat.actionType === 'url' && cat.actionTarget) {
                  window.open(cat.actionTarget, '_blank');
                } else {
                  onSelectCategory(cat.id);
                }
              }}
              className="flex flex-col items-center gap-2 snap-center shrink-0 group transition-transform hover:scale-105 relative"
            >
              {cat.badgeText && (
                <span className="absolute -top-1 right-0 bg-rose-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded-full z-10 whitespace-nowrap shadow-sm border border-rose-600">
                  {cat.badgeText}
                </span>
              )}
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
