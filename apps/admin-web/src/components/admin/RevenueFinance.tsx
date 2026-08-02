import React, { useState } from 'react';
import { Wallet, IndianRupee, Download, Search, CheckCircle2, FileText, ArrowRightLeft, TrendingUp } from 'lucide-react';

export const RevenueFinance: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'settlements' | 'gst'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [settlementModal, setSettlementModal] = useState<{ isOpen: boolean; request: any | null }>({ isOpen: false, request: null });
  const [transactionRef, setTransactionRef] = useState('');

  // Mock Data
  const settlementRequests = [
    { id: 'SET-901', business: 'Tiramisu Bakery', amount: 14500, date: '2026-08-01', status: 'pending', account: 'XXXX-XXXX-1234 (HDFC)' },
    { id: 'SET-902', business: 'Nandhana Palace', amount: 45200, date: '2026-07-30', status: 'completed', account: 'XXXX-XXXX-9876 (SBI)' },
  ];

  const filteredSettlements = settlementRequests.filter(s => s.business.toLowerCase().includes(searchTerm.toLowerCase()) || s.id.includes(searchTerm));

  const handleProcessSettlement = () => {
    console.log(`Processed settlement ${settlementModal.request.id} with ref: ${transactionRef}`);
    setSettlementModal({ isOpen: false, request: null });
    setTransactionRef('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Wallet className="w-6 h-6 text-[#1B6B4F]" />
            Revenue & Finance
          </h2>
          <p className="text-sm text-zinc-500">Track platform commissions, process merchant payouts, and export reports.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Tabs */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'overview' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Earnings Overview
            </button>
            <button
              onClick={() => setActiveTab('settlements')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'settlements' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Payout Settlements
              {settlementRequests.filter(s => s.status === 'pending').length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded-md text-[10px] animate-pulse">
                  {settlementRequests.filter(s => s.status === 'pending').length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('gst')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'gst' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Tax & GST Reports
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-900/50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl flex items-center justify-center">
                      <IndianRupee className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mb-1">Total Platform Earnings</p>
                  <h3 className="text-3xl font-black text-emerald-900 dark:text-emerald-400">₹45,230</h3>
                  <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-2">+12% from last month</p>
                </div>
                
                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-zinc-800 rounded-xl flex items-center justify-center mb-4">
                    <ArrowRightLeft className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                  </div>
                  <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400 mb-1">Total Order Volume (GMV)</p>
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white">₹3,45,000</h3>
                </div>

                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <div className="w-10 h-10 bg-zinc-200 dark:bg-zinc-800 rounded-xl flex items-center justify-center mb-4">
                    <Wallet className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                  </div>
                  <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400 mb-1">Pending Payouts</p>
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white">₹14,500</h3>
                </div>
              </div>
            </div>
          )}

          {/* Settlements Tab */}
          {activeTab === 'settlements' && (
            <div className="space-y-4">
              <div className="flex justify-end mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder="Search by business name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Request ID</th>
                      <th className="px-6 py-4 font-semibold">Business</th>
                      <th className="px-6 py-4 font-semibold">Amount</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {filteredSettlements.map((req) => (
                      <tr key={req.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-zinc-900 dark:text-white">{req.id}</div>
                          <div className="text-xs text-zinc-500 mt-1">{req.date}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-zinc-900 dark:text-white">{req.business}</div>
                          <div className="text-xs text-zinc-500 mt-1 font-mono">{req.account}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-black text-zinc-900 dark:text-white">₹{req.amount.toLocaleString('en-IN')}</div>
                        </td>
                        <td className="px-6 py-4">
                          {req.status === 'pending' ? (
                            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs font-bold">Pending Approval</span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold"><CheckCircle2 className="w-3.5 h-3.5" /> Processed</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          {req.status === 'pending' && (
                            <button 
                              onClick={() => setSettlementModal({ isOpen: true, request: req })}
                              className="px-4 py-2 bg-[#1B6B4F] text-white rounded-lg text-xs font-bold hover:bg-[#15543e] transition-colors"
                            >
                              Process Payout
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GST Tab */}
          {activeTab === 'gst' && (
            <div className="max-w-2xl">
              <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
                <div className="w-12 h-12 bg-[#1B6B4F]/10 rounded-xl flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-[#1B6B4F]" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Export GST Compliance Report</h3>
                <p className="text-sm text-zinc-500 mb-6">Download a complete ledger of all platform commissions, merchant earnings, and collected taxes (CGST/SGST) for your accountant.</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 mb-1.5">Start Date</label>
                    <input type="date" className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 mb-1.5">End Date</label>
                    <input type="date" className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>
                </div>
                
                <button className="flex items-center gap-2 px-6 py-3 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold hover:bg-[#15543e] transition-colors">
                  <Download className="w-4 h-4" />
                  Download Excel Report
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Process Settlement Modal */}
      {settlementModal.isOpen && settlementModal.request && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Process Settlement</h3>
              <p className="text-sm text-zinc-500 mb-6">Record the successful bank transfer for <strong>{settlementModal.request.business}</strong>.</p>
              
              <div className="bg-zinc-50 dark:bg-black rounded-xl p-4 mb-6 border border-zinc-200 dark:border-zinc-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-zinc-500">Amount to Transfer</span>
                  <span className="text-lg font-black text-zinc-900 dark:text-white">₹{settlementModal.request.amount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-zinc-500">Beneficiary Account</span>
                  <span className="text-sm font-mono text-zinc-900 dark:text-white">{settlementModal.request.account}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Bank Transaction UTR / Ref Number</label>
                <input 
                  type="text"
                  value={transactionRef}
                  onChange={(e) => setTransactionRef(e.target.value)}
                  placeholder="e.g. HDFC0001234567" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-mono" 
                />
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setSettlementModal({ isOpen: false, request: null })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleProcessSettlement}
                disabled={!transactionRef.trim()}
                className="px-4 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Mark as Paid
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
