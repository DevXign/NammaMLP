import React, { useState } from 'react';
import { Users, Search, ShoppingBag, Wallet, Ban, ChevronRight, X, IndianRupee, ShieldAlert } from 'lucide-react';

export const CustomerManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals/Drawers state
  const [customerDrawer, setCustomerDrawer] = useState<{ isOpen: boolean; customer: any | null }>({ isOpen: false, customer: null });
  const [walletModal, setWalletModal] = useState<{ isOpen: boolean; customerId: string | null; name: string }>({ isOpen: false, customerId: null, name: '' });
  const [blockModal, setBlockModal] = useState<{ isOpen: boolean; customerId: string | null; name: string }>({ isOpen: false, customerId: null, name: '' });
  
  const [fundAmount, setFundAmount] = useState('');
  const [blockReason, setBlockReason] = useState('');

  // Mock Data
  const customers = [
    { id: 'C901', name: 'Arjun M', phone: '+91 9988776655', orders: 42, ltv: 15400, wallet: 150, status: 'active', joined: '2025-01-15' },
    { id: 'C902', name: 'Sneha Rao', phone: '+91 8877665544', orders: 12, ltv: 3200, wallet: 0, status: 'active', joined: '2026-03-22' },
    { id: 'C903', name: 'Rahul Desai', phone: '+91 7766554433', orders: 89, ltv: 45000, wallet: 500, status: 'active', joined: '2024-11-05' },
    { id: 'C904', name: 'Priya K', phone: '+91 6655443322', orders: 2, ltv: 450, wallet: 0, status: 'blocked', joined: '2026-07-10' },
  ];

  const filteredCustomers = customers.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.phone.includes(searchTerm));

  const handleAddFunds = () => {
    console.log(`Adding ₹${fundAmount} to ${walletModal.name}'s wallet.`);
    setWalletModal({ isOpen: false, customerId: null, name: '' });
    setFundAmount('');
  };

  const handleBlockUser = () => {
    console.log(`Blocking user ${blockModal.name} for: ${blockReason}`);
    setBlockModal({ isOpen: false, customerId: null, name: '' });
    setBlockReason('');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-[#1B6B4F]" />
            Customer Management
          </h2>
          <p className="text-sm text-zinc-500">View user profiles, order history, and manage wallets.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Search */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-end">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-80 text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Total Orders</th>
                <th className="px-6 py-4 font-semibold">Lifetime Value (LTV)</th>
                <th className="px-6 py-4 font-semibold">Wallet</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group cursor-pointer" onClick={() => setCustomerDrawer({ isOpen: true, customer })}>
                  <td className="px-6 py-4">
                    <div className="font-bold text-zinc-900 dark:text-white">{customer.name}</div>
                    <div className="text-xs text-zinc-500 mt-1">{customer.phone}</div>
                    <div className="text-[10px] text-zinc-400 mt-0.5">Joined: {customer.joined}</div>
                  </td>
                  <td className="px-6 py-4">
                    {customer.status === 'active' ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold">
                        Blocked
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-zinc-400" />
                      <span className="font-bold text-zinc-900 dark:text-white">{customer.orders}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-zinc-900 dark:text-white font-bold">
                    ₹{customer.ltv.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold ${customer.wallet > 0 ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'}`}>
                      <Wallet className="w-3 h-3" />
                      ₹{customer.wallet}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => setWalletModal({ isOpen: true, customerId: customer.id, name: customer.name })}
                        className="p-2 text-zinc-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors" 
                        title="Add Wallet Funds"
                      >
                        <IndianRupee className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setBlockModal({ isOpen: true, customerId: customer.id, name: customer.name })}
                        className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" 
                        title={customer.status === 'blocked' ? "Unblock User" : "Block User"}
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Details Drawer */}
      {customerDrawer.isOpen && customerDrawer.customer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white">{customerDrawer.customer.name}</h3>
                <p className="text-sm text-zinc-500">{customerDrawer.customer.phone}</p>
              </div>
              <button 
                onClick={() => setCustomerDrawer({ isOpen: false, customer: null })}
                className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-50 dark:bg-black p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <p className="text-xs font-bold text-zinc-500 uppercase">LTV</p>
                  <p className="text-lg font-black text-zinc-900 dark:text-white mt-1">₹{customerDrawer.customer.ltv.toLocaleString('en-IN')}</p>
                </div>
                <div className="bg-zinc-50 dark:bg-black p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <p className="text-xs font-bold text-zinc-500 uppercase">Orders</p>
                  <p className="text-lg font-black text-zinc-900 dark:text-white mt-1">{customerDrawer.customer.orders}</p>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3">Recent Orders</h4>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
                      <div>
                        <p className="text-sm font-bold text-zinc-900 dark:text-white">Tiramisu Bakery</p>
                        <p className="text-xs text-zinc-500">2 days ago • ₹450</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">Delivered</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Wallet Funds Modal */}
      {walletModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-4">
                <Wallet className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Credit Wallet</h3>
              <p className="text-sm text-zinc-500 mb-6">Add promotional or refund credits to <strong>{walletModal.name}</strong>'s wallet.</p>
              
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Amount (₹)</label>
                <input 
                  type="number"
                  value={fundAmount}
                  onChange={(e) => setFundAmount(e.target.value)}
                  placeholder="e.g. 50" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-bold" 
                />
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setWalletModal({ isOpen: false, customerId: null, name: '' })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddFunds}
                disabled={!fundAmount || parseInt(fundAmount) <= 0}
                className="px-4 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Credit Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Block User Modal */}
      {blockModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                <ShieldAlert className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Block {blockModal.name}?</h3>
              <p className="text-sm text-zinc-500 mb-6">This user will no longer be able to place orders on NammaMLP.</p>
              
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Reason for blocking</label>
                <textarea 
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  rows={3} 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white resize-none" 
                  placeholder="e.g. Fraudulent activity..."
                />
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setBlockModal({ isOpen: false, customerId: null, name: '' })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleBlockUser}
                disabled={!blockReason.trim()}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Block User
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
