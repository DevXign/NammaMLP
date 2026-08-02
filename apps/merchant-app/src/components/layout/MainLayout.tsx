import React from 'react';
import { Outlet, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { LayoutDashboard, Receipt, UtensilsCrossed, LineChart, UserCircle, LogOut } from 'lucide-react';

export const MainLayout = () => {
  const { businessId, businessName, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  if (!businessId) {
    return <Navigate to="/login" replace />;
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'orders', label: 'Orders', icon: Receipt, path: '/orders' },
    { id: 'menu', label: 'Menu', icon: UtensilsCrossed, path: '/menu' },
    { id: 'analytics', label: 'Analytics', icon: LineChart, path: '/analytics' },
    { id: 'profile', label: 'Profile', icon: UserCircle, path: '/profile' },
  ];

  return (
    <div className="min-h-[100dvh] bg-slate-50 dark:bg-zinc-950 flex flex-col max-w-[500px] mx-auto shadow-2xl overflow-hidden relative">
      
      {/* Header */}
      <header className="bg-white dark:bg-zinc-900 px-5 py-4 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div>
          <h1 className="text-lg font-black text-zinc-900 dark:text-white truncate max-w-[200px]">
            {businessName}
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">ONLINE</span>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate('/login'); }}
          className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-[90px]">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 pb-safe z-50">
        <div className="flex items-center justify-around px-2 py-3">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = location.pathname.startsWith(tab.path);
            
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className="flex flex-col items-center gap-1 min-w-[64px] group"
              >
                <div className={`relative p-1.5 rounded-xl transition-all ${
                  isActive 
                    ? 'text-[#1B6B4F] dark:text-emerald-400 bg-[#EDF7F3] dark:bg-[#1B6B4F]/20' 
                    : 'text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300'
                }`}>
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1B6B4F] dark:bg-emerald-400" />
                  )}
                </div>
                <span className={`text-[10px] font-bold transition-colors ${
                  isActive 
                    ? 'text-[#1B6B4F] dark:text-emerald-400' 
                    : 'text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300'
                }`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
