import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { ShoppingBag, Clock, CheckCircle2, ChevronRight, XCircle, MapPin, Phone, ArrowLeft } from 'lucide-react';

const ORDER_STAGES = [
  { id: 'PENDING', label: 'Order Placed', desc: 'Waiting for restaurant' },
  { id: 'ACCEPTED', label: 'Confirmed', desc: 'Restaurant accepted order' },
  { id: 'PREPARING', label: 'Preparing', desc: 'Your food is being made' },
  { id: 'READY', label: 'On the way', desc: 'Out for delivery' },
  { id: 'COMPLETED', label: 'Delivered', desc: 'Enjoy your meal!' }
];

export const OrdersPage: React.FC = () => {
  const { user, t, setActiveTab } = useApp();
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Fetch orders for current user
    const q = query(
      collection(db, 'orders'),
      where('customer.uid', '==', user.id),
      orderBy('createdAt', 'desc'),
      limit(20)
    );

    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      clearTimeout(timeoutId);
      const ordersData: any[] = [];
      snapshot.forEach(doc => {
        ordersData.push({ id: doc.id, ...doc.data() });
      });
      setOrders(ordersData);
      setIsLoading(false);
    }, (err) => {
      console.error('Error fetching orders', err);
      // Fallback without index
      if (err.message.includes('index')) {
        const fallbackQ = query(collection(db, 'orders'), where('customer.uid', '==', user.id), limit(20));
        onSnapshot(fallbackQ, (snap) => {
          const fallbackData: any[] = [];
          snap.forEach(d => fallbackData.push({ id: d.id, ...d.data() }));
          fallbackData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setOrders(fallbackData);
          setIsLoading(false);
        });
      } else {
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, [user]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 rounded-full border-4 border-zinc-200 border-t-[#1B6B4F] animate-spin" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="px-4 py-20 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div>
          <h3 className="font-bold text-zinc-900 dark:text-white">No orders yet</h3>
          <p className="text-xs text-zinc-500 mt-1">When you place an order, it will appear here for live tracking.</p>
        </div>
      </div>
    );
  }

  // Active orders are those not COMPLETED, CANCELLED, or REJECTED
  const activeOrders = orders.filter(o => !['COMPLETED', 'CANCELLED', 'REJECTED'].includes(o.status));
  const pastOrders = orders.filter(o => ['COMPLETED', 'CANCELLED', 'REJECTED'].includes(o.status));

  const getStageIndex = (status: string) => {
    switch (status) {
      case 'PENDING': return 0;
      case 'ACCEPTED': return 1;
      case 'PREPARING': return 2;
      case 'READY': return 3;
      case 'OUT_FOR_DELIVERY': return 3;
      case 'COMPLETED': return 4;
      default: return -1;
    }
  };

  return (
    <div className="px-4 py-6 pb-28 space-y-8 min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="flex items-center gap-2 mb-2">
        <button 
          onClick={() => setActiveTab('home')}
          className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
        </button>
        <ShoppingBag className="w-6 h-6 text-[#1B6B4F]" />
        <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">{t('orders') || 'My Orders'}</h1>
      </div>

      {activeOrders.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Live Tracking</h2>
          
          {activeOrders.map(order => {
            const currentStageIdx = getStageIndex(order.status);
            
            return (
              <div key={order.id} className="bg-white dark:bg-zinc-900 rounded-3xl p-5 shadow-lg shadow-zinc-200/40 dark:shadow-none border border-zinc-100 dark:border-zinc-800 relative overflow-hidden">
                {/* Glowing Top Banner */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 to-[#1B6B4F]" />
                
                <div className="flex justify-between items-start mb-6 pt-2">
                  <div>
                    <span className="inline-block px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-[#1B6B4F] dark:text-emerald-400 text-[10px] font-extrabold rounded-full tracking-wider uppercase mb-2 animate-pulse">
                      Preparing your order
                    </span>
                    <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white">{order.restaurantName}</h3>
                    <p className="text-xs text-zinc-500">Order #{order.id.slice(-5).toUpperCase()} • ₹{order.totalAmount}</p>
                  </div>
                </div>

                {/* Progress Tracker Timeline */}
                <div className="relative pl-3 space-y-6 my-6 border-l-2 border-zinc-100 dark:border-zinc-800 ml-3">
                  {ORDER_STAGES.map((stage, idx) => {
                    const isCompleted = currentStageIdx >= idx;
                    const isCurrent = currentStageIdx === idx;
                    
                    return (
                      <div key={stage.id} className="relative flex items-start gap-4">
                        {/* Circle Indicator */}
                        <div className={`absolute -left-[14px] w-6 h-6 rounded-full border-4 border-white dark:border-zinc-900 flex items-center justify-center shadow-sm transition-colors duration-500 ${
                          isCompleted ? 'bg-[#1B6B4F]' : 'bg-zinc-200 dark:bg-zinc-700'
                        }`}>
                          {isCompleted && <CheckCircle2 className="w-3 h-3 text-white" />}
                        </div>
                        
                        <div className={`pt-0.5 transition-opacity duration-500 ${isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                          <p className={`text-sm font-bold ${isCurrent ? 'text-[#1B6B4F] dark:text-emerald-400' : 'text-zinc-900 dark:text-white'}`}>
                            {stage.label}
                          </p>
                          <p className="text-[11px] text-zinc-500">{stage.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Details Preview */}
                <div className="bg-zinc-50 dark:bg-zinc-950 rounded-2xl p-4 mt-6">
                  <div className="flex items-center gap-2 mb-3 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    <ShoppingBag className="w-4 h-4 text-zinc-400" /> Items Ordered
                  </div>
                  <div className="space-y-2">
                    {order.items?.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between text-xs">
                        <span className="text-zinc-600 dark:text-zinc-400">
                          <span className="text-[#1B6B4F] font-bold mr-1.5">{item.quantity}x</span> 
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {pastOrders.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mt-4">Past Orders</h2>
          <div className="space-y-3">
            {pastOrders.map(order => (
              <div key={order.id} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white">{order.restaurantName}</h3>
                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        order.status === 'COMPLETED' ? 'bg-[#EDF7F3] dark:bg-emerald-950/40 text-[#1B6B4F]' : 'bg-rose-50 text-rose-600'
                      }`}>
                        {order.status === 'COMPLETED' ? 'Delivered' : 'Cancelled'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-zinc-500 mt-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>₹{order.totalAmount}</span>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-zinc-500 line-clamp-1">
                  {order.items?.map((i: any) => `${i.quantity}x ${i.name}`).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
