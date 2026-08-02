import React, { useState, useEffect, useRef } from 'react';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, setDoc, deleteDoc, doc } from 'firebase/firestore';
import { Megaphone, Plus, Trash2, Edit2, X, Upload, CheckCircle2, Image as ImageIcon, Download } from 'lucide-react';
import { defaultBanners } from '../../../../customer-web/src/data/defaultBanners';

export const BannerManagement: React.FC = () => {
  const [banners, setBanners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; id: string | null }>({ isOpen: false, id: null });
  const [editModal, setEditModal] = useState<{ 
    isOpen: boolean; id: string; mediaUrl: string; file: File | null; isUploading: boolean;
    headlineEn: string; headlineKn: string;
    subheadlineEn: string; subheadlineKn: string;
    ctaEn: string; ctaKn: string;
    destinationType: string; destinationTarget: string;
    placement: string;
    offerBadgeEn: string; offerBadgeKn: string;
    textPlacement: string;
    enabled: boolean;
  }>({ 
    isOpen: false, id: '', mediaUrl: '', file: null, isUploading: false,
    headlineEn: '', headlineKn: '', subheadlineEn: '', subheadlineKn: '',
    ctaEn: '', ctaKn: '', destinationType: 'coming_soon', destinationTarget: '',
    placement: 'General / All', offerBadgeEn: '', offerBadgeKn: '',
    textPlacement: 'bottom-left',
    enabled: true
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'campaigns'), async (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBanners(data);
      setLoading(false);
    }, (err) => {
      console.error("Failed to fetch campaigns:", err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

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
          
          const dataUrl = canvas.toDataURL('image/webp', 0.8);
          resolve(dataUrl);
        };
        img.onerror = (e) => reject(e);
      };
      reader.onerror = (e) => reject(e);
    });
  };

  const handleSaveBanner = async () => {
    if (!editModal.file && !editModal.mediaUrl) {
      alert("Please upload a banner image");
      return;
    }
    
    setEditModal(prev => ({ ...prev, isUploading: true }));
    
    try {
      let finalUrl = editModal.mediaUrl;
      
      if (editModal.file) {
        finalUrl = await compressImage(editModal.file);
      }

      const id = editModal.id || `banner_${Date.now()}`;
      
      await setDoc(doc(db, 'campaigns', id), {
        id: id,
        mediaUrl: finalUrl,
        mediaType: 'image',
        headline: { en: editModal.headlineEn, kn: editModal.headlineKn },
        subheading: { en: editModal.subheadlineEn, kn: editModal.subheadlineKn },
        ctaText: { en: editModal.ctaEn, kn: editModal.ctaKn },
        offerBadge: { en: editModal.offerBadgeEn, kn: editModal.offerBadgeKn },
        destinationType: editModal.destinationType,
        destinationTarget: editModal.destinationTarget,
        placement: editModal.placement,
        textPlacement: editModal.textPlacement,
        enabled: editModal.enabled
      }, { merge: true });
      
      closeModal();
    } catch (e: any) {
      console.error("Error saving banner", e);
      alert(`Error: ${e.message}`);
      setEditModal(prev => ({ ...prev, isUploading: false }));
    }
  };

  const closeModal = () => {
    setEditModal({ 
      isOpen: false, id: '', mediaUrl: '', file: null, isUploading: false,
      headlineEn: '', headlineKn: '', subheadlineEn: '', subheadlineKn: '',
      ctaEn: '', ctaKn: '', destinationType: 'coming_soon', destinationTarget: '',
      placement: 'General / All', offerBadgeEn: '', offerBadgeKn: '',
      textPlacement: 'bottom-left',
      enabled: true
    });
  };

  const handleDelete = async () => {
    if (!deleteModal.id) return;
    try {
      await deleteDoc(doc(db, 'campaigns', deleteModal.id));
      setDeleteModal({ isOpen: false, id: null });
    } catch (e) {
      console.error("Error deleting banner", e);
    }
  };

  const handleSeedDefaults = async () => {
    setLoading(true);
    try {
      for (const banner of defaultBanners) {
        await setDoc(doc(db, 'campaigns', banner.id), {
          id: banner.id,
          mediaUrl: banner.mediaUrl,
          mediaType: banner.mediaType,
          headline: banner.headline,
          subheading: banner.subheading,
          ctaText: banner.ctaText,
          offerBadge: banner.offerBadge || null,
          destinationType: banner.destinationType,
          destinationTarget: banner.destinationTarget,
          placement: banner.placement || 'General / All',
          textPlacement: banner.textPlacement || 'bottom-left',
          enabled: banner.enabled
        });
      }
    } catch (e) {
      console.error("Error seeding defaults", e);
    }
    setLoading(false);
  };

  const filteredBanners = banners.filter(b => 
    (b.headline?.en || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (b.placement || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const placements = Array.from(new Set(filteredBanners.map(b => b.placement || 'General / All')));

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#1B6B4F]" />
            Hero Banners
          </h2>
          <p className="text-sm text-zinc-500">Manage dynamic carousels across the customer app.</p>
        </div>
        <button 
          onClick={() => setEditModal(prev => ({ ...prev, isOpen: true }))}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Banner
        </button>
      </div>

      <div className="bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 sm:p-6">
        <div className="flex justify-between items-center mb-6">
          <input 
            type="text" 
            placeholder="Search banners by headline or placement..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-4 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-sm text-zinc-900 dark:text-white"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-[#1B6B4F] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredBanners.length === 0 ? (
          <div className="text-center py-12 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 border-dashed">
            <ImageIcon className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
            <p className="text-zinc-500 dark:text-zinc-400 font-medium mb-4">No banners found</p>
            {searchTerm === '' && (
              <button 
                onClick={handleSeedDefaults}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-bold shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Load Default Demo Banners
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {placements.map(placement => (
              <div key={placement}>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                  <div className="w-2 h-6 bg-[#1B6B4F] rounded-full"></div>
                  {placement}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBanners.filter(b => (b.placement || 'General / All') === placement).map(banner => (
                    <div key={banner.id} className={`group relative bg-zinc-50 dark:bg-zinc-900 rounded-2xl overflow-hidden border transition-all ${banner.enabled ? 'border-zinc-200 dark:border-zinc-800 hover:border-[#1B6B4F] dark:hover:border-emerald-500/50' : 'border-zinc-200 dark:border-zinc-800 opacity-60 grayscale'}`}>
                      <div className="aspect-[2/1] relative bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        {banner.mediaUrl ? (
                          <img src={banner.mediaUrl} alt="Banner" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-zinc-400"><ImageIcon className="w-8 h-8" /></div>
                        )}
                        <div className="absolute top-2 right-2 flex gap-2">
                          <button 
                            onClick={() => setDeleteModal({ isOpen: true, id: banner.id })}
                            className="w-8 h-8 bg-red-500/80 hover:bg-red-600 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors text-white"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => {
                              setEditModal({
                                isOpen: true, id: banner.id, mediaUrl: banner.mediaUrl || '', file: null, isUploading: false,
                                headlineEn: banner.headline?.en || '', headlineKn: banner.headline?.kn || '',
                                subheadlineEn: banner.subheading?.en || '', subheadlineKn: banner.subheading?.kn || '',
                                ctaEn: banner.ctaText?.en || 'Explore', ctaKn: banner.ctaText?.kn || 'Explore',
                                destinationType: banner.destinationType || 'coming_soon', destinationTarget: banner.destinationTarget || '',
                                placement: banner.placement || 'General / All',
                                textPlacement: banner.textPlacement || 'bottom-left',
                                offerBadgeEn: banner.offerBadge?.en || '', offerBadgeKn: banner.offerBadge?.kn || '',
                                enabled: banner.enabled
                              });
                            }}
                            className="w-8 h-8 bg-blue-500/80 hover:bg-blue-600 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors text-white"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-zinc-900 dark:text-white line-clamp-1">{banner.headline?.en || 'No Headline'}</h4>
                        </div>
                        <p className="text-xs text-zinc-500 mb-3 line-clamp-2">{banner.subheading?.en || 'No subheading'}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-md text-zinc-600 dark:text-zinc-400">
                            {banner.destinationType === 'food_restaurant' ? 'Restaurant' : 
                             banner.destinationType === 'coming_soon' ? 'Coming Soon' : 
                             banner.destinationType === 'external_url' ? 'URL' : 'Campaign'}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${banner.enabled ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                            {banner.enabled ? 'Active' : 'Disabled'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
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
              <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-2">Delete Banner?</h3>
              <p className="text-sm text-zinc-500 mb-6">This action cannot be undone.</p>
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
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 my-auto mt-10">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center sticky top-0 bg-white dark:bg-zinc-900 z-10">
              <h3 className="text-xl font-black text-zinc-900 dark:text-white">
                {editModal.id ? 'Edit Banner' : 'Create Banner'}
              </h3>
              <button 
                onClick={closeModal}
                className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
              
              {/* Media Upload */}
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Banner Image</label>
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
                
                {(editModal.file || editModal.mediaUrl) ? (
                  <div className="relative aspect-[3/1] bg-zinc-100 dark:bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700 group">
                    <img 
                      src={editModal.file ? URL.createObjectURL(editModal.file) : editModal.mediaUrl} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center gap-2 px-4 py-2 bg-white text-zinc-900 rounded-xl font-bold shadow-xl hover:bg-zinc-100 transition-colors"
                      >
                        <Upload className="w-4 h-4" /> Change Image
                      </button>
                    </div>
                  </div>
                ) : (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-[3/1] bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 flex flex-col items-center justify-center cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-[#1B6B4F] dark:hover:border-[#1B6B4F] transition-all group"
                  >
                    <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-full shadow-sm border border-zinc-100 dark:border-zinc-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Upload className="w-5 h-5 text-zinc-400 group-hover:text-[#1B6B4F]" />
                    </div>
                    <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">Click to upload banner</span>
                    <span className="text-xs text-zinc-400 mt-1">Recommended: 1200x400px</span>
                  </div>
                )}
                
                <div className="mt-4">
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center justify-between">
                    <span>Or Paste Media URL (Video/Image)</span>
                    <span className="text-[10px] text-zinc-400 font-normal">Supports .mp4, .gif, .jpg</span>
                  </label>
                  <input 
                    type="text" 
                    value={editModal.mediaUrl}
                    onChange={(e) => setEditModal({...editModal, mediaUrl: e.target.value, file: null})}
                    placeholder="e.g. https://example.com/promo-video.mp4"
                    className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Configuration */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Placement Category</label>
                    <select 
                      value={editModal.placement}
                      onChange={e => setEditModal({...editModal, placement: e.target.value})}
                      className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                    >
                      <option value="General / All">General / All (Homepage)</option>
                      <option value="Food Delivery">Food Delivery</option>
                      <option value="QuickMart">QuickMart</option>
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="Local Services">Local Services</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Destination Type</label>
                      <select 
                        value={editModal.destinationType}
                        onChange={e => setEditModal({...editModal, destinationType: e.target.value})}
                        className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                      >
                        <option value="coming_soon">Coming Soon Module</option>
                        <option value="food_restaurant">Food Restaurant</option>
                        <option value="campaign">Campaign Promo</option>
                        <option value="external_url">External Web URL</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Target (ID/URL)</label>
                      <input 
                        type="text" 
                        value={editModal.destinationTarget} 
                        onChange={e => setEditModal({...editModal, destinationTarget: e.target.value})}
                        placeholder="e.g. 'quickmart' or 'https://...'" 
                        className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B6B4F] text-zinc-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Status</label>
                    <label className="flex items-center gap-3 cursor-pointer p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-800">
                      <div className="relative">
                        <input type="checkbox" className="sr-only peer" checked={editModal.enabled} onChange={() => setEditModal({...editModal, enabled: !editModal.enabled})} />
                        <div className="w-11 h-6 bg-zinc-300 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#1B6B4F]"></div>
                      </div>
                      <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                        {editModal.enabled ? 'Banner Active' : 'Banner Disabled'}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Text Content */}
                <div className="space-y-4">
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center">
                        English Content
                        <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded uppercase ml-2">EN</span>
                      </h4>
                      <select 
                        value={editModal.textPlacement}
                        onChange={e => setEditModal({...editModal, textPlacement: e.target.value})}
                        className="text-xs px-2 py-1 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-1 focus:ring-[#1B6B4F]"
                      >
                        <option value="bottom-left">Bottom Left</option>
                        <option value="bottom-right">Bottom Right</option>
                        <option value="center">Center</option>
                        <option value="hidden">Hide Text & CTA</option>
                      </select>
                    </div>
                    <input 
                      type="text" value={editModal.headlineEn} onChange={e => setEditModal({...editModal, headlineEn: e.target.value})} placeholder="Headline" 
                      className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
                    />
                    <input 
                      type="text" value={editModal.subheadlineEn} onChange={e => setEditModal({...editModal, subheadlineEn: e.target.value})} placeholder="Subheadline" 
                      className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
                    />
                    <div className="flex gap-2">
                      <input 
                        type="text" value={editModal.ctaEn} onChange={e => setEditModal({...editModal, ctaEn: e.target.value})} placeholder="Button Text (e.g. Explore)" 
                        className="w-1/2 px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
                      />
                      <input 
                        type="text" value={editModal.offerBadgeEn} onChange={e => setEditModal({...editModal, offerBadgeEn: e.target.value})} placeholder="Badge (e.g. 50% OFF)" 
                        className="w-1/2 px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3">
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-white mb-2 flex items-center justify-between">
                      Kannada Content (Optional)
                      <span className="text-[10px] px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded uppercase">KN</span>
                    </h4>
                    <input 
                      type="text" value={editModal.headlineKn} onChange={e => setEditModal({...editModal, headlineKn: e.target.value})} placeholder="Headline (Kannada)" 
                      className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
                    />
                    <input 
                      type="text" value={editModal.subheadlineKn} onChange={e => setEditModal({...editModal, subheadlineKn: e.target.value})} placeholder="Subheadline (Kannada)" 
                      className="w-full px-3 py-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm"
                    />
                  </div>
                </div>
              </div>

            </div>
            
            <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end gap-3 sticky bottom-0 z-10">
              <button 
                onClick={closeModal}
                className="px-6 py-2.5 text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
                disabled={editModal.isUploading}
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveBanner}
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
                    Save Banner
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
