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
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

interface ServicesGridProps {
  onSelectModule: (module: ComingSoonModule) => void;
}

const getLucideIcon = (name: string) => {
  switch (name) {
    case 'UtensilsCrossed': return UtensilsCrossed;
    case 'ShoppingBag': return ShoppingBag;
    case 'Pill': return Pill;
    case 'KeyRound': return KeyRound;
    case 'Briefcase': return Briefcase;
    case 'Wrench': return Wrench;
    case 'CalendarDays': return CalendarDays;
    case 'Tag': return Tag;
    default: return Sparkles;
  }
};

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectModule }) => {
  const { language, setActiveTab, showNotificationToast } = useApp();
  const [services, setServices] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'explore_services'), (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      fetched.sort((a: any, b: any) => (a.sortOrder || 99) - (b.sortOrder || 99));
      setServices(fetched);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching explore services:", err);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleClick = (svc: any) => {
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
        <button onClick={() => showNotificationToast('Viewing all services')} className="text-[11px] font-semibold text-[#1B6B4F] dark:text-emerald-400">
          View All
        </button>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-8 md:flex md:justify-center md:gap-8 gap-y-5 gap-x-4">
        {loading ? (
          <div className="col-span-4 flex justify-center py-4">
            <div className="w-6 h-6 border-2 border-[#1B6B4F] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : services.length === 0 ? (
          <div className="col-span-4 text-center py-4 text-zinc-500 text-xs flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4" /> No services available. Please seed them in Admin.
          </div>
        ) : services.map(svc => {
          const Icon = getLucideIcon(svc.iconName || 'Sparkles');
          const isActive = !!svc.isActive;
          return (
            <button
              key={svc.id}
              onClick={() => handleClick(svc)}
              className="flex flex-col items-center gap-1.5 group"
            >
              <div
                className={`w-[50px] h-[50px] rounded-2xl flex items-center justify-center transition-all group-hover:scale-105 group-hover:shadow-md relative ${
                  isActive
                    ? 'bg-[#1B6B4F] dark:bg-emerald-600 group-hover:bg-zinc-100 dark:group-hover:bg-zinc-800'
                    : 'bg-zinc-100 dark:bg-zinc-800 group-hover:bg-[#1B6B4F] dark:group-hover:bg-emerald-600'
                }`}
              >
                {svc.mediaUrl ? (
                  <img src={svc.mediaUrl} alt={svc.labelEn} className="w-[22px] h-[22px] object-contain group-hover:opacity-60 transition-opacity" />
                ) : (
                  <Icon
                    className={`w-[22px] h-[22px] transition-colors ${
                      isActive
                        ? 'text-white group-hover:text-zinc-500 dark:group-hover:text-zinc-400'
                        : 'text-zinc-400 dark:text-zinc-500 group-hover:text-white'
                    }`}
                    strokeWidth={1.8}
                  />
                )}
                {/* SOON badge for coming-soon services */}
                {!isActive && (
                  <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-black text-[5px] font-extrabold px-1 py-[1px] rounded-full uppercase leading-none tracking-wider shadow-sm">
                    SOON
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-semibold text-center leading-tight transition-colors ${
                  isActive
                    ? 'text-[#1B6B4F] dark:text-emerald-400 group-hover:text-zinc-500 dark:group-hover:text-zinc-400'
                    : 'text-zinc-500 dark:text-zinc-400 group-hover:text-[#1B6B4F] dark:group-hover:text-emerald-400'
                }`}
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
