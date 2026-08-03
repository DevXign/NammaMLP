import React, { createContext, useContext, useState, useEffect } from 'react';
import { BannerSlide } from '../types';
import { defaultBanners } from '../data/defaultBanners';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface AdminContextType {
  banners: BannerSlide[];
  addBanner: (banner: Omit<BannerSlide, 'id'>) => void;
  updateBanner: (id: string, updated: Partial<BannerSlide>) => void;
  deleteBanner: (id: string) => void;
  toggleBannerStatus: (id: string) => void;

  moduleSubscribers: Record<string, number>;
  incrementModuleSubscriber: (moduleId: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [banners, setBanners] = useState<BannerSlide[]>(defaultBanners);
  const [moduleSubscribers, setModuleSubscribers] = useState<Record<string, number>>({
    quickmart: 428,
    medicine: 315,
    rentals: 260,
    services: 390,
    buy_sell: 210,
    jobs: 480,
    events: 520,
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'campaigns'), (snapshot) => {
      const fetchedBanners: BannerSlide[] = snapshot.docs.map(doc => {
        const data = doc.data() as any;
        return {
          id: doc.id,
          mediaUrl: data.mediaUrl || data.image || '',
          mediaType: data.mediaType || 'image',
          headline: { en: data.headline?.en || data.title || '', kn: data.headline?.kn || data.title || '' },
          subheading: { en: data.subheading?.en || data.category || '', kn: data.subheading?.kn || data.category || '' },
          ctaText: { en: data.ctaText?.en || 'Explore', kn: data.ctaText?.kn || 'Explore' },
          destinationType: data.destinationType || 'campaign',
          destinationTarget: data.destinationTarget || data.title || '',
          enabled: data.enabled ?? (data.status === 'active'),
          placement: data.placement || data.type || 'General / All',
          textPlacement: data.textPlacement || 'bottom-left',
          offerBadge: data.offerBadge ? { en: data.offerBadge.en || '', kn: data.offerBadge.kn || '' } : undefined,
        } as BannerSlide;
      });
      
      // Fallback to default banners if database has no active campaigns yet
      const activeFetched = fetchedBanners.filter(b => b.enabled);
      if (activeFetched.length > 0) {
        setBanners(activeFetched);
      } else {
        setBanners(defaultBanners);
      }
    }, (error) => {
      console.error("Error fetching live campaigns:", error);
    });

    return () => unsubscribe();
  }, []);

  const addBanner = (bannerData: Omit<BannerSlide, 'id'>) => {
    const newBanner: BannerSlide = {
      ...bannerData,
      id: 'banner_' + Date.now(),
    };
    setBanners(prev => [newBanner, ...prev]);
  };

  const updateBanner = (id: string, updated: Partial<BannerSlide>) => {
    setBanners(prev =>
      prev.map(b => (b.id === id ? { ...b, ...updated } : b))
    );
  };

  const deleteBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
  };

  const toggleBannerStatus = (id: string) => {
    setBanners(prev =>
      prev.map(b => (b.id === id ? { ...b, enabled: !b.enabled } : b))
    );
  };

  const incrementModuleSubscriber = (moduleId: string) => {
    setModuleSubscribers(prev => ({
      ...prev,
      [moduleId]: (prev[moduleId] || 0) + 1,
    }));
  };

  return (
    <AdminContext.Provider
      value={{
        banners,
        addBanner,
        updateBanner,
        deleteBanner,
        toggleBannerStatus,
        moduleSubscribers,
        incrementModuleSubscriber,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
};
