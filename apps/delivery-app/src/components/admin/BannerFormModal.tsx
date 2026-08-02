import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useApp } from '../../context/AppContext';
import { BannerSlide, BannerDestinationType } from '../../types';
import { X, Plus, Sparkles, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface BannerFormModalProps {
  onClose: () => void;
}

export const BannerFormModal: React.FC<BannerFormModalProps> = ({ onClose }) => {
  const { addBanner } = useAdmin();
  const { t, showNotificationToast } = useApp();

  const [mediaType, setMediaType] = useState<'image' | 'gif' | 'video'>('image');
  const [mediaUrl, setMediaUrl] = useState('');
  const [headlineEn, setHeadlineEn] = useState('');
  const [headlineKn, setHeadlineKn] = useState('');
  const [subheadingEn, setSubheadingEn] = useState('');
  const [subheadingKn, setSubheadingKn] = useState('');
  const [ctaEn, setCtaEn] = useState('');
  const [ctaKn, setCtaKn] = useState('');
  const [destinationType, setDestinationType] = useState<BannerDestinationType>('food_restaurant');
  const [destinationTarget, setDestinationTarget] = useState('tiramisu');
  const [offerBadgeEn, setOfferBadgeEn] = useState('');
  const [offerBadgeKn, setOfferBadgeKn] = useState('');
  const [tag, setTag] = useState<'food' | 'festival' | 'seasonal' | 'business' | 'quickmart' | 'medicine'>('food');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaUrl || !headlineEn) return;

    addBanner({
      mediaType,
      mediaUrl,
      headline: { en: headlineEn, kn: headlineKn || headlineEn },
      subheading: { en: subheadingEn, kn: subheadingKn || subheadingEn },
      ctaText: { en: ctaEn || 'Explore Now', kn: ctaKn || 'ಈಗ ವೀಕ್ಷಿಸಿ' },
      destinationType,
      destinationTarget,
      offerBadge: offerBadgeEn ? { en: offerBadgeEn, kn: offerBadgeKn || offerBadgeEn } : undefined,
      enabled: true,
      tag,
      accentColor: '#10B981',
    });

    showNotificationToast('New Banner Slide Created Successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-lg w-full border border-slate-100 dark:border-slate-800 shadow-2xl relative my-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-emerald-500" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {t('addBanner')}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Media Type & URL */}
          <div className="space-y-2">
            <label className="font-bold text-slate-700 dark:text-slate-200">
              Media Type
            </label>
            <div className="flex gap-2">
              {(['image', 'gif', 'video'] as const).map(type => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setMediaType(type)}
                  className={`flex-1 py-2 rounded-xl font-bold uppercase transition-colors ${
                    mediaType === type
                      ? 'bg-[#1B6B4F] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <input
              type="text"
              required
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="Media URL (e.g. https://...image.jpg or video.mp4)"
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            />
          </div>

          {/* Headline En/Kn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                {t('headlineEn')} *
              </label>
              <input
                type="text"
                required
                value={headlineEn}
                onChange={(e) => setHeadlineEn(e.target.value)}
                placeholder="e.g. Ugadi Special Offer!"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                {t('headlineKn')}
              </label>
              <input
                type="text"
                value={headlineKn}
                onChange={(e) => setHeadlineKn(e.target.value)}
                placeholder="ಉದಾ. ಯುಗಾದಿ ವಿಶೇಷ ಕೊಡುಗೆ!"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
          </div>

          {/* Subheading En/Kn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                {t('subheadingEn')}
              </label>
              <input
                type="text"
                value={subheadingEn}
                onChange={(e) => setSubheadingEn(e.target.value)}
                placeholder="Subtitle details..."
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                {t('subheadingKn')}
              </label>
              <input
                type="text"
                value={subheadingKn}
                onChange={(e) => setSubheadingKn(e.target.value)}
                placeholder="ಉಪಶೀರ್ಷಿಕೆ..."
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
          </div>

          {/* Click Destination Configuration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                {t('destinationType')}
              </label>
              <select
                value={destinationType}
                onChange={(e) => setDestinationType(e.target.value as BannerDestinationType)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              >
                <option value="food_restaurant">Food Restaurant Page</option>
                <option value="campaign">Campaign Festival Page</option>
                <option value="coming_soon">Coming Soon Module</option>
                <option value="business_profile">Business Profile</option>
                <option value="external_url">External URL</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
                {t('destinationTarget')}
              </label>
              <input
                type="text"
                value={destinationTarget}
                onChange={(e) => setDestinationTarget(e.target.value)}
                placeholder="e.g. tiramisu / quickmart / URL"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
          </div>

          {/* Offer Badge */}
          <div>
            <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">
              Offer Badge Text
            </label>
            <input
              type="text"
              value={offerBadgeEn}
              onChange={(e) => setOfferBadgeEn(e.target.value)}
              placeholder="e.g. FLAT 50% OFF"
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#1B6B4F] text-white font-extrabold uppercase tracking-wider shadow-lg shadow-[#1B6B4F]/30 hover:bg-[#2A8563] transition-all mt-4"
          >
            {t('saveBanner')}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
