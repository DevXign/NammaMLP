import React from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Bell, User, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    selectedLocation,
    searchQuery,
    setSearchQuery,
    notificationCount,
    activeTab,
    setActiveTab,
    showNotificationToast,
  } = useApp();

  const locationNames: Record<string, string> = {
    mainRoad: language === 'kn' ? 'ಮುಖ್ಯ ರಸ್ತೆ, ಎಪಿಎಂಸಿ ಆವರಣ' : 'Main Road, APMC Yard',
    banahattiRoad: language === 'kn' ? 'ಬನಹಟ್ಟಿ ವೃತ್ತ' : 'Banahatti Circle',
    mudholRoad: language === 'kn' ? 'ಮುಧೋಳ ರಸ್ತೆ' : 'Mudhol Road Junction',
    marketYard: language === 'kn' ? 'ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ' : 'Vegetable Market',
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-800">
      {/* Top Row */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2 gap-3">

        {/* Location */}
        <button className="flex items-center gap-2 min-w-0 flex-1">
          <div className="w-8 h-8 rounded-full bg-[#1B6B4F] flex items-center justify-center shrink-0">
            <MapPin className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="min-w-0 text-left">
            <div className="flex items-center gap-0.5">
              <p className="text-[12px] font-extrabold text-[#1B6B4F] dark:text-emerald-400 leading-none tracking-wide uppercase">
                {language === 'kn' ? 'ಮಹಾಲಿಂಗಪುರ' : 'Mahalingapura'}
              </p>
              <ChevronDown className="w-3 h-3 text-zinc-400 mt-px" />
            </div>
            <p className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate leading-tight mt-0.5">
              {locationNames[selectedLocation] || locationNames.mainRoad}
            </p>
          </div>
        </button>

        {/* Right Icons */}
        <div className="flex items-center gap-1.5">

          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
            className="h-7 px-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            {language === 'en' ? 'ಕನ್ನಡ' : 'ENG'}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300"
          >
            <span className="text-[13px]">{theme === 'light' ? '🌙' : '☀️'}</span>
          </button>

          {/* Notifications */}
          <button
            onClick={() => showNotificationToast("3 active town offers today!")}
            className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center relative"
          >
            <Bell className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-300" />
            {notificationCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#1B6B4F] text-white text-[7px] font-bold flex items-center justify-center rounded-full">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Profile */}
          <button
            onClick={() => setActiveTab(activeTab === 'profile' ? 'home' : 'profile')}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
              activeTab === 'profile'
                ? 'bg-[#1B6B4F] text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
            }`}
          >
            <User className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 pb-3">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-[13px]">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'kn'
                ? 'ಆಹಾರ, ವಾಫಲ್ಸ್, ಮೊಮೊಸ್ ಹುಡುಕಿ...'
                : 'Search for food, waffles, momos, sweets in M...'
            }
            className="w-full pl-8 pr-4 py-2.5 text-[12px] bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1B6B4F]/30 focus:border-[#1B6B4F] transition-all"
          />
          {/* Sliders icon right */}
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">
            <span className="text-[13px]">⚙</span>
          </button>
        </div>
      </div>
    </header>
  );
};
