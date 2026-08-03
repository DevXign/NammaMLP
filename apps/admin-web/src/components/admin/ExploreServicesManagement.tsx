import React, { useState, useEffect, useRef } from 'react';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, setDoc, deleteDoc, doc } from 'firebase/firestore';
import { Plus, Trash2, Edit2, X, Upload, CheckCircle2, Image as ImageIcon, Download, LayoutGrid, GripVertical } from 'lucide-react';

// Default configuration to seed the database
const defaultServices = [
  { id: 'food', iconName: 'UtensilsCrossed', labelEn: 'Food', labelKn: 'ಆಹಾರ', isActive: true, sortOrder: 1 },
  { id: 'quickmart', iconName: 'ShoppingBag', labelEn: 'Mart', labelKn: 'ಮಾರ್ಟ್', isActive: false, sortOrder: 2 },
  { id: 'medicine', iconName: 'Pill', labelEn: 'Medicine', labelKn: 'ಔಷಧಿ', isActive: false, sortOrder: 3 },
  { id: 'rentals', iconName: 'KeyRound', labelEn: 'Rentals', labelKn: 'ಬಾಡಿಗೆ', isActive: false, sortOrder: 4 },
  { id: 'jobs', iconName: 'Briefcase', labelEn: 'Jobs', labelKn: 'ಉದ್ಯೋಗ', isActive: false, sortOrder: 5 },
  { id: 'services', iconName: 'Wrench', labelEn: 'Services', labelKn: 'ಸೇವೆ', isActive: false, sortOrder: 6 },
  { id: 'events', iconName: 'CalendarDays', labelEn: 'Events', labelKn: 'ಕಾರ್ಯಕ್ರಮ', isActive: false, sortOrder: 7 },
  { id: 'buy_sell', iconName: 'Tag', labelEn: 'Sell', labelKn: 'ಮಾರಾಟ', isActive: false, sortOrder: 8 },
];

