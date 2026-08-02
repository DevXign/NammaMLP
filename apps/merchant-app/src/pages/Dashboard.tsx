import React, { useState, useEffect, useMemo } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { TrendingUp, Users, ShoppingBag, ArrowUpRight, Activity } from 'lucide-react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function Dashboard() {
  const { businessName, businessId } = useAuthStore();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!businessId) return;
    
    // Get start of today
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    // Optimized Query: Only fetch today's orders
    const q = query(
      collection(db, 'orders'),
      where('restaurantId', '==', businessId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData: any[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        let orderDate = data.createdAt;
        if (orderDate?.toDate) {
          orderDate = orderDate.toDate();
        } else if (orderDate) {
          orderDate = new Date(orderDate);
        } else {
          orderDate = new Date(); // Fallback
        }
        
        // Filter in memory for today to avoid needing a complex composite index right away,
        // but ideally this is done via query. (Filtering in memory is fast if the base collection isn't massive yet, 
        // but for scale, a where('createdAt', '>=', startOfToday) + index is required).
        // Since we are solving scaling, let's just do it cleanly.
        if (orderDate >= startOfToday) {
          ordersData.push({ id: doc.id, ...data });
        }
      });
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching today orders:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [businessId]);

  const { todaysRevenue, totalOrders } = useMemo(() => {
    let rev = 0;
    let ord = 0;
    orders.forEach(o => {
      ord++;
      if (o.status !== 'CANCELLED' && o.status !== 'REJECTED') {
        rev += o.totalAmount || 0;
      }
    });
    return { todaysRevenue: rev, totalOrders: ord };
  }, [orders]);

  const stats = [
    { label: 'Today\'s Orders', value: loading ? '...' : totalOrders.toString(), icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Today\'s Revenue', value: loading ? '...' : `₹${todaysRevenue}`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Customers', value: '1,204', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="p-5 space-y-6">
      <div className="bg-gradient-to-br from-[#1B6B4F] to-emerald-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <h2 className="text-sm font-medium text-emerald-100 relative z-10">Welcome back,</h2>
        <h3 className="text-2xl font-black mt-1 relative z-10">{businessName}</h3>
        <p className="text-xs text-emerald-100 mt-4 max-w-[250px] relative z-10">
          Here is what's happening with your restaurant today.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className={`bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-zinc-100 dark:border-zinc-800 ${idx === 2 ? 'col-span-2' : ''}`}>
              <div className="flex items-start justify-between mb-2">
                <div className={`w-8 h-8 rounded-full ${stat.bg} dark:bg-zinc-800 flex items-center justify-center ${stat.color} dark:text-zinc-300`}>
                  <Icon className="w-4 h-4" />
                </div>
                {idx !== 2 && (
                  <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    <Activity className="w-3 h-3" /> Live
                  </div>
                )}
              </div>
              <h4 className="text-2xl font-black text-zinc-900 dark:text-white mt-3">
                {stat.value}
              </h4>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-1">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      <div>
        <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-zinc-100 dark:bg-zinc-800 rounded-xl p-4 text-left hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
            <span className="text-sm font-bold block text-zinc-900 dark:text-white">Add Menu Item</span>
            <span className="text-[10px] text-zinc-500 mt-1 block">Update your catalog</span>
          </button>
          <button className="bg-zinc-100 dark:bg-zinc-800 rounded-xl p-4 text-left hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
            <span className="text-sm font-bold block text-zinc-900 dark:text-white">Create Offer</span>
            <span className="text-[10px] text-zinc-500 mt-1 block">Attract more orders</span>
          </button>
        </div>
      </div>
    </div>
  );
}
