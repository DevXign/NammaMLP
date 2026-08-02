import React, { useState } from 'react';
import { Fingerprint, Search, CheckCircle2, XCircle, Clock, FileText, X } from 'lucide-react';

export const KYCVerification: React.FC = () => {
  const [entityType, setEntityType] = useState<'business' | 'rider'>('business');
  const [statusFilter, setStatusFilter] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [drawer, setDrawer] = useState<{ isOpen: boolean; item: any | null }>({ isOpen: false, item: null });
  const [rejectReason, setRejectReason] = useState('');

  const kycData: Record<string, any[]> = {
    business_pending: [
      { id: 'KYC-B01', name: 'Fresh Mart', type: 'Grocery Store', submitted: '2026-08-01', documents: ['GST Certificate', 'FSSAI License', 'Owner Aadhar'], phone: '+91 98765 11111' },
      { id: 'KYC-B02', name: 'MediCare Plus', type: 'Pharmacy', submitted: '2026-08-02', documents: ['Drug License', 'GST Certificate', 'Owner PAN'], phone: '+91 98765 22222' },
    ],
    business_approved: [
      { id: 'KYC-B00', name: 'Tiramisu Bakery', type: 'Restaurant', submitted: '2026-07-15', approvedOn: '2026-07-16', documents: ['FSSAI License', 'GST Certificate'], phone: '+91 98765 33333' },
    ],
    business_rejected: [
      { id: 'KYC-B99', name: 'Unknown Shop', type: 'General', submitted: '2026-07-20', rejectedOn: '2026-07-21', reason: 'Blurry documents — unreadable GST number', documents: ['GST Certificate'], phone: '+91 98765 44444' },
    ],
    rider_pending: [
      { id: 'KYC-R01', name: 'Suresh Singh', vehicle: 'Bike - KA-01-1234', submitted: '2026-08-01', documents: ['Driving License', 'Aadhar Card', 'Vehicle RC'], phone: '+91 87654 11111' },
    ],
    rider_approved: [
      { id: 'KYC-R00', name: 'Ramesh Kumar', vehicle: 'Bike - KA-02-5678', submitted: '2026-07-10', approvedOn: '2026-07-11', documents: ['Driving License', 'Aadhar Card'], phone: '+91 87654 22222' },
    ],
    rider_rejected: [],
  };

  const currentKey = `${entityType}_${statusFilter}`;
  const items = kycData[currentKey] || [];

  const handleApprove = () => {
    console.log(`Approved KYC: ${drawer.item?.id}`);
    setDrawer({ isOpen: false, item: null });
  };

  const handleReject = () => {
    console.log(`Rejected KYC: ${drawer.item?.id} — Reason: ${rejectReason}`);
    setDrawer({ isOpen: false, item: null });
    setRejectReason('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Fingerprint className="w-6 h-6 text-[#1B6B4F]" />
          KYC Verification
        </h2>
        <p className="text-sm text-zinc-500">Review and approve identity documents for businesses and riders.</p>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setEntityType('business')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${entityType === 'business' ? 'bg-zinc-900 dark:bg-white text-white dark:text-black' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>Businesses</button>
            <button onClick={() => setEntityType('rider')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${entityType === 'rider' ? 'bg-zinc-900 dark:bg-white text-white dark:text-black' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>Riders</button>
          </div>
          <div className="flex items-center gap-2">
            {(['pending', 'approved', 'rejected'] as const).map(s => (
              <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${statusFilter === s ? (s === 'pending' ? 'bg-yellow-100 text-yellow-700' : s === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700') : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}>
                {s} {s === 'pending' && items.length > 0 && <span className="ml-1 px-1 py-0.5 bg-yellow-200 text-yellow-800 rounded text-[10px]">{items.length}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {items.length === 0 ? (
            <div className="p-12 text-center text-zinc-500">
              <Fingerprint className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-bold">No {statusFilter} {entityType} KYC requests.</p>
            </div>
          ) : items.map(item => (
            <button key={item.id} onClick={() => setDrawer({ isOpen: true, item })} className="w-full flex items-center justify-between p-5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors text-left">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-zinc-900 dark:text-white">{item.name}</h4>
                  <span className="text-[10px] font-bold text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">{item.id}</span>
                </div>
                <p className="text-sm text-zinc-500">{item.type || item.vehicle}</p>
                <p className="text-xs text-zinc-400 mt-1">Submitted: {item.submitted}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-zinc-400">{item.documents?.length || 0} docs</span>
                <FileText className="w-4 h-4 text-zinc-400" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Review Drawer */}
      {drawer.isOpen && drawer.item && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-zinc-900 h-full shadow-2xl flex flex-col border-l border-zinc-200 dark:border-zinc-800">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-start bg-zinc-50 dark:bg-zinc-900/80">
              <div>
                <h3 className="font-black text-zinc-900 dark:text-white">{drawer.item.name}</h3>
                <p className="text-sm text-zinc-500">{drawer.item.type || drawer.item.vehicle} · {drawer.item.phone}</p>
              </div>
              <button onClick={() => { setDrawer({ isOpen: false, item: null }); setRejectReason(''); }} className="p-2 text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <h4 className="font-bold text-zinc-900 dark:text-white mb-3">Submitted Documents</h4>
                <div className="space-y-3">
                  {drawer.item.documents?.map((doc: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700">
                      <FileText className="w-5 h-5 text-blue-500 shrink-0" />
                      <div className="flex-1">
                        <p className="font-bold text-sm text-zinc-900 dark:text-white">{doc}</p>
                        <p className="text-xs text-zinc-500">Uploaded {drawer.item.submitted}</p>
                      </div>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">View</span>
                    </div>
                  ))}
                </div>
              </div>

              {statusFilter === 'rejected' && drawer.item.reason && (
                <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-200 dark:border-red-900/30">
                  <p className="text-xs font-bold text-red-600 mb-1">Rejection Reason</p>
                  <p className="text-sm text-red-700 dark:text-red-400">{drawer.item.reason}</p>
                </div>
              )}

              {statusFilter === 'pending' && (
                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-6">
                  <label className="block text-sm font-bold text-red-600 mb-2">Rejection Reason (required to reject)</label>
                  <textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} rows={2} placeholder="e.g. Blurry document, expired license..." className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white resize-none text-sm" />
                </div>
              )}
            </div>

            {statusFilter === 'pending' && (
              <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 flex justify-end gap-3">
                <button onClick={handleReject} disabled={!rejectReason.trim()} className="px-6 py-2.5 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                  <XCircle className="w-4 h-4" /> Reject
                </button>
                <button onClick={handleApprove} className="px-6 py-2.5 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Approve
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
