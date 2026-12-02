import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  MapPin,
  Clock,
  Calendar,
  Compass,
  Navigation,
  BookOpen,
  Maximize2,
  Route,
  Sparkles,
} from 'lucide-react';
import { BLOG_POSTS, CANONICAL_BLOG_POSTS, resolveCanonicalBlogSlug } from '../blogData';
import type { BlogAttraction, BlogPost } from '../blog/types';
import { getProductionOrigin } from '../components/SEOManager';
import OpeningPortalHero from '../blog/storytelling/OpeningPortalHero';
import SceneTransitionBand from '../blog/storytelling/SceneTransitionBand';
import DreamyBaseFinale, { DREAMY_FINALE_PHOTOS } from '../blog/storytelling/DreamyBaseFinale';
import CoorgJourneyMap from '../blog/storytelling/CoorgJourneyMap';
import CompleteDestinationGuide, {
  type GuideDestinationEntry,
} from '../blog/storytelling/CompleteDestinationGuide';
import PhotoLightbox, { type LightboxImageItem } from '../blog/storytelling/PhotoLightbox';
import {
  getArticleStoryConfig,
  getAttractionScene,
  getSectionScene,
  type CoorgSceneId,
} from '../blog/storytelling/sceneThemes';
import { useIsMobile } from '../blog/storytelling/useViewportPerf';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';

function formatEditorialDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getDerivedDiscoverPoints(post: BlogPost): string[] {
  if (post.discoverPoints && post.discoverPoints.length > 0) {
    return post.discoverPoints;
  }
  return post.sections.slice(0, 4).map((sec) => sec.heading);
}

function getDerivedQuickSummary(post: BlogPost) {
  if (post.quickSummary && post.quickSummary.items.length > 0) {
    return post.quickSummary;
  }
  if (post.highlights && post.highlights.length > 0) {
    return {
      heading: 'Planning Your Coorg Trip?',
      subtitle: 'Key practical details from this guide at a glance.',
      items: [
        ...post.highlights.slice(0, 4),
        {
          label: 'Important note',
          value: 'Distances and driving times vary with traffic, weather, and road conditions.',
        },
      ],
    };
  }
  return null;
}

function getAttractionOpeningHours(details: BlogAttraction['details']): string[] | undefined {
  if (details.visitingHours) {
    return details.specialAttraction
      ? [details.visitingHours, `${details.specialAttraction.label}: ${details.specialAttraction.time}`]
      : [details.visitingHours];
  }
  if (details.sessions && details.sessions.length > 0) {
    return details.sessions.map(
      (s) => `${s.label.replace(/\s*session/i, '')}: ${s.time}`
    );
  }
  return undefined;
}

function getAttractionEntryFee(details: BlogAttraction['details']): string[] | undefined {
  if (details.entryFee) return [details.entryFee];
  if (details.entryFees && details.entryFees.length > 0) {
    return details.entryFees.map((f) => `${f.label}: ${f.value}`);
  }
  return undefined;
}

function getAttractionDirectionsUrl(attraction: BlogAttraction): string {
  const query =
    attraction.details.mapsQuery ||
    `${attraction.name}, ${attraction.details.location}, Coorg, Karnataka`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

function ResponsivePlaceImage({
  src,
  alt,
  width,
  height,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className: string;
}) {
  const placesMatch = src.match(/^\/images\/places\/([^/.]+)\.jpeg$/i);
  const imgEl = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );

  if (!placesMatch) return imgEl;
  const base = placesMatch[1];
  return (
    <picture className="block w-full h-full">
      <source
        type="image/webp"
        srcSet={`/images/places/${base}-480.webp 480w, /images/places/${base}.webp 960w`}
        sizes={sizes}
      />
      {imgEl}
    </picture>
  );
}

function DesktopScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothReadProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothReadProgress, transformOrigin: '0% 50%' }}
      className="fixed top-0 inset-x-0 h-[3px] z-50 bg-gradient-to-r from-[#1f4a33] via-[#b88635] to-[#2e6b4c] pointer-events-none"
    />
  );
}

interface DestinationStorySectionProps {
  attraction: BlogAttraction;
  index: number;
  hasRouteAtlas: boolean;
  onOpenPhoto: (src: string) => void;
}

/**
 * Edge-to-edge full-screen (`100vw × 100svh`) cinematic destination storytelling stage
 * with progressive scroll-revealed overlays, followed directly by a spacious, readable
 * warm-parchment editorial section with full prose, photography, and visitor essentials.
 */
