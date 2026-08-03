import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  BarChart3,
  ShoppingBag, 
  Store, 
  Users, 
  Bike,
  Wallet,
  Megaphone,
  Gift,
  CreditCard,
  Image as ImageIcon,
  Map,
  Puzzle,
  Bell,
  Star,
  Settings, 
  ShieldCheck,
  FileText,
  LogOut,
  ChevronDown,
  Radio,
  Search,
  Activity,
  HeartPulse,
  Flag,
  Fingerprint,
  Smartphone,
  Clock,
  Brain,
  Database,
  AlertTriangle,
  UserCog,
  X,
  Command,
  LayoutGrid
} from 'lucide-react';
import { BannerManagement } from '../admin/BannerManagement';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: 'super_admin' | 'admin';
  onLogout: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ 
  children, 
  activeTab, 
  setActiveTab,
  role,
  onLogout
}) => {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    '📊 Overview': true,
    '⚙️ Operations': true,
    '💰 Monetization': false,
    '📢 Marketing': false,
    '🌍 Platform': false,
    '🛡️ System': false,
  });

  // Global Search
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Impersonate
  const [impersonateModal, setImpersonateModal] = useState(false);
  const [impersonating, setImpersonating] = useState<{ type: string; name: string } | null>(null);
  const [impersonateType, setImpersonateType] = useState('business');
  const [impersonateSearch, setImpersonateSearch] = useState('');

  // Ctrl+K handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const toggleGroup = (groupName: string) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupName]: !prev[groupName]
    }));
  };

  // Mock search results
  const mockSearchResults = [
    { type: 'Restaurant', label: 'Tiramisu Bakery', tab: 'merchants' },
    { type: 'Restaurant', label: 'Nandhana Palace', tab: 'merchants' },
    { type: 'Customer', label: 'Arjun M', tab: 'customers' },
    { type: 'Customer', label: 'Priya K', tab: 'customers' },
    { type: 'Order', label: 'ORD-5091', tab: 'orders' },
    { type: 'Rider', label: 'Ramesh Kumar', tab: 'riders' },
    { type: 'Coupon', label: 'NAMMA50', tab: 'offers' },
    { type: 'Ad', label: 'Weekend Food Festival', tab: 'ads' },
  ];

  const filteredResults = searchQuery.trim() 
    ? mockSearchResults.filter(r => r.label.toLowerCase().includes(searchQuery.toLowerCase()) || r.type.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const impersonateTargets: Record<string, { name: string; detail: string }[]> = {
    business: [
      { name: 'Tiramisu Bakery', detail: 'Food · Mahalingapura' },
      { name: 'Apollo Pharmacy', detail: 'Pharmacy · Mahalingapura' },
    ],
    customer: [
      { name: 'Arjun M', detail: '+91 98765 43210' },
      { name: 'Priya K', detail: '+91 87654 32109' },
    ],
    admin: [
      { name: 'Kavya S', detail: 'Operations Admin' },
      { name: 'Finance Team', detail: 'Finance Admin' },
    ],
  };

  const superAdminGroups = [
    {
      name: '📊 Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'health', label: 'System Health', icon: HeartPulse },
        { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
      ]
    },
    {
      name: '⚙️ Operations',
      items: [
        { id: 'orders', label: 'Orders', icon: ShoppingBag },
        { id: 'merchants', label: 'Businesses', icon: Store },
        { id: 'riders', label: 'Riders', icon: Bike },
        { id: 'customers', label: 'Customers', icon: Users },
        { id: 'kyc', label: 'KYC Verification', icon: Fingerprint },
      ]
    },
    {
      name: '💰 Monetization',
      items: [
        { id: 'finance', label: 'Revenue & Finance', icon: Wallet },
        { id: 'ads', label: 'Ads Manager', icon: Megaphone },
        { id: 'offers', label: 'Offers & Coupons', icon: Gift },
        { id: 'pay_as_you_go', label: 'Pay-as-you-Go', icon: CreditCard },
        { id: 'promotions', label: 'Promotions', icon: Star },
      ]
    },
    {
      name: '📢 Marketing',
      items: [
        { id: 'banners', label: 'Banner Management', icon: Megaphone },
        { id: 'notifications', label: 'Broadcast Center', icon: Radio },
        { id: 'reviews', label: 'Reviews', icon: Star },
        { id: 'ai_insights', label: 'AI Insights', icon: Brain },
      ]
    },
    {
      name: '🌍 Platform',
      items: [
        { id: 'explore_services', label: 'Explore Services Grid', icon: LayoutGrid, isNew: true },
        { id: 'all_categories', label: 'All Categories', icon: LayoutGrid, isNew: true },
        { id: 'location', label: 'Delivery Zones', icon: Map },
        { id: 'modules', label: 'Modules', icon: Puzzle },
        { id: 'feature_flags', label: 'Feature Flags', icon: Flag },
        { id: 'media', label: 'Media Library', icon: ImageIcon },
        { id: 'app_version', label: 'App Versioning', icon: Smartphone },
        { id: 'cms', label: 'CMS', icon: FileText },
      ]
    },
    {
      name: '🛡️ System',
      items: [
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'admins', label: 'Admin Roles', icon: ShieldCheck },
        { id: 'activity_logs', label: 'Activity Logs', icon: Activity },
        { id: 'scheduled_tasks', label: 'Scheduled Tasks', icon: Clock },
        { id: 'backup', label: 'Backup & Restore', icon: Database },
        { id: 'fraud', label: 'Fraud Detection', icon: AlertTriangle },
        { id: 'profile', label: 'My Profile', icon: UserCog },
      ]
    }
  ];

  const normalAdminGroups = [
    {
      name: '⚙️ Operations',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'orders', label: 'Orders', icon: ShoppingBag },
        { id: 'merchants', label: 'Businesses', icon: Store },
        { id: 'riders', label: 'Riders', icon: Bike },
        { id: 'customers', label: 'Customers', icon: Users },
      ]
    },
    {
      name: '📢 Engagement',
      items: [
        { id: 'promotions', label: 'Promotions', icon: Gift },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'tickets', label: 'Support', icon: FileText },
        { id: 'reports', label: 'Reports', icon: BarChart3 },
        { id: 'profile', label: 'Profile', icon: Settings },
      ]
    }
  ];

  const visibleGroups = role === 'super_admin' ? superAdminGroups : normalAdminGroups;

  const formatTabTitle = (tab: string) => {
    return tab.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-900 overflow-hidden font-sans">
      
      {/* Impersonation Banner */}
      {impersonating && (
        <div className="fixed top-0 left-0 right-0 z-[60] bg-orange-500 text-white py-2 px-4 flex items-center justify-center gap-4 shadow-lg">
          <UserCog className="w-4 h-4" />
          <span className="text-sm font-bold">Impersonating: {impersonating.name} ({impersonating.type})</span>
          <button 
            onClick={() => setImpersonating(null)}
            className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold transition-colors"
          >
            Exit Impersonation
          </button>
        </div>
      )}

      {/* Sidebar */}
      <aside className={`w-72 bg-white dark:bg-black border-r border-zinc-200 dark:border-zinc-800 flex flex-col hidden md:flex shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 ${impersonating ? 'mt-10' : ''}`}>
        <div className="h-16 flex items-center px-6 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
          <h1 className="text-xl font-black text-[#1B6B4F] tracking-tight">Namma Admin</h1>
          <span className="ml-2 text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            {role === 'super_admin' ? 'CEO' : 'Staff'}
          </span>
        </div>

        {/* Global Search Trigger */}
        <div className="px-4 pt-4 pb-2 shrink-0">
          <button 
            onClick={() => { setSearchOpen(true); setTimeout(() => searchInputRef.current?.focus(), 100); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors text-sm"
          >
            <Search className="w-4 h-4" />
            <span className="flex-1 text-left">Search...</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-800 rounded text-[10px] font-bold text-zinc-500 border border-zinc-300 dark:border-zinc-700">
              <Command className="w-3 h-3" />K
            </kbd>
          </button>
        </div>

        {/* Impersonate Quick Action (Super Admin Only) */}
        {role === 'super_admin' && (
          <div className="px-4 pb-2 shrink-0">
            <button 
              onClick={() => setImpersonateModal(true)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-colors"
            >
              <UserCog className="w-4 h-4" />
              Login As...
            </button>
          </div>
        )}
        
        <nav className="flex-1 px-4 py-2 overflow-y-auto space-y-4 custom-scrollbar">
          {visibleGroups.map(group => {
            const groupItems = group.items;
            if (groupItems.length === 0) return null;
            
            const isExpanded = expandedGroups[group.name] ?? true;

            return (
              <div key={group.name} className="space-y-0.5">
                <button 
                  onClick={() => toggleGroup(group.name)}
                  className="w-full flex items-center justify-between px-3 py-2 text-[11px] font-bold text-zinc-400 uppercase tracking-wider hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                >
                  {group.name}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
                
                {isExpanded && (
                  <div className="space-y-0.5">
                    {groupItems.map(item => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActiveTab(item.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                            isActive 
                              ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#1B6B4F] dark:text-emerald-400 shadow-sm' 
                              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isActive ? 'text-[#1B6B4F] dark:text-emerald-400' : 'text-zinc-400'}`} />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 shrink-0 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-3 p-2 mb-2">
             <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-[#1B6B4F] dark:text-emerald-400 font-bold text-sm">
                {role === 'super_admin' ? 'SA' : 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                  {role === 'super_admin' ? 'Super Admin' : 'Admin'}
                </p>
                <p className="text-xs text-zinc-500 truncate">
                  {role === 'super_admin' ? 'super@admin.com' : 'staff@admin.com'}
                </p>
              </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col min-w-0 overflow-hidden relative ${impersonating ? 'mt-10' : ''}`}>
        {/* Top Header */}
        <header className="h-16 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-6 shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              {formatTabTitle(activeTab)}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => { setSearchOpen(true); setTimeout(() => searchInputRef.current?.focus(), 100); }}
              className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-black"></span>
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-6 bg-zinc-50 dark:bg-zinc-900 relative">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>

      {/* Global Search Modal (Command Palette) */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm" onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
          <div className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <Search className="w-5 h-5 text-zinc-400 shrink-0" />
              <input 
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search restaurants, orders, customers, riders, coupons..."
                className="flex-1 bg-transparent text-zinc-900 dark:text-white focus:outline-none text-sm font-medium placeholder:text-zinc-400"
              />
              <kbd className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px] font-bold text-zinc-500 border border-zinc-200 dark:border-zinc-700">ESC</kbd>
            </div>
            
            <div className="max-h-80 overflow-y-auto">
              {searchQuery.trim() === '' ? (
                <div className="p-8 text-center text-zinc-500">
                  <Command className="w-8 h-8 mx-auto mb-3 opacity-30" />
                  <p className="text-sm font-medium">Start typing to search across the platform...</p>
                  <p className="text-xs mt-1">Restaurants · Orders · Customers · Riders · Coupons · Ads</p>
                </div>
              ) : filteredResults.length === 0 ? (
                <div className="p-8 text-center text-zinc-500">
                  <p className="text-sm font-medium">No results for "{searchQuery}"</p>
                </div>
              ) : (
                <div className="py-2">
                  {filteredResults.map((result, idx) => (
                    <button 
                      key={idx}
                      onClick={() => { setActiveTab(result.tab); setSearchOpen(false); setSearchQuery(''); }}
                      className="w-full flex items-center gap-4 px-5 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors text-left"
                    >
                      <span className="text-[10px] font-bold text-zinc-400 uppercase w-16 shrink-0">{result.type}</span>
                      <span className="text-sm font-bold text-zinc-900 dark:text-white">{result.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Impersonate Modal */}
      {impersonateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between items-center p-6 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                  <UserCog className="w-5 h-5 text-orange-500" /> Login As...
                </h3>
                <p className="text-sm text-zinc-500 mt-1">View the platform as another user for support.</p>
              </div>
              <button 
                onClick={() => setImpersonateModal(false)}
                className="p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex gap-2">
                {['business', 'customer', 'admin'].map(t => (
                  <button 
                    key={t}
                    onClick={() => setImpersonateType(t)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                      impersonateType === t 
                        ? 'bg-orange-500 text-white' 
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input 
                  type="text"
                  value={impersonateSearch}
                  onChange={(e) => setImpersonateSearch(e.target.value)}
                  placeholder={`Search ${impersonateType}...`}
                  className="w-full pl-9 pr-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 text-zinc-900 dark:text-white"
                />
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {(impersonateTargets[impersonateType] || [])
                  .filter(t => t.name.toLowerCase().includes(impersonateSearch.toLowerCase()))
                  .map((target, idx) => (
                  <button 
                    key={idx}
                    onClick={() => { setImpersonating({ type: impersonateType, name: target.name }); setImpersonateModal(false); setImpersonateSearch(''); }}
                    className="w-full flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-xl hover:border-orange-300 dark:hover:border-orange-800 transition-colors text-left"
                  >
                    <div>
                      <p className="font-bold text-sm text-zinc-900 dark:text-white">{target.name}</p>
                      <p className="text-xs text-zinc-500">{target.detail}</p>
                    </div>
                    <span className="text-xs font-bold text-orange-500">Login →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
