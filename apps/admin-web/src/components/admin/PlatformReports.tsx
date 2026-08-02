import React, { useState } from 'react';
import { BarChart3, Calendar, Download, TrendingUp, TrendingDown, Users, ShoppingBag, Motorbike } from 'lucide-react';

export const PlatformReports: React.FC = () => {
  const [dateRange, setDateRange] = useState('This Week');

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-[#1B6B4F]" />
            Platform Reports
          </h2>
          <p className="text-sm text-zinc-500">View daily operations, delivery issues, and top metrics.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1B6B4F]"
          >
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>Last Quarter</option>
          </select>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-black rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">
              <TrendingUp className="w-3 h-3" /> 12%
            </span>
          </div>
          <p className="text-sm font-bold text-zinc-500 mb-1">Total Orders</p>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">4,250</h3>
        </div>
        
        <div className="bg-white dark:bg-black rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">
              <TrendingUp className="w-3 h-3" /> 5%
            </span>
          </div>
          <p className="text-sm font-bold text-zinc-500 mb-1">New Customers</p>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">842</h3>
        </div>

        <div className="bg-white dark:bg-black rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
              <Motorbike className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-md">
              <TrendingDown className="w-3 h-3" /> 2%
            </span>
          </div>
          <p className="text-sm font-bold text-zinc-500 mb-1">Active Riders</p>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">124</h3>
        </div>

        <div className="bg-white dark:bg-black rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md">
              <TrendingDown className="w-3 h-3" /> Good
            </span>
          </div>
          <p className="text-sm font-bold text-zinc-500 mb-1">Cancellation Rate</p>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">1.2%</h3>
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 h-96 flex flex-col">
          <h3 className="font-bold text-zinc-900 dark:text-white mb-6">Revenue Trend</h3>
          <div className="flex-1 border-b-2 border-l-2 border-zinc-200 dark:border-zinc-800 relative">
            <div className="absolute inset-0 flex items-end justify-between px-4 pb-4">
              {/* Mock Bar Chart */}
              {[40, 60, 45, 80, 50, 90, 75].map((height, i) => (
                <div key={i} className="w-12 bg-[#1B6B4F]/20 rounded-t-sm hover:bg-[#1B6B4F] transition-colors relative group" style={{ height: `${height}%` }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                    ₹{height}k
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-between px-4 mt-2 text-xs font-bold text-zinc-500">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 h-96 flex flex-col">
          <h3 className="font-bold text-zinc-900 dark:text-white mb-6">Orders by Vertical</h3>
          <div className="flex-1 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full border-[16px] border-[#1B6B4F] relative">
              <div className="absolute inset-[-16px] rounded-full border-[16px] border-emerald-400 border-r-transparent border-b-transparent transform rotate-45"></div>
              <div className="absolute inset-[-16px] rounded-full border-[16px] border-blue-500 border-l-transparent border-t-transparent border-b-transparent transform -rotate-45"></div>
              
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-2xl font-black text-zinc-900 dark:text-white">100%</span>
                <span className="text-xs font-bold text-zinc-500">Total</span>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-6">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-600 dark:text-zinc-400">
              <div className="w-3 h-3 rounded-full bg-[#1B6B4F]"></div> Food
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-600 dark:text-zinc-400">
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div> Grocery
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-600 dark:text-zinc-400">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div> Pharmacy
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
