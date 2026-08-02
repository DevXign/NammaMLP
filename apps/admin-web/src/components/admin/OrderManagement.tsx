import React, { useState } from 'react';
import { ShoppingBag, Search, Map, Clock, AlertTriangle, CheckCircle2, ChevronRight, X, Motorbike, MapPin } from 'lucide-react';

export const OrderManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'live' | 'past'>('live');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [assignmentModal, setAssignmentModal] = useState<{ isOpen: boolean; orderId: string | null }>({ isOpen: false, orderId: null });
  const [selectedRider, setSelectedRider] = useState('');
  
  const [cancelModal, setCancelModal] = useState<{ isOpen: boolean; orderId: string | null }>({ isOpen: false, orderId: null });
  const [cancelReason, setCancelReason] = useState('');

  // Mock Data
  const liveOrders = [
    { id: 'ORD-5091', customer: 'Arjun M', restaurant: 'Tiramisu Bakery', amount: 450, status: 'preparing', time: '10 mins ago', address: 'Mahalingapura, 587312' },
    { id: 'ORD-5092', customer: 'Sneha Rao', restaurant: 'Burger King', amount: 320, status: 'ready', time: '5 mins ago', address: 'Near Bus Stand, Mahalingapura' },
    { id: 'ORD-5093', customer: 'Rahul Desai', restaurant: 'Apollo Pharmacy', amount: 1250, status: 'on_way', time: '2 mins ago', address: 'Main Road, Mahalingapura' },
  ];

  const pastOrders = [
    { id: 'ORD-4011', customer: 'Priya K', restaurant: 'Nandhana Palace', amount: 850, status: 'delivered', date: '2026-08-01 14:30' },
    { id: 'ORD-4012', customer: 'Arjun M', restaurant: 'Tiramisu Bakery', amount: 120, status: 'cancelled', date: '2026-08-01 12:15' },
  ];

  const filteredLive = liveOrders.filter(o => o.id.includes(searchTerm) || o.customer.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredPast = pastOrders.filter(o => o.id.includes(searchTerm) || o.customer.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAssignRider = () => {
    console.log(`Manually assigned order ${assignmentModal.orderId} to rider ${selectedRider}`);
    setAssignmentModal({ isOpen: false, orderId: null });
    setSelectedRider('');
  };

  const handleCancelOrder = () => {
    console.log(`Cancelled order ${cancelModal.orderId}. Reason: ${cancelReason}`);
    setCancelModal({ isOpen: false, orderId: null });
    setCancelReason('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-[#1B6B4F]" />
            Order Management
          </h2>
          <p className="text-sm text-zinc-500">Monitor live orders, handle manual assignments, and process cancellations.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Tabs & Search */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('live')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'live' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Live Orders
              <span className="ml-2 px-1.5 py-0.5 bg-red-100 text-red-700 rounded-md text-[10px] animate-pulse">{liveOrders.length}</span>
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'past' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Past Orders
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search Order ID or Customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          {activeTab === 'live' ? (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="px-6 py-4 font-semibold">Order Details</th>
                  <th className="px-6 py-4 font-semibold">Customer & Delivery</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filteredLive.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-black text-zinc-900 dark:text-white">{order.id}</div>
                      <div className="text-sm font-bold text-zinc-700 dark:text-zinc-300 mt-1">{order.restaurant}</div>
                      <div className="text-xs font-bold text-[#1B6B4F] dark:text-emerald-400 mt-0.5">₹{order.amount}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-zinc-900 dark:text-white">{order.customer}</div>
                      <div className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {order.address}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {order.status === 'preparing' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs font-bold"><Clock className="w-3.5 h-3.5" /> Preparing ({order.time})</span>}
                      {order.status === 'ready' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 text-xs font-bold"><AlertTriangle className="w-3.5 h-3.5" /> Ready for Pickup</span>}
                      {order.status === 'on_way' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs font-bold animate-pulse"><Map className="w-3.5 h-3.5" /> On the way</span>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {order.status === 'ready' && (
                          <button 
                            onClick={() => setAssignmentModal({ isOpen: true, orderId: order.id })}
                            className="px-3 py-1.5 bg-[#1B6B4F] text-white rounded-lg text-xs font-bold hover:bg-[#15543e] transition-colors"
                          >
                            Assign Rider
                          </button>
                        )}
                        <button 
                          onClick={() => setCancelModal({ isOpen: true, orderId: order.id })}
                          className="px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="px-6 py-4 font-semibold">Order Details</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filteredPast.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-black text-zinc-900 dark:text-white">{order.id}</div>
                      <div className="text-sm font-bold text-zinc-700 dark:text-zinc-300 mt-1">{order.restaurant}</div>
                      <div className="text-xs font-bold text-[#1B6B4F] dark:text-emerald-400 mt-0.5">₹{order.amount}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-zinc-900 dark:text-white">{order.customer}</div>
                    </td>
                    <td className="px-6 py-4">
                      {order.status === 'delivered' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold"><CheckCircle2 className="w-3.5 h-3.5" /> Delivered</span>}
                      {order.status === 'cancelled' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold"><X className="w-3.5 h-3.5" /> Cancelled</span>}
                    </td>
                    <td className="px-6 py-4 text-right text-zinc-500 font-medium">
                      {order.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Manual Assignment Modal */}
      {assignmentModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Manual Rider Assignment</h3>
              <p className="text-sm text-zinc-500 mb-6">Assign order <strong>{assignmentModal.orderId}</strong> to a specific rider. This overrides the auto-dispatch system.</p>
              
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Select Available Rider</label>
                <select 
                  value={selectedRider}
                  onChange={(e) => setSelectedRider(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                >
                  <option value="">-- Choose a rider --</option>
                  <option value="R101">Ramesh Kumar (Idle - 0.5km away)</option>
                  <option value="R103">Abdul Rahman (Idle - 1.2km away)</option>
                </select>
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setAssignmentModal({ isOpen: false, orderId: null })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleAssignRider}
                disabled={!selectedRider}
                className="px-4 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Assign Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Order Modal */}
      {cancelModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <h3 className="text-xl font-black text-red-600 mb-2">Cancel Order {cancelModal.orderId}?</h3>
              <p className="text-sm text-zinc-500 mb-6">This action is irreversible and will immediately refund the customer if they paid online.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Cancellation Reason</label>
                  <select 
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white"
                  >
                    <option value="">-- Select Reason --</option>
                    <option value="Restaurant Unresponsive">Restaurant Unresponsive</option>
                    <option value="Items Unavailable">Items Unavailable</option>
                    <option value="No Riders Available">No Riders Available</option>
                    <option value="Customer Requested">Customer Requested Cancellation</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setCancelModal({ isOpen: false, orderId: null })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Go Back
              </button>
              <button 
                onClick={handleCancelOrder}
                disabled={!cancelReason}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
