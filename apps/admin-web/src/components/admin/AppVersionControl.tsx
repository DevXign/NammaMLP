import React, { useState } from 'react';
import { Smartphone, Save, AlertTriangle, ShieldCheck } from 'lucide-react';

export const AppVersionControl: React.FC = () => {
  const [hasChanges, setHasChanges] = useState(false);
  const [config, setConfig] = useState({
    androidCurrent: '2.1.4',
    androidMinimum: '2.1.0',
    iosCurrent: '2.1.4',
    iosMinimum: '2.1.0',
    forceUpdate: true,
  });

  const handleChange = (key: string, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    console.log('Saved app version config:', config);
    setHasChanges(false);
  };

  return (
    <div className="space-y-6 font-sans max-w-3xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-[#1B6B4F]" />
            App Version Control
          </h2>
          <p className="text-sm text-zinc-500">Manage mobile app versions and force-update policy.</p>
        </div>
        {hasChanges && (
          <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2.5 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Android */}
        <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-lg">🤖</div>
            <h3 className="font-bold text-zinc-900 dark:text-white text-lg">Android</h3>
          </div>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Current Version</label>
              <input type="text" value={config.androidCurrent} onChange={(e) => handleChange('androidCurrent', e.target.value)} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-black text-xl" />
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Minimum Supported</label>
              <input type="text" value={config.androidMinimum} onChange={(e) => handleChange('androidMinimum', e.target.value)} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
              <p className="text-xs text-zinc-500 mt-1">Users below this version will be asked to update.</p>
            </div>
          </div>
        </div>

        {/* iOS */}
        <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-lg">🍎</div>
            <h3 className="font-bold text-zinc-900 dark:text-white text-lg">iOS</h3>
          </div>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Current Version</label>
              <input type="text" value={config.iosCurrent} onChange={(e) => handleChange('iosCurrent', e.target.value)} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-black text-xl" />
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Minimum Supported</label>
              <input type="text" value={config.iosMinimum} onChange={(e) => handleChange('iosMinimum', e.target.value)} className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
              <p className="text-xs text-zinc-500 mt-1">Users below this version will be asked to update.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Force Update Toggle */}
      <div className={`rounded-2xl p-6 border ${config.forceUpdate ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-900/30' : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800'} transition-colors`}>
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-4">
            <ShieldCheck className={`w-6 h-6 mt-0.5 shrink-0 ${config.forceUpdate ? 'text-red-600' : 'text-zinc-400'}`} />
            <div>
              <h4 className={`font-black text-lg ${config.forceUpdate ? 'text-red-700 dark:text-red-400' : 'text-zinc-900 dark:text-white'}`}>Force Update</h4>
              <p className="text-sm text-zinc-500 mt-1 max-w-md">When enabled, users on versions below the minimum will be <strong>blocked</strong> from using the app until they update. When disabled, they will see a dismissible prompt.</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer shrink-0">
            <input type="checkbox" className="sr-only peer" checked={config.forceUpdate} onChange={(e) => handleChange('forceUpdate', e.target.checked)} />
            <div className="w-14 h-7 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-zinc-600 peer-checked:bg-red-600"></div>
          </label>
        </div>
      </div>
    </div>
  );
};
