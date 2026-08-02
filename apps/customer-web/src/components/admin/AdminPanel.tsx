import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useApp } from '../../context/AppContext';
import { BannerFormModal } from './BannerFormModal';
import { 
  Sliders, 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff, 
  Video, 
  Image as ImageIcon,
  Sparkles,
  Users,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AdminPanel: React.FC = () => {
  const { banners, deleteBanner, toggleBannerStatus, moduleSubscribers } = useAdmin();
  const { language, t } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 pb-28 space-y-6 max-w-7xl mx-auto">
      
      {/* Studio Header */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="w-6 h-6 text-emerald-400" />
            <h1 className="text-xl font-extrabold">{t('adminTitle')}</h1>
          </div>
          <p className="text-xs text-slate-200 mt-1">
            Dynamic Banner Engine & Hyperlocal Service Module Controller for Mahalingapura town.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-[#1B6B4F] text-white font-extrabold text-xs tracking-wider uppercase shadow-lg hover:brightness-110 transition-all flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('addBanner')}</span>
        </button>
      </div>

      {/* Banners Manager Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>{t('activeBanners')} ({banners.length})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {banners.map(b => {
            const headline = b.headline[language] || b.headline['en'];
            const subheading = b.subheading[language] || b.subheading['en'];

            return (
              <div
                key={b.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between gap-3 relative overflow-hidden"
              >
                <div className="flex gap-3">
                  <div className="w-24 h-20 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative shrink-0">
                    {b.mediaType === 'video' ? (
                      <video src={b.mediaUrl} className="w-full h-full object-cover" />
                    ) : (
                      <img src={b.mediaUrl} alt={headline} className="w-full h-full object-cover" />
                    )}
                    <span className="absolute top-1 left-1 bg-black/60 backdrop-blur-md text-white text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-md">
                      {b.mediaType}
                    </span>
                  </div>

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-extrabold uppercase text-[#1B6B4F] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                        {b.destinationType} → {b.destinationTarget}
                      </span>
                      <span
                        className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          b.enabled
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {b.enabled ? 'ACTIVE' : 'DISABLED'}
                      </span>
                    </div>

                    <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {headline}
                    </h3>
                    <p className="text-[10px] text-slate-500 line-clamp-1">
                      {subheading}
                    </p>
                  </div>
                </div>

                {/* Banner Admin Controls */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <button
                    onClick={() => toggleBannerStatus(b.id)}
                    className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-bold hover:text-[#1B6B4F]"
                  >
                    {b.enabled ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{b.enabled ? 'Disable' : 'Enable'}</span>
                  </button>

                  <button
                    onClick={() => deleteBanner(b.id)}
                    className="flex items-center gap-1 text-rose-600 hover:text-rose-700 font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t('deleteBanner')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Module Interest Analytics */}
      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-sm font-extrabold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Users className="w-4 h-4 text-emerald-500" />
          <span>Coming Soon Town Pre-Registrations</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(moduleSubscribers).map(([modId, count]) => (
            <div
              key={modId}
              className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1"
            >
              <span className="font-extrabold text-slate-800 dark:text-slate-200 capitalize">
                {modId.replace('_', ' ')}
              </span>
              <div className="text-lg font-extrabold text-[#1B6B4F] dark:text-emerald-400">
                {count} <span className="text-[10px] text-slate-400 font-normal">registered</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isAddModalOpen && <BannerFormModal onClose={() => setIsAddModalOpen(false)} />}
    </div>
  );
};
