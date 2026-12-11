import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Waves, Sparkles, Gamepad2, Users, Home as HomeIcon, 
  Car, ChevronRight, MapPin, ArrowRight,
  Wifi, Heart, Bed
} from 'lucide-react';
import HeroAnimation from '../components/HeroAnimation';
import GalleryPreviewSection from '../components/GalleryPreviewSection';
import {
  GALLERY_ITEMS,
  ACCOMMODATION_CATEGORIES,
  handleRoomImageError,
} from '../data';
import {
  HOME_PAGE_CONTENT,
  RESORT_CONTACT_INFO,
  type HomeFacilityIconKey,
} from '../sitePagesContent';

const HOME_FACILITY_ICONS: Record<HomeFacilityIconKey, typeof Waves> = {
  waves: Waves,
  sparkles: Sparkles,
  gamepad: Gamepad2,
  heart: Heart,
  bed: Bed,
  car: Car,
  home: HomeIcon,
  wifi: Wifi,
};

interface HomeProps {
  onOpenBooking?: (roomName: string) => void;
}

export default function Home({}: HomeProps) {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeGalleryIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGalleryIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGalleryIndex]);

  const reviewsRef = useRef<HTMLDivElement>(null);

  const galleryImages = GALLERY_ITEMS;

  const facilities = HOME_PAGE_CONTENT.facilities.items.map((item) => ({
    ...item,
    icon: HOME_FACILITY_ICONS[item.iconKey],
  }));

  const reviews = HOME_PAGE_CONTENT.reviews.items;

  const accommodationCategories = ACCOMMODATION_CATEGORIES;

  const scrollLeft = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const scrollRight = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#0d0d0d] text-white font-sans overflow-hidden" id="homepage-root">
      
      {/* 1. HERO VIDEO SECTION */}
      <HeroAnimation />

      {/* 2. TRUST BAR / SOCIAL PROOF STRIP */}
      <section 
        className="w-full bg-[#e2d7c5] text-[#0d0d0d] py-10 border-b border-[#6b5b4b]/10 relative z-30 flex flex-col items-center justify-center text-center px-6"
        id="home-trust-bar"
      >
        <p className="font-display font-medium text-lg sm:text-xl md:text-2xl tracking-tight leading-relaxed max-w-3xl text-[#111111]">
          {HOME_PAGE_CONTENT.trustBar.quote}
        </p>
        <span className="text-[11px] font-sub font-semibold tracking-[0.18em] text-[#6b5b4b]/80 uppercase block mt-4">
          {HOME_PAGE_CONTENT.trustBar.caption}
        </span>
      </section>

      {/* 2.25 EDITORIAL GALLERY PREVIEW SECTION */}
      <GalleryPreviewSection />

      {/* 2.5 EDITORIAL INTRODUCTION SECTION */}
      <section className="py-16 md:py-20 px-6 sm:px-12 lg:px-20 bg-[#0d0d0d] border-b border-white/5" id="home-intro-editorial">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[10px] font-sub font-semibold tracking-[0.25em] text-[#e2d7c5] uppercase block opacity-80">
            {HOME_PAGE_CONTENT.editorialIntro.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-tight leading-tight">
            {HOME_PAGE_CONTENT.editorialIntro.heading}
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-white/70 font-light leading-relaxed max-w-3xl mx-auto text-left sm:text-center">
            {HOME_PAGE_CONTENT.editorialIntro.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ACCOMMODATION CATEGORIES */}
      <section className="pt-12 pb-24 px-6 sm:px-12 lg:px-20 bg-[#0d0d0d]" id="home-rooms-section">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-4">
              <span className="text-[10px] font-sub font-semibold tracking-[0.3em] text-[#e2d7c5] uppercase block opacity-70">
                {HOME_PAGE_CONTENT.accommodation.eyebrow}
              </span>
              <h2 className="text-[32px] sm:text-[46px] font-display font-medium text-white tracking-tight leading-tight">
                {HOME_PAGE_CONTENT.accommodation.heading}
              </h2>
            </div>
            <p className="mt-4 md:mt-0 text-xs sm:text-sm text-white/60 font-light max-w-md leading-relaxed">
              {HOME_PAGE_CONTENT.accommodation.description}
            </p>
          </div>

          {/* 3-Category Responsive Grid (Vertical Stack on Mobile, Balanced 3 Columns on Desktop) */}
          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            id="rooms-carousel"
          >
            {accommodationCategories.map((category) => (
              <article
                key={category.id}
                className="bg-[#121212] rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] hover:border-[#6b5b4b]/50"
                id={`room-card-${category.id}`}
              >
                {/* Category Photograph */}
                <Link
                  to={category.route}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 flex-shrink-0 block group"
                  aria-label={`Explore ${category.title}`}
                >
                  <picture>
                    {category.coverSrcSet && (
                      <source
                        type="image/webp"
                        srcSet={category.coverSrcSet}
                        sizes="(max-width: 767px) 92vw, 400px"
                      />
                    )}
                    <img
                      src={category.coverImage}
                      alt={category.coverAlt}
                      width={category.coverWidth}
                      height={category.coverHeight}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={handleRoomImageError}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                </Link>

                {/* Category Summary & EXPLORE CTA */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between gap-6">
                  <div className="space-y-2.5">
                    <h3 className="text-xl sm:text-2xl font-display font-light text-white leading-tight">
                      <Link to={category.route} className="hover:text-[#e2d7c5] transition-colors">
                        {category.title}
                      </Link>
                    </h3>
                    <p className="text-[13px] sm:text-sm text-white/60 font-sans font-light leading-relaxed tracking-wide">
                      {category.homeDescription}
                    </p>
                  </div>

                  <Link
                    to={category.route}
                    className="w-full py-3.5 px-6 bg-[#6b5b4b] text-white hover:bg-[#85725f] text-xs font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-md transition-all duration-300 ease-out cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                    id={`btn-home-explore-${category.id}`}
                  >
                    EXPLORE <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Centered View All Accommodation Button */}
          <div className="mt-14 flex flex-col items-center">
            <div className="w-full max-w-sm border-t border-white/5 my-6" />
            <Link
              to="/rooms"
              className="px-8 py-3.5 bg-transparent border border-[#e2d7c5]/30 hover:border-[#e2d7c5] hover:bg-[#e2d7c5]/5 text-[#e2d7c5] hover:text-white text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-sm transition-all duration-300 ease-out flex items-center gap-2 whitespace-nowrap cursor-pointer"
              id="btn-home-view-all-rooms"
            >
              VIEW ALL ACCOMMODATION <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <div className="w-full max-w-sm border-b border-white/5 my-6" />
          </div>

        </div>
      </section>

      {/* 4. RESORT FACILITIES */}
      <section className="py-28 px-6 sm:px-12 lg:px-20 bg-[#0d0d0d] border-t border-white/5" id="home-facilities-section">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-[10px] font-sub font-semibold tracking-[0.18em] text-[#e2d7c5] uppercase block opacity-70">
              {HOME_PAGE_CONTENT.facilities.eyebrow}
            </span>
            <h2 className="text-[32px] sm:text-[42px] font-display font-light text-white tracking-tight">
              {HOME_PAGE_CONTENT.facilities.heading}
            </h2>
          </div>

          {/* Clean minimal list (no box-heavy borders, no box cards) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8" id="facilities-grid">
            {facilities.map((fac) => {
              const IconComp = fac.icon;
              return (
                <div
                  key={fac.name}
                  className="flex flex-col items-center text-center space-y-4 max-w-[220px] mx-auto"
                  id={`facility-item-${fac.name.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <div className="text-[#e2d7c5] flex-shrink-0">
                    <IconComp className="w-7 h-7 stroke-[1.2]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[15px] font-sub font-medium text-white tracking-wide">
                      {fac.name}
                    </h3>
                    <p className="text-xs text-white/60 font-light leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. GALLERY */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-28 px-6 sm:px-12 lg:px-20 bg-[#0d0d0d] border-t border-white/5" id="home-gallery-section">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 md:mb-16">
            <div className="flex flex-col">
              <span className="text-[10px] font-sub font-light tracking-[0.25em] text-[#e2d7c5]/70 uppercase block mb-3 md:mb-4">
                {HOME_PAGE_CONTENT.gallery.eyebrow}
              </span>
              <h2 className="text-[32px] sm:text-[46px] font-display font-medium text-white tracking-tight leading-tight">
                {HOME_PAGE_CONTENT.gallery.heading}
              </h2>
            </div>
          </div>

          {/* Premium Preview Gallery: Mobile Horizontal Carousel / Desktop 3-Column Grid */}
          <div 
            className="flex md:grid md:grid-cols-3 gap-16 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-none scroll-smooth w-full md:mx-0 md:px-0"
            id="gallery-preview-grid"
          >
            {galleryImages.slice(0, 3).map((img, index) => (
              <div
                key={index}
                className="w-full md:w-full flex-shrink-0 md:flex-shrink snap-center md:snap-align-none group relative overflow-hidden bg-zinc-950 rounded-2xl cursor-pointer shadow-xl h-[42vh] max-h-[400px] min-h-[300px] md:h-auto md:max-h-none md:min-h-0 md:aspect-[3/4] transition-all duration-300 hover:scale-[1.02] active:scale-[1.01]"
                onClick={() => setActiveGalleryIndex(index)}
                id={`gallery-slide-${index}`}
              >
                <div className="w-full h-full overflow-hidden">
                  <picture>
                    {img.srcSet && (
                      <source
                        type="image/webp"
                        srcSet={img.srcSet}
                        sizes="(max-width: 767px) 92vw, 400px"
                      />
                    )}
                    <img
                      src={img.thumbSrc || img.src}
                      alt={HOME_PAGE_CONTENT.gallery.previewAlts[index] || `Dreamy Vacations resort photo ${index + 1} in Kushalnagar, Coorg`}
                      width={img.width || 480}
                      height={img.height || 360}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                      style={{ filter: 'saturate(0.85) contrast(1.05) brightness(0.97) sepia(0.04)' }}
                    />
                  </picture>
                </div>
                {/* Minimal Elegant Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-[10px] flex items-center gap-1.5 text-[#e2d7c5] font-sub uppercase tracking-[0.18em] bg-[#0d0d0d]/85 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-sm">
                    View Photo
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Luxury Action Button to go to Full Gallery */}
          <div className="flex justify-center mt-6 md:mt-12">
            <Link
              to="/gallery"
              className="px-10 py-4.5 bg-[#7d6958]/[0.18] border border-[#e2d7c5]/[0.18] hover:border-[#e2d7c5] hover:bg-[#e2d7c5] hover:text-[#0d0d0d] text-[#e2d7c5] text-[11px] font-sub font-semibold tracking-[0.2em] uppercase rounded-full shadow-md transition-all duration-300 ease-out flex items-center gap-2 cursor-pointer"
              id="btn-home-view-gallery"
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5.5 PLACES TO VISIT & ITINERARIES SECTION */}
      <section className="py-20 px-6 sm:px-12 lg:px-20 bg-[#0a0a0a] border-t border-white/5" id="home-attractions-editorial">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-[10px] font-sub font-semibold tracking-[0.25em] text-[#e2d7c5] uppercase block opacity-80">
              {HOME_PAGE_CONTENT.attractions.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-tight leading-tight">
              {HOME_PAGE_CONTENT.attractions.heading}
            </h2>
            <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
              {HOME_PAGE_CONTENT.attractions.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_PAGE_CONTENT.attractions.cards.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group bg-[#121212] hover:border-[#e2d7c5]/30 p-6 rounded-2xl border border-white/5 space-y-3 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="text-[10px] font-mono text-[#e2d7c5] uppercase tracking-wider block">
                    {card.driveLabel}
                  </span>
                  <h3 className="text-lg font-display font-light text-white group-hover:text-[#e2d7c5] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/60 font-light leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <span className="text-[11px] text-[#e2d7c5] inline-flex items-center gap-1 pt-1">
                  Timings &amp; Visitor Guide <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            {HOME_PAGE_CONTENT.attractions.primaryLinks.map((link, idx) => (
              <Link
                key={link.to}
                to={link.to}
                className={
                  idx === 0
                    ? 'px-8 py-3.5 bg-[#6b5b4b] hover:bg-[#85725f] text-white text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-md transition-all duration-300 ease-out flex items-center gap-2 cursor-pointer'
                    : idx === 1
                      ? 'px-8 py-3.5 border border-[#e2d7c5]/30 hover:border-[#e2d7c5] text-[#e2d7c5] hover:bg-[#e2d7c5]/5 text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-sm transition-all duration-300 ease-out flex items-center gap-2 cursor-pointer'
                      : 'px-8 py-3.5 border border-white/15 hover:border-[#e2d7c5] text-white/85 hover:text-[#e2d7c5] text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-sm transition-all duration-300 ease-out flex items-center gap-2 cursor-pointer'
                }
              >
                {link.label} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs text-white/55">
            {HOME_PAGE_CONTENT.attractions.secondaryLinks.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-[#e2d7c5] transition-colors">
                {link.label} &rarr;
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* 6. GUEST REVIEWS */}
      <section className="py-28 px-6 sm:px-12 lg:px-20 bg-[#0d0d0d] border-t border-white/5" id="home-reviews-section">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="space-y-4">
              <span className="text-[10px] font-sub font-semibold tracking-[0.3em] text-[#e2d7c5] uppercase block opacity-70">
                {HOME_PAGE_CONTENT.reviews.eyebrow}
              </span>
              <h2 className="text-[32px] sm:text-[46px] font-display font-medium text-white tracking-tight leading-tight">
                {HOME_PAGE_CONTENT.reviews.heading}
              </h2>
            </div>

            <div className="mt-8 md:mt-0 flex items-center gap-4">
              <button 
                onClick={() => scrollLeft(reviewsRef)}
                className="p-4 rounded-full border border-white/10 hover:border-white/40 text-white transition-all hidden md:block cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
              </button>
              <button 
                onClick={() => scrollRight(reviewsRef)}
                className="p-4 rounded-full border border-white/10 hover:border-white/40 text-white transition-all hidden md:block cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Minimal Editorial Guest Cards */}
          <div 
            ref={reviewsRef}
            className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-none scroll-smooth touch-pan-x"
            id="reviews-carousel"
          >
            {reviews.map((rev, index) => (
              <div
                key={index}
                className="w-[290px] sm:w-[380px] md:w-[410px] flex-shrink-0 snap-start bg-[#121212] p-8 sm:p-10 rounded-2xl overflow-hidden flex flex-col justify-between border border-white/5"
                id={`review-card-${index}`}
              >
                <div className="space-y-6">
                  {/* Rating star sequence */}
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-[#e2d7c5] tracking-[0.2em] uppercase font-sub font-semibold opacity-80">
                      STAY REVIEWS
                    </span>
                  </div>

                  <p className="text-base sm:text-lg text-white/90 leading-relaxed font-display font-light italic">
                    "{rev.text}"
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-sub font-semibold text-white tracking-wide">
                      {rev.name}
                    </h3>
                    <span className="text-[10px] font-mono text-white/40 block mt-0.5">
                      Verified Guest Stay • {rev.location}
                    </span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#1c1c1c] flex items-center justify-center text-xs text-[#e2d7c5] font-semibold">
                    {rev.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. LOCATION */}
      <section className="py-28 px-6 sm:px-12 lg:px-20 bg-[#0d0d0d] border-t border-white/5" id="home-location-section">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-[10px] font-sub font-semibold tracking-[0.18em] text-[#e2d7c5] uppercase block opacity-70">
              {HOME_PAGE_CONTENT.location.eyebrow}
            </span>
            <h2 className="text-[32px] sm:text-[42px] font-display font-light text-white tracking-tight">
              {HOME_PAGE_CONTENT.location.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="location-panel">
            
            {/* Address & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-10 bg-[#121212] p-8 sm:p-10 rounded-2xl border border-white/5">
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-display font-light text-white mb-3">
                    {RESORT_CONTACT_INFO.propertyName}
                  </h3>
                  <div className="flex items-start gap-3 text-sm text-white/80 font-sans font-light leading-relaxed">
                    <MapPin className="w-5 h-5 text-[#e2d7c5] flex-shrink-0 mt-0.5" />
                    <span>
                      {RESORT_CONTACT_INFO.addressLines[0]}<br />
                      {RESORT_CONTACT_INFO.addressLines[1]}<br />
                      {RESORT_CONTACT_INFO.addressLines[2]}<br />
                      {RESORT_CONTACT_INFO.addressLines[3]}
                    </span>
                  </div>
                </div>

                <div className="h-[1px] bg-white/5" />

                <div className="space-y-4">
                  <span className="text-[9px] font-sub font-semibold tracking-widest text-[#e2d7c5] uppercase block">
                    {HOME_PAGE_CONTENT.location.timingLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div>
                      <span className="text-white/40 block">CHECK-IN</span>
                      <span className="text-white font-semibold text-sm">{RESORT_CONTACT_INFO.checkIn}</span>
                    </div>
                    <div>
                      <span className="text-white/40 block">CHECK-OUT</span>
                      <span className="text-white font-semibold text-sm">{RESORT_CONTACT_INFO.checkOut}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href={RESORT_CONTACT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-8 bg-[#6b5b4b] hover:bg-[#85725f] text-white text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-md transition-all duration-300 ease-out flex items-center justify-center gap-2 text-center"
                >
                  {HOME_PAGE_CONTENT.location.directionsLabel}
                </a>
                <a
                  href={RESORT_CONTACT_INFO.phoneHref}
                  className="flex-1 py-3.5 px-8 border border-white/15 hover:bg-white/5 text-white text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-full shadow-md transition-all duration-300 ease-out flex items-center justify-center gap-2 text-center"
                >
                  {HOME_PAGE_CONTENT.location.callLabel}
                </a>
              </div>

            </div>

            {/* Embedded Google Map */}
            <div 
              className="lg:col-span-7 h-[320px] lg:h-auto border border-white/5 bg-zinc-950 relative"
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
              }}
              id="home-map-container"
            >
              <iframe
                title="Dreamy Vacations Google Maps Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.312384724806!2d75.940539!3d12.486260!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDI5JzEwLjUiTiA3NfKwNTYnMjUuOSJF!5e0!3m2!1sen!2sin!4v1625000000000"
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX FOR GALLERY IMAGES */}
      {activeGalleryIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Resort view ${activeGalleryIndex + 1}`}
          className="fixed inset-0 bg-black/99 z-50 flex flex-col items-center justify-center p-4 dv-fade-in"
          id="lightbox-container"
        >
          {/* Close touch area */}
          <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveGalleryIndex(null)} />

          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col justify-center z-10 p-2">
            {/* Close Button */}
            <button
              onClick={() => setActiveGalleryIndex(null)}
              className="absolute -top-12 right-2 p-2 text-white/80 hover:text-white text-xs font-sub tracking-widest uppercase flex items-center gap-1 cursor-pointer"
              id="btn-lightbox-close"
            >
              Close [X]
            </button>

            <img
              key={activeGalleryIndex}
              src={galleryImages[activeGalleryIndex].fullSrc || galleryImages[activeGalleryIndex].src}
              alt={`Resort view ${activeGalleryIndex + 1}`}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl mx-auto dv-lightbox-img-in"
            />

            <div className="text-center mt-4 text-white/40 text-xs font-mono">
              Image {activeGalleryIndex + 1} of {galleryImages.length}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
