import React, { useState } from 'react';
import { AlertTriangle, Search, ShieldAlert, Ban, Eye, X } from 'lucide-react';

export const FraudDetection: React.FC = () => {
  const [expandedFlag, setExpandedFlag] = useState<string | null>(null);

  const [flags, setFlags] = useState([
    { id: 'FRD-01', severity: 'critical', type: 'Fake Orders', user: 'Unknown User #4521', description: '14 orders placed and cancelled within 30 minutes. All COD. Likely testing the system.', evidence: 'Order IDs: ORD-4500 to ORD-4514. All cancelled within 2 mins of placement.', time: '1 hour ago' },
    { id: 'FRD-02', severity: 'warning', type: 'Excessive Cancellations', user: 'Rahul Desai', description: 'Customer has cancelled 8 out of last 10 orders. Cancellation rate: 80%.', evidence: 'Pattern: Places order → waits for restaurant to confirm → cancels immediately.', time: '3 hours ago' },
    { id: 'FRD-03', severity: 'warning', type: 'Spam Business', user: 'XYZ Traders', description: 'Business uploaded 200+ menu items in 5 minutes with identical descriptions. Likely bot activity.', evidence: 'All items named "Product A", "Product B" etc. with ₹1 price.', time: '5 hours ago' },
    { id: 'FRD-04', severity: 'critical', type: 'Duplicate Accounts', user: 'Multiple accounts', description: '3 accounts registered from the same device ID and IP address within 10 minutes.', evidence: 'Device: Samsung A14 (IMEI: XXXX). IPs: 103.21.XX.XX. Phone numbers all start with +91 70XX.', time: 'Yesterday' },
  ]);

  const handleDismiss = (id: string) => {
    setFlags(flags.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-[#1B6B4F]" />
          Fraud & Abuse Detection
        </h2>
        <p className="text-sm text-zinc-500">Automatically flagged suspicious activities across the platform.</p>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm divide-y divide-zinc-100 dark:divide-zinc-800">
        {flags.length === 0 ? (
          <div className="p-12 text-center text-zinc-500">
            <ShieldAlert className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-bold text-lg text-zinc-900 dark:text-white">All Clear!</p>
            <p className="text-sm">No suspicious activity detected.</p>
          </div>
        ) : flags.map(flag => (
          <div key={flag.id}>
            <button onClick={() => setExpandedFlag(expandedFlag === flag.id ? null : flag.id)} className="w-full flex items-start gap-4 p-5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors text-left">
              <div className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${flag.severity === 'critical' ? 'bg-red-500 animate-pulse' : 'bg-yellow-500'}`}></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${flag.severity === 'critical' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'}`}>{flag.severity}</span>
                  <span className="text-xs font-bold text-zinc-500">{flag.type}</span>
                </div>
                <p className="font-bold text-zinc-900 dark:text-white text-sm">{flag.user}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{flag.description}</p>
                <p className="text-xs text-zinc-400 mt-2">{flag.time}</p>
              </div>
            </button>
            
            {expandedFlag === flag.id && (
              <div className="px-12 pb-5 space-y-4">
                <div className="bg-zinc-50 dark:bg-zinc-900/80 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800">
                  <p className="text-xs font-bold text-zinc-500 uppercase mb-2">Evidence</p>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300">{flag.evidence}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleDismiss(flag.id)} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-lg text-xs font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">Dismiss</button>
                  <button className="px-4 py-2 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 rounded-lg text-xs font-bold hover:bg-yellow-100 transition-colors flex items-center gap-1"><Eye className="w-3 h-3" /> Warn User</button>
                  <button className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors flex items-center gap-1"><Ban className="w-3 h-3" /> Block Account</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
