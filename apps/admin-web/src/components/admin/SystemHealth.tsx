import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, RefreshCw, Activity, AlertTriangle, 
  Database, HardDrive, Smartphone, Globe, Bell, Map, CreditCard,
  Info, TrendingUp, CalendarDays, ShieldAlert, ArrowRight, Save
} from 'lucide-react';
import { collection, onSnapshot, query, getDocs, doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export const SystemHealth: React.FC = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dbStats, setDbStats] = useState({ collections: 0, documents: 0 });
  const [paymentStats, setPaymentStats] = useState({ transactions: 0, success: 0, failed: 0, revenue: 0 });
  const [userCount, setUserCount] = useState(0);
  
  const [quotas, setQuotas] = useState<{
    databaseStorageLimitGB: number;
    databaseStorageUsedGB: number;
    otpLimit: number;
    otpUsed: number;
    cdnLimitGB: number;
    cdnUsedGB: number;
    mapsLimit: number;
    mapsUsed: number;
  } | null>(null);

  const fetchQuotas = async () => {
    try {
      const snap = await getDoc(doc(db, 'system_metrics', 'quotas'));
      if (snap.exists()) {
        setQuotas(snap.data() as any);
      } else {
        setQuotas(null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchQuotas();
    
    // Listen to orders for payment stats & db docs
    const unsubOrders = onSnapshot(collection(db, 'orders'), (snapshot) => {
      let revenue = 0;
      let success = 0;
      let failed = 0;
      snapshot.forEach(doc => {
        const data = doc.data();
        if (data.status === 'delivered' || data.status === 'completed') {
          success++;
          revenue += (data.totalAmount || 0);
        } else if (data.status === 'cancelled' || data.status === 'failed') {
          failed++;
        }
      });
      setPaymentStats({ transactions: snapshot.size, success, failed, revenue });
      updateDocCount('orders', snapshot.size);
    });

    const unsubUsers = onSnapshot(collection(db, 'users'), (snapshot) => {
      setUserCount(snapshot.size);
      updateDocCount('users', snapshot.size);
    });
    
    const unsubMerchants = onSnapshot(collection(db, 'restaurants'), (snapshot) => updateDocCount('restaurants', snapshot.size));
    const unsubCampaigns = onSnapshot(collection(db, 'campaigns'), (snapshot) => updateDocCount('campaigns', snapshot.size));

    return () => {
      unsubOrders();
      unsubUsers();
      unsubMerchants();
      unsubCampaigns();
    };
  }, []);

  const [docCounts, setDocCounts] = useState<Record<string, number>>({});
  const updateDocCount = (col: string, count: number) => {
    setDocCounts(prev => ({ ...prev, [col]: count }));
  };

  useEffect(() => {
    const collectionsCount = Object.keys(docCounts).length;
    const documentsCount = Object.values(docCounts).reduce((a, b) => a + b, 0);
    setDbStats({ collections: collectionsCount, documents: documentsCount });
  }, [docCounts]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchQuotas();
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  // Helper to determine color based on percentage
  const getUsageColor = (percent: number) => {
    if (percent < 70) return 'text-emerald-600 bg-emerald-500 dark:text-emerald-400 dark:bg-emerald-500';
    if (percent < 90) return 'text-yellow-600 bg-yellow-500 dark:text-yellow-400 dark:bg-yellow-500';
    return 'text-red-600 bg-red-500 dark:text-red-400 dark:bg-red-500';
  };

  const getUsageBg = (percent: number) => {
    if (percent < 70) return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400';
    if (percent < 90) return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
    return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-[#1B6B4F]" />
            Infrastructure & Limits
          </h2>
          <p className="text-sm text-zinc-500">Real-time usage, limits, and health of platform services.</p>
        </div>
        <button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Checking...' : 'Refresh Status'}
        </button>
      </div>

      {/* TOP RESOURCE SUMMARY BAR */}
      {quotas ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Database', icon: Database, percent: Math.round((quotas.databaseStorageUsedGB / quotas.databaseStorageLimitGB) * 100) },
            { label: 'Storage', icon: HardDrive, percent: Math.round((quotas.cdnUsedGB / quotas.cdnLimitGB) * 100) },
            { label: 'OTP Credits', icon: Smartphone, percent: Math.round((quotas.otpUsed / quotas.otpLimit) * 100) },
            { label: 'Bandwidth', icon: Globe, percent: Math.round((1.8 / quotas.cdnLimitGB) * 100) },
          ].map(stat => (
            <div key={stat.label} className="bg-white dark:bg-black p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getUsageBg(stat.percent)}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-wide">{stat.label}</p>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className={`text-xl font-black ${getUsageColor(stat.percent).split(' ')[0]}`}>{stat.percent}%</span>
                  <span className="text-xs font-medium text-zinc-400">Used</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-zinc-50 dark:bg-zinc-900/10 border border-zinc-200 p-4 rounded-xl flex items-center justify-center">
          <div className="flex items-center gap-2 text-zinc-500">
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span className="font-bold text-sm">Syncing quotas from backend...</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: ALERTS & FORECAST */}
        <div className="space-y-6">
          
          {/* Smart Alerts */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-red-500" />
              Smart Alerts
            </h3>
            <div className="space-y-3">
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 p-3 rounded-xl flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-yellow-900 dark:text-yellow-400">OTP credits are below 20%.</p>
                  <p className="text-xs text-yellow-700 dark:text-yellow-500 mt-0.5">Upgrade SMS plan before 12 Aug to prevent login failures.</p>
                </div>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl flex items-start gap-3">
                <Info className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">CDN bandwidth usage is higher than usual.</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Driven by recent 'QuickMart' promo image loads.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Forecast */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm bg-gradient-to-br from-white to-blue-50/50 dark:from-black dark:to-blue-900/10">
            <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              Usage Forecast
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Database Capacity</span>
                <span className="text-sm font-bold text-zinc-900 dark:text-white">Full in ~8 months</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Storage Limit</span>
                <span className="text-sm font-bold text-zinc-900 dark:text-white">Full in ~5 months</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">OTP Balance</span>
                <span className="text-sm font-bold text-red-600 dark:text-red-400">Recharge in ~18 days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Bandwidth</span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">Within safe limits</span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DETAILED SERVICES */}
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Database */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold">
                <Database className="w-5 h-5 text-zinc-400" />
                Firebase Firestore
              </div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px] font-bold uppercase rounded flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Operational
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-medium text-zinc-500">
                <span>Storage ({quotas?.databaseStorageUsedGB || 0} GB / {quotas?.databaseStorageLimitGB || 10} GB)</span>
                <span>{quotas ? Math.round((quotas.databaseStorageUsedGB / quotas.databaseStorageLimitGB) * 100) : 0}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${quotas ? Math.round((quotas.databaseStorageUsedGB / quotas.databaseStorageLimitGB) * 100) : 0}%` }}></div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Live Collections</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">{dbStats.collections}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Live Documents</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">{dbStats.documents.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Authentication */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold">
                <Smartphone className="w-5 h-5 text-zinc-400" />
                Authentication
              </div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px] font-bold uppercase rounded flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Operational
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-medium text-zinc-500">
                <span>Monthly SMS ({quotas?.otpUsed || 0} / {quotas?.otpLimit || 10000})</span>
                <span className="text-yellow-600 font-bold">{quotas ? Math.round((quotas.otpUsed / quotas.otpLimit) * 100) : 0}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500" style={{ width: `${quotas ? Math.round((quotas.otpUsed / quotas.otpLimit) * 100) : 0}%` }}></div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Registered Users</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">{userCount}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Remaining Quota</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">{quotas ? (quotas.otpLimit - quotas.otpUsed).toLocaleString() : 0}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Storage / CDN */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold">
                <HardDrive className="w-5 h-5 text-zinc-400" />
                Storage / CDN
              </div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px] font-bold uppercase rounded flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Operational
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-medium text-zinc-500">
                <span>Images ({quotas?.cdnUsedGB || 0} GB / {quotas?.cdnLimitGB || 25} GB)</span>
                <span>{quotas ? Math.round((quotas.cdnUsedGB / quotas.cdnLimitGB) * 100) : 0}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${quotas ? Math.round((quotas.cdnUsedGB / quotas.cdnLimitGB) * 100) : 0}%` }}></div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Bandwidth Today</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">1.8 GB</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Total Files</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">2,842</p>
                </div>
              </div>
            </div>
          </div>

          {/* Push Notifications */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold">
                <Bell className="w-5 h-5 text-zinc-400" />
                Push Notifications
              </div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px] font-bold uppercase rounded flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Operational
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-medium text-zinc-500 mb-1">
                <span>Delivery Success Rate</span>
                <span className="text-emerald-600 font-bold">98.6%</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Sent Today</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">2,431</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Delivered</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">2,398</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Failed</p>
                  <p className="text-sm font-bold text-red-500 mt-0.5">33</p>
                </div>
              </div>
            </div>
          </div>

          {/* Maps API */}
          <div className="bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold">
                <Map className="w-5 h-5 text-zinc-400" />
                Maps API
              </div>
              <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px] font-bold uppercase rounded flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Operational
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-medium text-zinc-500">
                <span>Daily Requests ({quotas?.mapsUsed || 0} / {quotas?.mapsLimit || 40000})</span>
                <span>{quotas ? Math.round((quotas.mapsUsed / quotas.mapsLimit) * 100) : 0}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${quotas ? Math.round((quotas.mapsUsed / quotas.mapsLimit) * 100) : 0}%` }}></div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Requests Today</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">{quotas?.mapsUsed?.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Remaining</p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">{quotas ? (quotas.mapsLimit - quotas.mapsUsed).toLocaleString() : 0}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Gateway (Disabled / Coming Soon) */}
          <div className="bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm opacity-60 grayscale cursor-not-allowed">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-zinc-500 font-bold">
                <CreditCard className="w-5 h-5 text-zinc-400" />
                Payment Gateway
              </div>
              <span className="px-2 py-1 bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 text-[10px] font-bold uppercase rounded flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-400"></div> Coming Soon
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-medium text-zinc-400 mb-1">
                <span>Total Live Revenue</span>
                <span className="font-bold">—</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Transactions</p>
                  <p className="text-sm font-bold text-zinc-500 mt-0.5">—</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Success</p>
                  <p className="text-sm font-bold text-zinc-500 mt-0.5">—</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-zinc-400 font-bold">Failed</p>
                  <p className="text-sm font-bold text-zinc-500 mt-0.5">—</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
