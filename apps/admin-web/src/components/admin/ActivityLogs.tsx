import React, { useState } from 'react';
import { Activity, Search, Filter, User, Store, ShieldCheck, Radio, Settings, ChevronDown } from 'lucide-react';

export const ActivityLogs: React.FC = () => {
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedLog, setExpandedLog] = useState<string | null>(null);

  const logs = [
    { id: 'LOG-001', actor: 'Super Admin', role: 'super_admin', action: 'Changed global commission rate from 12% to 15%', entity: 'Platform Settings', time: '2 mins ago', type: 'update', payload: { field: 'commission_rate', old: '12%', new: '15%' } },
    { id: 'LOG-002', actor: 'Kavya S', role: 'ops_admin', action: 'Approved business: Tiramisu Bakery', entity: 'KYC Verification', time: '15 mins ago', type: 'create', payload: { business_id: 'BIZ-042', status: 'approved' } },
    { id: 'LOG-003', actor: 'Tiramisu Bakery', role: 'business', action: 'Updated menu — added 3 new items', entity: 'Menu Management', time: '1 hour ago', type: 'update', payload: { items_added: ['Chocolate Truffle', 'Red Velvet', 'Mango Mousse'] } },
    { id: 'LOG-004', actor: 'System', role: 'system', action: 'Broadcast sent to 1,245 users: Weekend Offer!', entity: 'Broadcast Center', time: '2 hours ago', type: 'create', payload: { audience: 'All Users', delivered: 1245, opened: 890 } },
    { id: 'LOG-005', actor: 'Super Admin', role: 'super_admin', action: 'Blocked customer: Rahul Desai (Spam orders)', entity: 'Customer Management', time: '3 hours ago', type: 'delete', payload: { user_id: 'USR-103', reason: 'Spam orders' } },
    { id: 'LOG-006', actor: 'Finance Team', role: 'finance_admin', action: 'Processed payout ₹14,500 to Nandhana Palace', entity: 'Revenue & Finance', time: '5 hours ago', type: 'update', payload: { settlement_id: 'SET-901', amount: 14500, utr: 'HDFC0001234567' } },
    { id: 'LOG-007', actor: 'System', role: 'system', action: 'Auto-expired coupon: MONSOON30', entity: 'Scheduled Tasks', time: 'Yesterday', type: 'delete', payload: { coupon: 'MONSOON30', reason: 'Past expiry date' } },
  ];

  const filteredLogs = logs.filter(log => {
    const matchesType = filterType === 'all' || log.type === filterType;
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) || log.actor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'super_admin': return <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-[10px] font-bold">Super Admin</span>;
      case 'ops_admin': return <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded text-[10px] font-bold">Ops Admin</span>;
      case 'finance_admin': return <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded text-[10px] font-bold">Finance</span>;
      case 'business': return <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded text-[10px] font-bold">Business</span>;
      case 'system': return <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-400 rounded text-[10px] font-bold">System</span>;
      default: return null;
    }
  };

  const getTypeDot = (type: string) => {
    switch (type) {
      case 'create': return 'bg-emerald-500';
      case 'update': return 'bg-blue-500';
      case 'delete': return 'bg-red-500';
      default: return 'bg-zinc-400';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-[#1B6B4F]" />
            Activity Logs
          </h2>
          <p className="text-sm text-zinc-500">Every important action on the platform, recorded in real-time.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            {['all', 'create', 'update', 'delete'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors capitalize ${
                  filterType === type ? 'bg-zinc-900 dark:bg-white text-white dark:text-black' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {type === 'all' ? 'All Actions' : type}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input type="text" placeholder="Search logs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-56 text-zinc-900 dark:text-white" />
          </div>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {filteredLogs.map(log => (
            <div key={log.id}>
              <button 
                onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)}
                className="w-full flex items-start gap-4 p-5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors text-left"
              >
                <div className="relative mt-1 shrink-0">
                  <div className={`w-2.5 h-2.5 rounded-full ${getTypeDot(log.type)}`}></div>
                  <div className="absolute top-3 left-1 w-px h-8 bg-zinc-200 dark:bg-zinc-800"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-bold text-sm text-zinc-900 dark:text-white">{log.actor}</span>
                    {getRoleBadge(log.role)}
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{log.action}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-zinc-400">
                    <span>{log.time}</span>
                    <span>·</span>
                    <span className="font-bold">{log.entity}</span>
                  </div>
                </div>
                <ChevronDown className={`w-4 h-4 text-zinc-400 shrink-0 mt-1 transition-transform ${expandedLog === log.id ? 'rotate-180' : ''}`} />
              </button>
              
              {expandedLog === log.id && (
                <div className="px-12 pb-5">
                  <div className="bg-zinc-50 dark:bg-zinc-900/80 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-600 dark:text-zinc-400 overflow-x-auto">
                    <pre>{JSON.stringify(log.payload, null, 2)}</pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