export const ExploreServicesManagement: React.FC = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; id: string | null }>({ isOpen: false, id: null });
  const [editModal, setEditModal] = useState<{ 
    isOpen: boolean; id: string; mediaUrl: string; file: File | null; isUploading: boolean;
    labelEn: string; labelKn: string;
    isActive: boolean; sortOrder: number; iconName: string;
  }>({ 
    isOpen: false, id: '', mediaUrl: '', file: null, isUploading: false,
    labelEn: '', labelKn: '', isActive: false, sortOrder: 1, iconName: 'Sparkles'
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'explore_services'), async (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Sort by sortOrder
      data.sort((a: any, b: any) => (a.sortOrder || 99) - (b.sortOrder || 99));
      setServices(data);
      setLoading(false);
    }, (err) => {
      console.error("Failed to fetch explore services:", err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSeedDefaults = async () => {
    setLoading(true);
    try {
      for (const svc of defaultServices) {
        await setDoc(doc(db, 'explore_services', svc.id), {
          id: svc.id,
          labelEn: svc.labelEn,
          labelKn: svc.labelKn,
          isActive: svc.isActive,
          iconName: svc.iconName,
          sortOrder: svc.sortOrder,
          mediaUrl: '' // Empty means use the lucide icon equivalent in the app
        });
      }
    } catch (e) {
      console.error("Error seeding default services", e);
    }
    setLoading(false);
  };

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 150; // Icons don't need to be huge
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_SIZE) {
              height *= MAX_SIZE / width;
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width *= MAX_SIZE / height;
              height = MAX_SIZE;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          const dataUrl = canvas.toDataURL('image/png'); // Preserve transparency for icons
          resolve(dataUrl);
        };
        img.onerror = (e) => reject(e);
      };
      reader.onerror = (e) => reject(e);
    });
  };

  const handleSaveService = async () => {
    if (!editModal.labelEn) {
      alert("Please provide an English label at minimum.");
      return;
    }
    
    setEditModal(prev => ({ ...prev, isUploading: true }));
    
    try {
      let finalUrl = editModal.mediaUrl;
      
      if (editModal.file) {
        finalUrl = await compressImage(editModal.file);
      }

      const id = editModal.id || `service_${Date.now()}`;
      
      await setDoc(doc(db, 'explore_services', id), {
        id: id,
        mediaUrl: finalUrl,
        labelEn: editModal.labelEn,
        labelKn: editModal.labelKn,
        isActive: editModal.isActive,
        iconName: editModal.iconName,
        sortOrder: editModal.sortOrder
      }, { merge: true });
      
      closeModal();
    } catch (e: any) {
      console.error("Error saving service", e);
      alert(`Error: ${e.message}`);
      setEditModal(prev => ({ ...prev, isUploading: false }));
    }
  };

  const closeModal = () => {
    setEditModal({ 
      isOpen: false, id: '', mediaUrl: '', file: null, isUploading: false,
      labelEn: '', labelKn: '', isActive: false, sortOrder: services.length + 1, iconName: 'Sparkles'
    });
  };

  const handleDelete = async () => {
    if (!deleteModal.id) return;
    try {
      await deleteDoc(doc(db, 'explore_services', deleteModal.id));
      setDeleteModal({ isOpen: false, id: null });
    } catch (e) {
      console.error("Error deleting service", e);
    }
  };

  const filteredServices = services.filter(s => 
    (s.labelEn || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <LayoutGrid className="w-6 h-6 text-[#1B6B4F]" />
            Explore Services Grid
          </h2>
          <p className="text-sm text-zinc-500">Manage the quick-access icons on the customer homepage.</p>
        </div>
        <button 
          onClick={() => setEditModal(prev => ({ ...prev, isOpen: true, sortOrder: services.length + 1 }))}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 sm:p-6">
        <div className="flex justify-between items-center mb-6">
          <input 
            type="text" 
            placeholder="Search services..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-4 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-sm text-zinc-900 dark:text-white"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-[#1B6B4F] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="text-center py-12 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 border-dashed">
            <LayoutGrid className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
            <p className="text-zinc-500 dark:text-zinc-400 font-medium mb-4">No services configured</p>
            {searchTerm === '' && (
              <button 
                onClick={handleSeedDefaults}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-bold shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Load Default Demo Services
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredServices.map(svc => (
              <div key={svc.id} className={`group relative bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-4 border transition-all flex flex-col items-center ${svc.isActive ? 'border-zinc-200 dark:border-zinc-800 hover:border-[#1B6B4F]' : 'border-zinc-200 dark:border-zinc-800 opacity-70 grayscale'}`}>
                
                {/* ID badge indicating sequence */}
                <div className="absolute top-2 left-2 bg-zinc-200 dark:bg-zinc-800 text-zinc-500 text-[10px] px-1.5 py-0.5 rounded font-bold">
                  #{svc.sortOrder || 0}
                </div>
                
                {/* Actions */}
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => {
                      setEditModal({
                        isOpen: true, id: svc.id, mediaUrl: svc.mediaUrl || '', file: null, isUploading: false,
                        labelEn: svc.labelEn || '', labelKn: svc.labelKn || '',
                        isActive: svc.isActive, sortOrder: svc.sortOrder || 1, iconName: svc.iconName || 'Sparkles'
                      });
                    }}
                    className="w-6 h-6 bg-blue-500 hover:bg-blue-600 rounded-md flex items-center justify-center text-white"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={() => setDeleteModal({ isOpen: true, id: svc.id })}
                    className="w-6 h-6 bg-red-500 hover:bg-red-600 rounded-md flex items-center justify-center text-white"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 mt-4 relative ${svc.isActive ? 'bg-[#1B6B4F]/10 dark:bg-emerald-900/20' : 'bg-zinc-200 dark:bg-zinc-800'}`}>
                  {svc.mediaUrl ? (
                    <img src={svc.mediaUrl} alt={svc.labelEn} className="w-8 h-8 object-contain" />
                  ) : (
                    <ImageIcon className={`w-6 h-6 ${svc.isActive ? 'text-[#1B6B4F] dark:text-emerald-500' : 'text-zinc-400'}`} />
                  )}
                  
                  {!svc.isActive && (
                    <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-black text-[7px] font-extrabold px-1.5 py-0.5 rounded-full uppercase leading-none tracking-wider shadow-sm">
                      SOON
                    </span>
                  )}
                </div>
                
                <h4 className="font-bold text-sm text-zinc-900 dark:text-white text-center">{svc.labelEn}</h4>
                <p className="text-[11px] text-zinc-500 text-center">{svc.labelKn}</p>
                <p className="text-[10px] text-zinc-400 mt-2 font-mono">{svc.id}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Delete Service?</h3>
              <p className="text-sm text-zinc-500 mb-6">This will remove it from the customer app immediately.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteModal({ isOpen: false, id: null })} className="flex-1 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-xl font-bold">Cancel</button>
                <button onClick={handleDelete} className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-colors shadow-sm shadow-red-600/20">Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 my-auto">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-white dark:bg-zinc-900">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white">
                {editModal.id ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button 
                onClick={closeModal}
                className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              
              {/* Media Upload */}
              <div className="flex items-center gap-6">
                <div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setEditModal({...editModal, file: e.target.files[0]});
                      }
                    }}
                  />
                  
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-24 h-24 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 flex flex-col items-center justify-center cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all overflow-hidden group"
                  >
                    {(editModal.file || editModal.mediaUrl) ? (
                      <div className="w-full h-full p-2 relative">
                        <img 
                          src={editModal.file ? URL.createObjectURL(editModal.file) : editModal.mediaUrl} 
                          alt="Icon Preview" 
                          className="w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Upload className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-6 h-6 text-zinc-400 group-hover:text-[#1B6B4F] mb-1" />
                        <span className="text-[10px] font-bold text-zinc-500">Custom Icon</span>
                      </>
                    )}
                  </div>
                  {(editModal.file || editModal.mediaUrl) && (
                     <button 
                       onClick={() => setEditModal({...editModal, file: null, mediaUrl: ''})}
                       className="text-[10px] font-bold text-red-500 w-full text-center mt-2 hover:underline"
                     >
                       Remove Custom Icon
                     </button>
                  )}
                </div>
                <div className="flex-1 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Upload a custom icon (PNG/WebP/SVG). If no custom icon is uploaded, the default vector icon (<span className="font-mono text-xs">{editModal.iconName}</span>) will be used if it matches a system default.
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Label (English)</label>
                    <input 
                      type="text" value={editModal.labelEn} onChange={e => setEditModal({...editModal, labelEn: e.target.value})} placeholder="e.g. Food" 
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Label (Kannada)</label>
                    <input 
                      type="text" value={editModal.labelKn} onChange={e => setEditModal({...editModal, labelKn: e.target.value})} placeholder="e.g. ಆಹಾರ" 
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Sort Order</label>
                    <input 
                      type="number" value={editModal.sortOrder} onChange={e => setEditModal({...editModal, sortOrder: parseInt(e.target.value) || 0})} 
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                    />
                  </div>
                  {!editModal.id && (
                    <div>
                      <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Unique ID</label>
                      <input 
                        type="text" 
                        value={editModal.id} 
                        onChange={e => setEditModal({...editModal, id: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '_')})} 
                        placeholder="e.g. car_wash" 
                        className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Status</label>
                  <label className="flex items-center justify-between cursor-pointer p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <div>
                      <span className="text-sm font-bold text-zinc-900 dark:text-white block mb-0.5">Service is Active</span>
                      <span className="text-xs text-zinc-500">If disabled, a "SOON" badge will appear over this icon.</span>
                    </div>
                    <div className="relative">
                      <input type="checkbox" className="sr-only peer" checked={editModal.isActive} onChange={() => setEditModal({...editModal, isActive: !editModal.isActive})} />
                      <div className="w-11 h-6 bg-zinc-300 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button 
                onClick={closeModal}
                className="px-6 py-2.5 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
                disabled={editModal.isUploading}
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveService}
                disabled={editModal.isUploading}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editModal.isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Save Service
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
