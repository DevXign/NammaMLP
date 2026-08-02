import React, { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Store, Phone, MapPin, Clock, Camera } from 'lucide-react';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function Profile() {
  const { businessName, businessId } = useAuthStore();
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [bannerImage, setBannerImage] = useState<string | null>(null);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isUploadingBanner, setIsUploadingBanner] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!businessId) return;
    const unsubscribe = onSnapshot(doc(db, 'restaurants', businessId), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setLogoImage(data.logoImage || null);
        setBannerImage(data.bannerImage || null);
      }
    });
    return () => unsubscribe();
  }, [businessId]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner') => {
    const file = e.target.files?.[0];
    if (!file || !businessId) return;

    if (type === 'logo') setIsUploadingLogo(true);
    if (type === 'banner') setIsUploadingBanner(true);

    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = async () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = type === 'logo' ? 250 : 800;
          const MAX_HEIGHT = type === 'logo' ? 250 : 600;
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
          
          const base64Image = canvas.toDataURL('image/jpeg', 0.8);
          
          // Save to Firestore
          const updateField = type === 'logo' ? { logoImage: base64Image } : { bannerImage: base64Image };
          await updateDoc(doc(db, 'restaurants', businessId), updateField);

          if (type === 'logo') setIsUploadingLogo(false);
          if (type === 'banner') setIsUploadingBanner(false);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading image:', error);
      if (type === 'logo') setIsUploadingLogo(false);
      if (type === 'banner') setIsUploadingBanner(false);
    }
  };

  return (
    <div className="p-5 space-y-6 pb-24">
      <h2 className="text-xl font-black text-zinc-900 dark:text-white">Profile</h2>
      
      <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-sm border border-zinc-100 dark:border-zinc-800">
        
        {/* Banner Upload Area */}
        <div 
          className="relative h-32 md:h-40 bg-zinc-200 dark:bg-zinc-800 group cursor-pointer"
          onClick={() => bannerInputRef.current?.click()}
        >
          {bannerImage ? (
            <img src={bannerImage} alt="Banner" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400">
              <Camera className="w-6 h-6 mb-1 opacity-50" />
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Upload Banner</span>
            </div>
          )}
          {/* Banner Upload Overlay */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all ${isUploadingBanner ? 'bg-black/50' : 'bg-black/0 group-hover:bg-black/40'}`}>
             <Camera className={`w-8 h-8 text-white ${isUploadingBanner ? 'animate-pulse' : 'opacity-0 group-hover:opacity-100'}`} />
          </div>
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={bannerInputRef}
            onChange={(e) => handleImageUpload(e, 'banner')}
          />
        </div>

        <div className="p-6 relative">
          {/* Logo Upload Area (Offset over banner) */}
          <div className="absolute -top-8 left-6">
            <div 
              className="relative group cursor-pointer" 
              onClick={() => logoInputRef.current?.click()}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 overflow-hidden border-[3px] bg-white dark:bg-zinc-900 ${isUploadingLogo ? 'border-emerald-400 animate-pulse' : 'border-white dark:border-zinc-900 shadow-sm'}`}>
                {logoImage ? (
                  <img src={logoImage} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <div className="bg-emerald-100 dark:bg-emerald-900/30 w-full h-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <Store className="w-6 h-6" />
                  </div>
                )}
              </div>
              {/* Logo Upload Overlay */}
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={logoInputRef}
                onChange={(e) => handleImageUpload(e, 'logo')}
              />
            </div>
          </div>

          <div className="mt-10 mb-6">
            <h3 className="font-black text-lg text-zinc-900 dark:text-white">{businessName}</h3>
            <span className="inline-block mt-1 px-2 py-0.5 bg-[#1B6B4F]/10 text-[#1B6B4F] dark:text-emerald-400 text-[10px] font-bold rounded-full">
              VERIFIED PARTNER
            </span>
          </div>

          <div className="space-y-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-zinc-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">Support Phone</p>
                <p className="text-sm text-zinc-500">+91 9380801462</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-zinc-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">Business Address</p>
                <p className="text-sm text-zinc-500">Main Road, Mahalingapura</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-zinc-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">Operating Hours</p>
                <p className="text-sm text-zinc-500">10:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
