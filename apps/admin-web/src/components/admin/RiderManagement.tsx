import React, { useState } from 'react';
import { Bike, Search, MapPin, ShieldAlert, CheckCircle2, XCircle, Eye, AlertTriangle, X, ShieldCheck, Map } from 'lucide-react';

export const RiderManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'active' | 'pending'>('active');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [suspensionModal, setSuspensionModal] = useState<{ isOpen: boolean; riderId: string | null; riderName: string }>({ isOpen: false, riderId: null, riderName: '' });
  const [suspendReason, setSuspendReason] = useState('');
  
  const [locationModal, setLocationModal] = useState<{ isOpen: boolean; riderName: string }>({ isOpen: false, riderName: '' });

  // Mock Data
  const riders = [
    { id: 'R101', name: 'Ramesh Kumar', phone: '+91 9876543210', status: 'online', zone: 'North Zone', earnings: 12500, orders: 450 },
    { id: 'R102', name: 'Suresh Singh', phone: '+91 8765432109', status: 'on_delivery', zone: 'South Zone', earnings: 18200, orders: 620 },
    { id: 'R103', name: 'Abdul Rahman', phone: '+91 7654321098', status: 'offline', zone: 'Central', earnings: 9400, orders: 310 },
  ];

  const pendingRiders = [
    { id: 'P201', name: 'Vikram Reddy', phone: '+91 9123456780', appliedDate: '2026-08-01', vehicle: 'Honda Activa', docs: 'Aadhar, DL' },
    { id: 'P202', name: 'Pooja Sharma', phone: '+91 9871234560', appliedDate: '2026-08-02', vehicle: 'TVS Jupiter', docs: 'Aadhar (Missing DL)' },
  ];

  const filteredRiders = riders.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.phone.includes(searchTerm));
  const filteredPending = pendingRiders.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.phone.includes(searchTerm));

  const handleSuspend = () => {
    // Mock suspension API call
    console.log(`Suspending rider ${suspensionModal.riderId} for: ${suspendReason}`);
    setSuspensionModal({ isOpen: false, riderId: null, riderName: '' });
    setSuspendReason('');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Bike className="w-6 h-6 text-[#1B6B4F]" />
            Rider Management
          </h2>
          <p className="text-sm text-zinc-500">Track delivery fleet, verify new applications, and manage zones.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Tabs & Search */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('active')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'active' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Active Fleet ({riders.length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'pending' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Verification Queue
              {pendingRiders.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded-md text-[10px]">{pendingRiders.length}</span>
              )}
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          {activeTab === 'active' ? (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="px-6 py-4 font-semibold">Rider Info</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Zone Assignment</th>
                  <th className="px-6 py-4 font-semibold">Performance</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filteredRiders.map((rider) => (
                  <tr key={rider.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-zinc-900 dark:text-white">{rider.name}</div>
                      <div className="text-xs text-zinc-500 mt-1">{rider.phone}</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">ID: {rider.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      {rider.status === 'online' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>Online (Idle)</span>}
                      {rider.status === 'on_delivery' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>On Delivery</span>}
                      {rider.status === 'offline' && <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-xs font-bold"><div className="w-1.5 h-1.5 rounded-full bg-zinc-400"></div>Offline</span>}
                    </td>
                    <td className="px-6 py-4">
                      <select className="px-2 py-1 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#1B6B4F]">
                        <option value="North Zone" selected={rider.zone === 'North Zone'}>North Zone</option>
                        <option value="South Zone" selected={rider.zone === 'South Zone'}>South Zone</option>
                        <option value="Central" selected={rider.zone === 'Central'}>Central</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-zinc-900 dark:text-white">₹{rider.earnings.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-zinc-500">{rider.orders} Lifetime Orders</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => setLocationModal({ isOpen: true, riderName: rider.name })}
                          className="p-2 text-zinc-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" 
                          title="Live Location"
                        >
                          <MapPin className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setSuspensionModal({ isOpen: true, riderId: rider.id, riderName: rider.name })}
                          className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" 
                          title="Suspend Rider"
                        >
                          <ShieldAlert className="w-4 h-4" />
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
                  <th className="px-6 py-4 font-semibold">Applicant</th>
                  <th className="px-6 py-4 font-semibold">Vehicle</th>
                  <th className="px-6 py-4 font-semibold">Uploaded Documents</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filteredPending.map((rider) => (
                  <tr key={rider.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-zinc-900 dark:text-white">{rider.name}</div>
                      <div className="text-xs text-zinc-500 mt-1">{rider.phone}</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">Applied: {rider.appliedDate}</div>
                    </td>
                    <td className="px-6 py-4 text-zinc-700 dark:text-zinc-300 font-medium">{rider.vehicle}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md border border-zinc-200 dark:border-zinc-700">
                        {rider.docs}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="flex items-center gap-1 px-3 py-1.5 bg-[#1B6B4F] text-white rounded-lg text-xs font-bold hover:bg-[#15543e]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100">
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Suspension Modal */}
      {suspensionModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Suspend {suspensionModal.riderName}?</h3>
              <p className="text-sm text-zinc-500 mb-6">This will immediately block the rider from accepting new orders. Please provide a reason.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Reason Category</label>
                  <select className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white">
                    <option>Customer Complaint</option>
                    <option>Business Complaint</option>
                    <option>Inactivity</option>
                    <option>Missing Documents</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Detailed Reason</label>
                  <textarea 
                    value={suspendReason}
                    onChange={(e) => setSuspendReason(e.target.value)}
                    rows={3} 
                    className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white resize-none" 
                    placeholder="Provide details..."
                  />
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setSuspensionModal({ isOpen: false, riderId: null, riderName: '' })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSuspend}
                disabled={!suspendReason.trim()}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Suspension
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Location Map Modal */}
      {locationModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col h-[80vh]">
            <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <Map className="w-5 h-5 text-blue-500" />
                Live Tracking: {locationModal.riderName}
              </h3>
              <button 
                onClick={() => setLocationModal({ isOpen: false, riderName: '' })}
                className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 bg-zinc-100 dark:bg-zinc-800/50 relative overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-4 animate-bounce" />
                <p className="font-bold text-zinc-900 dark:text-white">Map Integration Placeholder</p>
                <p className="text-sm text-zinc-500">Google Maps API will render here.</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
