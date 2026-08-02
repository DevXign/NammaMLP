import React, { useState } from 'react';
import { Settings, Save, Smartphone, Globe, CreditCard, ShieldCheck } from 'lucide-react';

export const PlatformSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'payment' | 'system'>('general');
  const [hasChanges, setHasChanges] = useState(false);

  const [settings, setSettings] = useState({
    platformName: 'NammaMLP',
    contactEmail: 'support@nammamlp.com',
    currency: 'INR',
    maintenanceMode: false,
    razorpayEnabled: true,
    stripeEnabled: false,
    codEnabled: true,
    maxDeliveryRadius: 15,
  });

  const handleChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    console.log('Saved platform settings:', settings);
    setHasChanges(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-[#1B6B4F]" />
            Platform Settings
          </h2>
          <p className="text-sm text-zinc-500">Global configurations for the NammaMLP platform.</p>
        </div>
        {hasChanges && (
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors animate-in fade-in"
          >
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-zinc-50 dark:bg-zinc-900/30 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 p-4 shrink-0">
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('general')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'general'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <Globe className="w-4 h-4" /> General Settings
            </button>
            <button
              onClick={() => setActiveTab('payment')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'payment'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <CreditCard className="w-4 h-4" /> Payment Gateways
            </button>
            <button
              onClick={() => setActiveTab('system')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'system'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> System & App
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 lg:p-10 bg-white dark:bg-black overflow-y-auto">
          
          {activeTab === 'general' && (
            <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-4">General Platform Setup</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Platform Name</label>
                  <input 
                    type="text"
                    value={settings.platformName}
                    onChange={(e) => handleChange('platformName', e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Support Email</label>
                  <input 
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => handleChange('contactEmail', e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Default Currency</label>
                <select 
                  value={settings.currency}
                  onChange={(e) => handleChange('currency', e.target.value)}
                  className="w-full md:w-1/2 px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium" 
                >
                  <option value="INR">INR (₹) - Indian Rupee</option>
                  <option value="USD">USD ($) - US Dollar</option>
                  <option value="AED">AED (د.إ) - UAE Dirham</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'payment' && (
            <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-4">Payment Gateways</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-base">Razorpay</h4>
                    <p className="text-sm text-zinc-500 mt-1">Accept UPI, Credit Cards, and Netbanking in India.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={settings.razorpayEnabled} onChange={(e) => handleChange('razorpayEnabled', e.target.checked)} />
                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-base">Stripe</h4>
                    <p className="text-sm text-zinc-500 mt-1">Accept international cards and Apple/Google Pay.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={settings.stripeEnabled} onChange={(e) => handleChange('stripeEnabled', e.target.checked)} />
                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-5 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-base">Cash on Delivery (COD)</h4>
                    <p className="text-sm text-zinc-500 mt-1">Allow customers to pay in cash upon delivery.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={settings.codEnabled} onChange={(e) => handleChange('codEnabled', e.target.checked)} />
                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-4">System Logistics & Guardrails</h3>
              
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Absolute Maximum Delivery Radius (Km)</label>
                <input 
                  type="number"
                  value={settings.maxDeliveryRadius}
                  onChange={(e) => handleChange('maxDeliveryRadius', Number(e.target.value))}
                  className="w-full md:w-1/2 px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-black text-lg" 
                />
                <p className="text-xs text-zinc-500 mt-2">Hard limit for the entire platform. No orders can be placed beyond this distance from any merchant, regardless of zone setup.</p>
              </div>

              <div className="mt-10 border-t border-red-100 dark:border-red-900/30 pt-8">
                <h4 className="font-bold text-red-600 dark:text-red-400 text-lg mb-4 flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> Danger Zone</h4>
                
                <div className="flex items-center justify-between p-5 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-2xl">
                  <div>
                    <h4 className="font-black text-red-700 dark:text-red-400 text-base">Enable Maintenance Mode</h4>
                    <p className="text-sm text-red-600/80 dark:text-red-400/80 mt-1 max-w-sm">Suspends all customer access. The app will display a 'We are upgrading' screen. Riders and Merchants can still log in.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={settings.maintenanceMode} onChange={(e) => handleChange('maintenanceMode', e.target.checked)} />
                    <div className="w-14 h-7 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-zinc-600 peer-checked:bg-red-600"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
