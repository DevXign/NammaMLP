import React, { useState } from 'react';
import { Flag, Search, AlertTriangle, Clock } from 'lucide-react';

export const FeatureFlags: React.FC = () => {
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; flagId: string | null; flagName: string }>({ isOpen: false, flagId: null, flagName: '' });

  const [flags, setFlags] = useState([
    { id: 'ff_food', name: 'Food Delivery', description: 'Core food ordering and delivery system.', enabled: true, lastChanged: 'Super Admin · 2 days ago' },
    { id: 'ff_quickmart', name: 'QuickMart (Groceries)', description: 'Grocery ordering from local stores.', enabled: true, lastChanged: 'Super Admin · 1 week ago' },
    { id: 'ff_medicine', name: 'Medicine Delivery', description: 'Pharmacy orders with prescription upload.', enabled: false, lastChanged: 'Super Admin · 3 weeks ago' },
    { id: 'ff_rentals', name: 'Rentals', description: 'Vehicle and equipment rentals marketplace.', enabled: false, lastChanged: 'Never toggled' },
    { id: 'ff_buysell', name: 'Buy & Sell', description: 'Local classifieds and marketplace.', enabled: false, lastChanged: 'Never toggled' },
    { id: 'ff_wallet', name: 'Wallet & Cashback', description: 'In-app wallet with cashback on orders.', enabled: true, lastChanged: 'Super Admin · 5 days ago' },
    { id: 'ff_referral', name: 'Referral Program', description: 'Users earn credits by inviting friends.', enabled: true, lastChanged: 'Super Admin · 1 month ago' },
    { id: 'ff_live_tracking', name: 'Live Order Tracking', description: 'Real-time GPS tracking on customer app.', enabled: true, lastChanged: 'System · Auto-enabled' },
  ]);

  const handleToggle = (id: string) => {
    const flag = flags.find(f => f.id === id);
    if (flag) {
      setConfirmModal({ isOpen: true, flagId: id, flagName: flag.name });
    }
  };

  const confirmToggle = () => {
    setFlags(flags.map(f => f.id === confirmModal.flagId ? { ...f, enabled: !f.enabled, lastChanged: 'Super Admin · Just now' } : f));
    setConfirmModal({ isOpen: false, flagId: null, flagName: '' });
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Flag className="w-6 h-6 text-[#1B6B4F]" />
            Feature Flags
          </h2>
          <p className="text-sm text-zinc-500">Turn features on/off instantly. No deployment needed.</p>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-200 dark:border-blue-900/30 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
        <div>
          <p className="font-bold text-blue-900 dark:text-blue-100 text-sm">Production Feature Control</p>
          <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">Toggling a flag takes effect immediately across all customer and merchant apps. A confirmation dialog will appear before any change.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm divide-y divide-zinc-100 dark:divide-zinc-800">
        {flags.map((flag) => (
          <div key={flag.id} className={`flex items-center justify-between p-5 transition-colors ${!flag.enabled ? 'opacity-60' : ''}`}>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h4 className="font-bold text-zinc-900 dark:text-white">{flag.name}</h4>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${flag.enabled ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}>
                  {flag.enabled ? 'ON' : 'OFF'}
                </span>
              </div>
              <p className="text-sm text-zinc-500 mb-2">{flag.description}</p>
              <p className="text-xs text-zinc-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {flag.lastChanged}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-4">
              <input type="checkbox" className="sr-only peer" checked={flag.enabled} onChange={() => handleToggle(flag.id)} />
              <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
            </label>
          </div>
        ))}
      </div>

      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Toggle Feature Flag?</h3>
              <p className="text-sm text-zinc-500">You are about to change <strong>{confirmModal.flagName}</strong> in production. This takes effect immediately for all users.</p>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button onClick={() => setConfirmModal({ isOpen: false, flagId: null, flagName: '' })} className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors">Cancel</button>
              <button onClick={confirmToggle} className="px-4 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm">Confirm Change</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
