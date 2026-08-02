import React, { useState } from 'react';
import { Lock, Mail, ShieldAlert } from 'lucide-react';

interface AdminLoginProps {
  onLogin: (role: 'super_admin' | 'admin') => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    if (email.includes('super')) {
      onLogin('super_admin');
    } else {
      onLogin('admin');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center">
            <ShieldAlert className="w-8 h-8 text-[#1B6B4F] dark:text-emerald-400" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-black text-zinc-900 dark:text-white">
          Namma Admin
        </h2>
        <p className="mt-2 text-center text-sm text-zinc-600 dark:text-zinc-400">
          Sign in to the control center
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-black py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-zinc-200 dark:border-zinc-800">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email address
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-zinc-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full pl-10 px-3 py-2.5 border border-zinc-300 dark:border-zinc-700 rounded-xl shadow-sm placeholder-zinc-400 focus:outline-none focus:ring-[#1B6B4F] focus:border-[#1B6B4F] sm:text-sm bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                  placeholder="admin@nammamap.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Password
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-zinc-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full pl-10 px-3 py-2.5 border border-zinc-300 dark:border-zinc-700 rounded-xl shadow-sm placeholder-zinc-400 focus:outline-none focus:ring-[#1B6B4F] focus:border-[#1B6B4F] sm:text-sm bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-[#1B6B4F] hover:bg-[#15543e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1B6B4F]"
              >
                Sign in securely
              </button>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-xs text-zinc-500">
                Tip: Use "super@admin.com" for Super Admin role, or "staff@admin.com" for Normal Admin role.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
