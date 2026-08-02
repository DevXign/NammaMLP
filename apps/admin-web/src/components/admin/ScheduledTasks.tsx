import React, { useState } from 'react';
import { Clock, Play, Pause, Plus, CheckCircle2, X } from 'lucide-react';

export const ScheduledTasks: React.FC = () => {
  const [createModal, setCreateModal] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');

  const [tasks, setTasks] = useState([
    { id: 'TASK-01', name: 'Expire Old Coupons', schedule: 'Every day at 00:00', lastRun: '2026-08-02 00:00', nextRun: '2026-08-03 00:00', active: true },
    { id: 'TASK-02', name: 'Disable Expired Banners', schedule: 'Every day at 01:00', lastRun: '2026-08-02 01:00', nextRun: '2026-08-03 01:00', active: true },
    { id: 'TASK-03', name: 'Remove Stale Offers', schedule: 'Every Sunday at 02:00', lastRun: '2026-07-28 02:00', nextRun: '2026-08-04 02:00', active: true },
    { id: 'TASK-04', name: 'Weekly Business Report', schedule: 'Every Monday at 08:00', lastRun: '2026-07-29 08:00', nextRun: '2026-08-05 08:00', active: true },
    { id: 'TASK-05', name: 'Cleanup Orphaned Images', schedule: 'Every month on 1st at 03:00', lastRun: '2026-08-01 03:00', nextRun: '2026-09-01 03:00', active: false },
  ]);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, active: !t.active } : t));
  };

  const runNow = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      console.log(`Manually triggered: ${task.name}`);
      setTasks(tasks.map(t => t.id === id ? { ...t, lastRun: 'Just now (manual)' } : t));
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Clock className="w-6 h-6 text-[#1B6B4F]" />
            Scheduled Tasks
          </h2>
          <p className="text-sm text-zinc-500">Automate recurring platform maintenance. No manual remembering needed.</p>
        </div>
        <button onClick={() => setCreateModal(true)} className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors">
          <Plus className="w-4 h-4" /> Add Task
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Task Name</th>
                <th className="px-6 py-4 font-semibold">Schedule</th>
                <th className="px-6 py-4 font-semibold">Last Run</th>
                <th className="px-6 py-4 font-semibold">Next Run</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {tasks.map(task => (
                <tr key={task.id} className={`hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors ${!task.active ? 'opacity-50' : ''}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${task.active ? 'bg-emerald-500' : 'bg-zinc-300'}`}></div>
                      <span className="font-bold text-zinc-900 dark:text-white">{task.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400 font-medium text-xs">{task.schedule}</td>
                  <td className="px-6 py-4 text-zinc-500 text-xs font-mono">{task.lastRun}</td>
                  <td className="px-6 py-4 text-zinc-500 text-xs font-mono">{task.nextRun}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => runNow(task.id)} className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors flex items-center gap-1">
                        <Play className="w-3 h-3" /> Run Now
                      </button>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={task.active} onChange={() => toggleTask(task.id)} />
                        <div className="w-9 h-5 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                      </label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {createModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-4">Add Scheduled Task</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Task Name</label>
                  <input type="text" value={newTaskName} onChange={(e) => setNewTaskName(e.target.value)} placeholder="e.g. Archive old orders" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Cron Schedule</label>
                  <select className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white">
                    <option>Every day at midnight</option>
                    <option>Every hour</option>
                    <option>Every Sunday at 02:00</option>
                    <option>Every Monday at 08:00</option>
                    <option>1st of every month</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button onClick={() => setCreateModal(false)} className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors">Cancel</button>
              <button onClick={() => { console.log('Created task:', newTaskName); setCreateModal(false); setNewTaskName(''); }} disabled={!newTaskName.trim()} className="px-4 py-2 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">Create Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
