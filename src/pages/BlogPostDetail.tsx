import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  MapPin,
  Compass,
  BookOpen,
  Maximize2,
  Route,
  Navigation,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import {
  CANONICAL_BLOG_METADATA,
  MIGRATED_TRAVEL_GUIDE_METADATA,
  resolveCanonicalBlogSlug,
  resolveGuideCardMeta,
  type CanonicalGuideMetaEntry,
} from '../blog/blogMetadata';
import { getCachedBlogPost, loadBlogPostByRoute } from '../blog/loadBlogPost';
import type { BlogPost } from '../blog/types';
import { getProductionOrigin } from '../components/SEOManager';
import CoorgEditorialHero from '../blog/storytelling/CoorgEditorialHero';
import CoorgDestinationShowcase, {
  type GuideDestinationEntry,
} from '../blog/storytelling/CoorgDestinationShowcase';
import DreamyBaseFinale, { DREAMY_FINALE_PHOTOS } from '../blog/storytelling/DreamyBaseFinale';
import PhotoLightbox, { type LightboxImageItem } from '../blog/storytelling/PhotoLightbox';
import Coorg2DaySummaryBlock from '../components/Coorg2DaySummaryBlock';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import { renderInlineLinksReact } from '../blog/inlineLinks';
import { BLOG_HERO_SIZES, getResponsiveImageSpec } from '../lib/responsiveImages';
import NotFound from './NotFound';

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

function getPhotoFocalPosition(src: string): string {
  if (src === '/images/places/gold.jpeg') return 'object-[50%_26%]';
  if (src === '/images/places/omkar.png') return 'object-[50%_24%]';
  if (src === '/images/places/tala.png') return 'object-[50%_32%]';
  if (src === '/images/rooms/df1/df1.jpeg') return 'object-[50%_58%]';
  if (src === '/images/gallery/unnamed%20(3).webp') return 'object-[50%_62%]';
  return 'object-center';
}

function getGoogleMapsDirectionsUrl(mapsQuery: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;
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
  const spec = getResponsiveImageSpec(src, {
    sizes,
    minWidth: 480,
    maxWidth: 960,
    fallbackWidth: width,
    fallbackHeight: height,
  });
  const focalPos = getPhotoFocalPosition(src);
  const imgEl = (
    <img
      src={spec.fallbackSrc}
      alt={alt}
      width={spec.width}
      height={spec.height}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={`${className} ${focalPos}`}
    />
  );

  if (!spec.webpSrcSet) return imgEl;
  return (
    <picture className="block w-full h-full">
      <source type="image/webp" srcSet={spec.webpSrcSet} sizes={spec.sizes} />
      {imgEl}
    </picture>
  );
}

/**
 * Unified Dreamy Vacations + Coorg natural green-and-cream theme tokens
 * matching the flagship reference design (/blog/places-to-visit-in-coorg).
 */
const EDITORIAL_THEME = {
  pageBg: 'bg-[#F7F5EE] text-[#1D231F]',
  card: 'bg-[#FCFBF7] border border-[#D3DDD0]',
  cardAccentBorder: 'bg-[#FCFBF7] border border-[#C8D4C5]',
  softFill: 'bg-[#EEF2EC] border border-[#D8E1D5]',
  calloutFill: 'bg-[#E6ECE4] border border-[#C8D4C5]',
  borderStrong: 'border-[#D3DDD0]',
  borderSoft: 'border-[#DFE6DC]',
  eyebrow: 'text-[#2E4A36]',
  accent: 'text-[#1A3C2B]',
  heading: 'text-[#1D231F]',
  body: 'text-[#353E38]',
  muted: 'text-[#5A655D]',
  tableHeadRow: 'border-b border-[#C8D4C5] bg-[#EEF2EC]',
  tableBodyDivide: 'divide-y divide-[#DFE6DC]',
  tableRowHover: 'hover:bg-[#F3F6F1]',
  imgBg: 'bg-[#E8EEE6]',
  linkStyle:
    'text-[#1A3C2B] hover:text-[#132E21] underline underline-offset-4 decoration-[#A7B8A4] hover:decoration-[#1A3C2B]',
  primaryBtn: 'bg-[#1A3C2B] hover:bg-[#132E21] text-[#FAF8F3]',
  secondaryBtn:
    'border border-[#C8D4C5] bg-[#EEF2EC] hover:border-[#1A3C2B] text-[#1D231F] hover:text-[#1A3C2B]',
  faqSummaryHover: 'hover:bg-[#EEF2EC]',
  cardHoverBorder: 'hover:border-[#1A3C2B]',
} as const;

interface BlogPostDetailProps {
  travelGuideSlug?: string;
}

export default function BlogPostDetail({ travelGuideSlug }: BlogPostDetailProps = {}) {
  const { slug } = useParams<{ slug: string }>();

  const isMigratedTravelGuide = Boolean(
    travelGuideSlug && MIGRATED_TRAVEL_GUIDE_METADATA[travelGuideSlug]
  );
  const hasValidCanonicalBlog = Boolean(slug && CANONICAL_BLOG_METADATA[slug]);

  if (!isMigratedTravelGuide && !hasValidCanonicalBlog) {
    return <NotFound />;
  }

  return (
    <BlogPostDetailContent
      travelGuideSlug={isMigratedTravelGuide ? travelGuideSlug : undefined}
      slug={slug}
    />
  );
}

