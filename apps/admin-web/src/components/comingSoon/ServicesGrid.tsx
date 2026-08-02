import React from 'react';
import { useApp } from '../../context/AppContext';
import { ComingSoonModule } from '../../types';
import { comingSoonModules } from '../../data/comingSoon';
import {
  UtensilsCrossed,
  ShoppingBag,
  Pill,
  KeyRound,
  Wrench,
  Tag,
  Briefcase,
  CalendarDays,
} from 'lucide-react';

interface ServicesGridProps {
  onSelectModule: (module: ComingSoonModule) => void;
}

const serviceConfig: {
  id: string;
  icon: React.ElementType;
  isActive?: boolean;
  labelEn: string;
  labelKn: string;
}[] = [
  { id: 'food', icon: UtensilsCrossed, isActive: true, labelEn: 'Food', labelKn: 'ಆಹಾರ' },
  { id: 'quickmart', icon: ShoppingBag, labelEn: 'Mart', labelKn: 'ಮಾರ್ಟ್' },
  { id: 'medicine', icon: Pill, labelEn: 'Medicine', labelKn: 'ಔಷಧಿ' },
  { id: 'rentals', icon: KeyRound, labelEn: 'Rentals', labelKn: 'ಬಾಡಿಗೆ' },
  { id: 'jobs', icon: Briefcase, labelEn: 'Jobs', labelKn: 'ಉದ್ಯೋಗ' },
  { id: 'services', icon: Wrench, labelEn: 'Services', labelKn: 'ಸೇವೆ' },
  { id: 'events', icon: CalendarDays, labelEn: 'Events', labelKn: 'ಕಾರ್ಯಕ್ರಮ' },
  { id: 'buy_sell', icon: Tag, labelEn: 'Sell', labelKn: 'ಮಾರಾಟ' },
];

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectModule }) => {
  const { language, setActiveTab } = useApp();

  const handleClick = (svc: typeof serviceConfig[0]) => {
    if (svc.id === 'food') {
      setActiveTab('food');
      return;
    }
    const mod = comingSoonModules.find(m => m.id === svc.id);
    if (mod) onSelectModule(mod);
  };

  return (
    <div className="px-4 mb-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[14px] font-bold text-zinc-900 dark:text-white">
          {language === 'kn' ? 'ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ' : 'Explore Services'}
        </h3>
        <button className="text-[11px] font-semibold text-[#1B6B4F] dark:text-emerald-400">
          View All
        </button>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-8 md:flex md:justify-center md:gap-8 gap-y-5 gap-x-4">
        {serviceConfig.map(svc => {
          const Icon = svc.icon;
          const isActive = !!svc.isActive;
          return (
            <button
              key={svc.id}
              onClick={() => handleClick(svc)}
              className="flex flex-col items-center gap-1.5 group"
            >
              <div
                className={`w-[50px] h-[50px] rounded-2xl flex items-center justify-center transition-all group-hover:scale-105 group-hover:bg-[#1B6B4F] group-hover:shadow-md relative bg-zinc-100 dark:bg-zinc-800`}
              >
                <Icon
                  className={`w-[22px] h-[22px] text-zinc-400 dark:text-zinc-500 group-hover:text-white transition-colors`}
                  strokeWidth={1.8}
                />
                {/* SOON badge for coming-soon services */}
                {!isActive && (
                  <span className="absolute -top-1.5 -right-1.5 bg-zinc-500 text-white text-[5px] font-extrabold px-1 py-[1px] rounded-full uppercase leading-none tracking-wider">
                    SOON
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-semibold text-center leading-tight text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors`}
              >
                {language === 'kn' ? svc.labelKn : svc.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
