import React, { useState, useEffect } from 'react';
import { Megaphone, Plus, Clock, CheckCircle2, XCircle, Search, Edit2, Trash2, LayoutTemplate, MousePointerClick, Eye, X, Upload } from 'lucide-react';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export const AdsManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'active' | 'pending' | 'completed'>('active');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [newTitle, setNewTitle] = useState('');
  const [newPlacement, setNewPlacement] = useState('General / All');
  const [newCategory, setNewCategory] = useState('General');
  const [newStartDate, setNewStartDate] = useState('');
  const [newEndDate, setNewEndDate] = useState('');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80'); // Mock image

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'campaigns'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Sort by creation time if available
      data.sort((a: any, b: any) => {
        if (a.createdAt && b.createdAt) {
          return b.createdAt.toMillis() - a.createdAt.toMillis();
        }
        return 0;
      });
      setCampaigns(data);
      setLoading(false);
    }, (err) => {
      console.error("Failed to fetch campaigns:", err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredCampaigns = campaigns.filter(c => {
    const matchesTab = c.status === activeTab;
    const matchesSearch = c.title?.toLowerCase().includes(searchTerm.toLowerCase());
    const cCategory = c.category || 'General';
    const matchesCategory = selectedCategory === 'All' || cCategory.toLowerCase() === selectedCategory.toLowerCase();
    return matchesTab && matchesSearch && matchesCategory;
  });

  const handleCreate = async () => {
    if (!newTitle) return;
    try {
      await addDoc(collection(db, 'campaigns'), {
        title: newTitle,
        headline: { en: newTitle, kn: newTitle },
        type: newPlacement,
        placement: newPlacement,
        category: newCategory,
        status: 'active',
        owner: 'Platform',
        impressions: 0,
        clicks: 0,
        startDate: newStartDate,
        endDate: newEndDate,
        image: newImage,
        mediaUrl: newImage,
        createdAt: serverTimestamp()
      });
      setIsCreateModalOpen(false);
      // Reset form
      resetForm();
    } catch (e) {
      console.error("Error adding campaign", e);
    }
  };

  const handleEditClick = (campaign: any) => {
    setEditingId(campaign.id);
    setNewTitle(campaign.title || '');
    setNewPlacement(campaign.type || campaign.placement || 'General / All');
    setNewCategory(campaign.category || 'General');
    setNewStartDate(campaign.startDate || '');
    setNewEndDate(campaign.endDate || '');
    setNewImage(campaign.image || campaign.mediaUrl || '');
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!editingId || !newTitle) return;
    try {
      await updateDoc(doc(db, 'campaigns', editingId), {
        title: newTitle,
        'headline.en': newTitle,
        'headline.kn': newTitle,
        type: newPlacement,
        placement: newPlacement,
        category: newCategory,
        startDate: newStartDate,
        endDate: newEndDate,
        image: newImage,
        mediaUrl: newImage,
      });
      setIsEditModalOpen(false);
      resetForm();
    } catch (e) {
      console.error("Error updating campaign", e);
    }
  };

  const resetForm = () => {
    setNewTitle('');
    setNewPlacement('General / All');
    setNewCategory('General');
    setNewStartDate('');
    setNewEndDate('');
    setEditingId(null);
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'campaigns', id), { status: newStatus });
    } catch (e) {
      console.error("Error updating status", e);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this campaign?")) {
      try {
        await deleteDoc(doc(db, 'campaigns', id));
      } catch (e) {
        console.error("Error deleting campaign", e);
      }
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#1B6B4F]" />
            Advertisement Manager
          </h2>
          <p className="text-sm text-zinc-500">Manage all platform marketing, banners, and business promotions.</p>
        </div>
        <button 
          onClick={() => {
            resetForm();
            setIsCreateModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Create Campaign
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-black p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center">
            <LayoutTemplate className="w-6 h-6 text-[#1B6B4F]" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Active Banners</p>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">12</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-black p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl flex items-center justify-center">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Pending</p>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">5</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-black p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center">
            <Eye className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Total Views (Today)</p>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">124k</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-black p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
            <MousePointerClick className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Ad Clicks (Today)</p>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">14.2k</h3>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        
        {/* Tabs & Search */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {(['active', 'pending', 'completed'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-colors ${
                  activeTab === tab 
                    ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white' 
                    : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                {tab}
                {tab === 'pending' && <span className="ml-2 px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded-md text-[10px]">5</span>}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
            >
              <option value="All">All Categories</option>
              <option value="food">Food</option>
              <option value="quickmart">QuickMart</option>
              <option value="pharmacy">Pharmacy</option>
              <option value="services">Services</option>
              <option value="festival">Festival</option>
              <option value="general">General</option>
            </select>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full sm:w-64 text-zinc-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-semibold">Creative & Title</th>
                <th className="px-6 py-4 font-semibold">Placement</th>
                <th className="px-6 py-4 font-semibold">Duration</th>
                <th className="px-6 py-4 font-semibold">Performance</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {filteredCampaigns.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-500">
                    No {activeTab} campaigns found.
                  </td>
                </tr>
              ) : (
                filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={campaign.image} alt={campaign.title} className="w-16 h-10 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700" />
                        <div>
                          <div className="font-bold text-zinc-900 dark:text-white">{campaign.title}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                              {campaign.owner === 'Platform' ? 'Platform Ad' : `Business: ${campaign.businessName}`}
                            </span>
                            <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-md bg-[#1B6B4F]/10 text-[#1B6B4F] dark:bg-emerald-900/30 dark:text-emerald-400 border border-[#1B6B4F]/20 dark:border-emerald-800/50">
                              {campaign.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{campaign.placement || campaign.type || 'General / All'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-zinc-900 dark:text-white">{campaign.startDate}</div>
                      <div className="text-xs text-zinc-500">to {campaign.endDate}</div>
                    </td>
                    <td className="px-6 py-4">
                      {activeTab === 'pending' ? (
                        <span className="text-xs text-zinc-400 italic">Not started</span>
                      ) : (
                        <div>
                          <div className="text-sm font-bold text-[#1B6B4F] dark:text-emerald-400">{campaign.clicks.toLocaleString()} Clicks</div>
                          <div className="text-xs text-zinc-500">{campaign.impressions.toLocaleString()} Views</div>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {activeTab === 'pending' ? (
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleUpdateStatus(campaign.id, 'active')} className="flex items-center gap-1 px-3 py-1.5 bg-[#1B6B4F] text-white rounded-lg text-xs font-bold hover:bg-[#15543e]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button onClick={() => handleUpdateStatus(campaign.id, 'completed')} className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100">
                            <XCircle className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleEditClick(campaign)} className="p-2 text-zinc-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Edit Campaign">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleUpdateStatus(campaign.id, 'completed')} className="p-2 text-zinc-400 hover:text-[#1B6B4F] hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg transition-colors" title="Complete Campaign">
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(campaign.id)} className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col max-h-[90vh]">
            
            <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <Plus className="w-6 h-6 text-[#1B6B4F]" />
                Create New Campaign
              </h3>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Campaign Title</label>
                  <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Monsoon Mega Sale" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Placement Type</label>
                    <select value={newPlacement} onChange={e => setNewPlacement(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white">
                      <option>General / All</option>
                      <option>Food Delivery</option>
                      <option>QuickMart</option>
                      <option>Pharmacy</option>
                      <option>Services</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Module Category</label>
                    <select value={newCategory} onChange={e => setNewCategory(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white">
                      <option>General / All</option>
                      <option>Food Delivery</option>
                      <option>QuickMart</option>
                      <option>Pharmacy</option>
                      <option>Services</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Start Date</label>
                    <input type="date" value={newStartDate} onChange={e => setNewStartDate(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">End Date</label>
                    <input type="date" value={newEndDate} onChange={e => setNewEndDate(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Target Action URL (Optional)</label>
                  <input type="text" placeholder="https://..." className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Ad Creative</label>
                  <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-8 text-center hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-3 group">
                    <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6 text-[#1B6B4F]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">Click to upload image</p>
                      <p className="text-xs text-zinc-500 mt-1">PNG, JPG up to 5MB (1200x400px recommended)</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50 shrink-0">
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="px-6 py-2.5 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleCreate}
                disabled={!newTitle}
                className="px-6 py-2.5 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50"
              >
                Launch Campaign
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Edit Campaign Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col max-h-[90vh]">
            
            <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <Edit2 className="w-6 h-6 text-[#1B6B4F]" />
                Edit Campaign
              </h3>
              <button 
                onClick={() => { setIsEditModalOpen(false); resetForm(); }}
                className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Campaign Title</label>
                  <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Monsoon Mega Sale" className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Placement Type</label>
                    <select value={newPlacement} onChange={e => setNewPlacement(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white">
                      <option>General / All</option>
                      <option>Food Delivery</option>
                      <option>QuickMart</option>
                      <option>Pharmacy</option>
                      <option>Services</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Module Category</label>
                    <select value={newCategory} onChange={e => setNewCategory(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white">
                      <option>General / All</option>
                      <option>Food Delivery</option>
                      <option>QuickMart</option>
                      <option>Pharmacy</option>
                      <option>Services</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Start Date</label>
                    <input type="date" value={newStartDate} onChange={e => setNewStartDate(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">End Date</label>
                    <input type="date" value={newEndDate} onChange={e => setNewEndDate(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Target Action URL (Optional)</label>
                  <input type="text" placeholder="https://..." className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Ad Creative</label>
                  <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-8 text-center hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-3 group">
                    <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6 text-[#1B6B4F]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">Click to upload new image</p>
                      <p className="text-xs text-zinc-500 mt-1">Leave empty to keep existing image</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-3 bg-zinc-50 dark:bg-zinc-900/50 shrink-0">
              <button 
                onClick={() => { setIsEditModalOpen(false); resetForm(); }}
                className="px-6 py-2.5 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveEdit}
                disabled={!newTitle}
                className="px-6 py-2.5 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
