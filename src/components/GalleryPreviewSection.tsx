import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { resolveGalleryPhotoAsset, handleRoomImageError } from '../data';
import { HOME_PAGE_CONTENT } from '../sitePagesContent';

const FEATURE_GALLERY_ASSET = resolveGalleryPhotoAsset('WhatsApp Image 2026-11-24 at 10.13.05 PM.jpeg');

export default function GalleryPreviewSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (isVisible) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      id="home-gallery-preview"
      aria-labelledby="gallery-preview-heading"
      className="relative bg-[#0d0d0d] pt-10 pb-20 sm:pt-16 sm:pb-24 lg:py-28 px-4 sm:px-6 lg:px-16 border-b border-white/[0.06] overflow-x-clip"
    >
      {/* Subtle warm taupe atmospheric backdrop matching main website */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(107,91,75,0.16),transparent_72%)]"
      />

      <div
        ref={containerRef}
        className={`w-full max-w-7xl mx-auto relative z-10 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* LEFT / TOP: Clickable Editorial Visual Frame linking to /gallery */}
          <div className="lg:col-span-7 min-w-0 relative">
            <Link
              to="/gallery"
              id="link-home-gallery-preview-image"
              aria-label="Explore Dreamy Vacations photo gallery"
              className="group/img block relative overflow-hidden rounded-t-2xl lg:rounded-[28px] border border-[#e2d7c5]/18 border-b-0 lg:border-b bg-[#121212] shadow-[0_24px_60px_rgba(0,0,0,0.48)] aspect-[4/3] max-h-[300px] sm:max-h-[400px] lg:max-h-none cursor-pointer transition-transform duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2d7c5]"
            >
              <picture>
                {FEATURE_GALLERY_ASSET.mainSrcSet && (
                  <source
                    type="image/webp"
                    srcSet={FEATURE_GALLERY_ASSET.mainSrcSet}
                    sizes="(max-width: 1023px) 92vw, 720px"
                  />
                )}
                <img
                  src={FEATURE_GALLERY_ASSET.mainSrc}
                  alt={HOME_PAGE_CONTENT.galleryPreview.imageAlt}
                  width={FEATURE_GALLERY_ASSET.width}
                  height={FEATURE_GALLERY_ASSET.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={handleRoomImageError}
                  className="w-full h-full object-cover object-[50%_45%] transition-transform duration-700 ease-out group-hover/img:scale-[1.025]"
                />
              </picture>

              {/* Subtle dark charcoal gradient scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-black/10 to-black/15 lg:from-[#0d0d0d]/70 lg:via-black/10 lg:to-black/15"
              />

              {/* Subtle inner frame rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-t-2xl lg:rounded-[28px]"
              />

              {/* Quiet desktop architectural location marker */}
              <div className="hidden lg:flex items-center gap-3 absolute bottom-6 left-7 right-20 text-[11px] font-sub tracking-[0.18em] uppercase text-[#e2d7c5]/90 pointer-events-none">
                <span className="w-6 h-[1px] bg-[#d4b887]/80 shrink-0" aria-hidden="true" />
                <span>{HOME_PAGE_CONTENT.galleryPreview.locationMarker}</span>
              </div>
            </Link>
          </div>

          {/* RIGHT / BOTTOM: Deep Charcoal, Warm Beige & Champagne-Gold Narrative Panel */}
          <div className="lg:col-span-5 min-w-0 relative z-20 lg:-ml-14 xl:-ml-16">
            <div className="bg-gradient-to-br from-[#191613] via-[#121212] to-[#0d0d0d] border border-[#e2d7c5]/18 border-t-0 lg:border-t rounded-b-2xl lg:rounded-[26px] p-5 sm:p-8 lg:p-10 xl:p-12 shadow-[0_22px_54px_rgba(0,0,0,0.46)]">
              <p className="text-[10.5px] sm:text-[11px] font-sub font-semibold tracking-[0.2em] sm:tracking-[0.22em] text-[#e2d7c5] uppercase">
                {HOME_PAGE_CONTENT.galleryPreview.eyebrow}
              </p>

              <div
                aria-hidden="true"
                className="mt-2.5 mb-3.5 lg:mt-3.5 lg:mb-5 w-10 sm:w-12 h-[1px] bg-gradient-to-r from-[#d4b887]/85 to-transparent"
              />

              <h2
                id="gallery-preview-heading"
                className="text-[26px] sm:text-[34px] lg:text-[42px] xl:text-[46px] font-display font-light text-white tracking-tight leading-[1.14] lg:leading-[1.12] text-balance"
              >
                {HOME_PAGE_CONTENT.galleryPreview.heading}
              </h2>

              <p className="mt-3 lg:mt-4 text-[13.5px] sm:text-[15px] text-[#e2d7c5]/82 font-sans font-light leading-[1.68] lg:leading-[1.75] max-w-[42ch]">
                {HOME_PAGE_CONTENT.galleryPreview.description}
              </p>

              <p className="mt-4 pt-4 lg:mt-5 lg:pt-5 border-t border-white/[0.08] text-[11.5px] sm:text-xs font-sub tracking-[0.12em] text-[#e2d7c5]/60">
                {HOME_PAGE_CONTENT.galleryPreview.caption}
              </p>

              <div className="mt-5 lg:mt-7">
                <Link
                  to={HOME_PAGE_CONTENT.galleryPreview.ctaTo}
                  id="btn-home-gallery-preview-explore"
                  className="group/cta w-full sm:w-auto min-h-[46px] sm:min-h-[48px] px-6 sm:px-7 py-3 sm:py-3.5 bg-[#e2d7c5] hover:bg-[#efe6d6] active:scale-[0.99] text-[#0d0d0d] border border-[#d4b887]/45 rounded-full text-[11px] font-sub font-semibold tracking-[0.16em] sm:tracking-[0.18em] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-200 ease-out inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2d7c5]"
                >
                  <span>{HOME_PAGE_CONTENT.galleryPreview.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
