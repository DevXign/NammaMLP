import React, { useState } from 'react';
import { Map, MapPin, Plus, Save, Edit2, Trash2, Navigation } from 'lucide-react';

export const LocationManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'zones' | 'pricing'>('zones');
  
  // Modals state
  const [zoneModal, setZoneModal] = useState<{ isOpen: boolean; mode: 'create' | 'edit'; zoneName: string }>({ isOpen: false, mode: 'create', zoneName: '' });
  const [zoneNameInput, setZoneNameInput] = useState('');

  // Mock Data
  const zones = [
    { 
      id: 'Z001', name: 'Mahalingapura Centre', status: 'active', merchants: 42, riders: 15,
      tiers: [{ distance: '0-2 km', price: '₹30' }, { distance: '2-3 km', price: '₹45' }, { distance: '5+ km', price: 'Unavailable' }]
    },
    { 
      id: 'Z002', name: 'Mahalingapura East', status: 'active', merchants: 38, riders: 12,
      tiers: [{ distance: '0-2 km', price: '₹35' }, { distance: '2-4 km', price: '₹50' }, { distance: '6+ km', price: 'Unavailable' }]
    },
    { 
      id: 'Z003', name: 'Mahalingapura Outskirts', status: 'inactive', merchants: 0, riders: 0,
      tiers: [{ distance: '0-3 km', price: '₹40' }, { distance: '3-5 km', price: '₹60' }, { distance: '7+ km', price: 'Unavailable' }]
    },
  ];

  const handleSaveZone = () => {
    console.log(`Saved zone ${zoneNameInput} in mode: ${zoneModal.mode}`);
    setZoneModal({ isOpen: false, mode: 'create', zoneName: '' });
    setZoneNameInput('');
  };

  const openEditZone = (zoneName: string) => {
    setZoneNameInput(zoneName);
    setZoneModal({ isOpen: true, mode: 'edit', zoneName });
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Map className="w-6 h-6 text-[#1B6B4F]" />
            Location Management
          </h2>
          <p className="text-sm text-zinc-500">Define operational zones, set delivery radiuses, and configure surge pricing.</p>
        </div>
        <button 
          onClick={() => { setZoneNameInput(''); setZoneModal({ isOpen: true, mode: 'create', zoneName: '' }); }}
          className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Draw New Zone
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Tabs */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
          <button
            onClick={() => setActiveTab('zones')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              activeTab === 'zones' 
                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
            }`}
          >
            Operational Zones
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              activeTab === 'pricing' 
                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
            }`}
          >
            Global Pricing Rules
          </button>
        </div>

        <div className="p-0">
          {/* Zones Tab */}
          {activeTab === 'zones' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800 min-h-[500px]">
              
              {/* Left sidebar - Zone List */}
              <div className="lg:col-span-1 flex flex-col bg-zinc-50 dark:bg-zinc-900/30">
                <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
                  <h3 className="font-bold text-zinc-900 dark:text-white">Active Zones</h3>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {zones.map(zone => (
                    <div key={zone.id} className="p-4 border-b border-zinc-200 dark:border-zinc-800 hover:bg-white dark:hover:bg-black transition-colors cursor-pointer group">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#1B6B4F]" />
                          <h4 className="font-bold text-zinc-900 dark:text-white">{zone.name}</h4>
                        </div>
                        {zone.status === 'active' ? (
                          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600"></div>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-xs text-zinc-500 mb-3">
                        <span>{zone.merchants} Merchants</span>
                        <span>{zone.riders} Riders</span>
                      </div>
                      
                      <div className="bg-zinc-100 dark:bg-zinc-800/50 rounded-lg p-2.5 space-y-1.5">
                        <p className="text-[10px] font-bold text-zinc-500 uppercase">Distance Pricing</p>
                        {zone.tiers.map((tier, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                            <span className="text-zinc-600 dark:text-zinc-400 font-medium">{tier.distance}</span>
                            <span className={`font-bold ${tier.price === 'Unavailable' ? 'text-red-500' : 'text-zinc-900 dark:text-white'}`}>{tier.price}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={(e) => { e.stopPropagation(); openEditZone(zone.name); }}
                          className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                        >
                          <Edit2 className="w-3 h-3" /> Edit
                        </button>
                        <button className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1">
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right area - Map View (Mock) */}
              <div className="lg:col-span-2 bg-zinc-100 dark:bg-zinc-900 flex flex-col">
                <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-white dark:bg-black">
                  <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400">Map View</span>
                  <div className="flex gap-2">
                    <button className="p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-md text-zinc-500"><Plus className="w-4 h-4" /></button>
                    <button className="p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-md text-zinc-500"><Navigation className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="flex-1 flex items-center justify-center relative min-h-[400px]">
                  <div className="text-center">
                    <Map className="w-16 h-16 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
                    <p className="font-bold text-zinc-500 dark:text-zinc-400">Google Maps Geofencing API Integration</p>
                    <p className="text-xs text-zinc-400 mt-2">Select a zone from the list to view its polygon on the map.</p>
                  </div>
                  {/* Mock Polygon */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#1B6B4F]/10 border-2 border-[#1B6B4F] rounded-[40%] opacity-50 pointer-events-none"></div>
                </div>
              </div>
            </div>
          )}

          {/* Pricing Rules Tab */}
          {activeTab === 'pricing' && (
            <div className="p-6 max-w-3xl">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Delivery Pricing Engine</h3>
              
              <div className="space-y-6">
                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
                  <h4 className="font-bold text-zinc-900 dark:text-white">Base Delivery Fee</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-500 mb-1.5">Base Fee (₹)</label>
                      <input type="number" defaultValue={40} className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-500 mb-1.5">Included Base Distance (km)</label>
                      <input type="number" defaultValue={3} className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
                  <h4 className="font-bold text-zinc-900 dark:text-white">Distance Surcharge</h4>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 mb-1.5">Extra Charge Per Km (₹)</label>
                    <input type="number" defaultValue={10} className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
                    <p className="text-xs text-zinc-500 mt-2">Example: If delivery is 5km (2km over base), extra charge is ₹20.</p>
                  </div>
                </div>

                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
                  <h4 className="font-bold text-zinc-900 dark:text-white">Rain / Surge Pricing</h4>
                  <div className="flex items-center justify-between p-4 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl">
                    <div>
                      <p className="font-bold text-zinc-900 dark:text-white">Enable Global Surge</p>
                      <p className="text-xs text-zinc-500">Applies a multiplier to all delivery fees.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button className="flex items-center gap-2 px-6 py-3 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold hover:bg-[#15543e] transition-colors">
                    <Save className="w-4 h-4" />
                    Save Pricing Rules
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Zone Modal */}
      {zoneModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">
                {zoneModal.mode === 'create' ? 'Draw New Zone' : 'Edit Zone'}
              </h3>
              <p className="text-sm text-zinc-500 mb-6">Give your zone a descriptive name. You will define its boundaries on the map after saving.</p>
              
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Zone Name</label>
                <input 
                  type="text"
                  value={zoneNameInput}
                  onChange={(e) => setZoneNameInput(e.target.value)}
                  placeholder="e.g. Mahalingapura Market Zone" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" 
                />
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setZoneModal({ isOpen: false, mode: 'create', zoneName: '' })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveZone}
                disabled={!zoneNameInput.trim()}
                className="px-4 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Map
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