function BlogPostDetailContent({
  travelGuideSlug,
  slug,
}: {
  travelGuideSlug?: string;
  slug?: string;
}) {
  const { pathname } = useLocation();
  const whatsappEnquiryUrl = getWhatsAppEnquiryUrl(pathname);
  const topSentinelRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const isMigratedTravelGuide = Boolean(
    travelGuideSlug && MIGRATED_TRAVEL_GUIDE_METADATA[travelGuideSlug]
  );
  const routePrefix: '/blog' | '/travel-guide' = isMigratedTravelGuide ? '/travel-guide' : '/blog';
  const resolvedCanonicalSlug = isMigratedTravelGuide
    ? (travelGuideSlug as string)
    : resolveCanonicalBlogSlug(slug);
  const meta = isMigratedTravelGuide
    ? MIGRATED_TRAVEL_GUIDE_METADATA[travelGuideSlug as string]
    : CANONICAL_BLOG_METADATA[slug as string];

  const [loadedPost, setLoadedPost] = useState<BlogPost | null>(() =>
    getCachedBlogPost(routePrefix, resolvedCanonicalSlug)
  );

  useEffect(() => {
    let cancelled = false;
    const cached = getCachedBlogPost(routePrefix, resolvedCanonicalSlug);
    if (cached) {
      setLoadedPost(cached);
      return;
    }
    setLoadedPost(null);
    loadBlogPostByRoute(routePrefix, resolvedCanonicalSlug)
      .then((article) => {
        if (!cancelled) {
          setLoadedPost(article);
        }
      })
      .catch((err) => {
        console.error('Failed to load blog article module:', err);
      });
    return () => {
      cancelled = true;
    };
  }, [routePrefix, resolvedCanonicalSlug]);

  const post = loadedPost;
  const canonicalSlug = meta.canonicalSlug || resolvedCanonicalSlug;
  const isFlagshipPlacesGuide = !isMigratedTravelGuide && canonicalSlug === 'places-to-visit-in-coorg';
  const origin = getProductionOrigin();
  const canonicalPath = isMigratedTravelGuide
    ? meta.canonicalPath || `/travel-guide/${canonicalSlug}`
    : `/blog/${canonicalSlug}`;
  const canonicalUrl = `${origin}${canonicalPath}`;
  const activeRouteKey = travelGuideSlug || slug || canonicalSlug;
  const t = EDITORIAL_THEME;

  // Extract all 10 ordered destination entries for the flagship places guide
  const flagshipDestinations = useMemo<GuideDestinationEntry[]>(() => {
    if (!isFlagshipPlacesGuide || !post) return [];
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
  }, [isFlagshipPlacesGuide, post]);

  const flagshipRouteSection = useMemo(() => {
    if (!isFlagshipPlacesGuide || !post) return null;
    return post.sections.find((sec) => sec.id === 'geographical-travel-planner') || null;
  }, [isFlagshipPlacesGuide, post]);

  const sectionsToRender = useMemo(() => {
    if (isFlagshipPlacesGuide || !post) return [];
    return post.sections;
  }, [isFlagshipPlacesGuide, post]);

  const discoverPoints = post ? getDerivedDiscoverPoints(post) : [];
  const quickSummary = post && !post.visitorInfo ? getDerivedQuickSummary(post) : null;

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
  }, [activeRouteKey]);

  // Reset scroll and UI state on article navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTocOpenMobile(false);
    setLightboxIndex(null);
    setActiveSectionId(post?.sections[0]?.id || '');
  }, [activeRouteKey, post?.sections]);

  // Track active section via IntersectionObserver for TOC highlight
  useEffect(() => {
    if (isFlagshipPlacesGuide || !post) return;
    const ids = [
      ...post.sections.flatMap((s) => [s.id, ...(s.attractions?.map((a) => a.id) || [])]),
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
  }, [post, isFlagshipPlacesGuide]);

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
      src: meta.heroImg,
      alt: meta.heroAlt,
      caption: meta.heroCaption || meta.heroAlt,
      label: meta.category,
    });

    if (post) {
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
    }

    DREAMY_FINALE_PHOTOS.forEach((photo) => pushUnique(photo));
    return list;
  }, [meta, post]);

  const openPhotoBySrc = useCallback(
    (src: string) => {
      const idx = lightboxImages.findIndex((item) => item.src === src);
      if (idx >= 0) setLightboxIndex(idx);
    },
    [lightboxImages]
  );

  const relatedArticles = useMemo(() => {
    if (!post) return [];
    const seenPaths = new Set<string>([canonicalPath]);
    const list: CanonicalGuideMetaEntry[] = [];
    for (const relSlug of post.relatedSlugs || []) {
      const resolved = resolveGuideCardMeta(relSlug);
      if (resolved && !seenPaths.has(resolved.path)) {
        seenPaths.add(resolved.path);
        list.push(resolved);
      }
    }
    return list;
  }, [post, canonicalPath]);

  const handleShare = async () => {
    const shareUrl = canonicalUrl;
    if (navigator.share) {
      try {
        await navigator.share({
          title: meta.title,
          text: meta.metaDesc,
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

  const formattedDate = formatEditorialDate(meta.updatedDate);

  return (
    <div
      className={`relative min-h-screen ${t.pageBg} font-sans pb-32 sm:pb-24 overflow-x-clip`}
      id="blog-detail-root"
    >
      {/* 520px IntersectionObserver sentinel for Back-to-Top without scroll event churn */}
      <div
        ref={topSentinelRef}
        aria-hidden="true"
        className="absolute top-[520px] left-0 w-px h-px pointer-events-none"
      />

      {/* 1. Clean Photographic Editorial Hero (Consistent Across All Canonical Guides) */}
      <CoorgEditorialHero
        post={post || meta}
        copied={copied}
        onShare={handleShare}
        formattedDate={formattedDate}
        eyebrow={
          isFlagshipPlacesGuide
            ? 'Dreamy Vacations Travel Guide · Eastern & Western Coorg'
            : `Dreamy Vacations Travel Guide · ${meta.category}`
        }
        ctaLabel={isFlagshipPlacesGuide ? 'Explore the 10 Places' : 'Read Travel Guide'}
        parentCrumb={{ label: meta.category, to: '/blog', state: { category: meta.category } }}
      />

      {/* Main Article Flow */}
      <div id="article-start" className="scroll-mt-20 w-full">
        {!post ? (
          <div className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6" aria-busy="true" aria-label="Loading travel guide">
            <div className="h-5 w-48 rounded bg-[#E6ECE4] animate-pulse" />
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-[#E6ECE4] animate-pulse" />
              <div className="h-4 w-11/12 rounded bg-[#E6ECE4] animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-[#E6ECE4] animate-pulse" />
            </div>
            <div className="h-40 w-full rounded-2xl bg-[#EEF2EC] border border-[#D3DDD0] animate-pulse" />
          </div>
        ) : (
          <>
            {isFlagshipPlacesGuide ? (
              <>
            {/* 2. Intro + Compact 5-Column Comparison Table + Top 10 Places */}
            <CoorgDestinationShowcase
              intro={post.intro}
              destinations={flagshipDestinations}
              sources={post.sources}
              onOpenPhoto={openPhotoBySrc}
            />

            {/* 3. Geographical Route Planning & Realistic Day Clusters */}
            {flagshipRouteSection && flagshipRouteSection.routePlanner && (
              <section
                id={flagshipRouteSection.id}
                aria-labelledby="flagship-route-planner-heading"
                className="scroll-mt-24 max-w-5xl mx-auto px-4 sm:px-8 pb-8 sm:pb-12 space-y-5 sm:space-y-6"
              >
                <div className={`space-y-1.5 border-b ${t.borderStrong} pb-4`}>
                  {flagshipRouteSection.regionLabel && (
                    <span className={`text-xs font-medium tracking-[0.06em] uppercase ${t.eyebrow} block`}>
                      {flagshipRouteSection.regionLabel}
                    </span>
                  )}
                  <h2
                    id="flagship-route-planner-heading"
                    className={`text-2xl sm:text-3xl font-display font-semibold ${t.heading} tracking-tight leading-snug`}
                  >
                    {flagshipRouteSection.heading}
                  </h2>
                </div>

                {flagshipRouteSection.paragraphs && flagshipRouteSection.paragraphs.length > 0 && (
                  <div className={`space-y-4 text-[15.5px] sm:text-[17px] ${t.body} leading-[1.78] max-w-[74ch]`}>
                    {flagshipRouteSection.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {flagshipRouteSection.routePlanner.regions.map((group, gIdx) => (
                    <div
                      key={gIdx}
                      className={`${t.card} rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5`}
                    >
                      <div className="space-y-3">
                        <span className={`text-xs font-medium ${t.eyebrow} flex items-center gap-1.5`}>
                          <Route className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{group.region}</span>
                        </span>
                        <h3 className={`text-lg sm:text-xl font-display font-semibold ${t.heading} leading-snug`}>
                          {group.title}
                        </h3>

                        <ul className={`space-y-1.5 text-sm ${t.heading} font-medium leading-relaxed ${t.softFill} rounded-xl p-3.5`}>
                          {group.stops.map((stop, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2">
                              <span className={`${t.accent} font-mono text-xs mt-0.5 shrink-0`}>
                                {String(sIdx + 1).padStart(2, '0')}.
                              </span>
                              <span>{stop}</span>
                            </li>
                          ))}
                        </ul>

                        <p className={`text-sm sm:text-[14.5px] ${t.body} leading-[1.72]`}>
                          {group.note}
                        </p>
                      </div>

                      <p className={`text-xs font-medium ${t.accent} border-t ${t.borderSoft} pt-3 tabular-nums`}>
                        {group.distanceNote}
                      </p>
                    </div>
                  ))}
                </div>

                <p className={`text-xs sm:text-sm ${t.muted} italic leading-relaxed`}>
                  {flagshipRouteSection.routePlanner.disclaimer}
                </p>

                {flagshipRouteSection.links && flagshipRouteSection.links.length > 0 && (
                  <div className={`pt-3 border-t ${t.borderStrong} flex flex-wrap gap-x-6 gap-y-2`}>
                    {flagshipRouteSection.links.map((lnk) => (
                      <Link
                        key={lnk.to}
                        to={lnk.to}
                        className={`inline-flex items-center gap-1.5 text-sm font-medium ${t.linkStyle} transition-colors py-1`}
                      >
                        <span>{lnk.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 4. Dreamy Vacations Accommodation Section */}
            <DreamyBaseFinale
              flagshipRecommendation
              stayRecommendation={post.stayRecommendation}
              onOpenPhoto={openPhotoBySrc}
            />
          </>
        ) : (
          /* Clean Mobile-First Editorial Introduction, Visitor Info Panel, TOC & Quick Summary */
          <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-7 sm:pt-12 pb-4 sm:pb-8 space-y-7 sm:space-y-10">
            {/* Compact Visitor Information Panel + Prominent Google Maps Get Directions */}
            {post.visitorInfo && (
              <section
                aria-labelledby="visitor-information-heading"
                className={`${t.cardAccentBorder} rounded-2xl overflow-hidden`}
                id="visitor-information"
              >
                <div className="bg-[#EEF2EC] border-b border-[#D3DDD0] px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
                  <div className="space-y-0.5 min-w-0">
                    <span className={`text-xs font-medium tracking-[0.06em] uppercase ${t.eyebrow} block`}>
                      Quick Visitor Information
                    </span>
                    <h2
                      id="visitor-information-heading"
                      className={`text-xl sm:text-2xl font-display font-semibold ${t.heading} leading-snug`}
                    >
                      {post.visitorInfo.heading}
                    </h2>
                    {post.visitorInfo.subtitle && (
                      <p className={`text-xs sm:text-sm ${t.muted} leading-relaxed`}>
                        {post.visitorInfo.subtitle}
                      </p>
                    )}
                  </div>

                  {post.visitorInfo.directions && (
                    <a
                      href={getGoogleMapsDirectionsUrl(post.visitorInfo.directions.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full sm:w-auto min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl ${t.primaryBtn} text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors shrink-0 whitespace-nowrap`}
                      id="btn-article-get-directions"
                    >
                      <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{post.visitorInfo.directions.label}</span>
                    </a>
                  )}
                </div>

                <div className="p-4 sm:p-6 space-y-4">
                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {post.visitorInfo.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#F7F5EE] border border-[#DFE6DC] px-3.5 py-3 space-y-1"
                      >
                        <dt className={`text-xs font-medium ${t.eyebrow}`}>
                          {item.label}
                        </dt>
                        <dd className={`text-sm font-medium ${t.heading} leading-snug tabular-nums`}>
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {post.visitorInfo.note && (
                    <p className={`text-xs sm:text-[13.5px] ${t.body} leading-relaxed bg-[#EEF2EC]/70 border border-[#D8E1D5] rounded-xl px-3.5 py-2.5`}>
                      {post.visitorInfo.note}
                    </p>
                  )}

                  {post.sources && post.sources.length > 0 && (
                    <div className="pt-2 border-t border-[#DFE6DC] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                      <span className={`font-semibold ${t.eyebrow}`}>Reference Sources:</span>
                      {post.sources.map((src) => (
                        <a
                          key={src.url + src.label}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 ${t.linkStyle}`}
                        >
                          <span>{src.label}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                      <span className={`${t.muted} text-[11.5px]`}>
                        (Timings and local fees can change seasonally—confirm locally before visiting.)
                      </span>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Introduction + Real Destination Photograph */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
              <div className={`lg:col-span-6 space-y-4 text-[15.5px] sm:text-[17px] ${t.body} leading-[1.78]`}>
                {post.intro.map((para, idx) => (
                  <p key={idx}>{renderInlineLinksReact(para)}</p>
                ))}
              </div>

              <figure className="lg:col-span-6 space-y-2">
                <button
                  type="button"
                  onClick={() => openPhotoBySrc(post.heroImg)}
                  aria-label={`View full photograph: ${post.heroAlt}`}
                  className={`group block aspect-[16/9] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden border ${t.borderStrong} ${t.imgBg} relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3C2B]`}
                >
                  <ResponsivePlaceImage
                    src={post.heroImg}
                    alt={post.heroAlt}
                    width={1200}
                    height={750}
                    sizes={BLOG_HERO_SIZES}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#122219]/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#162B20]/85 text-[11px] font-medium text-[#FAF8F3] transition-colors group-hover:bg-[#1A3C2B]">
                    <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </button>
                {post.heroCaption && (
                  <figcaption className={`text-xs sm:text-sm ${t.muted} italic px-0.5 leading-relaxed`}>
                    {post.heroCaption}
                  </figcaption>
                )}
              </figure>
            </section>

            {/* 2-Day Coorg Summary & Downloadable PDF (Only on /blog/coorg-trip-plan-2-days) */}
            {canonicalSlug === 'coorg-trip-plan-2-days' && <Coorg2DaySummaryBlock />}

            {/* Interactive Table of Contents (Rendered only for guides with 4+ sections or grouped TOC) */}
            {(post.tocGroups && post.tocGroups.length > 0) || post.sections.length >= 4 ? (
              <nav
                aria-label="Guide table of contents"
                className={`${t.card} rounded-2xl overflow-hidden`}
              >
                <button
                  type="button"
                  onClick={() => setTocOpenMobile((prev) => !prev)}
                  aria-expanded={tocOpenMobile}
                  className={`w-full min-h-[48px] flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 text-left md:cursor-default ${t.softFill} border-0 border-b ${t.borderSoft}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Compass className={`w-4 h-4 ${t.accent} shrink-0`} aria-hidden="true" />
                    <div className="min-w-0">
                      <span className={`text-xs font-medium tracking-[0.06em] uppercase ${t.eyebrow} block`}>
                        {post.tocGroups ? 'Explore This Guide by Destination & Chapter' : 'In This Guide'}
                      </span>
                      <span className={`text-xs ${t.muted} block mt-0.5 md:hidden`}>
                        {tocOpenMobile ? 'Tap to hide sections' : 'Tap to jump to any section'}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 ${t.accent} shrink-0 transition-transform duration-200 md:hidden ${
                      tocOpenMobile ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div className={`${tocOpenMobile ? 'block' : 'hidden'} md:block p-4 sm:p-6`}>
                  {post.tocGroups && post.tocGroups.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                      {post.tocGroups.map((group) => (
                        <div key={group.sectionId + group.region} className="space-y-2 min-w-0">
                          <a
                            href={`#${group.sectionId}`}
                            onClick={() => setTocOpenMobile(false)}
                            className="block group py-1"
                          >
                            <span className={`text-base font-display font-semibold ${t.heading} group-hover:text-[#1A3C2B] transition-colors block`}>
                              {group.region}
                            </span>
                            {group.subtitle && (
                              <span className={`text-xs ${t.muted} block`}>{group.subtitle}</span>
                            )}
                          </a>
                          <ul className={`space-y-0.5 sm:space-y-1.5 border-t ${t.borderSoft} pt-2`}>
                            {group.items.map((item) => (
                              <li key={item.id}>
                                <a
                                  href={`#${item.id}`}
                                  onClick={() => setTocOpenMobile(false)}
                                  className={`text-sm transition-colors flex items-center gap-2 min-h-[40px] sm:min-h-0 py-1.5 sm:py-0.5 ${
                                    activeSectionId === item.id
                                      ? `${t.accent} font-semibold`
                                      : `${t.body} hover:text-[#1A3C2B]`
                                  }`}
                                >
                                  <span className="text-[#5A7260] text-xs shrink-0" aria-hidden="true">
                                    &rarr;
                                  </span>
                                  <span className="break-words">{item.label}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1 sm:gap-y-2.5 text-sm">
                      {post.sections.map((sec, idx) => (
                        <li key={sec.id} className="min-w-0">
                          <a
                            href={`#${sec.id}`}
                            onClick={() => setTocOpenMobile(false)}
                            className={`transition-colors flex items-start gap-2.5 min-h-[40px] sm:min-h-0 py-2 sm:py-0.5 ${
                              activeSectionId === sec.id
                                ? `${t.accent} font-semibold`
                                : `${t.body} hover:text-[#1A3C2B]`
                            }`}
                          >
                            <span className={`${t.eyebrow} font-mono text-xs mt-0.5 shrink-0 tabular-nums`}>
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span className="break-words leading-snug">{sec.heading}</span>
                          </a>
                        </li>
                      ))}
                      {post.faqs.length > 0 && (
                        <li className="min-w-0">
                          <a
                            href="#article-faqs"
                            onClick={() => setTocOpenMobile(false)}
                            className={`${t.body} hover:text-[#1A3C2B] transition-colors flex items-start gap-2.5 min-h-[40px] sm:min-h-0 py-2 sm:py-0.5`}
                          >
                            <span className={`${t.eyebrow} font-mono text-xs mt-0.5 shrink-0 tabular-nums`}>
                              {String(post.sections.length + 1).padStart(2, '0')}.
                            </span>
                            <span className="leading-snug">Frequently Asked Questions</span>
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
                className={`${t.softFill} rounded-2xl p-4 sm:p-7 space-y-4 sm:space-y-5`}
              >
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div className="space-y-1">
                    <span className={`text-xs font-medium tracking-[0.06em] ${t.eyebrow} block`}>
                      At a Glance
                    </span>
                    <h2
                      id="quick-travel-summary-heading"
                      className={`text-2xl sm:text-3xl font-display font-semibold ${t.heading} tracking-tight leading-snug`}
                    >
                      {quickSummary.heading || 'Planning Your Coorg Trip?'}
                    </h2>
                    {quickSummary.subtitle && (
                      <p className={`text-sm sm:text-base ${t.muted}`}>{quickSummary.subtitle}</p>
                    )}
                  </div>
                  {discoverPoints.length > 0 && (
                    <span className={`text-xs font-medium ${t.muted}`}>
                      {post.readTime}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                  {quickSummary.items.map((item, idx) => (
                    <div
                      key={idx}
                      className={`${t.card} rounded-xl p-4 space-y-1`}
                    >
                      <span className={`text-xs font-medium ${t.eyebrow} block`}>
                        {item.label}
                      </span>
                      <p className={`text-sm ${t.body} leading-relaxed`}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                {!post.visitorInfo && post.sources && post.sources.length > 0 && (
                  <div className="pt-3 border-t border-[#D8E1D5] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                    <span className={`font-semibold ${t.eyebrow}`}>Reference Sources:</span>
                    {post.sources.map((src) => (
                      <a
                        key={src.url + src.label}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 ${t.linkStyle}`}
                      >
                        <span>{src.label}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* Structured Editorial Sections (All Non-Flagship Articles — Zero AI Scene Bands) */}
        {sectionsToRender.length > 0 && (
          <div className="w-full space-y-4 sm:space-y-6">
            {sectionsToRender.map((sec) => {
              const hasAfterContent = Boolean(
                sec.routePlanner ||
                  (sec.subsections && sec.subsections.length > 0) ||
                  (sec.bullets && sec.bullets.length > 0) ||
                  (sec.table && sec.table.rows.length > 0) ||
                  sec.callout ||
                  sec.image ||
                  sec.directions ||
                  (sec.links && sec.links.length > 0)
              );

              return (
                <section key={sec.id} id={sec.id} className="scroll-mt-24 w-full">
                  {/* Section Heading, Banner Photo, Prose & Pull Quote */}
                  <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-2 space-y-4 sm:space-y-5">
                    <div className={`space-y-1.5 border-b ${t.borderStrong} pb-3.5`}>
                      {sec.regionLabel && (
                        <span className={`text-xs font-medium tracking-[0.06em] ${t.eyebrow} block`}>
                          {sec.regionLabel}
                        </span>
                      )}
                      <h2
                        className={`text-2xl sm:text-3xl font-display font-semibold ${t.heading} tracking-tight leading-[1.18] break-words`}
                        style={{ textWrap: 'balance' }}
                      >
                        {sec.heading}
                      </h2>
                    </div>

                    {sec.sectionBanner && (
                      <figure className="space-y-2">
                        <button
                          type="button"
                          onClick={() => openPhotoBySrc(sec.sectionBanner!.src)}
                          aria-label={`View full photograph: ${sec.sectionBanner.alt}`}
                          className={`group block aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden border ${t.borderStrong} ${t.imgBg} relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3C2B]`}
                        >
                          <ResponsivePlaceImage
                            src={sec.sectionBanner.src}
                            alt={sec.sectionBanner.alt}
                            width={1200}
                            height={514}
                            sizes="(max-width: 767px) 92vw, 960px"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#162B20]/85 text-[11px] font-medium text-[#FAF8F3]">
                            <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>View Photo</span>
                          </span>
                        </button>
                        {sec.sectionBanner.caption && (
                          <figcaption className={`text-xs sm:text-sm ${t.muted} italic px-0.5`}>
                            {sec.sectionBanner.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    {sec.paragraphs && sec.paragraphs.length > 0 && (
                      <div className={`space-y-4 text-[15.5px] sm:text-[17px] ${t.body} leading-[1.78] max-w-[72ch]`}>
                        {sec.paragraphs.map((p, idx) => (
                          <p key={idx}>{renderInlineLinksReact(p)}</p>
                        ))}
                      </div>
                    )}

                    {sec.pullQuote && (
                      <blockquote className={`my-2 py-4 sm:py-6 px-4 sm:px-7 ${t.softFill} rounded-2xl space-y-2`}>
                        <p className={`font-display italic text-lg sm:text-2xl ${t.heading} font-medium leading-[1.45]`}>
                          &ldquo;{sec.pullQuote.text}&rdquo;
                        </p>
                        {sec.pullQuote.note && (
                          <footer className={`text-xs sm:text-sm ${t.muted} font-sans`}>
                            {sec.pullQuote.note}
                          </footer>
                        )}
                      </blockquote>
                    )}
                  </div>

                  {/* Section Planning Blocks, Subsections, Tables, Bullets, Photos & Links */}
                  {hasAfterContent && (
                    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-4 sm:py-5 space-y-5 sm:space-y-6">
                      {/* Route Planner */}
                      {sec.routePlanner && (
                        <div className="space-y-4">
                          {sec.routePlanner.intro && (
                            <p className={`text-[15.5px] sm:text-[17px] ${t.body} leading-[1.78] max-w-[70ch]`}>
                              {sec.routePlanner.intro}
                            </p>
                          )}

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                            {sec.routePlanner.regions.map((group, gIdx) => (
                              <div
                                key={gIdx}
                                className={`${t.card} rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-3.5`}
                              >
                                <div className="space-y-3">
                                  <span className={`text-xs font-medium ${t.eyebrow} flex items-center gap-1.5`}>
                                    <Route className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>{group.region}</span>
                                  </span>
                                  <h3 className={`text-xl font-display font-semibold ${t.heading} leading-snug`}>
                                    {group.title}
                                  </h3>

                                  <div className={`flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm ${t.heading} font-medium leading-relaxed ${t.softFill} rounded-xl p-3`}>
                                    {group.stops.map((stop, sIdx) => (
                                      <span key={sIdx} className="inline-flex items-center gap-2">
                                        <span>{stop}</span>
                                        {sIdx < group.stops.length - 1 && (
                                          <span className={`${t.accent} font-bold`} aria-hidden="true">
                                            &rarr;
                                          </span>
                                        )}
                                      </span>
                                    ))}
                                  </div>

                                  <p className={`text-sm sm:text-[15px] ${t.body} leading-[1.72]`}>
                                    {group.note}
                                  </p>
                                </div>

                                <p className={`text-xs font-medium ${t.accent} border-t ${t.borderSoft} pt-3 tabular-nums`}>
                                  {group.distanceNote}
                                </p>
                              </div>
                            ))}
                          </div>

                          <p className={`text-xs sm:text-sm ${t.muted} italic leading-relaxed`}>
                            {sec.routePlanner.disclaimer}
                          </p>
                        </div>
                      )}

                      {/* Subsections */}
                      {sec.subsections && sec.subsections.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                          {sec.subsections.map((sub, subIdx) => (
                            <div
                              key={subIdx}
                              id={sub.id}
                              className={`scroll-mt-28 ${t.card} rounded-2xl p-4 sm:p-6 space-y-3`}
                            >
                              <h3 className={`text-xl sm:text-[22px] font-display font-semibold ${t.heading} leading-snug`}>
                                {sub.heading}
                              </h3>
                              {sub.paragraphs &&
                                sub.paragraphs.map((sp, spIdx) => (
                                  <p
                                    key={spIdx}
                                    className={`text-[15px] sm:text-base ${t.body} leading-[1.76]`}
                                  >
                                    {renderInlineLinksReact(sp)}
                                  </p>
                                ))}
                              {sub.bullets && sub.bullets.length > 0 && (
                                <ul className={`space-y-2 pt-3 border-t ${t.borderSoft} text-sm sm:text-[15px] ${t.body} leading-[1.68]`}>
                                  {sub.bullets.map((b, bIdx) => (
                                    <li key={bIdx} className="flex items-start gap-2.5">
                                      <span
                                        className={`${t.accent} font-bold mt-0.5 text-xs shrink-0`}
                                        aria-hidden="true"
                                      >
                                        —
                                      </span>
                                      <span>{renderInlineLinksReact(b)}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {sub.directions && (
                                <div className="pt-2">
                                  <a
                                    href={getGoogleMapsDirectionsUrl(sub.directions.mapsQuery)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-lg ${t.secondaryBtn} text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors`}
                                  >
                                    <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>{sub.directions.label}</span>
                                  </a>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Section Bullet List */}
                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className={`space-y-3 ${t.card} rounded-2xl p-4 sm:p-7 text-[15px] sm:text-base ${t.body} leading-[1.75]`}>
                          {sec.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-3">
                              <span className={`${t.accent} font-mono text-xs font-semibold mt-1.5 shrink-0 tabular-nums`}>
                                {String(bIdx + 1).padStart(2, '0')}
                              </span>
                              <span>{renderInlineLinksReact(bullet)}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Responsive Table (Desktop Table + Mobile Stacked Cards) */}
                      {sec.table && sec.table.rows.length > 0 && (
                        <div className="space-y-3">
                          {sec.table.caption && (
                            <p className={`text-xs font-medium tracking-[0.06em] uppercase ${t.eyebrow}`}>
                              {sec.table.caption}
                            </p>
                          )}

                          <div className={`hidden md:block overflow-x-auto rounded-2xl ${t.card}`}>
                            <table className="w-full text-left border-collapse text-sm">
                              <thead>
                                <tr className={t.tableHeadRow}>
                                  {sec.table.headers.map((header, hIdx) => (
                                    <th
                                      key={hIdx}
                                      scope="col"
                                      className={`px-4 py-3.5 text-xs uppercase tracking-wider ${t.accent} font-semibold`}
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className={t.tableBodyDivide}>
                                {sec.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className={`${t.tableRowHover} transition-colors`}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-4 py-3.5 align-top leading-relaxed tabular-nums ${
                                          cIdx === 0
                                            ? `font-semibold ${t.heading} whitespace-nowrap`
                                            : t.body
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
                                className={`${t.card} rounded-xl p-4 space-y-2.5`}
                              >
                                <div className={`text-base font-display font-semibold ${t.heading} border-b ${t.borderSoft} pb-2`}>
                                  {row[0]}
                                </div>
                                <dl className="space-y-2 text-sm">
                                  {row.slice(1).map((cell, cIdx) => (
                                    <div key={cIdx} className="space-y-0.5">
                                      <dt className={`text-xs font-medium ${t.eyebrow}`}>
                                        {sec.table?.headers[cIdx + 1] || ''}
                                      </dt>
                                      <dd className={`${t.body} leading-relaxed tabular-nums`}>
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
                        <aside className={`${t.calloutFill} rounded-2xl p-4 sm:p-6 space-y-1.5`}>
                          <span className={`text-xs font-semibold tracking-[0.06em] uppercase ${t.accent} block`}>
                            {sec.callout.title}
                          </span>
                          <p className={`text-[15px] sm:text-base ${t.body} leading-[1.75]`}>
                            {renderInlineLinksReact(sec.callout.text)}
                          </p>
                        </aside>
                      )}

                      {/* Section Real Photograph */}
                      {sec.image && (
                        <figure className="space-y-2 pt-1">
                          <button
                            type="button"
                            onClick={() => openPhotoBySrc(sec.image!.src)}
                            aria-label={`View full photograph: ${sec.image.alt}`}
                            className={`group block aspect-[16/9] w-full rounded-2xl overflow-hidden border ${t.borderStrong} ${t.imgBg} relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3C2B]`}
                          >
                            <ResponsivePlaceImage
                              src={sec.image.src}
                              alt={sec.image.alt}
                              width={960}
                              height={540}
                              sizes="(max-width: 767px) 92vw, 960px"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#162B20]/85 text-[11px] font-medium text-[#FAF8F3] transition-colors group-hover:bg-[#1A3C2B]">
                              <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span>View Photo</span>
                            </span>
                          </button>
                          {sec.image.caption && (
                            <figcaption className={`text-xs sm:text-sm ${t.muted} italic px-0.5 leading-relaxed`}>
                              {sec.image.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}

                      {/* Section-Specific Google Maps Directions Button */}
                      {sec.directions && (
                        <div className="pt-1">
                          <a
                            href={getGoogleMapsDirectionsUrl(sec.directions.mapsQuery)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`w-full sm:w-auto min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl ${t.primaryBtn} text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors`}
                          >
                            <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{sec.directions.label}</span>
                          </a>
                        </div>
                      )}

                      {/* Contextual Internal Links */}
                      {sec.links && sec.links.length > 0 && (
                        <div className={`pt-3 border-t ${t.borderStrong} flex flex-wrap gap-x-6 gap-y-2`}>
                          {sec.links.map((lnk) => (
                            <Link
                              key={lnk.to}
                              to={lnk.to}
                              className={`inline-flex items-center gap-1.5 text-sm font-medium ${t.linkStyle} transition-colors py-1`}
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
        )}

        {/* Unified Dreamy Vacations Accommodation & Conversion Card (For Non-Flagship Articles) */}
        {!isFlagshipPlacesGuide && (
          <DreamyBaseFinale
            stayRecommendation={post.stayRecommendation}
            onOpenPhoto={openPhotoBySrc}
          />
        )}

        {/* Conclusion, Expandable FAQs, Related Guides & Final CTA */}
        <div
          className={`max-w-5xl mx-auto px-4 sm:px-8 ${
            isFlagshipPlacesGuide ? 'pt-6 sm:pt-10' : 'pt-8 sm:pt-12'
          } space-y-10 sm:space-y-12`}
        >
          {/* Conclusion (Non-Flagship Articles) */}
          {!isFlagshipPlacesGuide && (
            <section className={`border-t ${t.borderStrong} pt-7 sm:pt-8 space-y-3`}>
              <h2 className={`text-2xl sm:text-3xl font-display font-semibold ${t.heading}`}>
                Before You Go
              </h2>
              <p className={`text-[15.5px] sm:text-[17px] ${t.body} leading-[1.8] max-w-[70ch]`}>
                {renderInlineLinksReact(post.conclusion)}
              </p>
            </section>
          )}

          {/* Expandable Frequently Asked Questions */}
          {post.faqs && post.faqs.length > 0 && (
            <section
              id="article-faqs"
              className={`scroll-mt-28 border-t ${t.borderStrong} pt-8 sm:pt-10 space-y-5`}
            >
              <div className="space-y-1">
                <span className={`text-xs font-medium tracking-[0.06em] ${t.eyebrow} block`}>
                  Traveller Questions
                </span>
                <h2 className={`text-2xl sm:text-3xl font-display font-semibold ${t.heading} tracking-tight`}>
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-3">
                {post.faqs.map((f, i) => (
                  <details
                    key={i}
                    open={i === 0}
                    className={`group ${t.card} rounded-xl overflow-hidden`}
                  >
                    <summary className={`list-none flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 min-h-[48px] cursor-pointer select-none ${t.faqSummaryHover} transition-colors`}>
                      <h3 className={`text-base sm:text-lg font-display font-semibold ${t.heading} leading-snug`}>
                        {f.q}
                      </h3>
                      <ChevronDown
                        className={`w-4 h-4 ${t.accent} shrink-0 transition-transform duration-200 group-open:rotate-180`}
                        aria-hidden="true"
                      />
                    </summary>
                    <div className={`px-4 sm:px-6 pb-4 sm:pb-5 pt-1 border-t ${t.borderSoft}`}>
                      <p className={`text-sm sm:text-base ${t.body} leading-[1.76] max-w-[70ch] pt-3`}>
                        {renderInlineLinksReact(f.a)}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Consistent Editorial Authorship, Verification Dates, Sources & Disclosure */}
          <section
            aria-labelledby="editorial-trust-disclosure-heading"
            className="bg-[#FCFBF7] border border-[#d6cab6] rounded-2xl p-4 sm:p-6 space-y-4"
            id="editorial-authorship-disclosure"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e2d7c5] pb-4">
              <div className="space-y-1.5 max-w-xl">
                <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#6b5b4b] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Editorial Information &amp; Verification</span>
                </span>
                <h2
                  id="editorial-trust-disclosure-heading"
                  className="text-lg sm:text-xl font-display font-semibold text-[#111111] leading-snug"
                >
                  Written by: Dreamy Vacations Travel Team
                </h2>
                <p className="text-xs sm:text-[13px] text-[#3b332c] leading-relaxed">
                  Prepared by the hospitality team at Dreamy Vacations, Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India. Travel information is compiled from official Karnataka tourism portals, monastic resources, and local Kodagu route familiarity.
                </p>
              </div>
              <dl className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#5d5044] tabular-nums">
                <div>
                  <dt className="font-semibold text-[#6b5b4b]">Published</dt>
                  <dd className="text-[#111111]">{formatEditorialDate(post.publishedDate)}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#6b5b4b]">Last Updated</dt>
                  <dd className="text-[#111111]">{formatEditorialDate(post.updatedDate)}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#6b5b4b]">Last Verified</dt>
                  <dd className="text-[#111111]">{formatEditorialDate(post.lastVerifiedDate || post.updatedDate)}</dd>
                </div>
              </dl>
            </div>

            {post.sources && post.sources.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6b5b4b]">
                  Reference Sources
                </h3>
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm">
                  {post.sources.map((src) => (
                    <li key={src.url + src.label}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 ${t.linkStyle}`}
                      >
                        <span>{src.label}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="text-xs sm:text-[13px] text-[#3b332c] leading-relaxed bg-[#F7F5EE] border border-[#e2d7c5] rounded-xl px-3.5 py-2.5">
              <strong className="text-[#111111]">Accommodation &amp; Accuracy Disclosure:</strong>{' '}
              {post.isAccommodationGuide || canonicalSlug === 'kushalnagar-vs-madikeri'
                ? 'Dreamy Vacations operates an accommodation property at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India. Area comparisons on this page are provided transparently to help travellers choose the base that best fits their itinerary, and approximate distances, timings, or seasonal fees should be confirmed locally before travelling.'
                : 'Dreamy Vacations operates an accommodation property at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India. Attraction timings, entry fees, and road distances are compiled from linked reference sources and local checks; unverified or seasonal details are marked approximate and should be confirmed locally before setting out.'}
            </p>
          </section>

          {/* Related Travel Guides / Other Suggested Blogs */}
          {relatedArticles.length > 0 && (
            <section
              aria-labelledby="related-travel-guides-heading"
              className={`border-t ${t.borderStrong} pt-8 sm:pt-10 space-y-5 sm:space-y-6`}
            >
              <div className="space-y-1">
                <span className={`text-xs font-medium tracking-[0.06em] ${t.eyebrow} block`}>
                  Continue Exploring Coorg
                </span>
                <h2
                  id="related-travel-guides-heading"
                  className={`text-2xl sm:text-3xl font-display font-semibold ${t.heading}`}
                >
                  Related Travel Guides
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.path}
                    to={rel.path}
                    className={`group ${t.card} ${t.cardHoverBorder} rounded-2xl overflow-hidden flex flex-col justify-between transition-colors`}
                  >
                    <div className={`aspect-[16/9] w-full overflow-hidden ${t.imgBg} border-b border-[#D8E2D6] relative`}>
                      <ResponsivePlaceImage
                        src={rel.data.heroImg}
                        alt={rel.data.heroAlt}
                        width={480}
                        height={270}
                        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 310px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <span className={`text-xs ${t.muted} block`}>
                          {rel.data.category} · {rel.data.readTime}
                        </span>
                        <h3 className={`text-lg sm:text-xl font-display font-semibold ${t.heading} group-hover:text-[#1A3C2B] transition-colors leading-snug`}>
                          {rel.data.title}
                        </h3>
                        <p className={`text-xs sm:text-sm ${t.body} leading-relaxed line-clamp-2`}>
                          {rel.data.metaDesc}
                        </p>
                      </div>
                      <span className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium ${t.accent} pt-1`}>
                        <span>Read article</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 shrink-0"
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
            <section className="rounded-2xl bg-[#111111] border border-[#6b5b4b]/60 text-[#FAF8F3] p-5 sm:p-9 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#e2d7c5]">
                Ready to Plan Your Coorg Stay?
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#FAF8F3] leading-snug">
                Reserve Your Quiet Base Near Kushalnagar
              </h2>
              <p className="text-sm sm:text-base text-[#e2d7c5]/85 leading-[1.76] max-w-[62ch]">
                Have dates in mind for your family, couple, or group trip? Reach out directly on
                WhatsApp or via our enquiry form for current room availability at Dreamy Vacations,
                Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 sm:px-6 py-2.5 rounded-lg bg-[#e2d7c5] hover:bg-[#d6c8b1] text-[#111111] text-sm font-semibold transition-colors"
                  id="btn-final-cta-book"
                >
                  <span>Enquire via WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg border border-[#e2d7c5]/35 hover:bg-[#2a221c] text-sm text-[#FAF8F3] font-medium transition-colors"
                >
                  <span>Open Enquiry Form</span>
                </Link>
              </div>
            </section>
          )}
        </div>
          </>
        )}
      </div>

      {/* Back-to-Top Control (Lightweight, matches Call/Book height on mobile) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed left-3 sm:left-6 z-30 min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-full bg-[#FCFBF7] hover:bg-[#1A3C2B] text-[#1D231F] hover:text-[#FAF8F3] border border-[#C8D4C5] inline-flex items-center justify-center gap-1.5 text-[11px] font-sub font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
          style={{ bottom: 'max(0.65rem, env(safe-area-inset-bottom))' }}
          id="btn-blog-back-to-top"
        >
          <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Top</span>
        </button>
      )}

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
