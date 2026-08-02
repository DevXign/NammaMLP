import React, { useState } from 'react';
import { CreditCard, Save, IndianRupee, Gift, Image as ImageIcon, Zap, History } from 'lucide-react';

export const PayAsYouGo: React.FC = () => {
  const [isSaving, setIsSaving] = useState(false);
  
  // Mock config state
  const [config, setConfig] = useState({
    freemium: {
      freeOffersLimit: 5,
      freeBannerLimit: 1,
    },
    pricing: {
      homepageBanner: 500,
      featuredCategory: 250,
      popupAd: 800,
      pushNotification: 1500,
    }
  });

  const handleSave = () => {
    setIsSaving(true);
    // Mock save to Firebase settings/monetization
    setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-[#1B6B4F]" />
            Pay-as-you-Go Settings
          </h2>
          <p className="text-sm text-zinc-500">Configure global pricing for business self-serve promotions.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors disabled:opacity-50"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isSaving ? 'Saving...' : 'Save Configuration'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Freemium Settings */}
        <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Gift className="w-5 h-5 text-purple-500" />
              Freemium Allowance
            </h3>
            <p className="text-sm text-zinc-500 mt-1">What new businesses get for free upon registration.</p>
          </div>
          
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Free Offers Limit</label>
              <div className="flex items-center gap-4">
                <input 
                  type="number" 
                  value={config.freemium.freeOffersLimit}
                  onChange={(e) => setConfig({ ...config, freemium: { ...config.freemium, freeOffersLimit: parseInt(e.target.value) }})}
                  className="flex-1 px-4 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium"
                />
                <span className="text-sm text-zinc-500 w-24">Offers / Biz</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Free Banner Limit</label>
              <div className="flex items-center gap-4">
                <input 
                  type="number" 
                  value={config.freemium.freeBannerLimit}
                  onChange={(e) => setConfig({ ...config, freemium: { ...config.freemium, freeBannerLimit: parseInt(e.target.value) }})}
                  className="flex-1 px-4 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium"
                />
                <span className="text-sm text-zinc-500 w-24">Banners / Biz</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Configuration */}
        <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-emerald-500" />
              Promotion Pricing
            </h3>
            <p className="text-sm text-zinc-500 mt-1">Cost per day for businesses to run these ads.</p>
          </div>
          
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-zinc-400" />
                Homepage Banner Price
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">₹</span>
                <input 
                  type="number" 
                  value={config.pricing.homepageBanner}
                  onChange={(e) => setConfig({ ...config, pricing: { ...config.pricing, homepageBanner: parseInt(e.target.value) }})}
                  className="w-full pl-8 pr-16 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">/ day</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-zinc-400" />
                Featured Category Placement
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">₹</span>
                <input 
                  type="number" 
                  value={config.pricing.featuredCategory}
                  onChange={(e) => setConfig({ ...config, pricing: { ...config.pricing, featuredCategory: parseInt(e.target.value) }})}
                  className="w-full pl-8 pr-16 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">/ day</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-2">
                <History className="w-4 h-4 text-zinc-400" />
                Push Notification Blast (To all users)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">₹</span>
                <input 
                  type="number" 
                  value={config.pricing.pushNotification}
                  onChange={(e) => setConfig({ ...config, pricing: { ...config.pricing, pushNotification: parseInt(e.target.value) }})}
                  className="w-full pl-8 pr-16 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">/ blast</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
