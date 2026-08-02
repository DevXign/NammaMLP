import React, { useState } from 'react';
import { LifeBuoy, Search, Filter, MessageSquare, Clock, CheckCircle2, AlertCircle, Send, X, ShieldAlert } from 'lucide-react';

export const SupportCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'open' | 'resolved'>('open');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Chat/Resolution Drawer
  const [ticketDrawer, setTicketDrawer] = useState<{ isOpen: boolean; ticket: any | null }>({ isOpen: false, ticket: null });
  const [replyMessage, setReplyMessage] = useState('');

  // Mock Data
  const [tickets, setTickets] = useState([
    { id: 'TCK-101', subject: 'Food was completely cold', type: 'Customer', user: 'Priya K', status: 'open', priority: 'high', created: '10 mins ago', messages: [{ sender: 'customer', text: 'I just received my order and it is freezing cold.' }] },
    { id: 'TCK-102', subject: 'Payment failed but amount deducted', type: 'Customer', user: 'Rahul Desai', status: 'open', priority: 'high', created: '1 hour ago', messages: [{ sender: 'customer', text: 'My ICICI account got deducted but order failed.' }] },
    { id: 'TCK-103', subject: 'Rider app keeps crashing', type: 'Rider', user: 'Suresh Singh', status: 'open', priority: 'medium', created: '2 hours ago', messages: [{ sender: 'rider', text: 'App crashes on iPhone 11.' }] },
    { id: 'TCK-099', subject: 'Address change request', type: 'Customer', user: 'Arjun M', status: 'resolved', priority: 'low', created: '1 day ago', messages: [] },
  ]);

  const filteredTickets = tickets.filter(t => 
    t.status === activeTab && 
    (t.subject.toLowerCase().includes(searchTerm.toLowerCase()) || t.user.toLowerCase().includes(searchTerm.toLowerCase()) || t.id.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSendReply = () => {
    console.log(`Replied to ticket ${ticketDrawer.ticket.id}: ${replyMessage}`);
    setReplyMessage('');
  };

  const handleResolve = () => {
    setTickets(tickets.map(t => t.id === ticketDrawer.ticket.id ? { ...t, status: 'resolved' } : t));
    setTicketDrawer({ isOpen: false, ticket: null });
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <LifeBuoy className="w-6 h-6 text-[#1B6B4F]" />
            Support Center
          </h2>
          <p className="text-sm text-zinc-500">Unified inbox for customer, rider, and business support tickets.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col h-[600px] overflow-hidden">
        
        {/* Header & Search */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('open')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 ${
                activeTab === 'open' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Open Tickets
              {tickets.filter(t => t.status === 'open').length > 0 && (
                <span className="px-1.5 py-0.5 bg-red-100 text-red-700 rounded-md text-[10px] animate-pulse">{tickets.filter(t => t.status === 'open').length}</span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('resolved')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'resolved' 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                  : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              Resolved
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search tickets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        {/* Ticket List View */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-200 dark:divide-zinc-800">
          {filteredTickets.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500 p-8">
              <CheckCircle2 className="w-12 h-12 mb-4 text-emerald-500 opacity-50" />
              <p className="font-bold text-lg text-zinc-900 dark:text-white mb-1">Inbox Zero!</p>
              <p className="text-sm">No {activeTab} tickets right now.</p>
            </div>
          ) : (
            filteredTickets.map(ticket => (
              <div 
                key={ticket.id} 
                onClick={() => setTicketDrawer({ isOpen: true, ticket })}
                className="p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors cursor-pointer group flex items-start gap-4"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-white text-xs ${
                  ticket.type === 'Customer' ? 'bg-blue-500' : ticket.type === 'Rider' ? 'bg-orange-500' : 'bg-purple-500'
                }`}>
                  {ticket.type.substring(0, 2).toUpperCase()}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-zinc-900 dark:text-white truncate group-hover:text-[#1B6B4F] dark:group-hover:text-emerald-400 transition-colors">{ticket.subject}</h4>
                    <span className="text-xs text-zinc-400 shrink-0 ml-4">{ticket.created}</span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-bold text-zinc-500">{ticket.id}</span>
                    <span className="text-zinc-400">•</span>
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">User: {ticket.user}</span>
                    <span className="text-zinc-400">•</span>
                    {ticket.priority === 'high' && <span className="flex items-center gap-1 font-bold text-red-600 dark:text-red-400"><AlertCircle className="w-3 h-3" /> High Priority</span>}
                    {ticket.priority === 'medium' && <span className="font-bold text-yellow-600 dark:text-yellow-500">Medium</span>}
                    {ticket.priority === 'low' && <span className="font-bold text-zinc-500">Low Priority</span>}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Ticket Drawer (Chat) */}
      {ticketDrawer.isOpen && ticketDrawer.ticket && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-lg bg-white dark:bg-zinc-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 border-l border-zinc-200 dark:border-zinc-800">
            
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-start bg-zinc-50 dark:bg-zinc-900/80">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2 py-0.5 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded uppercase">{ticketDrawer.ticket.id}</span>
                  {ticketDrawer.ticket.priority === 'high' && <span className="text-xs font-bold px-2 py-0.5 bg-red-100 text-red-700 dark:bg-red-900/30 rounded uppercase flex items-center gap-1"><AlertCircle className="w-3 h-3" /> High</span>}
                </div>
                <h3 className="font-black text-zinc-900 dark:text-white">{ticketDrawer.ticket.subject}</h3>
                <p className="text-sm font-medium text-zinc-500">{ticketDrawer.ticket.type}: {ticketDrawer.ticket.user}</p>
              </div>
              <button 
                onClick={() => setTicketDrawer({ isOpen: false, ticket: null })}
                className="p-2 text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white dark:bg-black">
              {ticketDrawer.ticket.messages?.map((msg: any, idx: number) => (
                <div key={idx} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'admin' 
                      ? 'bg-[#1B6B4F] text-white rounded-tr-sm' 
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-tl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {ticketDrawer.ticket.status === 'resolved' && (
                <div className="flex justify-center my-6">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Ticket marked as resolved
                  </span>
                </div>
              )}
            </div>

            {/* Reply Box */}
            {ticketDrawer.ticket.status === 'open' && (
              <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80">
                <div className="relative mb-3">
                  <textarea 
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="Type your reply to the user..."
                    rows={3}
                    className="w-full px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white resize-none text-sm"
                  />
                  <button 
                    onClick={handleSendReply}
                    disabled={!replyMessage.trim()}
                    className="absolute bottom-3 right-3 p-2 bg-[#1B6B4F] text-white rounded-lg hover:bg-[#15543e] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex justify-between items-center">
                  <button className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> Escalate
                  </button>
                  <button 
                    onClick={handleResolve}
                    className="px-4 py-2 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-lg text-xs font-bold hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors"
                  >
                    Mark as Resolved
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
