import React, { useState } from 'react';
import { Database, Download, RotateCcw, AlertTriangle, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

export const BackupRestore: React.FC = () => {
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [restoreModal, setRestoreModal] = useState<{ isOpen: boolean; backupId: string | null }>({ isOpen: false, backupId: null });
  const [restoreConfirmText, setRestoreConfirmText] = useState('');

  const [backups, setBackups] = useState([
    { id: 'BAK-20260801', date: '2026-08-01 02:00 AM', size: '2.4 GB', type: 'Automated', status: 'Success' },
    { id: 'BAK-20260731', date: '2026-07-31 02:00 AM', size: '2.4 GB', type: 'Automated', status: 'Success' },
    { id: 'BAK-20260730', date: '2026-07-30 04:15 PM', size: '2.3 GB', type: 'Manual', status: 'Success' },
    { id: 'BAK-20260730_AUTO', date: '2026-07-30 02:00 AM', size: '2.3 GB', type: 'Automated', status: 'Success' },
  ]);

  const handleBackupNow = () => {
    setIsBackingUp(true);
    setTimeout(() => {
      setIsBackingUp(false);
      setBackups([{ id: `BAK-${new Date().toISOString().replace(/\D/g, '').substring(0, 8)}`, date: 'Just now', size: '2.5 GB', type: 'Manual', status: 'Success' }, ...backups]);
    }, 2000);
  };

  const handleRestore = () => {
    console.log('Restoring backup:', restoreModal.backupId);
    setRestoreModal({ isOpen: false, backupId: null });
    setRestoreConfirmText('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Database className="w-6 h-6 text-[#1B6B4F]" />
            Backup & Restore
          </h2>
          <p className="text-sm text-zinc-500">Manage database snapshots and recovery points.</p>
        </div>
        <button 
          onClick={handleBackupNow}
          disabled={isBackingUp}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors disabled:opacity-50"
        >
          {isBackingUp ? (
            <><Clock className="w-4 h-4 animate-spin" /> Backing up...</>
          ) : (
            <><ShieldCheck className="w-4 h-4" /> Backup Now</>
          )}
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30">
          <h3 className="font-bold text-zinc-900 dark:text-white mb-1">Backup History</h3>
          <p className="text-sm text-zinc-500">Automated backups run daily at 02:00 AM.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white dark:bg-black text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Backup ID</th>
                <th className="px-6 py-4 font-semibold">Date & Time</th>
                <th className="px-6 py-4 font-semibold">Size</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {backups.map(backup => (
                <tr key={backup.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-zinc-900 dark:text-white">{backup.id}</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{backup.date}</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400 font-mono text-xs">{backup.size}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded text-xs font-bold">{backup.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {backup.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button className="p-1.5 text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Download Backup">
                        <Download className="w-4 h-4" />
                      </button>
                      <button onClick={() => setRestoreModal({ isOpen: true, backupId: backup.id })} className="p-1.5 text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Restore from this backup">
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {restoreModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Restore Database?</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
                You are about to restore the database to backup <strong>{restoreModal.backupId}</strong>. 
                All data created after this point will be permanently lost. This action cannot be undone.
              </p>
              
              <div>
                <label className="block text-sm font-bold text-zinc-900 dark:text-white mb-2">Type "RESTORE" to confirm</label>
                <input 
                  type="text" 
                  value={restoreConfirmText} 
                  onChange={(e) => setRestoreConfirmText(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-zinc-900 dark:text-white font-mono" 
                  placeholder="RESTORE"
                />
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button onClick={() => { setRestoreModal({ isOpen: false, backupId: null }); setRestoreConfirmText(''); }} className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleRestore} disabled={restoreConfirmText !== 'RESTORE'} className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">Initiate Restore</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
