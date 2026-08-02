import React from 'react';
import { useApp } from '../../context/AppContext';
import { Heart, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language } = useApp();

  return (
    <footer className="mt-10 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 px-6 py-10 pb-28">
      <div className="flex flex-col items-center text-center">
        {/* Logo / Brand Name */}
        <h2 className="text-2xl font-black text-[#1B6B4F] dark:text-emerald-500 mb-2 tracking-tight">
          Namma MLP
        </h2>
        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 max-w-[220px] mb-8 leading-relaxed font-medium">
          {language === 'kn' 
            ? 'ಮಹಾಲಿಂಗಪುರದ ಮೊದಲ ಮತ್ತು ಅತಿದೊಡ್ಡ ಸೂಪರ್ ಆಪ್.' 
            : 'Mahalingapura\'s first and largest super app for everything you need.'}
        </p>

        {/* Location / Made with Love */}
        <div className="flex flex-col items-center gap-2.5 text-[10px] font-semibold text-zinc-400">
          <div className="flex items-center gap-1.5 bg-white dark:bg-zinc-800 px-3 py-1.5 rounded-full shadow-sm">
            <MapPin className="w-3 h-3 text-[#1B6B4F]" />
            <span>APMC Yard, Mahalingapura</span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 mx-0.5" /> by DevXign
          </div>
          <div className="mt-4 text-[9px] text-zinc-300 dark:text-zinc-600 font-medium">
            © {new Date().getFullYear()} NammaMLP Technologies.
          </div>
        </div>
      </div>
    </footer>
  );
};
