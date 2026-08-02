import React from 'react';
import { comingSoonModules } from '../../data/comingSoon';
import { ComingSoonModule, ComingSoonModuleId } from '../../types';
import { useApp } from '../../context/AppContext';
import { 
  ShoppingBag, 
  Pill, 
  KeyRound, 
  Wrench, 
  Tag, 
  Briefcase, 
  CalendarDays,
  Sparkles,
  ArrowRight,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ComingSoonGridProps {
  onSelectModule: (module: ComingSoonModule) => void;
}

const iconMap: Record<string, React.ElementType> = {
  ShoppingBag,
  Pill,
  KeyRound,
  Wrench,
  Tag,
  Briefcase,
  CalendarDays,
};

export const ComingSoonGrid: React.FC<ComingSoonGridProps> = ({ onSelectModule }) => {
  const { language, t } = useApp();

  return (
    <div className="space-y-3 px-4 max-w-7xl mx-auto my-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-500" />
            <span>{t('comingSoonTitle')}</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t('comingSoonSubtitle')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {comingSoonModules.map(mod => {
          const Icon = iconMap[mod.iconName] || Sparkles;
          const title = mod.title[language] || mod.title['en'];
          const subtitle = mod.subtitle[language] || mod.subtitle['en'];

          return (
            <motion.div
              key={mod.id}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectModule(mod)}
              className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${mod.gradient}`} />

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-2xl bg-gradient-to-br ${mod.gradient} text-white shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#1B6B4F] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                    SOON
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#1B6B4F] dark:group-hover:text-emerald-400 transition-colors">
                    {title}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">
                    {subtitle}
                  </p>
                </div>
              </div>

              <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-500" />
                  <span>{mod.expectedLaunch}</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 group-hover:text-emerald-500 transition-all" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
