import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { 
  Play, Pause, X, ChevronLeft, ChevronRight, 
  ZoomIn, ZoomOut, RotateCcw, ImageIcon, Sparkles 
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import { getResponsiveImageSpec } from '../lib/responsiveImages';

const ACTIVITY_CARD_SIZES = '(max-width: 767px) 82vw, (max-width: 1023px) 46vw, 290px';

function buildActivityItem(
  id: string,
  name: string,
  manifestKey: string,
  fallbackPath: string,
  objectPosition: string
) {
  const spec = getResponsiveImageSpec(manifestKey, {
    sizes: ACTIVITY_CARD_SIZES,
    minWidth: 480,
    maxWidth: 640,
    fallbackWidth: 640,
    fallbackHeight: 480,
  });
  return {
    id,
    name,
    src: spec.defaultWebpSrc || fallbackPath,
    webpSrcSet: spec.webpSrcSet,
    sizes: spec.sizes,
    width: spec.width,
    height: spec.height,
    objectPosition,
  };
}

const ACTIVITIES_LIST = [
  buildActivityItem('campfire', 'Campfire', 'asset:act/campf.jpeg', '/images/Act/campf.jpeg', 'object-[50%_55%]'),
  buildActivityItem('rain-dance', 'Rain Dance', 'asset:act/RainD.jpeg', '/images/Act/RainD.jpeg', 'object-[50%_52%]'),
  buildActivityItem('indoor-games', 'Indoor Games', 'asset:act/indoorG.jpeg', '/images/Act/indoorG.jpeg', 'object-[50%_55%]'),
  buildActivityItem('swimming-pool', 'Swimming Pool', 'asset:act/swim.jpeg', '/images/Act/swim.jpeg', 'object-[50%_55%]'),
] as const;

interface GalleryProps {
  onOpenBooking?: (roomName: string) => void;
}

export default function Gallery({}: GalleryProps) {
  const { pathname } = useLocation();
  const whatsappEnquireUrl = getWhatsAppEnquiryUrl(pathname);
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isSlideshowActive, setIsSlideshowActive] = useState<boolean>(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [pinchStartDist, setPinchStartDist] = useState<number | null>(null);
  const activitiesCarouselRef = useRef<HTMLDivElement>(null);
  const masonryGridRef = useRef<HTMLDivElement>(null);
  const [activeActivityIndex, setActiveActivityIndex] = useState<number>(0);

  // Single shared IntersectionObserver for all masonry gallery tiles
  useEffect(() => {
    const grid = masonryGridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-gallery-tile]'));
    if (cards.length === 0) return;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      cards.forEach((card) => {
        card.dataset.revealed = 'true';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = 'true';
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '80px 0px', threshold: 0.05 }
    );

    cards.forEach((card) => {
      if (card.dataset.revealed !== 'true') {
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, [activeFilter, prefersReducedMotion]);

  const handleActivitiesScroll = () => {
    const container = activitiesCarouselRef.current;
    if (!container) return;
    const cards = Array.from(container.children) as HTMLElement[];
    if (cards.length === 0) return;

    const currentLeft = container.scrollLeft;
    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - currentLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveActivityIndex(closestIndex);
  };

  const scrollActivitiesTo = (targetIndex: number) => {
    const container = activitiesCarouselRef.current;
    if (!container) return;
    const clampedIndex = Math.max(0, Math.min(ACTIVITIES_LIST.length - 1, targetIndex));
    const cards = Array.from(container.children) as HTMLElement[];
    const targetCard = cards[clampedIndex];
    if (!targetCard) return;

    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const targetLeft = Math.min(targetCard.offsetLeft, maxScroll);
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActiveActivityIndex(clampedIndex);
  };

  // Auto-play timer for slideshow
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isSlideshowActive && lightboxIndex !== null) {
      interval = setInterval(() => {
        setLightboxIndex((prev) => {
          if (prev === null) return null;
          return (prev + 1) % filteredImages.length;
        });
        // Reset zoom on slide change
        setZoomScale(1);
      }, 4000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isSlideshowActive, lightboxIndex, activeFilter]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, activeFilter]);

  // Extract all categories dynamically from the images
  const availableCategoriesSet = new Set<string>();
  GALLERY_ITEMS.forEach(item => {
    if (item.category && item.category !== 'all') {
      availableCategoriesSet.add(item.category);
    }
  });
  const availableCategories = Array.from(availableCategoriesSet).sort();

  // Category mapping dictionary
  const categoryDisplayNames: Record<string, string> = {
    'all': 'All',
    'rooms': 'Rooms',
    'pool': 'Pool',
    'gardens': 'Gardens',
    'architecture': 'Architecture',
    'night-views': 'Night Views',
    'night_views': 'Night Views',
    'night': 'Night Views',
    'family-spaces': 'Family Spaces',
    'family_spaces': 'Family Spaces',
    'family': 'Family Spaces'
  };

  const getDisplayName = (cat: string) => {
    return categoryDisplayNames[cat] || cat.charAt(0).toUpperCase() + cat.slice(1);
  };

  // Filter images based on selected tab
  const filteredImages = GALLERY_ITEMS.filter(item => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const openLightbox = (index: number, startSlideshow: boolean = false) => {
    setLightboxIndex(index);
    setZoomScale(1);
    setIsSlideshowActive(startSlideshow);
    // Lock scrolling
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setIsSlideshowActive(false);
    setZoomScale(1);
    // Restore scrolling
    document.body.style.overflow = '';
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    setZoomScale(1);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    setZoomScale(1);
  };

  // Swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setTouchStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 60) {
      handleNext();
    } else if (diff < -60) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  // Pinch-to-zoom support
  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
      
      if (pinchStartDist === null) {
        setPinchStartDist(dist);
      } else {
        const factor = dist / pinchStartDist;
        setZoomScale(Math.max(1, Math.min(4, zoomScale * factor)));
      }
    }
  };

  const handleTouchEndPinch = () => {
    setPinchStartDist(null);
  };

  const zoomIn = () => {
    setZoomScale(prev => Math.min(4, prev + 0.5));
  };

  const zoomOut = () => {
    setZoomScale(prev => Math.max(1, prev - 0.5));
  };

  const resetZoom = () => {
    setZoomScale(1);
  };

  // Get index of neighboring images for preloading
  const prevIndex = lightboxIndex !== null ? (lightboxIndex - 1 + filteredImages.length) % filteredImages.length : null;
  const nextIndex = lightboxIndex !== null ? (lightboxIndex + 1) % filteredImages.length : null;

  return (
    <div className="w-full bg-[#0d0d0d] text-white font-sans py-24 min-h-screen overflow-x-clip" id="gallery-page-container">
      
      {/* 1. ACTIVITIES SECTION */}
      <section
        aria-labelledby="gallery-activities-heading"
        id="gallery-activities-section"
        className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-12 sm:pb-16 border-b border-white/10 overflow-x-clip"
      >
        <div className="mb-8 sm:mb-10 flex items-center justify-between gap-4">
          <h2
            id="gallery-activities-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-display font-light text-white tracking-[0.06em] uppercase"
          >
            Activities
          </h2>

          {/* Mobile Carousel Arrow Controls */}
          <div className="flex md:hidden items-center gap-2.5 shrink-0" role="group" aria-label="Activities navigation">
            <button
              type="button"
              onClick={() => scrollActivitiesTo(activeActivityIndex - 1)}
              disabled={activeActivityIndex === 0}
              aria-label="Previous activity"
              id="btn-activities-prev"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 active:bg-[#e2d7c5]/15 text-[#e2d7c5] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollActivitiesTo(activeActivityIndex + 1)}
              disabled={activeActivityIndex === ACTIVITIES_LIST.length - 1}
              aria-label="Next activity"
              id="btn-activities-next"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 active:bg-[#e2d7c5]/15 text-[#e2d7c5] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={activitiesCarouselRef}
          onScroll={handleActivitiesScroll}
          className="relative flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth touch-pan-x pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          id="gallery-activities-grid"
        >
          {ACTIVITIES_LIST.map((activity, idx) => (
            <motion.article
              key={activity.id}
              id={`activity-card-${activity.id}`}
              initial={prefersReducedMotion || idx === 0 ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-[82%] sm:w-[68%] md:w-auto shrink-0 snap-start group bg-[#121212] rounded-2xl overflow-hidden border border-white/10 hover:border-[#e2d7c5]/30 shadow-lg transition-colors duration-300"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                <picture>
                  {activity.webpSrcSet && (
                    <source
                      type="image/webp"
                      srcSet={activity.webpSrcSet}
                      sizes={activity.sizes}
                    />
                  )}
                  <img
                    src={activity.src}
                    alt={activity.name}
                    width={activity.width}
                    height={activity.height}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    decoding="async"
                    draggable="false"
                    referrerPolicy="no-referrer"
                    onContextMenu={(e) => e.preventDefault()}
                    className={`w-full h-full object-cover ${activity.objectPosition} select-none transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/70 via-transparent to-transparent"
                />
              </div>

              <div className="px-5 py-4 sm:px-6 sm:py-5">
                <h3 className="text-lg sm:text-xl font-display font-light text-[#e2d7c5] group-hover:text-white tracking-wide transition-colors duration-300">
                  {activity.name}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 2. HERO SECTION */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-12 pb-8">
        <div className="max-w-3xl space-y-5" id="gallery-hero">
          <span className="text-xs font-sub font-semibold tracking-[0.25em] text-[#e2d7c5] uppercase flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#e2d7c5] animate-pulse" /> CAPTURING MEMORIES
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light text-white tracking-tight leading-tight">
            Resort Gallery
          </h1>
          <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed max-w-2xl">
            Explore every corner of Dreamy Vacations—from elegant accommodations to serene outdoor spaces, family experiences, and the natural beauty surrounding our resort.
          </p>
        </div>

        {/* 2. TOP ACTIONS BAR */}
        <div 
          className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-6" 
          id="gallery-actions-bar"
        >
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-light text-[#e2d7c5]" id="total-photos-count">
              {filteredImages.length}
            </span>
            <span className="text-xs font-sub font-medium tracking-widest text-white/50 uppercase">
              {filteredImages.length === 1 ? 'Photograph' : 'Photographs'}
            </span>
          </div>

          <button
            onClick={() => openLightbox(0, true)}
            className="self-start sm:self-auto px-6 py-3 border border-[#e2d7c5]/30 hover:border-[#e2d7c5] text-[#e2d7c5] hover:bg-[#e2d7c5]/5 text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-sm transition-all duration-300 ease-out flex items-center gap-2"
            id="btn-start-slideshow"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> View Slideshow
          </button>
        </div>

        {/* 3. CATEGORY FILTER (Show pills dynamically, fallback to All if no folders/categories exist yet) */}
        {availableCategories.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2.5 pb-2" id="gallery-category-filters">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-5 py-2.5 rounded-full text-xs font-sub font-semibold tracking-wider transition-all duration-300 ${
                activeFilter === 'all'
                  ? 'bg-[#e2d7c5] text-[#0d0d0d]'
                  : 'bg-white/5 hover:bg-white/10 text-white/85 hover:text-white border border-white/5'
              }`}
              id="filter-pill-all"
            >
              All
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-sub font-semibold tracking-wider transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-[#e2d7c5] text-[#0d0d0d]'
                    : 'bg-white/5 hover:bg-white/10 text-white/85 hover:text-white border border-white/5'
                }`}
                id={`filter-pill-${cat}`}
              >
                {getDisplayName(cat)}
              </button>
            ))}
          </div>
        )}

        {/* 4. EDITORIAL MASONRY GRID */}
        {filteredImages.length === 0 ? (
          <div className="mt-16 py-20 text-center border border-dashed border-white/10 rounded-2xl bg-zinc-950/50 flex flex-col items-center justify-center space-y-4">
            <ImageIcon className="w-10 h-10 text-white/20 stroke-[1.2]" />
            <h3 className="text-lg font-display font-light text-white/70">No photos found</h3>
            <p className="text-xs text-white/40 max-w-sm">No photographs are currently available in this category folder.</p>
          </div>
        ) : (
          <div 
            ref={masonryGridRef}
            className="mt-12 columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 [column-fill:_balance]"
            id="gallery-masonry-grid"
          >
            {filteredImages.map((item, index) => (
              <div
                key={item.src + index}
                data-gallery-tile="true"
                data-revealed={prefersReducedMotion ? 'true' : undefined}
                onClick={() => openLightbox(index, false)}
                className="break-inside-avoid mb-6 group cursor-pointer relative overflow-hidden rounded-2xl border border-white/5 bg-[#121212] opacity-0 translate-y-5 data-[revealed=true]:opacity-100 data-[revealed=true]:translate-y-0 transition-[opacity,transform] duration-500 ease-out"
                id={`gallery-card-${index}`}
              >
                {/* Image element with disabled dragging/downloads */}
                <div className="w-full relative overflow-hidden">
                  <picture>
                    {item.srcSet && (
                      <source
                        type="image/webp"
                        srcSet={item.srcSet}
                        sizes="(max-width: 639px) 92vw, (max-width: 767px) 46vw, (max-width: 1023px) 30vw, 280px"
                      />
                    )}
                    <img
                      src={item.thumbSrc || item.src}
                      alt={`Dreamy Vacations Resort visual portfolio ${index + 1}`}
                      width={item.width || 480}
                      height={item.height || 360}
                      loading="lazy"
                      decoding="async"
                      onContextMenu={(e) => e.preventDefault()}
                      draggable="false"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover select-none group-hover:scale-103 transition-transform duration-700 ease-out"
                    />
                  </picture>
                </div>

                {/* Subtle Image Indicator on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-[10px] font-sub font-semibold tracking-[0.2em] text-[#e2d7c5] uppercase bg-[#0d0d0d]/80 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
                    Enlarge Photo
                  </span>
                </div>

                {/* Tiny counter bottom right */}
                <div className="absolute bottom-3 right-3 text-[9px] font-mono text-white/35 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* 5. BOTTOM BOOKING CTA */}
      <section className="mt-28 py-24 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden" id="gallery-bottom-cta">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(107,91,75,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <span className="text-[10px] font-sub font-semibold tracking-[0.3em] text-[#e2d7c5] uppercase block opacity-70">
            EXPERIENCE COORG IN LUXURY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-tight leading-tight max-w-2xl mx-auto">
            Ready to experience Dreamy Vacations?
          </h2>
          <p className="text-sm md:text-base text-white/60 font-light max-w-lg mx-auto">
            Secure your tranquil stay in Coorg today. Let us make your family vacation or corporate event truly extraordinary.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappEnquireUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4.5 bg-[#6b5b4b] hover:bg-[#85725f] text-white text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-lg transition-all duration-300 ease-out cursor-pointer text-center"
              id="btn-gallery-cta-book"
            >
              ENQUIRE NOW
            </a>
            <a
              href="tel:+919902960484"
              className="w-full sm:w-auto px-10 py-4.5 border border-white/10 hover:bg-white/5 text-white text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-md transition-all duration-300 ease-out text-center"
            >
              Contact Reception
            </a>
          </div>
        </div>
      </section>

      {/* 6. FULLSCREEN ACCESSIBLE LIGHTBOX */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/98 z-50 flex flex-col justify-between backdrop-blur-xl"
            id="lightbox-backdrop"
          >
            {/* Background close click area */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={closeLightbox} />

            {/* LIGHTBOX TOOLBAR */}
            <div className="relative z-10 w-full px-6 py-4 flex items-center justify-between border-b border-white/5 bg-black/45 backdrop-blur-md">
              <div className="flex flex-col">
                <span className="text-xs font-sub font-semibold tracking-wider text-white/90">
                  Resort Visual Archive
                </span>
                {filteredImages[lightboxIndex]?.category && (
                  <span className="text-[10px] font-mono text-[#e2d7c5] uppercase tracking-widest mt-0.5">
                    Category: {getDisplayName(filteredImages[lightboxIndex].category!)}
                  </span>
                )}
              </div>

              {/* Lightbox Controls */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Slideshow play/pause indicators */}
                {isSlideshowActive ? (
                  <button
                    onClick={() => setIsSlideshowActive(false)}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-lg bg-[#6b5b4b] text-white hover:bg-[#85725f] text-[10px] font-sub font-semibold tracking-widest uppercase flex items-center gap-1.5 transition-all"
                    title="Pause Slideshow"
                  >
                    <Pause className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Playing</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setIsSlideshowActive(true)}
                    className="p-2 sm:px-3 sm:py-1.5 rounded-lg bg-white/5 text-white/80 hover:bg-white/10 hover:text-white text-[10px] font-sub font-semibold tracking-widest uppercase flex items-center gap-1.5 transition-all border border-white/5"
                    title="Play Slideshow"
                  >
                    <Play className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Slideshow</span>
                  </button>
                )}

                {/* Zoom Controls */}
                <div className="hidden sm:flex items-center bg-white/5 border border-white/5 rounded-lg overflow-hidden">
                  <button 
                    onClick={zoomOut}
                    disabled={zoomScale <= 1}
                    className="p-2 text-white/70 hover:text-white disabled:opacity-30 transition-all cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={resetZoom}
                    disabled={zoomScale === 1}
                    className="p-2 text-white/70 hover:text-white disabled:opacity-30 transition-all cursor-pointer"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={zoomIn}
                    disabled={zoomScale >= 4}
                    className="p-2 text-white/70 hover:text-white disabled:opacity-30 transition-all cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>

                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="p-2 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white rounded-lg transition-all border border-white/5 cursor-pointer"
                  title="Close Lightbox (ESC)"
                  id="btn-lightbox-close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* LIGHTBOX MAIN VIEWER */}
            <div 
              className="relative flex-grow flex items-center justify-center px-4 sm:px-12 md:px-20 py-2 select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchMove={handleTouchMove}
              onTouchEndCapture={handleTouchEndPinch}
            >
              {/* Left Navigation Chevron Button */}
              <button
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                className="absolute left-4 sm:left-8 z-20 p-3.5 sm:p-5 rounded-full bg-black/40 hover:bg-[#6b5b4b] text-white/80 hover:text-white border border-white/5 backdrop-blur-md transition-all duration-300 transform -translate-y-1/2 top-1/2"
                title="Previous Image (Left Arrow)"
                id="btn-lightbox-prev"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              {/* Main Image Viewport Wrapper */}
              <div className="relative max-w-full max-h-[75vh] flex flex-col items-center justify-center overflow-hidden">
                
                {/* Floating "Slideshow Paused - Click to Resume" Indicator */}
                {!isSlideshowActive && lightboxIndex !== null && (
                  <div className="absolute top-4 z-20">
                    <button
                      onClick={() => setIsSlideshowActive(true)}
                      className="px-4 py-2 bg-[#6b5b4b]/90 hover:bg-[#6b5b4b] text-white text-[10px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-md backdrop-blur-sm transition-all flex items-center gap-1.5"
                    >
                      <Play className="w-3 h-3 fill-current" /> Resume Slideshow
                    </button>
                  </div>
                )}

                <motion.img
                  key={lightboxIndex}
                  src={filteredImages[lightboxIndex]?.fullSrc || filteredImages[lightboxIndex]?.src}
                  alt={`Dreamy Vacations fullscreen resort view ${lightboxIndex + 1}`}
                  onContextMenu={(e) => e.preventDefault()}
                  draggable="false"
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-[0_0_80px_rgba(0,0,0,0.8)] select-none cursor-pointer"
                  style={{
                    transform: `scale(${zoomScale})`,
                    transition: pinchStartDist !== null ? 'none' : 'transform 200ms ease-out',
                  }}
                  onClick={() => {
                    // Tap on image pauses the active slideshow, or resets zoom
                    if (isSlideshowActive) {
                      setIsSlideshowActive(false);
                    } else if (zoomScale > 1) {
                      setZoomScale(1);
                    } else {
                      setZoomScale(1.8); // Simple tap to zoom toggle
                    }
                  }}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: zoomScale, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                />
              </div>

              {/* Right Navigation Chevron Button */}
              <button
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                className="absolute right-4 sm:right-8 z-20 p-3.5 sm:p-5 rounded-full bg-black/40 hover:bg-[#6b5b4b] text-white/80 hover:text-white border border-white/5 backdrop-blur-md transition-all duration-300 transform -translate-y-1/2 top-1/2"
                title="Next Image (Right Arrow)"
                id="btn-lightbox-next"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* LIGHTBOX FOOTER / COUNTER */}
            <div className="relative z-10 w-full px-6 py-5 bg-black/45 border-t border-white/5 text-center flex items-center justify-center gap-4">
              <span className="text-xs font-mono text-white/50 tracking-wider">
                Photo <span className="text-white font-medium">{lightboxIndex + 1}</span> of <span className="text-white/80">{filteredImages.length}</span>
              </span>
            </div>

            {/* Offscreen / Hidden Images for preloading the adjacent pictures */}
            {prevIndex !== null && filteredImages[prevIndex] && (
              <img 
                src={filteredImages[prevIndex].fullSrc || filteredImages[prevIndex].src} 
                className="hidden" 
                aria-hidden="true" 
                referrerPolicy="no-referrer"
              />
            )}
            {nextIndex !== null && filteredImages[nextIndex] && (
              <img 
                src={filteredImages[nextIndex].fullSrc || filteredImages[nextIndex].src} 
                className="hidden" 
                aria-hidden="true" 
                referrerPolicy="no-referrer"
              />
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
