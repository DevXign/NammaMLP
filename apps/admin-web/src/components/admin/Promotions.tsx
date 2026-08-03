import React, { useState } from 'react';
import { Megaphone, Search, CheckCircle2, XCircle, Clock, ExternalLink, ShieldAlert, Image as ImageIcon, X } from 'lucide-react';

export const Promotions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved'>('pending');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals state
  const [reviewModal, setReviewModal] = useState<{ isOpen: boolean; promo: any | null }>({ isOpen: false, promo: null });
  const [rejectReason, setRejectReason] = useState('');

  // Mock Data
  const promos = [
    { id: 'PR-101', business: 'Tiramisu Bakery', type: 'Homepage Banner', dateRequested: '2026-08-01', duration: '7 Days', status: 'pending', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80', price: '₹1500' },
    { id: 'PR-102', business: 'Apollo Pharmacy', type: 'Category Top Placement', dateRequested: '2026-08-02', duration: '14 Days', status: 'pending', image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&q=80', price: '₹3000' },
  ];

  const approvedPromos = [
    { id: 'PR-099', business: 'Nandhana Palace', type: 'Homepage Banner', approvedOn: '2026-07-28', expiresOn: '2026-08-04', status: 'active' },
  ];

  const handleApprove = () => {
    console.log(`Approved promo ${reviewModal.promo.id}`);
    setReviewModal({ isOpen: false, promo: null });
  };

  const handleReject = () => {
    console.log(`Rejected promo ${reviewModal.promo.id} for reason: ${rejectReason}`);
    setReviewModal({ isOpen: false, promo: null });
    setRejectReason('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#1B6B4F]" />
            Promotions & Banners
          </h2>
          <p className="text-sm text-zinc-500">Review and approve paid promotional requests from businesses.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Tabs */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'pending' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Pending Approval
              {promos.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded-md text-[10px] animate-pulse">{promos.length}</span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('approved')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'approved' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Active Campaigns
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search business..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        {/* Pending Grid */}
        {activeTab === 'pending' && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promos.map((promo) => (
              <div key={promo.id} className="bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden group hover:border-[#1B6B4F]/30 transition-colors">
                <div className="h-40 bg-zinc-200 dark:bg-zinc-800 relative overflow-hidden">
                  <img src={promo.image} alt={promo.business} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <span className="absolute bottom-3 left-3 px-2 py-1 bg-yellow-500 text-black text-xs font-black rounded-md uppercase tracking-wider">{promo.type}</span>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-zinc-900 dark:text-white">{promo.business}</h4>
                      <p className="text-xs text-zinc-500 mt-1">Requested {promo.dateRequested}</p>
                    </div>
                    <span className="text-sm font-black text-[#1B6B4F] dark:text-emerald-400">{promo.price}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-400 bg-zinc-200/50 dark:bg-zinc-800/50 px-3 py-2 rounded-lg mb-5">
                    <Clock className="w-3.5 h-3.5" /> Duration: {promo.duration}
                  </div>

                  <button 
                    onClick={() => setReviewModal({ isOpen: true, promo })}
                    className="w-full py-2.5 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-bold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-900 dark:text-white shadow-sm flex justify-center items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" /> Review Creative
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Approved Table */}
        {activeTab === 'approved' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="px-6 py-4 font-semibold">Campaign Details</th>
                  <th className="px-6 py-4 font-semibold">Placement</th>
                  <th className="px-6 py-4 font-semibold">Timeline</th>
                  <th className="px-6 py-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {approvedPromos.map((promo) => (
                  <tr key={promo.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-zinc-900 dark:text-white">{promo.business}</div>
                      <div className="text-xs text-zinc-500 mt-1">ID: {promo.id}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">
                      {promo.type}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Live: {promo.approvedOn}</div>
                      <div className="text-xs text-red-500 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" /> Ends: {promo.expiresOn}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> Live on App</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Review Modal */}
      {reviewModal.isOpen && reviewModal.promo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-4 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-blue-500" />
                Review Creative: {reviewModal.promo.business}
              </h3>
              <button 
                onClick={() => setReviewModal({ isOpen: false, promo: null })}
                className="p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="aspect-[21/9] bg-zinc-100 dark:bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
                <img src={reviewModal.promo.image} alt="Creative" className="w-full h-full object-cover" />
              </div>
              
              <div className="bg-zinc-50 dark:bg-black p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-zinc-500 uppercase">Placement</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-1">{reviewModal.promo.type}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-500 uppercase">Duration</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-1">{reviewModal.promo.duration}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-500 uppercase">Revenue (Pre-paid)</p>
                  <p className="text-sm font-black text-[#1B6B4F] dark:text-emerald-400 mt-1">{reviewModal.promo.price}</p>
                </div>
              </div>

              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6">
                <label className="block text-sm font-bold text-red-600 mb-2 flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Reject Reason (Optional)</label>
                <textarea 
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  rows={2} 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-red-200 dark:border-red-900/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white resize-none" 
                  placeholder="e.g. Low quality image, violates content policy..."
                />
              </div>
            </div>
            
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button 
                onClick={handleReject}
                className="px-6 py-2.5 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded-xl transition-colors shadow-sm flex items-center gap-2"
              >
                <XCircle className="w-4 h-4" /> Reject
              </button>
              <button 
                onClick={handleApprove}
                className="px-6 py-2.5 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Approve & Go Live
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
