import React, { useState, useEffect } from 'react';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, doc, setDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { useApp } from '../../context/AppContext';
import { 
  UtensilsCrossed, 
  Plus, 
  Edit2, 
  Trash2, 
  Save, 
  X,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FoodCategory {
  id: string;
  emoji: string;
  labelEn: string;
  labelKn: string;
  sortOrder: number;
  isActive: boolean;
  badgeText?: string;
  actionType?: 'filter' | 'tab' | 'url';
  actionTarget?: string;
}

interface FoodCategoriesManagerProps {
  hideHeader?: boolean;
}

export const FoodCategoriesManager: React.FC<FoodCategoriesManagerProps> = ({ hideHeader }) => {
  const { language, t } = useApp();
  const [categories, setCategories] = useState<FoodCategory[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<FoodCategory>>({});
  
  const [isAdding, setIsAdding] = useState(false);
  const [addForm, setAddForm] = useState<FoodCategory>({
    id: '',
    emoji: '🍽',
    labelEn: '',
    labelKn: '',
    sortOrder: 99,
    isActive: true,
    actionType: 'filter',
    actionTarget: '',
    badgeText: ''
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'food_categories'), (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FoodCategory));
      fetched.sort((a, b) => a.sortOrder - b.sortOrder);
      setCategories(fetched);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSaveAdd = async () => {
    if (!addForm.id || !addForm.labelEn) return;
    try {
      const docRef = doc(db, 'food_categories', addForm.id.toLowerCase().replace(/\s+/g, '-'));
      await setDoc(docRef, {
        ...addForm,
        id: addForm.id.toLowerCase().replace(/\s+/g, '-')
      });
      setIsAdding(false);
      setAddForm({ id: '', emoji: '🍽', labelEn: '', labelKn: '', sortOrder: 99, isActive: true, actionType: 'filter', actionTarget: '', badgeText: '' });
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  const handleSaveEdit = async (id: string) => {
    try {
      await updateDoc(doc(db, 'food_categories', id), editForm);
      setEditingId(null);
    } catch (error) {
      console.error("Error updating category:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteDoc(doc(db, 'food_categories', id));
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }
  };

  const toggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, 'food_categories', id), { isActive: !currentStatus });
    } catch (error) {
      console.error("Error toggling status:", error);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-zinc-500">Loading categories...</div>;
  }

  return (
    <div className="space-y-6">
      {!hideHeader && (
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 rounded-3xl p-6 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-6 h-6 text-orange-200" />
              <h1 className="text-xl font-extrabold">Food Categories Manager</h1>
            </div>
            <p className="text-xs text-orange-100 mt-1">
              Manage the food category bubbles shown in the customer app's food section.
            </p>
          </div>
          <button
            onClick={() => setIsAdding(true)}
            className="px-4 py-2.5 rounded-2xl bg-white text-orange-600 font-extrabold text-xs tracking-wider uppercase shadow-lg hover:bg-orange-50 transition-all flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      )}

      {hideHeader && (
        <div className="flex justify-end mb-4">
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] hover:bg-[#124d38] text-white rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>
      )}

      <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 font-semibold border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="p-4">Sort</th>
                <th className="p-4">Emoji</th>
                <th className="p-4">ID</th>
                <th className="p-4">Name (EN)</th>
                <th className="p-4">Name (KN)</th>
                <th className="p-4">Badge</th>
                <th className="p-4">Action</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {/* Add New Row */}
              <AnimatePresence>
                {isAdding && (
                  <motion.tr 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-orange-50/50 dark:bg-orange-900/10"
                  >
                    <td className="p-4">
                      <input type="number" value={addForm.sortOrder} onChange={e => setAddForm({...addForm, sortOrder: parseInt(e.target.value)})} className="w-16 p-1.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm" />
                    </td>
                    <td className="p-4">
                      <input type="text" value={addForm.emoji} onChange={e => setAddForm({...addForm, emoji: e.target.value})} className="w-12 text-center p-1.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xl" />
                    </td>
                    <td className="p-4">
                      <input type="text" placeholder="e.g. pizza" value={addForm.id} onChange={e => setAddForm({...addForm, id: e.target.value})} className="w-24 p-1.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm" />
                    </td>
                    <td className="p-4">
                      <input type="text" placeholder="English" value={addForm.labelEn} onChange={e => setAddForm({...addForm, labelEn: e.target.value})} className="w-full p-1.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm" />
                    </td>
                    <td className="p-4">
                      <input type="text" placeholder="Kannada" value={addForm.labelKn} onChange={e => setAddForm({...addForm, labelKn: e.target.value})} className="w-full p-1.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm" />
                    </td>
                    <td className="p-4">
                      <input type="text" placeholder="e.g. 50% OFF" value={addForm.badgeText || ''} onChange={e => setAddForm({...addForm, badgeText: e.target.value})} className="w-20 p-1.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm" />
                    </td>
                    <td className="p-4 space-y-1">
                      <select value={addForm.actionType || 'filter'} onChange={e => setAddForm({...addForm, actionType: e.target.value as 'filter'|'tab'|'url'})} className="w-full p-1.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10px]">
                        <option value="filter">Filter (Default)</option>
                        <option value="tab">Internal Tab</option>
                        <option value="url">External Link</option>
                      </select>
                      {addForm.actionType === 'tab' && (
                        <select value={addForm.actionTarget || ''} onChange={e => setAddForm({...addForm, actionTarget: e.target.value})} className="w-full p-1 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10px]">
                          <option value="">Select Tab...</option>
                          <option value="home">Home</option>
                          <option value="food">Food Delivery</option>
                          <option value="offers">Offers</option>
                          <option value="orders">Orders</option>
                          <option value="profile">Profile</option>
                        </select>
                      )}
                      {addForm.actionType === 'url' && (
                        <input type="text" placeholder="https://..." value={addForm.actionTarget || ''} onChange={e => setAddForm({...addForm, actionTarget: e.target.value})} className="w-full p-1 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[10px]" />
                      )}
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-bold px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg">ACTIVE</span>
                    </td>
                    <td className="p-4 text-right flex items-center justify-end gap-2">
                      <button onClick={handleSaveAdd} className="p-1.5 bg-emerald-50 text-emerald-600 rounded hover:bg-emerald-100"><Save className="w-4 h-4" /></button>
                      <button onClick={() => setIsAdding(false)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-zinc-200"><X className="w-4 h-4" /></button>
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>

              {/* Data Rows */}
              {categories.map((cat) => {
                const isEditing = editingId === cat.id;

                if (isEditing) {
                  return (
                    <tr key={cat.id} className="bg-zinc-50 dark:bg-zinc-800/50">
                      <td className="p-4">
                        <input type="number" value={editForm.sortOrder} onChange={e => setEditForm({...editForm, sortOrder: parseInt(e.target.value)})} className="w-16 p-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm" />
                      </td>
                      <td className="p-4">
                        <input type="text" value={editForm.emoji} onChange={e => setEditForm({...editForm, emoji: e.target.value})} className="w-12 text-center p-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xl" />
                      </td>
                      <td className="p-4 text-zinc-500 font-mono">{cat.id}</td>
                      <td className="p-4">
                        <input type="text" value={editForm.labelEn} onChange={e => setEditForm({...editForm, labelEn: e.target.value})} className="w-full p-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm" />
                      </td>
                      <td className="p-4">
                        <input type="text" value={editForm.labelKn} onChange={e => setEditForm({...editForm, labelKn: e.target.value})} className="w-full p-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm" />
                      </td>
                      <td className="p-4">
                        <input type="text" placeholder="Badge" value={editForm.badgeText || ''} onChange={e => setEditForm({...editForm, badgeText: e.target.value})} className="w-20 p-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm" />
                      </td>
                      <td className="p-4 space-y-1">
                        <select value={editForm.actionType || 'filter'} onChange={e => setEditForm({...editForm, actionType: e.target.value as 'filter'|'tab'|'url'})} className="w-full p-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-[10px]">
                          <option value="filter">Filter (Default)</option>
                          <option value="tab">Internal Tab</option>
                          <option value="url">External Link</option>
                        </select>
                        {editForm.actionType === 'tab' && (
                          <select value={editForm.actionTarget || ''} onChange={e => setEditForm({...editForm, actionTarget: e.target.value})} className="w-full p-1 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-[10px]">
                            <option value="">Select Tab...</option>
                            <option value="home">Home</option>
                            <option value="food">Food Delivery</option>
                            <option value="offers">Offers</option>
                            <option value="orders">Orders</option>
                            <option value="profile">Profile</option>
                          </select>
                        )}
                        {editForm.actionType === 'url' && (
                          <input type="text" placeholder="https://..." value={editForm.actionTarget || ''} onChange={e => setEditForm({...editForm, actionTarget: e.target.value})} className="w-full p-1 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-[10px]" />
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${cat.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                          {cat.isActive ? 'ACTIVE' : 'DISABLED'}
                        </span>
                      </td>
                      <td className="p-4 text-right flex items-center justify-end gap-2">
                        <button onClick={() => handleSaveEdit(cat.id)} className="p-1.5 bg-emerald-50 text-emerald-600 rounded hover:bg-emerald-100"><Save className="w-4 h-4" /></button>
                        <button onClick={() => setEditingId(null)} className="p-1.5 bg-zinc-100 text-zinc-600 rounded hover:bg-zinc-200"><X className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={cat.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <td className="p-4 font-mono text-zinc-500">{cat.sortOrder}</td>
                    <td className="p-4 text-2xl">{cat.emoji}</td>
                    <td className="p-4 font-mono text-xs text-zinc-500">{cat.id}</td>
                    <td className="p-4 font-semibold text-zinc-900 dark:text-white">{cat.labelEn}</td>
                    <td className="p-4 text-zinc-600 dark:text-zinc-400">{cat.labelKn}</td>
                    <td className="p-4">
                      {cat.badgeText && <span className="px-1.5 py-0.5 bg-rose-100 text-rose-700 text-[9px] font-bold rounded">{cat.badgeText}</span>}
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] text-zinc-500 font-bold uppercase">{cat.actionType || 'filter'}</span>
                      {cat.actionType && cat.actionType !== 'filter' && <div className="text-[9px] text-zinc-400">{cat.actionTarget}</div>}
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => toggleStatus(cat.id, cat.isActive)}
                        className={`flex items-center gap-1 text-[9px] font-extrabold uppercase px-2 py-1 rounded-full transition-colors ${cat.isActive ? 'bg-emerald-100 text-emerald-700 hover:bg-rose-100 hover:text-rose-700' : 'bg-slate-100 text-slate-500 hover:bg-emerald-100 hover:text-emerald-700'}`}
                      >
                        {cat.isActive ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {cat.isActive ? 'ACTIVE' : 'DISABLED'}
                      </button>
                    </td>
                    <td className="p-4 text-right flex items-center justify-end gap-2">
                      <button 
                        onClick={() => {
                          setEditForm(cat);
                          setEditingId(cat.id);
                        }} 
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
