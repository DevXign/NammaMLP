import React, { useState } from 'react';
import { Radio, AlertTriangle, Send, History, CheckCircle2, Search, Users, Image as ImageIcon, Link, XCircle } from 'lucide-react';

export const BroadcastCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'compose' | 'emergency' | 'history'>('compose');
  const [searchTerm, setSearchTerm] = useState('');
  const [targetAudience, setTargetAudience] = useState('All Users');
  const [scheduleType, setScheduleType] = useState('now');

  // Mock data for broadcast history
  const history = [
    {
      id: '1',
      title: 'Weekend Offer! 20% OFF',
      audience: 'All Users',
      type: 'Push Notification',
      status: 'delivered',
      date: '2026-08-01 10:00 AM',
      stats: { sent: 14500, opened: 4200, clicked: 1200 }
    },
    {
      id: '2',
      title: 'Complete Your Business Profile',
      audience: 'Selected Businesses',
      type: 'In-App Announcement',
      status: 'delivered',
      date: '2026-07-28 02:30 PM',
      stats: { sent: 450, opened: 320, clicked: 85 }
    },
    {
      id: '3',
      title: 'Heavy Rain Warning',
      audience: 'All Riders',
      type: 'Push Notification',
      status: 'delivered',
      date: '2026-07-25 08:00 AM',
      stats: { sent: 120, opened: 115, clicked: 0 }
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Radio className="w-6 h-6 text-[#1B6B4F]" />
            Broadcast Center
          </h2>
          <p className="text-sm text-zinc-500">Targeted push notifications, announcements, and emergency alerts.</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Tabs */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2 overflow-x-auto custom-scrollbar">
          <button
            onClick={() => setActiveTab('compose')}
            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'compose' 
                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
            }`}
          >
            <Send className="w-4 h-4" />
            Compose Broadcast
          </button>
          <button
            onClick={() => setActiveTab('emergency')}
            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'emergency' 
                ? 'bg-red-50 text-red-600 dark:bg-red-900/20' 
                : 'text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            Emergency Override
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'history' 
                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
            }`}
          >
            <History className="w-4 h-4" />
            History & Analytics
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6">
          
          {/* 1. Compose Broadcast */}
          {activeTab === 'compose' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Audience & Type</h3>
                  
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Target Audience</label>
                    <select 
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                    >
                      <option value="All Users">All Users</option>
                      <option value="All Businesses">All Businesses</option>
                      <option value="All Riders">All Riders</option>
                      <option value="All Admins">All Admins</option>
                      <option value="Selected Businesses...">Selected Businesses...</option>
                      <option value="By Town (Coming Soon)">By Town (Coming Soon)</option>
                    </select>
                    
                    {targetAudience === 'Selected Businesses...' && (
                      <div className="mt-3 p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl">
                        <label className="block text-xs font-bold text-zinc-500 mb-2">Search and select businesses</label>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                          <input 
                            type="text" 
                            placeholder="Type business name..." 
                            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F]"
                          />
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-[#1B6B4F] dark:text-emerald-400 text-xs font-bold rounded-md">
                            Tiramisu Bakery <button className="hover:text-red-500"><XCircle className="w-3 h-3" /></button>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Broadcast Type</label>
                    <select className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white">
                      <option>Push Notification</option>
                      <option>In-App Announcement</option>
                      <option>Popup Alert</option>
                      <option>Banner Announcement</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Message Content</h3>
                  
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Title</label>
                    <input type="text" placeholder="e.g. 🎉 Weekend Offer!" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Message Body</label>
                    <textarea rows={4} placeholder="Type your message here..." className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white resize-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Rich Media (Optional)</h3>
                  
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-zinc-400" /> Image URL
                    </label>
                    <input type="text" placeholder="https://..." className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center gap-2">
                      <Link className="w-4 h-4 text-zinc-400" /> Deep Link URL
                    </label>
                    <input type="text" placeholder="e.g. nammamlp://restaurant/tiramisu" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Scheduling</h3>
                  
                  <div className="flex gap-4 mb-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="schedule" 
                        value="now"
                        checked={scheduleType === 'now'}
                        onChange={(e) => setScheduleType(e.target.value)}
                        className="text-[#1B6B4F] focus:ring-[#1B6B4F]" 
                      />
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Send Now</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="schedule" 
                        value="schedule"
                        checked={scheduleType === 'schedule'}
                        onChange={(e) => setScheduleType(e.target.value)}
                        className="text-[#1B6B4F] focus:ring-[#1B6B4F]" 
                      />
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Schedule Later</span>
                    </label>
                  </div>

                  {scheduleType === 'schedule' && (
                    <div className="grid grid-cols-2 gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl animate-in fade-in slide-in-from-top-2">
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 mb-1.5">Date</label>
                        <input type="date" className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 mb-1.5">Time</label>
                        <input type="time" className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-8">
                  <button className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors">
                    <Send className="w-4 h-4" />
                    Launch Broadcast
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. Emergency Override */}
          {activeTab === 'emergency' && (
            <div className="max-w-2xl mx-auto py-8">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <AlertTriangle className="w-10 h-10 text-red-600" />
                </div>
                <h3 className="text-2xl font-black text-red-600">Emergency Override</h3>
                <p className="text-zinc-500 mt-2">This will immediately send a push notification and in-app alert to <strong>EVERYONE</strong> on the platform, bypassing all user notification preferences.</p>
              </div>

              <div className="space-y-4 bg-red-50 dark:bg-red-900/10 p-6 rounded-2xl border border-red-200 dark:border-red-900/50">
                <div>
                  <label className="block text-sm font-bold text-red-900 dark:text-red-200 mb-1.5">Emergency Subject</label>
                  <select className="w-full px-4 py-2.5 bg-white dark:bg-black border border-red-200 dark:border-red-900/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white font-medium">
                    <option>Server Maintenance Outage</option>
                    <option>Payment Gateway Outage</option>
                    <option>Severe Weather Alert (Platform Paused)</option>
                    <option>Critical Security Update</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-red-900 dark:text-red-200 mb-1.5">Message Body</label>
                  <textarea rows={4} defaultValue="NammaMLP is currently experiencing issues with our payment gateway. We are working to resolve this immediately." className="w-full px-4 py-2.5 bg-white dark:bg-black border border-red-200 dark:border-red-900/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white resize-none font-medium" />
                </div>

                <div className="pt-4">
                  <button className="w-full flex justify-center items-center gap-2 px-6 py-4 bg-red-600 text-white rounded-xl text-lg font-black shadow-lg shadow-red-600/20 hover:bg-red-700 transition-colors">
                    <AlertTriangle className="w-6 h-6" />
                    SEND EMERGENCY BROADCAST NOW
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. History & Analytics */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder="Search history..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Message</th>
                      <th className="px-6 py-4 font-semibold">Target Audience</th>
                      <th className="px-6 py-4 font-semibold">Sent Date</th>
                      <th className="px-6 py-4 font-semibold text-right">Analytics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {history.map((item) => (
                      <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-zinc-900 dark:text-white">{item.title}</div>
                          <div className="text-xs text-zinc-500 mt-1">{item.type}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold">
                            <Users className="w-3.5 h-3.5" />
                            {item.audience}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-zinc-900 dark:text-white text-sm">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            {item.date}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex flex-col items-end gap-1">
                            <div className="text-sm font-bold text-[#1B6B4F] dark:text-emerald-400">{item.stats.sent.toLocaleString()} Delivered</div>
                            <div className="text-xs text-zinc-500">{item.stats.opened.toLocaleString()} Opened • {item.stats.clicked.toLocaleString()} Clicked</div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
