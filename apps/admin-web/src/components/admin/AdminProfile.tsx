import React, { useState } from 'react';
import { User, Key, Save, Mail, Phone, Shield } from 'lucide-react';

export const AdminProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'security'>('profile');

  const [formData, setFormData] = useState({
    name: 'Super Admin',
    email: 'admin@nammamlp.com',
    phone: '+91 9876543210'
  });

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleSaveProfile = () => {
    console.log('Saved profile:', formData);
  };

  const handleUpdatePassword = () => {
    console.log('Updated password');
    setPasswords({ current: '', new: '', confirm: '' });
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <User className="w-6 h-6 text-[#1B6B4F]" />
            My Profile
          </h2>
          <p className="text-sm text-zinc-500">Manage your personal account settings and security.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-zinc-50 dark:bg-zinc-900/30 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 p-4 shrink-0">
          <div className="flex items-center gap-3 mb-8 p-2">
            <div className="w-12 h-12 bg-[#1B6B4F]/10 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-[#1B6B4F]" />
            </div>
            <div>
              <p className="font-bold text-zinc-900 dark:text-white leading-tight">{formData.name}</p>
              <p className="text-xs font-bold text-[#1B6B4F] mt-1 flex items-center gap-1"><Shield className="w-3 h-3" /> Super Admin</p>
            </div>
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'profile'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <User className="w-4 h-4" /> Personal Info
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                activeTab === 'security'
                  ? 'bg-white dark:bg-black text-[#1B6B4F] dark:text-emerald-400 shadow-sm border border-zinc-200 dark:border-zinc-800'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <Key className="w-4 h-4" /> Password & Security
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 lg:p-10">
          
          {activeTab === 'profile' && (
            <div className="max-w-md space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white mb-6">Personal Information</h3>
              
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                  <input 
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                  <input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                  <input 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white font-medium" 
                  />
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={handleSaveProfile}
                  className="flex items-center gap-2 px-6 py-3 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="max-w-md space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-lg font-black text-zinc-900 dark:text-white mb-6">Change Password</h3>
              
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Current Password</label>
                <input 
                  type="password"
                  value={passwords.current}
                  onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" 
                />
              </div>

              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 mt-4">New Password</label>
                <input 
                  type="password"
                  value={passwords.new}
                  onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" 
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Confirm New Password</label>
                <input 
                  type="password"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" 
                />
              </div>

              <div className="pt-4">
                <button 
                  onClick={handleUpdatePassword}
                  disabled={!passwords.current || !passwords.new || passwords.new !== passwords.confirm}
                  className="flex items-center gap-2 px-6 py-3 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Update Password
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
