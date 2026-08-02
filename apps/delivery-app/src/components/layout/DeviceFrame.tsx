import React from 'react';
import { useApp } from '../../context/AppContext';

export const DeviceFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isMobileFrame } = useApp();

  if (!isMobileFrame) {
    return <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-200 dark:bg-slate-950 py-0 sm:py-6 flex items-center justify-center transition-colors">
      <div className="w-full max-w-[430px] min-h-screen sm:min-h-[880px] sm:h-[880px] bg-slate-50 dark:bg-slate-950 sm:rounded-[45px] sm:border-[8px] sm:border-slate-800 dark:sm:border-slate-800 sm:shadow-2xl overflow-hidden flex flex-col relative">
        {/* Mobile Speaker/Camera Notch Indicator for Web Mockup */}
        <div className="hidden sm:flex justify-center pt-2 pb-1 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
          <div className="w-20 h-4 bg-slate-900 dark:bg-slate-800 rounded-full flex items-center justify-center gap-2 px-2">
            <div className="w-2 h-2 rounded-full bg-slate-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto relative no-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};
