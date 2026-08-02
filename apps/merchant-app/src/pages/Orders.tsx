import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { collection, query, where, onSnapshot, doc, updateDoc, orderBy, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Clock, CheckCircle, XCircle, ChevronRight, Phone } from 'lucide-react';

type OrderStatus = 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED' | 'REJECTED';

export default function Orders() {
  const { businessId } = useAuthStore();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<OrderStatus>('PENDING');

  const tabs: { id: OrderStatus, label: string }[] = [
    { id: 'PENDING', label: 'New' },
    { id: 'ACCEPTED', label: 'Accepted' },
    { id: 'PREPARING', label: 'Preparing' },
    { id: 'READY', label: 'Ready' },
    { id: 'COMPLETED', label: 'Completed' },
  ];

  useEffect(() => {
    if (!businessId) return;

    // Use onSnapshot for real-time updates
    const q = query(
      collection(db, 'orders'),
      where('restaurantId', '==', businessId),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    
    const timeoutId = setTimeout(() => {
      setLoading(false);
      console.warn("Orders query timed out");
    }, 5000);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      clearTimeout(timeoutId);
      const ordersData: any[] = [];
      snapshot.forEach((doc) => {
        ordersData.push({ id: doc.id, ...doc.data() });
      });
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching orders:', error);
      // Fallback if missing index:
      if (error.message.includes('index')) {
        const fallbackQ = query(collection(db, 'orders'), where('restaurantId', '==', businessId), limit(50));
        onSnapshot(fallbackQ, (snap) => {
          const fallbackData: any[] = [];
          snap.forEach(d => fallbackData.push({ id: d.id, ...d.data() }));
          // Sort manually
          fallbackData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setOrders(fallbackData);
          setLoading(false);
        }, (fallbackErr) => {
          console.error('Fallback query error:', fallbackErr);
          setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [businessId]);

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status, updatedAt: new Date().toISOString() });
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Failed to update status');
    }
  };

  const filteredOrders = orders.filter(o => o.status === activeTab);


  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-black text-zinc-900 dark:text-white">Orders</h2>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2">
        {tabs.map(tab => {
          const count = orders.filter(o => o.status === tab.id).length;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm shrink-0 transition-colors ${
                isActive 
                  ? 'bg-[#1B6B4F] text-white'
                  : 'bg-white dark:bg-zinc-900 text-zinc-600 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {tab.label}
              {count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${isActive ? 'bg-white/20' : 'bg-zinc-100 dark:bg-zinc-800'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Order List */}
      <div className="space-y-4 pt-2">
        {loading ? (
          <div className="p-10 flex justify-center"><div className="w-8 h-8 rounded-full border-4 border-zinc-200 border-t-[#1B6B4F] animate-spin" /></div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 text-center border border-zinc-100 dark:border-zinc-800">
            <p className="text-zinc-500 font-medium">No {activeTab.toLowerCase()} orders.</p>
          </div>
        ) : (
          filteredOrders.map(order => (
            <div key={order.id} className="bg-white dark:bg-zinc-900 rounded-3xl p-5 shadow-sm border border-zinc-100 dark:border-zinc-800">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-black text-lg text-zinc-900 dark:text-white">Order #{order.id.slice(-5).toUpperCase()}</h3>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-black text-[#1B6B4F] dark:text-emerald-400 text-xl">₹{order.totalAmount}</div>
                  <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{order.paymentMethod || 'CASH'}</div>
                </div>
              </div>

              {/* Customer */}
              <div className="bg-zinc-50 dark:bg-zinc-950 rounded-xl p-3 mb-4 flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm text-zinc-900 dark:text-white">{order.customer?.name || 'Guest User'}</p>
                  <p className="text-xs text-zinc-500 truncate max-w-[200px]">{order.deliveryAddress}</p>
                </div>
                <a href={`tel:${order.customer?.phone || ''}`} className="w-8 h-8 rounded-full bg-[#1B6B4F]/10 flex items-center justify-center text-[#1B6B4F]">
                  <Phone className="w-4 h-4" />
                </a>
              </div>

              {/* Items */}
              <div className="space-y-2 mb-5">
                {order.items?.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                      <span className="text-[#1B6B4F] mr-2">{item.quantity}x</span>
                      {item.name}
                    </span>
                    <span className="font-medium text-zinc-500">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Actions based on tab */}
              {activeTab === 'PENDING' && (
                <div className="flex gap-3">
                  <button onClick={() => updateOrderStatus(order.id, 'REJECTED')} className="flex-1 py-3 rounded-xl bg-rose-50 text-rose-600 font-bold text-sm flex justify-center items-center gap-2">
                    <XCircle className="w-4 h-4" /> Reject
                  </button>
                  <button onClick={() => updateOrderStatus(order.id, 'ACCEPTED')} className="flex-1 py-3 rounded-xl bg-[#1B6B4F] text-white font-bold text-sm flex justify-center items-center gap-2 shadow-lg shadow-[#1B6B4F]/20">
                    <CheckCircle className="w-4 h-4" /> Accept
                  </button>
                </div>
              )}
              {activeTab === 'ACCEPTED' && (
                <button onClick={() => updateOrderStatus(order.id, 'PREPARING')} className="w-full py-3 rounded-xl bg-[#F59E0B] text-white font-bold text-sm flex justify-center items-center gap-2 shadow-lg shadow-[#F59E0B]/20">
                  Start Preparing <ChevronRight className="w-4 h-4" />
                </button>
              )}
              {activeTab === 'PREPARING' && (
                <button onClick={() => updateOrderStatus(order.id, 'READY')} className="w-full py-3 rounded-xl bg-blue-500 text-white font-bold text-sm flex justify-center items-center gap-2 shadow-lg shadow-blue-500/20">
                  Mark as Ready <ChevronRight className="w-4 h-4" />
                </button>
              )}
              {activeTab === 'READY' && (
                <button onClick={() => updateOrderStatus(order.id, 'COMPLETED')} className="w-full py-3 rounded-xl bg-emerald-500 text-white font-bold text-sm flex justify-center items-center gap-2 shadow-lg shadow-emerald-500/20">
                  Complete Order <CheckCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
