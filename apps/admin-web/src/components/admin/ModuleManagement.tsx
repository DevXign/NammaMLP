import React, { useState } from 'react';
import { Puzzle, UtensilsCrossed, ShoppingCart, Pill, Package, Save, Power, Settings } from 'lucide-react';

export const ModuleManagement: React.FC = () => {
  const [modules, setModules] = useState([
    { id: 'food', name: 'Food Delivery', icon: UtensilsCrossed, active: true, color: 'text-orange-500', bg: 'bg-orange-500' },
    { id: 'quickmart', name: 'QuickMart (Groceries)', icon: ShoppingCart, active: true, color: 'text-emerald-500', bg: 'bg-emerald-500' },
    { id: 'pharmacy', name: 'Pharmacy', icon: Pill, active: false, color: 'text-blue-500', bg: 'bg-blue-500' },
    { id: 'parcels', name: 'Parcel Delivery', icon: Package, active: false, color: 'text-purple-500', bg: 'bg-purple-500' },
  ]);

  const [hasChanges, setHasChanges] = useState(false);
  const [settingsModal, setSettingsModal] = useState<{ isOpen: boolean; moduleName: string }>({ isOpen: false, moduleName: '' });

  const toggleModule = (id: string) => {
    setModules(modules.map(m => m.id === id ? { ...m, active: !m.active } : m));
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    console.log('Saved module states:', modules);
    setHasChanges(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Puzzle className="w-6 h-6 text-[#1B6B4F]" />
            Module Management
          </h2>
          <p className="text-sm text-zinc-500">Toggle entire business verticals (Super App functionality) on or off.</p>
        </div>
        {hasChanges && (
          <button 
            onClick={handleSaveChanges}
            className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors animate-in fade-in"
          >
            <Save className="w-4 h-4" />
            Save Configuration
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6">
        
        <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/50 flex items-start gap-3">
          <Power className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-bold text-blue-900 dark:text-blue-100">Super App Engine</h4>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">Disabling a module instantly hides it from the Customer App, halts incoming orders for that vertical, and prevents new businesses from registering under it.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div 
                key={mod.id} 
                className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                  mod.active 
                    ? 'border-[#1B6B4F] bg-emerald-50/30 dark:bg-emerald-900/10' 
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 grayscale'
                }`}
              >
                <div className="p-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${mod.active ? 'bg-white dark:bg-black shadow-sm' : 'bg-zinc-200 dark:bg-zinc-800'}`}>
                    <Icon className={`w-6 h-6 ${mod.active ? mod.color : 'text-zinc-500'}`} />
                  </div>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-white mb-1">{mod.name}</h3>
                  <p className="text-xs text-zinc-500 mb-6 font-bold uppercase tracking-wider">
                    {mod.active ? (
                      <span className="text-[#1B6B4F] dark:text-emerald-400 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Active
                      </span>
                    ) : 'Inactive'}
                  </p>

                  <div className="flex items-center justify-between mt-auto">
                    <button 
                      onClick={() => setSettingsModal({ isOpen: true, moduleName: mod.name })}
                      className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 bg-white dark:bg-black rounded-lg border border-zinc-200 dark:border-zinc-800 transition-colors"
                      title="Module Settings"
                    >
                      <Settings className="w-4 h-4" />
                    </button>
                    
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={mod.active}
                        onChange={() => toggleModule(mod.id)}
                      />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                    </label>
                  </div>
                </div>
                
                {/* Active Indicator Top Border */}
                <div className={`absolute top-0 left-0 right-0 h-1 transition-colors ${mod.active ? mod.bg : 'bg-transparent'}`}></div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Settings Modal */}
      {settingsModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">{settingsModal.moduleName} Settings</h3>
              <p className="text-sm text-zinc-500 mb-6">Configure specific overrides for this vertical.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Module Commission Rate (%)</label>
                  <input 
                    type="number"
                    defaultValue={15}
                    className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" 
                  />
                  <p className="text-xs text-zinc-500 mt-1">Overrides the global default commission.</p>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl">
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-white text-sm">Force Pause Module</p>
                    <p className="text-xs text-zinc-500">Temporarily halt all new orders.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-red-500"></div>
                  </label>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
              <button 
                onClick={() => setSettingsModal({ isOpen: false, moduleName: '' })}
                className="px-6 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
