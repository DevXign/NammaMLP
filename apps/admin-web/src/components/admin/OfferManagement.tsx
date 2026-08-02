import React, { useState } from 'react';
import { Gift, Plus, Search, Tag, Calendar, Percent, IndianRupee, Power, Trash2, X } from 'lucide-react';

export const OfferManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [createModal, setCreateModal] = useState(false);
  const [offerType, setOfferType] = useState<'percentage' | 'flat'>('percentage');
  const [offerCode, setOfferCode] = useState('');

  // Mock Data
  const [offers, setOffers] = useState([
    { id: 'O1', code: 'NAMMA50', type: 'percentage', value: 50, maxDiscount: 100, minOrder: 199, expiry: '2026-12-31', active: true, usage: 12450 },
    { id: 'O2', code: 'FLAT100', type: 'flat', value: 100, maxDiscount: 100, minOrder: 499, expiry: '2026-08-15', active: true, usage: 3200 },
    { id: 'O3', code: 'WELCOME', type: 'flat', value: 50, maxDiscount: 50, minOrder: 99, expiry: '2027-01-01', active: false, usage: 450 },
  ]);

  const filteredOffers = offers.filter(o => o.code.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleToggleOffer = (id: string) => {
    setOffers(offers.map(o => o.id === id ? { ...o, active: !o.active } : o));
  };

  const handleCreateOffer = () => {
    console.log(`Created new offer: ${offerCode}`);
    setCreateModal(false);
    setOfferCode('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Gift className="w-6 h-6 text-[#1B6B4F]" />
            Offer Management
          </h2>
          <p className="text-sm text-zinc-500">Create global promo codes, cashback campaigns, and discount logic.</p>
        </div>
        <button 
          onClick={() => setCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create New Offer
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-end">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search promo codes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white uppercase placeholder:normal-case"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Promo Code</th>
                <th className="px-6 py-4 font-semibold">Discount Logic</th>
                <th className="px-6 py-4 font-semibold">Constraints</th>
                <th className="px-6 py-4 font-semibold">Performance</th>
                <th className="px-6 py-4 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {filteredOffers.map((offer) => (
                <tr key={offer.id} className={`hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors ${!offer.active ? 'opacity-60 grayscale' : ''}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                        <Tag className="w-4 h-4 text-[#1B6B4F] dark:text-emerald-400" />
                      </div>
                      <div>
                        <div className="font-black text-lg text-[#1B6B4F] dark:text-emerald-400 tracking-wider">{offer.code}</div>
                        <div className="text-[10px] text-zinc-500 font-bold flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" /> Valid till {offer.expiry}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-zinc-900 dark:text-white">
                      {offer.type === 'percentage' ? (
                        <span className="flex items-center gap-1"><Percent className="w-3.5 h-3.5" /> {offer.value}% OFF</span>
                      ) : (
                        <span className="flex items-center gap-1"><IndianRupee className="w-3.5 h-3.5" /> ₹{offer.value} OFF</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    <div>Min Order: ₹{offer.minOrder}</div>
                    {offer.type === 'percentage' && <div>Max Discount: ₹{offer.maxDiscount}</div>}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-zinc-900 dark:text-white">{offer.usage.toLocaleString('en-IN')}</div>
                    <div className="text-xs text-zinc-500">Total Uses</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <span className="text-xs font-bold text-zinc-500">{offer.active ? 'Active' : 'Paused'}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          checked={offer.active}
                          onChange={() => handleToggleOffer(offer.id)}
                        />
                        <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                      </label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Offer Modal */}
      {createModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between items-center p-6 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white">Create Promo Code</h3>
                <p className="text-sm text-zinc-500">Generate a new global offer.</p>
              </div>
              <button 
                onClick={() => setCreateModal(false)}
                className="p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Promo Code</label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                  <input 
                    type="text"
                    value={offerCode}
                    onChange={(e) => setOfferCode(e.target.value.toUpperCase())}
                    placeholder="e.g. DIWALI20" 
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-black tracking-widest uppercase" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Discount Type</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setOfferType('percentage')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-bold transition-colors ${
                      offerType === 'percentage' 
                        ? 'border-[#1B6B4F] bg-emerald-50 text-[#1B6B4F] dark:bg-emerald-900/20 dark:text-emerald-400' 
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Percent className="w-4 h-4" /> Percentage
                  </button>
                  <button 
                    onClick={() => setOfferType('flat')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-bold transition-colors ${
                      offerType === 'flat' 
                        ? 'border-[#1B6B4F] bg-emerald-50 text-[#1B6B4F] dark:bg-emerald-900/20 dark:text-emerald-400' 
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <IndianRupee className="w-4 h-4" /> Flat Rate
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    {offerType === 'percentage' ? 'Discount %' : 'Discount Amount (₹)'}
                  </label>
                  <input type="number" placeholder="e.g. 20" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
                </div>
                {offerType === 'percentage' && (
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Max Discount (₹)</label>
                    <input type="number" placeholder="e.g. 150" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
                  </div>
                )}
                {offerType === 'flat' && (
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Min Order Value (₹)</label>
                    <input type="number" placeholder="e.g. 499" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
                  </div>
                )}
              </div>
              
              {offerType === 'percentage' && (
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Min Order Value (₹)</label>
                  <input type="number" placeholder="e.g. 199" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" />
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Expiry Date</label>
                <input type="date" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium" />
              </div>

            </div>
            
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={handleCreateOffer}
                disabled={!offerCode.trim()}
                className="w-full py-3 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4" /> Save Promo Code
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
