import React, { useState } from 'react';
import { ShieldCheck, Plus, Search, Trash2, Edit2, ShieldAlert } from 'lucide-react';

export const AdminRoles: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [inviteModal, setInviteModal] = useState(false);
  const [revokeModal, setRevokeModal] = useState<{ isOpen: boolean; adminId: string | null }>({ isOpen: false, adminId: null });
  
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Operations Admin');

  // Mock Data
  const [admins, setAdmins] = useState([
    { id: 'ADM-01', name: 'Super Admin', email: 'admin@nammamlp.com', role: 'Super Admin', status: 'active', lastActive: '2 mins ago' },
    { id: 'ADM-02', name: 'Kavya S', email: 'kavya@nammamlp.com', role: 'Operations Admin', status: 'active', lastActive: '1 hour ago' },
    { id: 'ADM-03', name: 'Finance Team', email: 'finance@nammamlp.com', role: 'Finance Admin', status: 'active', lastActive: 'Yesterday' },
    { id: 'ADM-04', name: 'Support Rep 1', email: 'support1@nammamlp.com', role: 'Support Admin', status: 'pending', lastActive: 'Never' },
  ]);

  const filteredAdmins = admins.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.email.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleRevoke = () => {
    setAdmins(admins.filter(a => a.id !== revokeModal.adminId));
    setRevokeModal({ isOpen: false, adminId: null });
  };

  const handleInvite = () => {
    console.log(`Invited ${inviteEmail} as ${inviteRole}`);
    setInviteModal(false);
    setInviteEmail('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#1B6B4F]" />
            Admin Roles & Staff
          </h2>
          <p className="text-sm text-zinc-500">Manage internal team access and assign specific functional roles.</p>
        </div>
        <button 
          onClick={() => setInviteModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Invite Staff
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-end">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Staff Member</th>
                <th className="px-6 py-4 font-semibold">Role & Permissions</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center font-bold text-zinc-500 shrink-0">
                        {admin.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-zinc-900 dark:text-white">{admin.name}</div>
                        <div className="text-xs text-zinc-500">{admin.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold ${
                      admin.role === 'Super Admin' ? 'bg-[#1B6B4F]/10 text-[#1B6B4F] dark:bg-emerald-900/30 dark:text-emerald-400 border border-[#1B6B4F]/20' : 
                      'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}>
                      {admin.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {admin.status === 'active' ? (
                      <div>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Active</span>
                        <div className="text-[10px] text-zinc-400 mt-0.5">Last seen {admin.lastActive}</div>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-yellow-600 dark:text-yellow-500">Invite Pending</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {admin.role !== 'Super Admin' && (
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setRevokeModal({ isOpen: true, adminId: admin.id })}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {inviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Invite Staff Member</h3>
              <p className="text-sm text-zinc-500 mb-6">Send an email invitation with specific role-based access.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Email Address</label>
                  <input 
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="colleague@nammamlp.com" 
                    className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Assign Role</label>
                  <select 
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                  >
                    <option value="Operations Admin">Operations Admin (Orders, Riders, Locations)</option>
                    <option value="Finance Admin">Finance Admin (Payouts, GST, Offers)</option>
                    <option value="Support Admin">Support Admin (Tickets, Reviews)</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50">
              <button 
                onClick={() => setInviteModal(false)}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleInvite}
                disabled={!inviteEmail.trim()}
                className="px-4 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Revoke Modal */}
      {revokeModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                <ShieldAlert className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Revoke Access?</h3>
              <p className="text-sm text-zinc-500 mb-0">This user will be immediately logged out and lose all access to the admin panel.</p>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button 
                onClick={() => setRevokeModal({ isOpen: false, adminId: null })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleRevoke}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm"
              >
                Revoke Access
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
