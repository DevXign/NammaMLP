import React, { useState } from 'react';
import { ComingSoonModule } from '../../types';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import { 
  X, 
  Bell, 
  Sparkles, 
  CheckCircle2, 
  Users, 
  Calendar,
  ShoppingBag,
  Pill,
  KeyRound,
  Wrench,
  Tag,
  Briefcase,
  CalendarDays
} from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface ComingSoonModalProps {
  module: ComingSoonModule;
  onClose: () => void;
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

export const ComingSoonModal: React.FC<ComingSoonModalProps> = ({ module, onClose }) => {
  const { language, t, showNotificationToast } = useApp();
  const { moduleSubscribers, incrementModuleSubscriber } = useAdmin();
  const [isSubscribed, setIsSubscribed] = useState(false);

  const IconComponent = iconMap[module.iconName] || Sparkles;
  const title = module.title[language] || module.title['en'];
  const subtitle = module.subtitle[language] || module.subtitle['en'];
  const description = module.description[language] || module.description['en'];
  const features = module.features[language] || module.features['en'];
  const count = (moduleSubscribers[module.id] || module.subscribersCount) + (isSubscribed ? 1 : 0);

  const handleNotifyMe = () => {
    if (isSubscribed) return;
    setIsSubscribed(true);
    incrementModuleSubscriber(module.id);

    // Fire celebration confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    showNotificationToast(t('notifiedSuccess'));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden max-w-lg w-full border border-slate-100 dark:border-slate-800 shadow-2xl relative"
      >
        {/* Top Gradient Header */}
        <div className={`p-6 bg-gradient-to-r ${module.gradient} text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
              <IconComponent className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                {t('comingSoonTag')}
              </span>
              <h2 className="text-xl font-extrabold mt-1">{title}</h2>
            </div>
          </div>

          <p className="text-xs text-white/90 font-medium">{subtitle}</p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {description}
          </p>

          {/* Planned Features */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {t('featuresTitle')}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Proof & Launch Timeline */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5 font-bold text-[#1B6B4F] dark:text-emerald-400">
              <Users className="w-4 h-4" />
              <span>{count} {t('subscribersLabel')}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-amber-500" />
              <span>Launch: {module.expectedLaunch}</span>
            </div>
          </div>

          {/* CTA Notify Me Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNotifyMe}
            disabled={isSubscribed}
            className={`w-full py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all ${
              isSubscribed
                ? 'bg-[#1B6B4F] text-white cursor-default'
                : 'bg-gradient-to-r from-[#1B6B4F] to-teal-600 hover:from-[#2A8563] hover:to-teal-500 text-white shadow-[#1B6B4F]/30'
            }`}
          >
            {isSubscribed ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Added to Mahalingapura VIP List</span>
              </>
            ) : (
              <>
                <Bell className="w-4 h-4 animate-bounce" />
                <span>{t('notifyMe')}</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
