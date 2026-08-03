import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { AdminProvider } from './context/AdminContext';
import { AdminLogin } from './components/auth/AdminLogin';
import { AdminLayout } from './components/layout/AdminLayout';
import { Dashboard } from './components/admin/Dashboard';
import { MerchantsList } from './components/admin/MerchantsList';
import { RiderManagement } from './components/admin/RiderManagement';
import { CustomerManagement } from './components/admin/CustomerManagement';
import { OrderManagement } from './components/admin/OrderManagement';
import { RevenueFinance } from './components/admin/RevenueFinance';
import { LocationManagement } from './components/admin/LocationManagement';
import { ModuleManagement } from './components/admin/ModuleManagement';
import { OfferManagement } from './components/admin/OfferManagement';
import { Promotions } from './components/admin/Promotions';
import { ReviewModeration } from './components/admin/ReviewModeration';
import { SupportCenter } from './components/admin/SupportCenter';
import { AdsManager } from './components/admin/AdsManager';
import { PayAsYouGo } from './components/admin/PayAsYouGo';
import { BroadcastCenter } from './components/admin/BroadcastCenter';
import { MediaLibrary } from './components/admin/MediaLibrary';
import { PlatformReports } from './components/admin/PlatformReports';
import { AdminProfile } from './components/admin/AdminProfile';
import { PlatformSettings } from './components/admin/PlatformSettings';
import { AdminRoles } from './components/admin/AdminRoles';
import { BannerManagement } from './components/admin/BannerManagement';
import { ExploreServicesManagement } from './components/admin/ExploreServicesManagement';
import { AllCategoriesManager } from './components/admin/AllCategoriesManager';
import { CMS } from './components/admin/CMS';
import { ActivityLogs } from './components/admin/ActivityLogs';
import { SystemHealth } from './components/admin/SystemHealth';
import { FeatureFlags } from './components/admin/FeatureFlags';
import { KYCVerification } from './components/admin/KYCVerification';
import { AppVersionControl } from './components/admin/AppVersionControl';
import { ScheduledTasks } from './components/admin/ScheduledTasks';
import { FraudDetection } from './components/admin/FraudDetection';
import { AIInsights } from './components/admin/AIInsights';
import { BackupRestore } from './components/admin/BackupRestore';
import { Construction } from 'lucide-react';

const PlaceholderModule: React.FC<{ title: string, description: string }> = ({ title, description }) => (
  <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
    <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center mb-4">
      <Construction className="w-8 h-8 text-[#1B6B4F] dark:text-emerald-400" />
    </div>
    <h2 className="text-2xl font-black text-zinc-900 dark:text-white mb-2">{title}</h2>
    <p className="text-zinc-500 max-w-md">{description}</p>
  </div>
);

const AdminApp: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('admin_auth') === 'true';
  });
  const [role, setRole] = useState<'super_admin' | 'admin' | null>(() => {
    return localStorage.getItem('admin_role') as any || null;
  });
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('admin_tab') || 'dashboard';
  });

  const handleLogin = (selectedRole: 'super_admin' | 'admin') => {
    setRole(selectedRole);
    setIsAuthenticated(true);
    localStorage.setItem('admin_auth', 'true');
    localStorage.setItem('admin_role', selectedRole);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setRole(null);
    localStorage.removeItem('admin_auth');
    localStorage.removeItem('admin_role');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    localStorage.setItem('admin_tab', tab);
  };

  if (!isAuthenticated || !role) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={handleTabChange} role={role} onLogout={handleLogout}>
      {/* Overview */}
      {activeTab === 'dashboard' && <Dashboard role={role} />}
      {activeTab === 'health' && <SystemHealth />}
      {activeTab === 'analytics' && <PlaceholderModule title="Deep Analytics" description="Detailed charts, user growth, and business performance metrics." />}
      {activeTab === 'reports' && <PlatformReports />}

      {/* Operations */}
      {activeTab === 'merchants' && <MerchantsList />}
      {activeTab === 'customers' && <CustomerManagement />}
      {activeTab === 'riders' && <RiderManagement />}
      {activeTab === 'orders' && <OrderManagement />}
      {activeTab === 'kyc' && <KYCVerification />}

      {/* Monetization */}
      {activeTab === 'finance' && <RevenueFinance />}
      {activeTab === 'ads' && <AdsManager />}
      {activeTab === 'offers' && <OfferManagement />}
      {activeTab === 'pay_as_you_go' && <PayAsYouGo />}
      {activeTab === 'promotions' && <Promotions />}

      {/* Marketing */}
      {activeTab === 'banners' && <BannerManagement />}
      {activeTab === 'notifications' && <BroadcastCenter />}
      {activeTab === 'reviews' && <ReviewModeration />}
      {activeTab === 'ai_insights' && <AIInsights />}
      {activeTab === 'tickets' && <SupportCenter />}

      {/* Platform Control */}
      {activeTab === 'explore_services' && <ExploreServicesManagement />}
      {activeTab === 'all_categories' && <AllCategoriesManager />}
      {activeTab === 'location' && <LocationManagement />}
      {activeTab === 'modules' && <ModuleManagement />}
      {activeTab === 'feature_flags' && <FeatureFlags />}
      {activeTab === 'media' && <MediaLibrary />}
      {activeTab === 'app_version' && <AppVersionControl />}
      {activeTab === 'cms' && <CMS />}

      {/* System */}
      {activeTab === 'settings' && <PlatformSettings />}
      {activeTab === 'admins' && <AdminRoles />}
      {activeTab === 'activity_logs' && <ActivityLogs />}
      {activeTab === 'scheduled_tasks' && <ScheduledTasks />}
      {activeTab === 'backup' && <BackupRestore />}
      {activeTab === 'fraud' && <FraudDetection />}
      {activeTab === 'profile' && <AdminProfile />}
    </AdminLayout>
  );
};

function App() {
  return (
    <AppProvider>
      <AdminProvider>
        <AdminApp />
      </AdminProvider>
    </AppProvider>
  );
}

export default App;
