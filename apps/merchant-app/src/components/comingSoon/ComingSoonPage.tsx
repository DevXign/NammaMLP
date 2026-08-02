import React, { useState } from 'react';
import { ComingSoonModule } from '../../types';
import { useApp } from '../../context/AppContext';
import { useAdmin } from '../../context/AdminContext';
import { ArrowLeft, Bell, CheckCircle2, Users } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ComingSoonPageProps {
  module: ComingSoonModule;
  onBack: () => void;
}

export const ComingSoonPage: React.FC<ComingSoonPageProps> = ({ module, onBack }) => {
  const { language, showNotificationToast, t } = useApp();
  const { moduleSubscribers, incrementModuleSubscriber } = useAdmin();
  const [isSubscribed, setIsSubscribed] = useState(false);

  const title = module.title[language] || module.title['en'];
  const description = module.description[language] || module.description['en'];
  const count = (moduleSubscribers[module.id] || module.subscribersCount) + (isSubscribed ? 1 : 0);

  const handleNotifyMe = () => {
    if (isSubscribed) return;
    setIsSubscribed(true);
    incrementModuleSubscriber(module.id);
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    showNotificationToast(t('notifiedSuccess'));
  };

  const moduleImages: Record<string, string> = {
    quickmart: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    medicine: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80',
    rentals: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80',
    services: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    buy_sell: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    jobs: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80',
    events: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pb-24">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-zinc-700 dark:text-zinc-200" />
        </button>
        <h1 className="text-[14px] font-bold text-zinc-900 dark:text-white">
          {language === 'kn' ? 'ಮಹಾಲಿಂಗಪುರ' : 'Mahalingapura'}
        </h1>
      </div>

      {/* Featured Image */}
      <div className="px-4 pt-5">
        <div className="w-full h-[200px] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <img
            src={moduleImages[module.id] || moduleImages.quickmart}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-6 text-center space-y-4">
        {/* COMING SOON badge */}
        <span className="inline-block bg-[#1B6B4F] text-white text-[10px] font-extrabold uppercase tracking-[3px] px-5 py-1.5 rounded-full">
          {language === 'kn' ? 'ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ' : 'COMING SOON'}
        </span>

        {/* Title */}
        <h2 className="text-[20px] font-extrabold text-zinc-900 dark:text-white leading-tight">
          {language === 'kn' ? title : `${title} is Coming to`}
          <br />
          <span className="text-[#1B6B4F]">
            {language === 'kn' ? 'ಮಹಾಲಿಂಗಪುರಕ್ಕೆ ಬರಲಿದೆ!' : 'Mahalingapura!'}
          </span>
        </h2>

        {/* Description */}
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xs mx-auto">
          {description}
        </p>

        {/* Subscriber count */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#1B6B4F] dark:text-emerald-400 font-semibold">
          <Users className="w-3.5 h-3.5" />
          <span>{count.toLocaleString()} {t('subscribersLabel')}</span>
        </div>

        {/* Notify Me Button */}
        <button
          onClick={handleNotifyMe}
          disabled={isSubscribed}
          className={`flex items-center justify-center gap-2 w-full max-w-xs mx-auto py-3.5 rounded-xl font-bold text-[13px] transition-all ${
            isSubscribed
              ? 'bg-[#EDF7F3] dark:bg-emerald-900/30 text-[#1B6B4F] dark:text-emerald-400'
              : 'bg-[#1B6B4F] hover:bg-[#124A37] text-white shadow-lg shadow-[#1B6B4F]/20'
          }`}
        >
          {isSubscribed ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              {language === 'kn' ? 'ನೋಂದಾಯಿಸಲಾಗಿದೆ!' : "You're on the list!"}
            </>
          ) : (
            <>
              <Bell className="w-4 h-4" />
              {t('notifyMe')}
            </>
          )}
        </button>

        {/* Back link */}
        <button
          onClick={onBack}
          className="text-[12px] font-semibold text-zinc-400 hover:text-[#1B6B4F] transition-colors"
        >
          ← {language === 'kn' ? 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' : 'Back to Home'}
        </button>
      </div>
    </div>
  );
};