const DestinationStorySection = memo(function DestinationStorySection({
  attraction,
  index,
  hasRouteAtlas,
  onOpenPhoto,
}: DestinationStorySectionProps) {
  const numLabel = attraction.number
    ? String(attraction.number).padStart(2, '0')
    : String(index + 1).padStart(2, '0');
  const sceneId = getAttractionScene(attraction.id, attraction.sceneId);
  const hasPhoto = Boolean(attraction.image?.src);

  return (
    <article id={attraction.id} className="scroll-mt-20 w-full">
      {/* 1. Full-Screen (100vw × 100svh) Scroll-Driven Destination Environment */}
      {sceneId && (
        <SceneTransitionBand
          scene={sceneId}
          eyebrow={attraction.sceneSubtitle || attraction.details.location}
          heading={attraction.name}
          subtitle={attraction.tagline}
          sceneNumber={numLabel}
          headingAs="h3"
          facts={{
            location: attraction.details.location,
            distance: attraction.details.distance,
            timingFee: attraction.details.quickTimingFee,
            openingHours: getAttractionOpeningHours(attraction.details),
            entryFee: getAttractionEntryFee(attraction.details),
            directionsUrl: getAttractionDirectionsUrl(attraction),
            directionsLabel: attraction.name,
          }}
          fullScreen
        />
      )}

      {/* 2. Detailed Warm-Parchment Editorial Reading Band (Crawlable Prose, Real Photo & Practical Facts) */}
      <div className="w-full bg-[#f6f0e4] py-8 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="bg-[#fbf8f1] border border-[#d8cab2] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(35,24,16,0.05)]">
            <div className="p-4 sm:p-8 lg:p-10 space-y-5 sm:space-y-6">
              {/* Heading fallback when a destination has no dedicated scene */}
              {!sceneId && (
                <div className="space-y-1.5 border-b border-[#e4d8c3] pb-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl sm:text-3xl text-[#1f4a33] font-semibold tabular-nums">
                        {numLabel}
                      </span>
                      <h3 className="text-2xl sm:text-[28px] font-display font-semibold text-[#231810] leading-tight">
                        {attraction.name}
                      </h3>
                    </div>
                    <span className="text-xs text-[#6d5642] font-sans">
                      {attraction.details.location}
                    </span>
                  </div>
                  <p className="font-display italic text-lg text-[#4c3726] leading-snug">
                    {attraction.tagline}
                  </p>
                </div>
              )}

              {/* Subtle Editorial Context Header + Back-to-Atlas Link */}
              {sceneId && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5dac6] pb-3">
                  <span className="text-[11px] font-sub font-semibold tracking-[0.18em] uppercase text-[#1f4a33]">
                    Destination {numLabel} · Travel Notes
                  </span>
                  {hasRouteAtlas ? (
                    <a
                      href="#coorg-route-atlas"
                      className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 -my-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#4d3a2b] hover:text-[#1f4a33] hover:bg-[#f2e9d8] transition-colors"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#1f4a33] shrink-0" aria-hidden="true" />
                      <span>Back to Route Atlas</span>
                    </a>
                  ) : (
                    <span className="text-xs text-[#6d5642] font-sans">
                      {attraction.details.location}
                    </span>
                  )}
                </div>
              )}

              {/* Editorial Narrative + Optional Real Destination Photograph */}
              <div
                className={
                  hasPhoto
                    ? 'grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-9 items-start'
                    : 'space-y-4'
                }
              >
                <div
                  className={`${
                    hasPhoto ? 'md:col-span-7' : ''
                  } space-y-4 text-base sm:text-[17px] text-[#3d2e22] font-normal leading-[1.82] max-w-[68ch]`}
                >
                  <p>{attraction.summary}</p>
                  {attraction.whyVisit && <p>{attraction.whyVisit}</p>}
                  {attraction.howToReach && (
                    <p className="text-[15px] sm:text-base text-[#4d3a2b] bg-[#f3ebdc] border border-[#dfd2bc] px-4 py-3 rounded-xl leading-[1.72]">
                      <strong className="font-semibold text-[#1f4a33]">How to reach: </strong>
                      {attraction.howToReach}
                    </p>
                  )}
                </div>

                {hasPhoto && attraction.image && (
                  <figure className="md:col-span-5 space-y-2">
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(attraction.image!.src)}
                      aria-label={`View real photograph of ${attraction.name}`}
                      className="group block aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#d6c6ac] bg-[#efe5d4] relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4a33]"
                    >
                      <ResponsivePlaceImage
                        src={attraction.image.src}
                        alt={attraction.image.alt}
                        width={800}
                        height={600}
                        sizes="(max-width: 767px) 92vw, 380px"
                        className="w-full h-full object-cover sm:group-hover:scale-[1.04] sm:transition-transform sm:duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a130d]/60 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1a130d]/85 sm:bg-[#1a130d]/75 sm:backdrop-blur-xs text-[11px] text-[#fbf7ee] font-medium">
                        <Maximize2 className="w-3 h-3 text-[#f0d8a8]" aria-hidden="true" />
                        <span>View Photo</span>
                      </span>
                    </button>
                    {attraction.image.caption && (
                      <figcaption className="text-xs text-[#6a5440] italic leading-relaxed px-0.5">
                        {attraction.image.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>

              {/* Practical Visitor Essentials Grid */}
              <div className="pt-5 border-t border-[#e3d7c2] space-y-4">
                <div className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33]">
                  Visitor Essentials
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
                    <dt className="text-[11px] font-sub uppercase tracking-wider text-[#6f5843] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#1f4a33] shrink-0" aria-hidden="true" />
                      <span>Location</span>
                    </dt>
                    <dd className="text-[#231810] font-medium leading-snug">
                      {attraction.details.location}
                    </dd>
                  </div>

                  <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
                    <dt className="text-[11px] font-sub uppercase tracking-wider text-[#6f5843] flex items-center gap-1.5">
                      <Navigation
                        className="w-3.5 h-3.5 text-[#1f4a33] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Distance</span>
                    </dt>
                    <dd className="text-[#231810] font-medium leading-snug tabular-nums">
                      <span>{attraction.details.distance}</span>
                      {attraction.details.distanceMadikeri && (
                        <span className="block text-xs font-normal text-[#5e4836] mt-0.5">
                          {attraction.details.distanceMadikeri}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
                    <dt className="text-[11px] font-sub uppercase tracking-wider text-[#6f5843] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#1f4a33] shrink-0" aria-hidden="true" />
                      <span>Suggested Visit</span>
                    </dt>
                    <dd className="text-[#231810] font-medium leading-snug tabular-nums">
                      {attraction.details.duration}
                    </dd>
                  </div>

                  <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
                    <dt className="text-[11px] font-sub uppercase tracking-wider text-[#6f5843] flex items-center gap-1.5">
                      <Calendar
                        className="w-3.5 h-3.5 text-[#1f4a33] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Best Time</span>
                    </dt>
                    <dd className="text-[#231810] font-medium leading-snug">
                      {attraction.details.bestTime}
                    </dd>
                  </div>
                </dl>

                {(attraction.details.visitingHours ||
                  (attraction.details.sessions && attraction.details.sessions.length > 0) ||
                  attraction.details.entryFee ||
                  (attraction.details.entryFees && attraction.details.entryFees.length > 0) ||
                  attraction.details.specialAttraction) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                    {(attraction.details.visitingHours ||
                      (attraction.details.sessions && attraction.details.sessions.length > 0)) && (
                      <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1.5">
                        <span className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33] block">
                          {attraction.details.sessions ? 'Session Timings' : 'Visiting Hours'}
                        </span>
                        {attraction.details.visitingHours && (
                          <p className="text-[#231810] font-medium tabular-nums">
                            {attraction.details.visitingHours}
                          </p>
                        )}
                        {attraction.details.sessions && (
                          <ul className="space-y-1 text-[#231810]">
                            {attraction.details.sessions.map((s) => (
                              <li key={s.label} className="tabular-nums">
                                <span className="font-semibold">{s.label}:</span> {s.time}
                                {s.note && (
                                  <span className="block text-xs text-[#8a541d]">{s.note}</span>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                        {attraction.details.specialAttraction && (
                          <p className="text-xs font-medium text-[#8a541d] pt-1 border-t border-[#e3d7c3] tabular-nums">
                            {attraction.details.specialAttraction.label}:{' '}
                            {attraction.details.specialAttraction.time}
                          </p>
                        )}
                      </div>
                    )}

                    {(attraction.details.entryFee ||
                      (attraction.details.entryFees && attraction.details.entryFees.length > 0)) && (
                      <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1.5">
                        <span className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33] block">
                          Entry Fee
                        </span>
                        {attraction.details.entryFee && (
                          <p className="text-[#231810] font-medium tabular-nums">
                            {attraction.details.entryFee}
                          </p>
                        )}
                        {attraction.details.entryFees && (
                          <ul className="space-y-1 text-[#231810]">
                            {attraction.details.entryFees.map((fee) => (
                              <li key={fee.label} className="tabular-nums">
                                <span className="font-semibold">{fee.label}:</span> {fee.value}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Practical Local Tip */}
                <div className="bg-[#efe6d4] border border-[#d4c3a7] rounded-xl px-4 py-3.5 space-y-1">
                  <span className="text-[11px] font-sub font-semibold tracking-[0.18em] uppercase text-[#8b551f] block">
                    Practical Visitor Tip
                  </span>
                  <p className="text-sm sm:text-[15px] text-[#3c2d21] leading-[1.68]">
                    {attraction.tip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
});

export default function BlogPostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const whatsappEnquiryUrl = getWhatsAppEnquiryUrl(pathname);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const topSentinelRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const resolvedCanonicalSlug = resolveCanonicalBlogSlug(slug);
  const post =
    (slug && BLOG_POSTS[slug]) ||
    CANONICAL_BLOG_POSTS[resolvedCanonicalSlug] ||
    CANONICAL_BLOG_POSTS['complete-coorg-travel-guide'];

  const canonicalSlug = post.canonicalSlug || resolvedCanonicalSlug;
  const isFlagshipPlacesGuide = canonicalSlug === 'places-to-visit-in-coorg';
  const origin = getProductionOrigin();
  const canonicalUrl = `${origin}/blog/${canonicalSlug}`;

  const storyConfig = useMemo(
    () => getArticleStoryConfig(canonicalSlug, post),
    [canonicalSlug, post]
  );

  // Extract all 10 ordered destination entries & separate planning sections for the flagship documentary guide
  const flagshipDestinations = useMemo<GuideDestinationEntry[]>(() => {
    if (!isFlagshipPlacesGuide) return [];
    const list: GuideDestinationEntry[] = [];
    post.sections.forEach((sec) => {
      if (sec.attractions && sec.attractions.length > 0) {
        const cleanRegion = sec.id.includes('eastern')
          ? 'Eastern Coorg · Kushalnagar'
          : 'Central & Western Coorg · Madikeri';
        sec.attractions.forEach((attraction) => {
          list.push({ attraction, regionLabel: cleanRegion });
        });
      }
    });
    return list;
  }, [isFlagshipPlacesGuide, post.sections]);

  const sectionsToRender = useMemo(() => {
    if (!isFlagshipPlacesGuide) return post.sections;
    return post.sections.filter((sec) => !sec.attractions || sec.attractions.length === 0);
  }, [isFlagshipPlacesGuide, post.sections]);

  const discoverPoints = getDerivedDiscoverPoints(post);
  const quickSummary = getDerivedQuickSummary(post);

  // Zero-listener IntersectionObserver visibility check for Back-to-Top button
  useEffect(() => {
    const sentinel = topSentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      const onScroll = () => setShowBackToTop(window.scrollY > 520);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowBackToTop(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [slug]);

  // Reset scroll and UI state on article navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTocOpenMobile(false);
    setLightboxIndex(null);
    setActiveSectionId(post.sections[0]?.id || '');
  }, [slug, post.sections]);

  // Track active section or destination via IntersectionObserver
  useEffect(() => {
    const ids = [
      ...post.sections.flatMap((s) => [s.id, ...(s.attractions?.map((a) => a.id) || [])]),
      ...(isFlagshipPlacesGuide ? ['complete-coorg-travel-guide'] : []),
      'dreamy-vacations-accommodation',
      ...(post.faqs?.length ? ['article-faqs'] : []),
    ];
    if (ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [post.sections, post.faqs, isFlagshipPlacesGuide]);

  // Collect all verified photographs in this article + Dreamy Vacations finale into Lightbox gallery
  const lightboxImages = useMemo<LightboxImageItem[]>(() => {
    const seen = new Set<string>();
    const list: LightboxImageItem[] = [];

    const pushUnique = (item: LightboxImageItem) => {
      if (!item.src || seen.has(item.src)) return;
      seen.add(item.src);
      list.push(item);
    };

    pushUnique({
      src: post.heroImg,
      alt: post.heroAlt,
      caption: post.heroCaption || post.heroAlt,
      label: post.category,
    });

    post.sections.forEach((sec) => {
      if (sec.sectionBanner?.src) {
        pushUnique({
          src: sec.sectionBanner.src,
          alt: sec.sectionBanner.alt,
          caption: sec.sectionBanner.caption || sec.sectionBanner.alt,
          label: sec.regionLabel || sec.heading,
        });
      }
      if (sec.attractions) {
        sec.attractions.forEach((attr) => {
          if (attr.image?.src) {
            pushUnique({
              src: attr.image.src,
              alt: attr.image.alt,
              caption: attr.image.caption || attr.image.alt,
              label: attr.name,
            });
          }
        });
      }
      if (sec.image?.src) {
        pushUnique({
          src: sec.image.src,
          alt: sec.image.alt,
          caption: sec.image.caption || sec.image.alt,
          label: sec.heading,
        });
      }
    });

    DREAMY_FINALE_PHOTOS.forEach((photo) => pushUnique(photo));
    return list;
  }, [post]);

  const openPhotoBySrc = useCallback(
    (src: string) => {
      const idx = lightboxImages.findIndex((item) => item.src === src);
      if (idx >= 0) setLightboxIndex(idx);
    },
    [lightboxImages]
  );

  // Compute chapter-level full-bleed transitions (skipped on flagship planning sections & attraction chapters)
  const sectionScenes = useMemo<(CoorgSceneId | null)[]>(() => {
    if (isFlagshipPlacesGuide) {
      return sectionsToRender.map(() => null);
    }
    let lastScene: CoorgSceneId | null = storyConfig.openingScene;
    return sectionsToRender.map((sec, idx) => {
      const hasDedicatedAttractionScenes = Boolean(
        sec.attractions && sec.attractions.some((a) => Boolean(getAttractionScene(a.id, a.sceneId)))
      );
      if (hasDedicatedAttractionScenes) return null;

      const candidate = getSectionScene(sec.id, sec.heading, canonicalSlug, idx);
      if (!candidate) return null;
      if (candidate === lastScene && idx > 0) return null;
      if (idx === 0 && candidate === storyConfig.openingScene) return null;
      lastScene = candidate;
      return candidate;
    });
  }, [sectionsToRender, canonicalSlug, storyConfig.openingScene, isFlagshipPlacesGuide]);

  const relatedArticles = (post.relatedSlugs || [])
    .map((relSlug) => ({ slug: relSlug, data: CANONICAL_BLOG_POSTS[relSlug] }))
    .filter((item) => Boolean(item.data));

  const handleShare = async () => {
    const shareUrl = canonicalUrl;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.metaDesc,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const formattedDate = formatEditorialDate(post.updatedDate);

  return (
    <div
      className="relative min-h-screen bg-[#f6f0e4] font-sans text-[#2c2017] pb-36 sm:pb-28 overflow-x-clip"
      id="blog-detail-root"
    >
      {/* 520px IntersectionObserver sentinel for Back-to-Top without scroll event churn */}
      <div
        ref={topSentinelRef}
        aria-hidden="true"
        className="absolute top-[520px] left-0 w-px h-px pointer-events-none"
      />

      {/* Desktop-Only Scroll Reading Progress Hairline */}
      {!isMobile && !prefersReducedMotion && <DesktopScrollProgressBar />}

      {/* 1. Full-Screen Blended Botanical Coorg Opening Hero */}
      <OpeningPortalHero
        post={post}
        storyConfig={storyConfig}
        copied={copied}
        onShare={handleShare}
        formattedDate={formattedDate}
      />

      {/* Main Article Flow (App.tsx already provides the page-level <main> landmark) */}
      <div id="article-start" className="scroll-mt-20 w-full">
        {isFlagshipPlacesGuide ? (
          <>
            {/* 1. Compact Interactive Coorg Route Atlas (Navigation Only) */}
            <CoorgJourneyMap activeSectionId={activeSectionId} />

            {/* 2–11. Immediate Continuous Sequence of All 10 Full-Screen Destination Scenes */}
            <section
              aria-labelledby="coorg-visual-journey-heading"
              className="w-full"
            >
              <h2 id="coorg-visual-journey-heading" className="sr-only">
                Visual Journey Through the Top 10 Places to Visit in Coorg
              </h2>
              {flagshipDestinations.map(({ attraction, regionLabel }, idx) => {
                const numLabel = attraction.number
                  ? String(attraction.number).padStart(2, '0')
                  : String(idx + 1).padStart(2, '0');
                const sceneId = getAttractionScene(attraction.id, attraction.sceneId);
                if (!sceneId) return null;

                return (
                  <article key={attraction.id} id={attraction.id} className="scroll-mt-0 w-full">
                    <SceneTransitionBand
                      scene={sceneId}
                      eyebrow={attraction.sceneSubtitle || regionLabel}
                      heading={attraction.name}
                      subtitle={attraction.tagline}
                      sceneNumber={numLabel}
                      headingAs="h3"
                      facts={{
                        location: attraction.details.location,
                        distance: attraction.details.distance,
                        timingFee: attraction.details.quickTimingFee,
                        openingHours: getAttractionOpeningHours(attraction.details),
                        entryFee: getAttractionEntryFee(attraction.details),
                        directionsUrl: getAttractionDirectionsUrl(attraction),
                        directionsLabel: attraction.name,
                      }}
                      fullScreen
                      seamless
                      priority={false}
                    />
                  </article>
                );
              })}
            </section>

            {/* 12. Dreamy Vacations Stay Recommendation (Immediately After Scene 10) */}
            <DreamyBaseFinale
              flagshipRecommendation
              stayRecommendation={post.stayRecommendation}
              onOpenPhoto={openPhotoBySrc}
            />

            {/* 13. Read More Transition & Trip-Planning Navigation Hub */}
            <section
              id="read-more-travel-guide"
              aria-labelledby="read-more-travel-guide-heading"
              className="w-full bg-[#f6f0e4] pt-10 sm:pt-14 pb-2 sm:pb-4"
            >
              <div className="max-w-5xl mx-auto px-4 sm:px-8">
                <div className="rounded-2xl sm:rounded-[26px] border border-[#cdbda2] bg-[#f1e7d5] px-5 py-7 sm:px-10 sm:py-10 space-y-6 shadow-[0_10px_30px_rgba(35,24,16,0.05)]">
                  <div className="text-center space-y-3">
                    <span className="text-[11px] font-sub font-semibold tracking-[0.22em] uppercase text-[#1f4a33] block">
                      Complete Coorg Travel Guide
                    </span>
                    <h2
                      id="read-more-travel-guide-heading"
                      className="text-2xl sm:text-4xl font-display font-bold text-[#1e140c] tracking-tight leading-[1.12]"
                      style={{ textWrap: 'balance' }}
                    >
                      Read More: Plan Your Coorg Trip
                    </h2>
                    <p className="text-sm sm:text-base text-[#473427] leading-[1.76] max-w-2xl mx-auto">
                      Continue below for the full regional travel guide, side-by-side comparison of
                      all 10 destinations, 1- to 4-day itineraries, seasonal advice, and essential
                      Kushalnagar and Madikeri planning articles.
                    </p>
                    <div className="pt-1">
                      <a
                        href="#complete-coorg-travel-guide"
                        id="btn-read-complete-travel-guide"
                        className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-6 sm:px-8 py-3.5 rounded-xl bg-[#1f4a33] hover:bg-[#163826] text-[#fbf8f1] text-xs sm:text-sm font-sub font-semibold tracking-[0.16em] uppercase transition-colors shadow-sm"
                      >
                        <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Read the Complete Travel Guide</span>
                        <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Crawlable Navigation Hub to Key Coorg Planning Guides & In-Page Sections */}
                  <nav
                    aria-label="Coorg trip planning resources"
                    className="border-t border-[#d8c8ad] pt-5"
                  >
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
                      <li>
                        <a
                          href="#coorg-places-at-a-glance"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Quick Matrix
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>All 10 Places at a Glance</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                      <li>
                        <Link
                          to="/blog/complete-coorg-travel-guide"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Complete Guide
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>Complete Coorg Travel Guide</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/blog/best-time-to-visit-coorg"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Weather &amp; Seasons
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>Best Time to Visit Coorg</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/blog/coorg-travel-tips-first-time-visitors"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Essential Advice
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>Coorg Travel Tips</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/blog/coorg-trip-plan-2-days"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Weekend Plan
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>2-Day Coorg Itinerary</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/blog/3-day-coorg-itinerary"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Extended Route
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>3-Day Coorg Itinerary</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/blog/where-to-stay-in-coorg"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Stay Strategy
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>Where to Stay in Coorg</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/blog/kushalnagar-tourist-places"
                          className="group flex flex-col justify-between h-full rounded-xl border border-[#d6c6ac] bg-[#fbf8f1] hover:border-[#1f4a33] p-3.5 transition-colors"
                        >
                          <span className="text-[10px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33]">
                            Eastern Coorg
                          </span>
                          <span className="mt-1 text-sm font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] flex items-center justify-between gap-2">
                            <span>Kushalnagar Tourist Places</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#1f4a33]" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </section>

            {/* 14. Complete Detailed Reading Section for All 10 Destinations (Fully Crawlable HTML) */}
            <CompleteDestinationGuide
              intro={post.intro}
              destinations={flagshipDestinations}
              onOpenPhoto={openPhotoBySrc}
            />
          </>
        ) : (
          /* Standard Editorial Introduction, TOC & Quick Summary (for all other 41 blog articles) */
          <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-8 sm:pt-14 pb-6 sm:pb-12 space-y-8 sm:space-y-12">
            {/* Short Introduction + Real Destination Photograph */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-4 text-base sm:text-[18px] text-[#3d2e22] font-normal leading-[1.82]">
                {post.intro.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#1f4a33] first-letter:font-semibold'
                        : undefined
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>

              <figure className="lg:col-span-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openPhotoBySrc(post.heroImg)}
                  aria-label={`View full photograph: ${post.heroAlt}`}
                  className="group block aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#d6c6ac] bg-[#efe5d4] relative shadow-[0_12px_34px_rgba(35,24,16,0.08)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4a33]"
                >
                  <ResponsivePlaceImage
                    src={post.heroImg}
                    alt={post.heroAlt}
                    width={1200}
                    height={750}
                    sizes="(max-width: 1023px) 94vw, 480px"
                    className="w-full h-full object-cover sm:group-hover:scale-[1.03] sm:transition-transform sm:duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a130d]/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a130d]/85 sm:bg-[#1a130d]/75 sm:backdrop-blur-xs text-xs text-[#fbf7ee] font-medium">
                    <Maximize2 className="w-3.5 h-3.5 text-[#f0d8a8]" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </button>
                {post.heroCaption && (
                  <figcaption className="text-xs sm:text-sm text-[#6b5542] italic px-1 leading-relaxed">
                    {post.heroCaption}
                  </figcaption>
                )}
              </figure>
            </section>

            {/* Interactive Table of Contents + Clickable Destination Navigation */}
            {(post.tocGroups && post.tocGroups.length > 0) || post.sections.length > 1 ? (
              <nav
                aria-label="Guide table of contents"
                className="bg-[#fbf8f1] border border-[#d5c5ab] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(35,24,16,0.05)]"
              >
              <button
                type="button"
                onClick={() => setTocOpenMobile((prev) => !prev)}
                aria-expanded={tocOpenMobile}
                className="w-full min-h-[48px] flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 text-left md:cursor-default bg-[#f3ebdc] border-b border-[#e3d7c3]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Compass className="w-4 h-4 text-[#1f4a33] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="text-xs font-sub font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#1f4a33] block">
                      {post.tocGroups ? 'Explore This Guide by Destination & Chapter' : 'In This Guide'}
                    </span>
                    <span className="text-xs text-[#6a5440] block mt-0.5 md:hidden">
                      {tocOpenMobile
                        ? 'Tap to fold navigation'
                        : 'Tap to jump directly to any destination'}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#1f4a33] shrink-0 transition-transform duration-200 md:hidden ${
                    tocOpenMobile ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div className={`${tocOpenMobile ? 'block' : 'hidden'} md:block p-4 sm:p-6`}>
                {post.tocGroups && post.tocGroups.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                    {post.tocGroups.map((group) => (
                      <div key={group.sectionId + group.region} className="space-y-2">
                        <a
                          href={`#${group.sectionId}`}
                          onClick={() => setTocOpenMobile(false)}
                          className="block group py-1"
                        >
                          <span className="text-base font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] transition-colors block">
                            {group.region}
                          </span>
                          {group.subtitle && (
                            <span className="text-xs text-[#6e5742] block">{group.subtitle}</span>
                          )}
                        </a>
                        <ul className="space-y-0.5 sm:space-y-1.5 border-t border-[#e5dac6] pt-2">
                          {group.items.map((item) => (
                            <li key={item.id}>
                              <a
                                href={`#${item.id}`}
                                onClick={() => setTocOpenMobile(false)}
                                className={`text-sm transition-colors flex items-center gap-2 min-h-[40px] sm:min-h-0 py-1.5 sm:py-0.5 ${
                                  activeSectionId === item.id
                                    ? 'text-[#1f4a33] font-semibold'
                                    : 'text-[#4b3828] hover:text-[#1f4a33]'
                                }`}
                              >
                                <span className="text-[#9e7741] text-xs shrink-0" aria-hidden="true">
                                  &rarr;
                                </span>
                                <span>{item.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 sm:gap-y-2.5 text-sm">
                    {post.sections.map((sec, idx) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          onClick={() => setTocOpenMobile(false)}
                          className={`transition-colors flex items-center sm:items-start gap-2.5 min-h-[40px] sm:min-h-0 py-1.5 sm:py-0.5 ${
                            activeSectionId === sec.id
                              ? 'text-[#1f4a33] font-semibold'
                              : 'text-[#4a3728] hover:text-[#1f4a33]'
                          }`}
                        >
                          <span className="text-[#8e6a37] font-mono text-xs sm:mt-0.5 shrink-0 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{sec.heading}</span>
                        </a>
                      </li>
                    ))}
                    {post.faqs.length > 0 && (
                      <li>
                        <a
                          href="#article-faqs"
                          onClick={() => setTocOpenMobile(false)}
                          className="text-[#4a3728] hover:text-[#1f4a33] transition-colors flex items-center sm:items-start gap-2.5 min-h-[40px] sm:min-h-0 py-1.5 sm:py-0.5"
                        >
                          <span className="text-[#8e6a37] font-mono text-xs sm:mt-0.5 shrink-0 tabular-nums">
                            {String(post.sections.length + 1).padStart(2, '0')}.
                          </span>
                          <span>Frequently Asked Questions</span>
                        </a>
                      </li>
                    )}
                  </ol>
                )}
              </div>
            </nav>
          ) : null}

          {/* Quick Travel Summary */}
          {quickSummary && (
            <section
              aria-labelledby="quick-travel-summary-heading"
              className="bg-[#f3ebdc] border border-[#d8c9b0] rounded-2xl p-4 sm:p-8 space-y-4 sm:space-y-5"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
                    At a Glance
                  </span>
                  <h2
                    id="quick-travel-summary-heading"
                    className="text-2xl sm:text-3xl font-display font-semibold text-[#231810] tracking-tight"
                  >
                    {quickSummary.heading || 'Planning Your Coorg Trip?'}
                  </h2>
                  {quickSummary.subtitle && (
                    <p className="text-sm sm:text-base text-[#5d4836]">{quickSummary.subtitle}</p>
                  )}
                </div>
                {discoverPoints.length > 0 && (
                  <span className="text-xs font-sub uppercase tracking-[0.16em] text-[#6d5642]">
                    {post.readTime}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {quickSummary.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#fbf8f1] border border-[#dfd2bc] rounded-xl p-4 sm:p-5 space-y-1.5"
                  >
                    <span className="text-[11px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33] block">
                      {item.label}
                    </span>
                    <p className="text-sm sm:text-[15px] text-[#3a2b1f] leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
        )}

        {/* Structured Planning & Editorial Sections (Itineraries, Hidden Corners, Best Time, Tips, Stay) */}
        <div className="w-full space-y-6 sm:space-y-8">
          {sectionsToRender.map((sec, secIdx) => {
            const sceneId = sectionScenes[secIdx];
            const chapterNumber = String(secIdx + 1).padStart(2, '0');
            const hasAfterAttractionContent = Boolean(
              sec.routePlanner ||
                (sec.subsections && sec.subsections.length > 0) ||
                (sec.bullets && sec.bullets.length > 0) ||
                (sec.table && sec.table.rows.length > 0) ||
                sec.callout ||
                sec.image ||
                (sec.links && sec.links.length > 0)
            );

            return (
              <section key={sec.id} id={sec.id} className="scroll-mt-24 w-full">
                {/* Optional Full-Bleed Atmospheric Chapter Scene */}
                {sceneId && (
                  <SceneTransitionBand
                    scene={sceneId}
                    eyebrow={sec.regionLabel}
                    heading={sec.heading}
                    subtitle={sec.sectionBanner?.caption}
                    sceneNumber={chapterNumber}
                  />
                )}

                {/* Chapter Header + Opening Prose + Pull Quote (Centered Reading Band) */}
                {(!sceneId ||
                  sec.sectionBanner ||
                  (sec.paragraphs && sec.paragraphs.length > 0) ||
                  sec.pullQuote) && (
                  <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-5 sm:space-y-6">
                    {!sceneId && (
                      <div className="space-y-2 border-b border-[#d9cbb3] pb-4">
                        {sec.regionLabel && (
                          <span className="text-xs font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
                            {sec.regionLabel}
                          </span>
                        )}
                        <h2
                          className="text-2xl sm:text-3xl lg:text-[38px] font-display font-semibold text-[#231810] tracking-tight leading-[1.12]"
                          style={{ textWrap: 'balance' }}
                        >
                          {sec.heading}
                        </h2>
                      </div>
                    )}

                    {sec.sectionBanner && (
                      <figure className="space-y-2">
                        <button
                          type="button"
                          onClick={() => openPhotoBySrc(sec.sectionBanner!.src)}
                          aria-label={`View full photograph: ${sec.sectionBanner.alt}`}
                          className="group block aspect-[21/9] w-full rounded-2xl overflow-hidden border border-[#d6c6ac] bg-[#efe5d4] relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4a33]"
                        >
                          <img
                            src={sec.sectionBanner.src}
                            alt={sec.sectionBanner.alt}
                            width={1200}
                            height={514}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1a130d]/75 text-[11px] text-[#fbf7ee]">
                            <Maximize2 className="w-3 h-3 text-[#f0d8a8]" aria-hidden="true" />
                            <span>Expand</span>
                          </span>
                        </button>
                        {sec.sectionBanner.caption && !sceneId && (
                          <figcaption className="text-xs text-[#6a5440] italic px-1">
                            {sec.sectionBanner.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    {sec.paragraphs && sec.paragraphs.length > 0 && (
                      <div className="space-y-4 text-base sm:text-[17px] text-[#3d2e22] leading-[1.82] max-w-[70ch]">
                        {sec.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    )}

                    {sec.pullQuote && (
                      <blockquote className="my-3 sm:my-4 py-4 sm:py-6 px-4 sm:px-8 bg-[#f3ebdc] border border-[#d6c6ac] rounded-2xl space-y-2">
                        <p className="font-display italic text-lg sm:text-2xl text-[#231810] font-medium leading-[1.45]">
                          &ldquo;{sec.pullQuote.text}&rdquo;
                        </p>
                        {sec.pullQuote.note && (
                          <footer className="text-xs sm:text-sm text-[#6b5542] font-sans">
                            {sec.pullQuote.note}
                          </footer>
                        )}
                      </blockquote>
                    )}
                  </div>
                )}

                {/* Full-Screen Scroll-Driven Destinations (100vw Edge-to-Edge, Zero Competing Sidebar) */}
                {sec.attractions && sec.attractions.length > 0 && (
                  <div className="w-full">
                    {sec.attractions.map((attraction, idx) => (
                      <DestinationStorySection
                        key={attraction.id}
                        attraction={attraction}
                        index={idx}
                        hasRouteAtlas={canonicalSlug === 'places-to-visit-in-coorg'}
                        onOpenPhoto={openPhotoBySrc}
                      />
                    ))}
                  </div>
                )}

                {/* Section Planning Blocks, Subsections, Tables, Bullets & Links (Centered Reading Container) */}
                {hasAfterAttractionContent && (
                  <div className="max-w-5xl mx-auto px-4 sm:px-8 py-5 sm:py-8 space-y-5 sm:space-y-6">
                    {/* Suggested Geographical Travel Routes & Itinerary */}
                    {sec.routePlanner && (
                      <div className="space-y-4 sm:space-y-5">
                        {sec.routePlanner.intro && (
                          <p className="text-base sm:text-[17px] text-[#3d2e22] leading-[1.8] max-w-[70ch]">
                            {sec.routePlanner.intro}
                          </p>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                          {sec.routePlanner.regions.map((group, gIdx) => (
                            <div
                              key={gIdx}
                              className="bg-[#fbf8f1] border border-[#d6c7ae] rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5 sm:space-y-4 shadow-xs"
                            >
                              <div className="space-y-3">
                                <span className="text-[11px] font-sub font-semibold tracking-[0.18em] uppercase text-[#1f4a33] flex items-center gap-1.5">
                                  <Route className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{group.region}</span>
                                </span>
                                <h3 className="text-xl font-display font-semibold text-[#231810] leading-snug">
                                  {group.title}
                                </h3>

                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1 text-sm sm:text-[15px] text-[#231810] font-medium leading-relaxed bg-[#f4ecdc] border border-[#e3d7c3] rounded-xl p-3">
                                  {group.stops.map((stop, sIdx) => (
                                    <span key={sIdx} className="inline-flex items-center gap-2">
                                      <span>{stop}</span>
                                      {sIdx < group.stops.length - 1 && (
                                        <span className="text-[#1f4a33] font-bold" aria-hidden="true">
                                          &rarr;
                                        </span>
                                      )}
                                    </span>
                                  ))}
                                </div>

                                <p className="text-sm sm:text-[15px] text-[#4a3728] leading-[1.72]">
                                  {group.note}
                                </p>
                              </div>

                              <p className="text-xs font-medium text-[#1f4a33] border-t border-[#e5dac6] pt-3 tabular-nums">
                                {group.distanceNote}
                              </p>
                            </div>
                          ))}
                        </div>

                        <p className="text-xs sm:text-sm text-[#6b5542] italic leading-relaxed">
                          {sec.routePlanner.disclaimer}
                        </p>
                      </div>
                    )}

                    {/* Subsections (Hidden Corners, Itinerary Days, Stay Comparisons) */}
                    {sec.subsections && sec.subsections.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                        {sec.subsections.map((sub, subIdx) => (
                          <div
                            key={subIdx}
                            id={sub.id}
                            className="scroll-mt-28 bg-[#fbf8f1] border border-[#d8cab2] rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-3.5 shadow-xs"
                          >
                            <h3 className="text-xl sm:text-[22px] font-display font-semibold text-[#231810] leading-snug">
                              {sub.heading}
                            </h3>
                            {sub.paragraphs &&
                              sub.paragraphs.map((sp, spIdx) => (
                                <p
                                  key={spIdx}
                                  className="text-[15px] sm:text-base text-[#3d2e22] leading-[1.78]"
                                >
                                  {sp}
                                </p>
                              ))}
                            {sub.bullets && sub.bullets.length > 0 && (
                              <ul className="space-y-2 pt-3 border-t border-[#e5dac6] text-sm sm:text-[15px] text-[#493627] leading-[1.68]">
                                {sub.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-2.5">
                                    <span
                                      className="text-[#1f4a33] font-bold mt-0.5 text-xs shrink-0"
                                      aria-hidden="true"
                                    >
                                      —
                                    </span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Section Bullet List (Travel Tips & Practical Checklists) */}
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-3 sm:space-y-3.5 bg-[#fbf8f1] border border-[#d8cab2] rounded-2xl p-4 sm:p-8 text-[15px] sm:text-base text-[#3d2e22] leading-[1.76]">
                        {sec.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3">
                            <span className="text-[#1f4a33] font-mono text-xs font-semibold mt-1.5 shrink-0 tabular-nums">
                              {String(bIdx + 1).padStart(2, '0')}
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Responsive Table (Desktop Table + Mobile Stacked Cards) */}
                    {sec.table && sec.table.rows.length > 0 && (
                      <div className="space-y-3">
                        {sec.table.caption && (
                          <p className="text-xs font-sub font-semibold uppercase tracking-[0.18em] text-[#1f4a33]">
                            {sec.table.caption}
                          </p>
                        )}

                        <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#d6c6ac] bg-[#fbf8f1]">
                          <table className="w-full text-left border-collapse text-sm">
                            <thead>
                              <tr className="border-b border-[#d6c6ac] bg-[#f1e7d5]">
                                {sec.table.headers.map((header, hIdx) => (
                                  <th
                                    key={hIdx}
                                    scope="col"
                                    className="px-4 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1f4a33] font-semibold"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e5dac6]">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-[#f6efe2] transition-colors">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-4 py-3.5 align-top leading-relaxed tabular-nums ${
                                        cIdx === 0
                                          ? 'font-semibold text-[#231810] whitespace-nowrap'
                                          : 'text-[#433224]'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="md:hidden space-y-3">
                          {sec.table.rows.map((row, rIdx) => (
                            <div
                              key={rIdx}
                              className="bg-[#fbf8f1] border border-[#d6c6ac] rounded-xl p-4 space-y-2.5"
                            >
                              <div className="text-base font-display font-semibold text-[#231810] border-b border-[#e4d8c3] pb-2">
                                {row[0]}
                              </div>
                              <dl className="space-y-2 text-sm">
                                {row.slice(1).map((cell, cIdx) => (
                                  <div key={cIdx} className="space-y-0.5">
                                    <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33]">
                                      {sec.table?.headers[cIdx + 1] || ''}
                                    </dt>
                                    <dd className="text-[#433224] leading-relaxed tabular-nums">
                                      {cell}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Editorial Callout Note */}
                    {sec.callout && (
                      <aside className="bg-[#efe6d4] border border-[#ccb99a] rounded-2xl p-4 sm:p-6 space-y-2">
                        <span className="text-xs font-sub font-semibold uppercase tracking-[0.18em] text-[#8a541d] block">
                          {sec.callout.title}
                        </span>
                        <p className="text-[15px] sm:text-base text-[#3b2c20] leading-[1.76]">
                          {sec.callout.text}
                        </p>
                      </aside>
                    )}

                    {/* Section Real Photograph */}
                    {sec.image && (
                      <figure className="space-y-2 pt-2">
                        <button
                          type="button"
                          onClick={() => openPhotoBySrc(sec.image!.src)}
                          aria-label={`View full photograph: ${sec.image.alt}`}
                          className="group block aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#d6c6ac] bg-[#efe5d4] relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4a33]"
                        >
                          <img
                            src={sec.image.src}
                            alt={sec.image.alt}
                            width={960}
                            height={540}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1a130d]/75 text-[11px] text-[#fbf7ee]">
                            <Maximize2 className="w-3 h-3 text-[#f0d8a8]" aria-hidden="true" />
                            <span>Expand</span>
                          </span>
                        </button>
                        {sec.image.caption && (
                          <figcaption className="text-xs sm:text-sm text-[#6a5440] italic px-1 leading-relaxed">
                            {sec.image.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    {/* Contextual Internal Links */}
                    {sec.links && sec.links.length > 0 && (
                      <div className="pt-3 border-t border-[#dfd2bc] flex flex-wrap gap-x-6 gap-y-2.5">
                        {sec.links.map((lnk) => (
                          <Link
                            key={lnk.to}
                            to={lnk.to}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f4a33] hover:text-[#122e1f] underline underline-offset-4 decoration-[#b7a386] hover:decoration-[#1f4a33] transition-colors py-1"
                          >
                            <span>{lnk.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Kushalnagar Distances & Quick Stay Reference (Outside Cinematic Destination Scenes) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pt-8 sm:pt-10 pb-10 sm:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-[#fbf8f1] border border-[#d8cab2] rounded-2xl p-4 sm:p-6 space-y-3.5 sm:space-y-4 shadow-xs">
              <div className="space-y-1">
                <h2 className="text-xs font-sub uppercase tracking-[0.18em] text-[#1f4a33] font-semibold">
                  Approximate Distances From Kushalnagar
                </h2>
                <p className="text-xs text-[#6e5742]">
                  Driving times vary with weekend traffic and weather.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-[#3d2e22]">
                <li className="flex justify-between gap-3 border-b border-[#ebe0ce] pb-2">
                  <span>Cauvery Nisargadhama</span>
                  <span className="text-[#1f4a33] font-semibold tabular-nums shrink-0">~4 km</span>
                </li>
                <li className="flex justify-between gap-3 border-b border-[#ebe0ce] pb-2">
                  <span>Golden Temple (Bylakuppe)</span>
                  <span className="text-[#1f4a33] font-semibold tabular-nums shrink-0">~6 km</span>
                </li>
                <li className="flex justify-between gap-3 border-b border-[#ebe0ce] pb-2">
                  <span>Harangi Dam &amp; Tree Park</span>
                  <span className="text-[#1f4a33] font-semibold tabular-nums shrink-0">~9 km</span>
                </li>
                <li className="flex justify-between gap-3 border-b border-[#ebe0ce] pb-2">
                  <span>Dubare Elephant Camp</span>
                  <span className="text-[#1f4a33] font-semibold tabular-nums shrink-0">~14 km</span>
                </li>
                <li className="flex justify-between gap-3 border-b border-[#ebe0ce] pb-2">
                  <span>Chiklihole Reservoir</span>
                  <span className="text-[#1f4a33] font-semibold tabular-nums shrink-0">~15 km</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Madikeri Town &amp; Omkareshwara Temple</span>
                  <span className="text-[#1f4a33] font-semibold tabular-nums shrink-0">~31 km</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#fbf8f1] border border-[#cdbda2] rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-3">
                <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
                  Planning Tools &amp; Direct Desk
                </span>
                <h2 className="text-2xl font-display font-semibold text-[#231810] leading-tight">
                  Dreamy Vacations, Kushalnagar
                </h2>
                <p className="text-sm text-[#4a3728] leading-[1.72]">
                  Quiet village accommodation in Chikkathur near Kushalnagar—convenient for
                  Bylakuppe’s Golden Temple, Nisargadhama, Dubare, and scenic day drives west to
                  Madikeri.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                  <Link
                    to="/trip-planner"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#1f4a33] hover:bg-[#173927] text-[#fbf8f1] text-xs font-sub font-semibold tracking-[0.14em] uppercase transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Open Trip Planner</span>
                  </Link>
                  <Link
                    to="/rooms"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#cbb99d] bg-[#f4ecdc] hover:border-[#1f4a33] text-xs font-sub font-semibold tracking-[0.14em] uppercase text-[#2c2017] hover:text-[#1f4a33] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>All Rooms</span>
                  </Link>
                </div>

                <div className="border-t border-[#e5dac6] pt-3 text-xs text-[#644f3d] flex flex-wrap items-center justify-between gap-2 tabular-nums">
                  <span>
                    Phone / WhatsApp:{' '}
                    <a
                      href="tel:+919902960484"
                      className="text-[#1f4a33] font-semibold hover:underline"
                    >
                      +91 99029 60484
                    </a>
                  </span>
                  <span>Check-in 12:00 PM · Check-out 11:00 AM</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Bleed Dreamy Vacations Accommodation Section (For Non-Flagship Articles) */}
        {!isFlagshipPlacesGuide && (
          <DreamyBaseFinale
            stayRecommendation={post.stayRecommendation}
            onOpenPhoto={openPhotoBySrc}
          />
        )}

        {/* Conclusion, Expandable FAQs, Related Guides & Final CTA */}
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-10 sm:pt-14 space-y-10 sm:space-y-12">
          {/* Conclusion */}
          <section className="border-t border-[#d9cbb3] pt-7 sm:pt-8 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#231810]">
              Before You Go
            </h2>
            <p className="text-base sm:text-[17px] text-[#3d2e22] leading-[1.82] max-w-[70ch]">
              {post.conclusion}
            </p>
          </section>

          {/* Expandable Frequently Asked Questions (All HTML Crawlable via Native <details>) */}
          {post.faqs && post.faqs.length > 0 && (
            <section
              id="article-faqs"
              className="scroll-mt-28 border-t border-[#d9cbb3] pt-8 sm:pt-10 space-y-5 sm:space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
                  Traveller Questions
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#231810] tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-3">
                {post.faqs.map((f, i) => (
                  <details
                    key={i}
                    open={i === 0}
                    className="group bg-[#fbf8f1] border border-[#d8cab2] rounded-xl overflow-hidden"
                  >
                    <summary className="list-none flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 min-h-[48px] cursor-pointer select-none hover:bg-[#f4ecdc] transition-colors">
                      <h3 className="text-base sm:text-lg font-display font-semibold text-[#231810] leading-snug">
                        {f.q}
                      </h3>
                      <ChevronDown
                        className="w-4 h-4 text-[#1f4a33] shrink-0 transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-1 border-t border-[#eae0ce]">
                      <p className="text-sm sm:text-base text-[#463426] leading-[1.78] max-w-[70ch] pt-3">
                        {f.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Related Travel Guide Cards (Strictly Final Section Before Footer on Flagship Guide) */}
          {relatedArticles.length > 0 && (
            <section
              aria-labelledby="related-travel-guides-heading"
              className="border-t border-[#d9cbb3] pt-10 space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
                  Continue Exploring Coorg
                </span>
                <h2
                  id="related-travel-guides-heading"
                  className="text-2xl sm:text-3xl font-display font-semibold text-[#231810]"
                >
                  Related Travel Guides
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="group bg-[#fbf8f1] border border-[#d8cab2] hover:border-[#1f4a33] rounded-2xl overflow-hidden flex flex-col justify-between transition-all shadow-xs"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#efe5d4] relative">
                      <ResponsivePlaceImage
                        src={rel.data.heroImg}
                        alt={rel.data.heroAlt}
                        width={480}
                        height={270}
                        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 310px"
                        className="w-full h-full object-cover sm:group-hover:scale-105 sm:transition-transform sm:duration-500"
                      />
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                      <div className="space-y-2">
                        <span className="text-xs text-[#6d5642] block">
                          {rel.data.category} · {rel.data.readTime}
                        </span>
                        <h3 className="text-lg sm:text-xl font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] transition-colors leading-snug">
                          {rel.data.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#574231] leading-relaxed line-clamp-2">
                          {rel.data.metaDesc}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1f4a33] pt-1">
                        <span>Read article</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Final Booking Call to Action (Non-Flagship Guides Only — Flagship Ends Cleanly With Related Blogs) */}
          {!isFlagshipPlacesGuide && (
            <section className="rounded-2xl bg-[#183827] text-[#fbf8f1] p-5 sm:p-9 space-y-4 shadow-[0_14px_38px_rgba(24,56,39,0.22)]">
              <div className="flex items-center gap-2 text-[11px] font-sub font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#ebd29a]">
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Ready to Plan Your Coorg Stay?</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-white leading-snug">
                Reserve Your Quiet Base Near Kushalnagar
              </h2>
              <p className="text-sm sm:text-base text-[#e6dfd1] leading-[1.76] max-w-[62ch]">
                Have dates in mind for your family, couple, or group trip? Reach out directly on
                WhatsApp or phone for current room availability at Dreamy Vacations in Chikkathur
                Village.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 sm:px-6 py-3 rounded-lg bg-[#e2c27e] hover:bg-[#edd297] text-[#1f160e] text-xs sm:text-sm font-sub font-semibold tracking-[0.14em] uppercase transition-colors"
                  id="btn-final-cta-book"
                >
                  <span>Book or Enquire via WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-3 rounded-lg border border-white/25 hover:border-[#e2c27e] text-xs sm:text-sm text-[#fbf8f1] transition-colors"
                >
                  <span>Open Enquiry Form</span>
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Back-to-Top Control (Compact 40x40 on blog mobile matching Call/Book height; never collides with bottom-right buttons) */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed left-3 sm:left-6 z-30 min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-full bg-[#fbf8f1]/[0.96] sm:bg-[#fbf8f1]/95 sm:backdrop-blur-md hover:bg-[#1f4a33] text-[#231810] hover:text-[#fbf8f1] border border-[#c9b79a] shadow-[0_4px_12px_rgba(35,24,16,0.16)] sm:shadow-[0_6px_20px_rgba(35,24,16,0.18)] inline-flex items-center justify-center gap-1.5 text-[11px] font-sub font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
            style={{ bottom: 'max(0.65rem, env(safe-area-inset-bottom))' }}
            id="btn-blog-back-to-top"
          >
            <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Top</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full-Screen Accessible Photograph Lightbox */}
      <PhotoLightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
