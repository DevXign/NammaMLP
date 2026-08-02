import React, { useState, useEffect, useRef } from 'react';
import { Image as ImageIcon, Upload, Search, Trash2, CheckCircle2, X, Edit2, UploadCloud } from 'lucide-react';
import { collection, onSnapshot, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../lib/firebase';

export const MediaLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [mediaFiles, setMediaFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; id: string | null }>({ isOpen: false, id: null });
  const [editModal, setEditModal] = useState<{ 
    isOpen: boolean; id: string; name: string; url: string; size: string; file: File | null; isUploading: boolean;
    titleEn?: string; subtitleEn?: string; badgePosition?: string;
  }>({ isOpen: false, id: '', name: '', url: '', size: '', file: null, isUploading: false, titleEn: '', subtitleEn: '', badgePosition: 'default' });

  const defaultTexts: Record<string, { title: string, subtitle: string }> = {
    quickmart: { title: 'QuickMart', subtitle: '10-Minute Grocery & Daily Essentials' },
    medicine: { title: 'Medicine Delivery', subtitle: 'Prescription Drugs & Health Care' },
    rentals: { title: 'Rentals', subtitle: 'Bikes, Cars, House & Event Equipment' },
    services: { title: 'Local Services', subtitle: 'Electricians, Plumbers & Technicians' },
    buy_sell: { title: 'Buy & Sell', subtitle: 'Town Marketplace & Used Goods' },
    jobs: { title: 'Local Jobs', subtitle: 'Store Staff, Drivers, Teachers & Sales' },
    events: { title: 'Events & Jatre', subtitle: 'Mahalingeshwara Jatre, Sports & Celebrations' }
  };

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'media'), async (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Auto-seed if collection is completely empty
      if (data.length === 0) {
        const defaultModules = [
          { id: 'quickmart', name: 'QuickMart Image', url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80', size: '800x400 px', date: new Date().toISOString().split('T')[0] },
          { id: 'medicine', name: 'Medicine Image', url: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80', size: '800x400 px', date: new Date().toISOString().split('T')[0] },
          { id: 'rentals', name: 'Rentals Image', url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80', size: '800x400 px', date: new Date().toISOString().split('T')[0] },
          { id: 'services', name: 'Services Image', url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80', size: '800x400 px', date: new Date().toISOString().split('T')[0] },
          { id: 'buy_sell', name: 'Buy & Sell Image', url: 'https://images.unsplash.com/photo-1555529733-0e670560f8e1?w=800&q=80', size: '800x400 px', date: new Date().toISOString().split('T')[0] },
          { id: 'jobs', name: 'Local Jobs Image', url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80', size: '800x400 px', date: new Date().toISOString().split('T')[0] },
          { id: 'events', name: 'Events Image', url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', size: '800x400 px', date: new Date().toISOString().split('T')[0] },
        ];
        
        for (const item of defaultModules) {
          await setDoc(doc(db, 'media', item.id), item);
        }
      } else {
        setMediaFiles(data);
      }
      setLoading(false);
    }, (err) => {
      console.error("Failed to fetch media:", err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredMedia = mediaFiles.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.id.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleDelete = async () => {
    if (!deleteModal.id) return;
    try {
      await deleteDoc(doc(db, 'media', deleteModal.id));
      setDeleteModal({ isOpen: false, id: null });
    } catch (e) {
      console.error("Error deleting media", e);
    }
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
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Get Data URL (Base64) directly instead of Blob
          const dataUrl = canvas.toDataURL('image/webp', 0.8);
          resolve(dataUrl);
        };
        img.onerror = (e) => reject(e);
      };
      reader.onerror = (e) => reject(e);
    });
  };

  const handleSaveMedia = async () => {
    if (!editModal.id || (!editModal.url && !editModal.file)) return;
    
    setEditModal(prev => ({ ...prev, isUploading: true }));
    
    try {
      let finalUrl = editModal.url;
      
      // Upload file logic (bypassing Firebase Storage and saving base64 to Firestore)
      if (editModal.file) {
        try {
          // This compresses the image and returns a base64 string
          finalUrl = await compressImage(editModal.file);
        } catch (uploadError: any) {
          throw new Error(`Compression Error: ${uploadError.message || 'Failed to process image locally'}`);
        }
      }

      const isNew = !mediaFiles.find(m => m.id === editModal.id);
      await setDoc(doc(db, 'media', editModal.id), {
        name: editModal.name || editModal.id,
        url: finalUrl,
        size: editModal.size || 'Auto',
        date: new Date().toISOString().split('T')[0],
        titleEn: editModal.titleEn || '',
        subtitleEn: editModal.subtitleEn || '',
        badgePosition: editModal.badgePosition || 'default'
      }, { merge: true }); // Merge true to not overwrite size/date if just editing url
      
      setEditModal({ isOpen: false, id: '', name: '', url: '', size: '', file: null, isUploading: false, titleEn: '', subtitleEn: '', badgePosition: 'default' });
    } catch (e: any) {
      console.error("Error saving media", e);
      alert(`Error: ${e.message || 'An unknown error occurred'}. Ensure Firebase Storage rules allow writes.`);
      setEditModal(prev => ({ ...prev, isUploading: false }));
    }
  };

  const openUploadModal = () => {
    setEditModal({ isOpen: true, id: '', name: '', url: '', size: '800x400 px', file: null, isUploading: false, titleEn: '', subtitleEn: '', badgePosition: 'default' });
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-[#1B6B4F]" />
            Media Library
          </h2>
          <p className="text-sm text-zinc-500">Central repository for all platform images, icons, and banners.</p>
        </div>
        <button 
          onClick={openUploadModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
        >
          <Upload className="w-4 h-4" />
          Upload Image
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search files by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] w-full text-zinc-900 dark:text-white"
            />
          </div>
          <div className="text-xs font-bold text-zinc-500 hidden sm:block">
            {mediaFiles.length} files total
          </div>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {filteredMedia.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500">
              <ImageIcon className="w-12 h-12 mb-4 opacity-50" />
              <p className="font-bold text-lg text-zinc-900 dark:text-white mb-1">No files found</p>
              <p className="text-sm">Try uploading a new image or changing your search term.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredMedia.map((file) => (
                <div key={file.id} className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 overflow-hidden hover:border-[#1B6B4F] transition-colors relative">
                  <div className="aspect-square bg-zinc-200 dark:bg-zinc-800 relative overflow-hidden">
                    <img src={file.url} alt={file.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(file.url);
                          alert("URL copied to clipboard!");
                        }}
                        className="w-8 h-8 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors text-white"
                        title="Copy URL"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          const def = defaultTexts[file.id] || { title: '', subtitle: '' };
                          setEditModal({ 
                            isOpen: true, 
                            id: file.id, 
                            name: file.name, 
                            url: file.url, 
                            size: file.size || '', 
                            file: null, 
                            isUploading: false, 
                            titleEn: file.titleEn || def.title, 
                            subtitleEn: file.subtitleEn || def.subtitle,
                            badgePosition: file.badgePosition || 'default'
                          });
                        }}
                        className="w-8 h-8 bg-blue-500/80 hover:bg-blue-600 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors text-white"
                        title="Edit Image"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setDeleteModal({ isOpen: true, id: file.id })}
                        className="w-8 h-8 bg-red-500/80 hover:bg-red-600 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors text-white"
                        title="Delete Image"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-bold text-zinc-900 dark:text-white truncate" title={file.name}>{file.name}</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[10px] text-zinc-500 uppercase">{file.size}</span>
                      <span className="text-[10px] text-zinc-500">{file.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Delete File?</h3>
              <p className="text-sm text-zinc-500 mb-0">This file will be permanently removed. Any links using this image will break.</p>
            </div>
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button 
                onClick={() => setDeleteModal({ isOpen: false, id: null })}
                className="px-4 py-2 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit / Upload Modal */}
      {editModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <ImageIcon className="w-6 h-6 text-[#1B6B4F]" />
                {editModal.id && mediaFiles.find(m => m.id === editModal.id) ? 'Edit Media' : 'Upload Media'}
              </h3>
              <button 
                onClick={() => setEditModal({ isOpen: false, id: '', name: '', url: '', size: '', file: null, isUploading: false, titleEn: '', subtitleEn: '', badgePosition: 'default' })}
                className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Module ID (Important for auto-mapping)</label>
                <input 
                  type="text" 
                  value={editModal.id} 
                  onChange={e => setEditModal({...editModal, id: e.target.value})}
                  placeholder="e.g. quickmart, medicine, rentals" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                  readOnly={!!mediaFiles.find(m => m.id === editModal.id)} // Don't allow changing ID of existing items easily
                />
                <p className="text-xs text-zinc-500 mt-1">Must exactly match the module ID to update customer app.</p>
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Display Name</label>
                <input 
                  type="text" 
                  value={editModal.name} 
                  onChange={e => setEditModal({...editModal, name: e.target.value})}
                  placeholder="e.g. QuickMart Banner" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Image Source</label>
                <div className="flex flex-col gap-3">
                  {/* File Upload Option */}
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                  >
                    <input 
                      type="file" 
                      accept="image/*"
                      ref={fileInputRef}
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setEditModal(prev => ({ ...prev, file: e.target.files![0], url: '' }));
                        }
                      }}
                    />
                    <UploadCloud className="w-6 h-6 text-zinc-400" />
                    <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
                      {editModal.file ? editModal.file.name : "Click to select a file from your device"}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <hr className="flex-1 border-zinc-200 dark:border-zinc-800" />
                    <span className="text-xs font-bold text-zinc-400 uppercase">OR PASTE URL</span>
                    <hr className="flex-1 border-zinc-200 dark:border-zinc-800" />
                  </div>
                  
                  <input 
                    type="text" 
                    value={editModal.url} 
                    onChange={e => setEditModal({...editModal, url: e.target.value, file: null})}
                    placeholder="https://..." 
                    className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Required Dimensions (Optional)</label>
                <input 
                  type="text" 
                  value={editModal.size} 
                  onChange={e => setEditModal({...editModal, size: e.target.value})}
                  placeholder="e.g. 800x400 px" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Title Text (Optional)</label>
                <input 
                  type="text" 
                  value={editModal.titleEn} 
                  onChange={e => setEditModal({...editModal, titleEn: e.target.value})}
                  placeholder="e.g. Medicine Delivery" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Subtitle Text (Optional)</label>
                <input 
                  type="text" 
                  value={editModal.subtitleEn} 
                  onChange={e => setEditModal({...editModal, subtitleEn: e.target.value})}
                  placeholder="e.g. Prescription Drugs & Health Care" 
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">SOON Badge Placement</label>
                <select
                  value={editModal.badgePosition || 'default'}
                  onChange={e => setEditModal({...editModal, badgePosition: e.target.value})}
                  className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                >
                  <option value="default">Default Layout</option>
                  <option value="top-left">Top Left</option>
                  <option value="top-right">Top Right</option>
                  <option value="bottom-left">Bottom Left</option>
                  <option value="bottom-right">Bottom Right</option>
                  <option value="hidden">Hidden</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3">
              <button 
                onClick={() => setEditModal({ isOpen: false, id: '', name: '', url: '', size: '', file: null, isUploading: false, titleEn: '', subtitleEn: '', badgePosition: 'default' })}
                className="px-6 py-2.5 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
                disabled={editModal.isUploading}
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveMedia}
                disabled={!editModal.id || (!editModal.url && !editModal.file) || editModal.isUploading}
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-[#1B6B4F] hover:bg-[#15543e] rounded-xl transition-colors shadow-sm disabled:opacity-50"
              >
                {editModal.isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Uploading...
                  </>
                ) : (
                  'Save Image'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
