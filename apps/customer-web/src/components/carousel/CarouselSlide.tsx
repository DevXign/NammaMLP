import React, { useState, useEffect } from 'react';
import { BannerSlide } from '../../types';
import { useApp } from '../../context/AppContext';
import { Clock, ArrowRight, Play, Zap } from 'lucide-react';

interface CarouselSlideProps {
  slide: BannerSlide;
  onBannerClick: (slide: BannerSlide) => void;
  compact?: boolean;
}

export const CarouselSlide: React.FC<CarouselSlideProps> = ({ slide, onBannerClick, compact }) => {
  const { language, t } = useApp();
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    if (!slide.countdownEnd) return;
    const calc = () => {
      const diff = new Date(slide.countdownEnd!).getTime() - Date.now();
      if (diff <= 0) { setTimeLeft(null); return; }
      setTimeLeft({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calc();
    const timer = setInterval(calc, 1000);
    return () => clearInterval(timer);
  }, [slide.countdownEnd]);

  const headline = slide.headline[language] || slide.headline['en'];
  const subheading = slide.subheading[language] || slide.subheading['en'];
  const ctaText = slide.ctaText[language] || slide.ctaText['en'];
  const offerBadge = slide.offerBadge ? (slide.offerBadge[language] || slide.offerBadge['en']) : null;

  return (
    <div
      onClick={() => onBannerClick(slide)}
      className={`relative w-full overflow-hidden cursor-pointer shadow-lg transition-all ${
        compact 
          ? 'h-[140px] md:h-[160px] lg:h-[200px] rounded-2xl' 
          : 'h-[280px] md:h-[320px] lg:h-[400px] rounded-3xl'
      }`}
    >
      {/* Background */}
      {slide.mediaType === 'video' ? (
        <video src={slide.mediaUrl} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <img src={slide.mediaUrl} alt={headline} className="absolute inset-0 w-full h-full object-cover" />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {/* Video badge */}
      {slide.mediaType === 'video' && (
        <div className="absolute top-2.5 right-2.5 bg-black/40 backdrop-blur-sm text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
          <Play className="w-2 h-2 fill-current" />
          PROMO
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 h-full p-4 flex flex-col justify-between">

        {/* Top Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {offerBadge && (
            <span className="bg-[#1B6B4F] text-white font-extrabold text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-full flex items-center gap-1">
              <Zap className="w-2.5 h-2.5" />
              {offerBadge}
            </span>
          )}
          {timeLeft && (
            <span className="bg-black/50 backdrop-blur-sm text-amber-300 font-bold text-[9px] px-2 py-0.5 rounded-full flex items-center gap-1">
              <Clock className="w-2.5 h-2.5" />
              Offer ends in: {String(timeLeft.hours).padStart(2,'0')}:{String(timeLeft.minutes).padStart(2,'0')}:{String(timeLeft.seconds).padStart(2,'0')}
            </span>
          )}
        </div>

        {/* Bottom Text + CTA */}
        {slide.textPlacement !== 'hidden' && (
          <div className={`mt-auto ${
            slide.textPlacement === 'center' ? 'text-center flex flex-col items-center' :
            slide.textPlacement === 'bottom-right' ? 'text-right flex flex-col items-end' :
            'text-left flex flex-col items-start'
          }`}>
            <h2 className="text-[15px] font-extrabold text-white leading-tight drop-shadow-sm">{headline}</h2>
            <p className="text-[11px] text-zinc-200 mt-0.5 line-clamp-2 leading-relaxed max-w-[80%]">{subheading}</p>
            {ctaText && (
              <button className="mt-2.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1B6B4F] hover:bg-[#2A8563] text-white font-bold text-[11px] transition-colors shadow-md">
                {ctaText}
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
