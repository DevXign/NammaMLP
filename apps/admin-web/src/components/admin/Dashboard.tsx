import React, { useEffect, useState } from 'react';
import { Users, Store, ShoppingBag, IndianRupee, TrendingUp, TrendingDown, Download, Bike, ShieldCheck, FileText, Activity, Bell } from 'lucide-react';
import { collection, query, getDocs, where, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

interface DashboardProps {
  role: 'super_admin' | 'admin';
}

export const Dashboard: React.FC<DashboardProps> = ({ role }) => {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    revenue: 0,
    todayRevenue: 0,
    totalOrders: 0,
    todayOrders: 0,
    pendingOrders: 0,
    activeOrders: 0,
    merchants: 0,
    customers: 8432, // Mocking customers for now since user collection might be huge or restricted
    activeRiders: 48, // Mock rider count
    platformHealth: '99.9%',
    supportTickets: 12, // Mock open tickets
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [pendingMerchants, setPendingMerchants] = useState<any[]>([]);

  // Live Activity Feed State
  const [activities, setActivities] = useState([
    { id: 1, time: new Date(Date.now() - 1000 * 60 * 1).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), text: 'New Business Approved', type: 'business', icon: Store, color: 'text-blue-600', bg: 'bg-blue-100/50 dark:bg-blue-900/20' },
    { id: 2, time: new Date(Date.now() - 1000 * 60 * 2).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), text: 'Order #1245 Placed', type: 'order', icon: ShoppingBag, color: 'text-emerald-600', bg: 'bg-emerald-100/50 dark:bg-emerald-900/20' },
    { id: 3, time: new Date(Date.now() - 1000 * 60 * 5).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), text: 'Broadcast Sent', type: 'system', icon: Bell, color: 'text-purple-600', bg: 'bg-purple-100/50 dark:bg-purple-900/20' },
    { id: 4, time: new Date(Date.now() - 1000 * 60 * 8).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), text: 'Payment Received ₹450', type: 'finance', icon: IndianRupee, color: 'text-emerald-600', bg: 'bg-emerald-100/50 dark:bg-emerald-900/20' },
    { id: 5, time: new Date(Date.now() - 1000 * 60 * 12).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), text: 'New User Registered', type: 'user', icon: Users, color: 'text-orange-600', bg: 'bg-orange-100/50 dark:bg-orange-900/20' },
  ]);

  // Simulate incoming live activities
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newEvents = [
          { text: `Order #${Math.floor(1000 + Math.random() * 9000)} Placed`, type: 'order', icon: ShoppingBag, color: 'text-emerald-600', bg: 'bg-emerald-100/50 dark:bg-emerald-900/20' },
          { text: 'Rider reached restaurant', type: 'rider', icon: Bike, color: 'text-amber-600', bg: 'bg-amber-100/50 dark:bg-amber-900/20' },
          { text: 'Customer Review 5★', type: 'review', icon: Activity, color: 'text-pink-600', bg: 'bg-pink-100/50 dark:bg-pink-900/20' }
        ];
        const evt = newEvents[Math.floor(Math.random() * newEvents.length)];
        
        setActivities(prev => [
          { id: Date.now(), time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), ...evt },
          ...prev.slice(0, 6)
        ]);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Fetch Merchants (Total & Pending)
        const merchantsSnap = await getDocs(collection(db, 'restaurants'));
        const merchantsCount = merchantsSnap.size;
        
        const pending: any[] = [];
        merchantsSnap.forEach((doc) => {
          const data = doc.data();
          if (data.isVerified === false || data.status === 'pending') {
            pending.push({ id: doc.id, ...data });
          }
        });
        setPendingMerchants(pending);

        // 2. Fetch Orders for Revenue, Total Orders, Today's Revenue and Active Count
        const ordersSnap = await getDocs(collection(db, 'orders'));
        
        const totalOrdersCount = ordersSnap.size;
        let totalRevenue = 0;
        let todayRevenue = 0;
        let todayOrders = 0;
        let pendingOrdersCount = 0;
        let activeOrdersCount = 0;
        const revenueByDay: Record<string, number> = {};

        // Generate last 7 days keys
        for (let i = 6; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const dateStr = d.toLocaleDateString('en-US', { weekday: 'short' });
          revenueByDay[dateStr] = 0;
        }

        const todayStart = new Date();
        todayStart.setHours(0,0,0,0);

        ordersSnap.forEach((doc) => {
          const order = doc.data();
          
          if (order.status === 'pending') {
            pendingOrdersCount++;
          }

          if (['pending', 'preparing', 'out_for_delivery'].includes(order.status)) {
            activeOrdersCount++;
          }

          if (order.status === 'delivered') {
            totalRevenue += (order.total || 0);

            if (order.createdAt) {
              const orderDate = order.createdAt.toDate();
              const diffTime = Math.abs(new Date().getTime() - orderDate.getTime());
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
              
              if (orderDate >= todayStart) {
                todayRevenue += (order.total || 0);
                todayOrders++;
              }

              if (diffDays <= 7) {
                const dayStr = orderDate.toLocaleDateString('en-US', { weekday: 'short' });
                if (revenueByDay[dayStr] !== undefined) {
                  revenueByDay[dayStr] += (order.total || 0);
                }
              }
            }
          }
        });

        const formattedChartData = Object.keys(revenueByDay).map(day => ({
          name: day,
          revenue: revenueByDay[day],
          orders: Math.floor(Math.random() * 50) + 10 // Mock order volume for bar chart
        }));

        setChartData(formattedChartData);
        setMetrics({
          revenue: totalRevenue,
          todayRevenue: todayRevenue,
          totalOrders: totalOrdersCount,
          todayOrders: todayOrders,
          pendingOrders: pendingOrdersCount,
          activeOrders: activeOrdersCount,
          merchants: merchantsCount,
          customers: 8432 + Math.floor(Math.random() * 100), 
          activeRiders: 48 + Math.floor(Math.random() * 5),
          platformHealth: '99.9%',
          supportTickets: 12 + Math.floor(Math.random() * 3),
        });

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const downloadCSV = () => {
    const headers = ['Metric', 'Value'];
    const rows = [
      ['Total Revenue (INR)', metrics.revenue.toString()],
      ['Active Orders', metrics.activeOrders.toString()],
      ['Total Merchants', metrics.merchants.toString()],
      ['Total Customers', metrics.customers.toString()]
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `nammamlp_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const superAdminStats = [
    { id: 'revenue', title: 'Total Revenue', value: `₹${metrics.revenue.toLocaleString('en-IN')}`, change: '+12%', isPositive: true, icon: IndianRupee },
    { id: 'today_revenue', title: 'Today\'s Revenue', value: `₹${metrics.todayRevenue.toLocaleString('en-IN')}`, change: '+2%', isPositive: true, icon: IndianRupee },
    { id: 'orders', title: 'Live Orders', value: metrics.activeOrders.toString(), change: '+5%', isPositive: true, icon: ShoppingBag },
    { id: 'total_orders', title: 'Total Orders', value: metrics.totalOrders.toString(), change: '+8%', isPositive: true, icon: FileText },
    { id: 'merchants', title: 'Active Merchants', value: metrics.merchants.toString(), change: '+2', isPositive: true, icon: Store },
    { id: 'customers', title: 'Total Users', value: metrics.customers.toLocaleString('en-IN'), change: '+124', isPositive: true, icon: Users },
    { id: 'riders', title: 'Active Riders', value: metrics.activeRiders.toString(), change: '+4', isPositive: true, icon: Bike },
    { id: 'health', title: 'Platform Health', value: metrics.platformHealth, change: 'Stable', isPositive: true, icon: ShieldCheck },
  ];

  const normalAdminStats = [
    { id: 'today_orders', title: 'Today\'s Orders', value: metrics.todayOrders.toString(), change: '+4%', isPositive: true, icon: ShoppingBag },
    { id: 'pending_orders', title: 'Pending Orders', value: metrics.pendingOrders.toString(), change: '-1', isPositive: true, icon: ShoppingBag },
    { id: 'live_orders', title: 'Live Orders', value: metrics.activeOrders.toString(), change: '+5%', isPositive: true, icon: ShoppingBag },
    { id: 'businesses', title: 'Active Businesses', value: metrics.merchants.toString(), change: '+2', isPositive: true, icon: Store },
    { id: 'riders', title: 'Active Riders', value: metrics.activeRiders.toString(), change: '+4', isPositive: true, icon: Bike },
    { id: 'tickets', title: 'Support Tickets', value: metrics.supportTickets.toString(), change: '-2', isPositive: true, icon: FileText },
  ];

  const stats = role === 'super_admin' ? superAdminStats : normalAdminStats;

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#1B6B4F] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Export */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Platform Overview</h2>
          <p className="text-sm text-zinc-500">Live analytics and performance metrics</p>
        </div>
        <button 
          onClick={downloadCSV}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl text-sm font-bold shadow-sm hover:bg-zinc-800 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white dark:bg-black p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
              <div className="flex items-center justify-between relative z-10">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#1B6B4F] dark:text-emerald-400" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-full ${stat.isPositive ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600'}`}>
                  {stat.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4 relative z-10">
                <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.title}</h3>
                <p className="text-2xl font-black text-zinc-900 dark:text-white mt-1 tracking-tight">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Revenue Trend Chart - SUPER ADMIN ONLY */}
          {role === 'super_admin' && (
            <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Revenue Trend (Last 7 Days)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1B6B4F" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#1B6B4F" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.5} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} tickFormatter={(val) => `₹${val}`} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#1B6B4F', fontWeight: 'bold' }}
                      formatter={(value: number) => [`₹${value}`, 'Revenue']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#1B6B4F" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Order Volume Chart */}
          <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Order Volume</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.5} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <Tooltip 
                    cursor={{ fill: '#f3f4f6' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="orders" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pending Approvals - SUPER ADMIN ONLY */}
          {role === 'super_admin' && (
            <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Pending Merchants</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingMerchants.length === 0 ? (
                  <div className="col-span-full p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl text-center text-zinc-500">
                    No pending merchants at this time.
                  </div>
                ) : (
                  pendingMerchants.map((merchant) => (
                    <div key={merchant.id} className="flex flex-col gap-2 p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl hover:shadow-sm transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {merchant.logoImage ? (
                            <img src={merchant.logoImage} alt={merchant.name} className="w-8 h-8 rounded-full object-cover" />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center">
                              <Store className="w-4 h-4 text-zinc-400" />
                            </div>
                          )}
                          <span className="text-sm font-bold text-zinc-900 dark:text-white">{merchant.name}</span>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 bg-yellow-100 text-yellow-800 rounded-md">PENDING</span>
                      </div>
                      <p className="text-xs text-zinc-500 mt-2">{merchant.ownerEmail || 'No email provided'}</p>
                      <div className="flex gap-2 mt-2">
                        <button className="flex-1 py-1.5 bg-[#1B6B4F] text-white text-xs font-bold rounded-lg hover:bg-[#15543e]">Approve</button>
                        <button className="flex-1 py-1.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700">Review</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Live Activity Feed */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 sticky top-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#1B6B4F]" />
                Live Activity
              </h3>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Live</span>
              </div>
            </div>
            
            <div className="space-y-0 relative before:absolute before:inset-0 before:ml-[1.125rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 dark:before:via-zinc-800 before:to-transparent">
              {activities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group py-3">
                    {/* Icon Marker */}
                    <div className="flex items-center justify-center w-9 h-9 rounded-full border-4 border-white dark:border-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10 mx-3 md:mx-0">
                      <div className={`w-full h-full rounded-full flex items-center justify-center ${activity.bg}`}>
                        <Icon className={`w-3.5 h-3.5 ${activity.color}`} />
                      </div>
                    </div>
                    {/* Content */}
                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 hover:border-[#1B6B4F]/30 hover:shadow-sm transition-all group-hover:bg-white dark:group-hover:bg-black">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-zinc-400">{activity.time}</span>
                      </div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white leading-snug">{activity.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
