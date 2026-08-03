import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useApp } from '../../context/AppContext';
import { CarouselSlide } from './CarouselSlide';
import { BannerSlide, ComingSoonModuleId } from '../../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const HeroCarousel: React.FC<{ compact?: boolean, placement?: string }> = ({ compact, placement = 'General / All' }) => {
  const { banners } = useAdmin();
  const {
    setActiveTab,
    setActiveRestaurantId,
    setActiveComingSoonId,
    showNotificationToast,
  } = useApp();

  const activeBanners = banners.filter(b => {
    if (!b.enabled) return false;
    // Default banners in defaultBanners might not have placement, treat them as General
    const bPlacement = b.placement || 'General / All';
    
    // If the carousel is on the Homepage (General / All), show ALL active banners
    if (placement === 'General / All') {
      return true; 
    }
    
    // Otherwise, strictly filter by the current page's specific placement ONLY
    return bPlacement === placement;
  });
  
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % activeBanners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  if (activeBanners.length === 0) return null;

  const handleBannerClick = (slide: BannerSlide) => {
    switch (slide.destinationType) {
      case 'food_restaurant':
        setActiveTab('food');
        setActiveRestaurantId(slide.destinationTarget);
        break;
      case 'coming_soon':
        setActiveComingSoonId(slide.destinationTarget as ComingSoonModuleId);
        break;
      case 'campaign':
        showNotificationToast(`Festival Campaign: ${slide.headline.en}`);
        setActiveTab('food');
        break;
      case 'business_profile':
        showNotificationToast(`Opening: ${slide.destinationTarget}`);
        break;
      case 'external_url':
        window.open(slide.destinationTarget, '_blank');
        break;
      default:
        setActiveTab('food');
    }
  };

  const currentSlide = activeBanners[currentIndex] || activeBanners[0];

  return (
    <div className="px-4 mb-4">
      <div className="relative">
        <CarouselSlide slide={currentSlide} onBannerClick={handleBannerClick} compact={compact} />

        {/* Navigation Arrows */}
        {activeBanners.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(prev => (prev === 0 ? activeBanners.length - 1 : prev - 1)); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/30 text-white backdrop-blur-sm flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(prev => (prev + 1) % activeBanners.length); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/30 text-white backdrop-blur-sm flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Dots */}
        {activeBanners.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {activeBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                className={`rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-5 h-2 bg-emerald-400' : 'w-2 h-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* "View All" link */}
      <div className="flex justify-end mt-1.5">
        <button 
          onClick={(e) => { e.stopPropagation(); setActiveTab('offers'); }}
          className="text-[11px] font-semibold text-[#1B6B4F] dark:text-emerald-400"
        >
          View All →
        </button>
      </div>
    </div>
  );
};
