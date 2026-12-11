import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Search, ArrowRight, Clock, BookOpen, MapPin, X } from 'lucide-react';
import { ALL_CANONICAL_GUIDE_METADATA, BLOG_CATEGORIES } from '../blog/blogMetadata';
import { BLOG_HERO_SIZES, getResponsiveImageSpec } from '../lib/responsiveImages';

function getCardImagePosition(src: string): string {
  if (src === '/images/places/gold.jpeg') return 'object-[50%_26%]';
  if (src === '/images/places/omkar.png') return 'object-[50%_24%]';
  if (src === '/images/places/tala.png') return 'object-[50%_32%]';
  if (src === '/images/rooms/df1/df1.jpeg') return 'object-[50%_58%]';
  if (src === '/images/gallery/unnamed%20(3).webp') return 'object-[50%_62%]';
  return 'object-center';
}

function BlogCardPhoto({
  src,
  alt,
  width,
  height,
  sizes,
  eager = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  eager?: boolean;
}) {
  const spec = getResponsiveImageSpec(src, {
    sizes,
    minWidth: 480,
    maxWidth: 640,
    fallbackWidth: width,
    fallbackHeight: height,
  });
  const posClass = getCardImagePosition(src);

  return (
    <picture className="block w-full h-full">
      {spec.webpSrcSet && <source type="image/webp" srcSet={spec.webpSrcSet} sizes={spec.sizes} />}
      <img
        src={spec.fallbackSrc}
        alt={alt}
        width={spec.width}
        height={spec.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${posClass}`}
      />
    </picture>
  );
}

function toCategoryAnchorId(category: string): string {
  return `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

export default function BlogList() {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const incoming = (location.state as { category?: string } | null)?.category;
    if (incoming && (BLOG_CATEGORIES as readonly string[]).includes(incoming)) return incoming;
    const hashId = location.hash?.replace(/^#/, '');
    if (hashId) {
      const matched = BLOG_CATEGORIES.find((cat) => toCategoryAnchorId(cat) === hashId);
      if (matched) return matched;
    }
    return 'All';
  });

  useEffect(() => {
    const incoming = (location.state as { category?: string } | null)?.category;
    if (incoming && (BLOG_CATEGORIES as readonly string[]).includes(incoming)) {
      setSelectedCategory(incoming);
      setSearchTerm('');
    }
  }, [location.state]);

  const jumpToCategory = (category: string) => {
    setSearchTerm('');
    setSelectedCategory(category);
    window.requestAnimationFrame(() => {
      document.getElementById('blog-articles-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const categories = ['All', ...BLOG_CATEGORIES];

  const postsArray = useMemo(
    () =>
      ALL_CANONICAL_GUIDE_METADATA.map(({ key, path, data }) => ({ slug: key, path, ...data })).sort(
        (a, b) => (a.featuredRank ?? 999) - (b.featuredRank ?? 999)
      ),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: postsArray.length };
    for (const cat of BLOG_CATEGORIES) {
      counts[cat] = postsArray.filter((p) => p.category === cat).length;
    }
    return counts;
  }, [postsArray]);

  const featuredPosts = useMemo(() => {
    const seen = new Set<string>();
    const list: typeof postsArray = [];
    for (const post of postsArray) {
      if ((post.featuredRank ?? 999) > 4 || seen.has(post.path)) continue;
      seen.add(post.path);
      list.push(post);
      if (list.length >= 4) break;
    }
    return list;
  }, [postsArray]);

  const isShowingFeaturedStrip = selectedCategory === 'All' && !searchTerm.trim() && featuredPosts.length > 0;

  const filteredPosts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const seenPaths = new Set<string>(isShowingFeaturedStrip ? featuredPosts.map((p) => p.path) : []);
    return postsArray.filter((post) => {
      if (seenPaths.has(post.path)) return false;
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (q) {
        const matchesQuery =
          post.title.toLowerCase().includes(q) ||
          post.metaDesc.toLowerCase().includes(q) ||
          post.primaryKeyword.toLowerCase().includes(q) ||
          post.secondaryKeywords.some((k) => k.toLowerCase().includes(q)) ||
          post.category.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      seenPaths.add(post.path);
      return true;
    });
  }, [postsArray, searchTerm, selectedCategory, isShowingFeaturedStrip, featuredPosts]);

  return (
    <div
      className="min-h-screen bg-[#F7F5EE] font-sans text-[#1D231F] pb-32 sm:pb-24 overflow-x-clip"
      id="blog-list-root"
    >
      {/* Clean Photographic Coorg Travel Guide Hero (Matching places-to-visit-in-coorg) */}
      <header className="relative w-full bg-[#162B20] overflow-hidden flex flex-col justify-between">
        {(() => {
          const heroSpec = getResponsiveImageSpec('/images/places/md.jpeg', {
            sizes: BLOG_HERO_SIZES,
            minWidth: 480,
            maxWidth: 960,
            fallbackWidth: 1440,
            fallbackHeight: 960,
          });
          return (
            <picture className="absolute inset-0 block w-full h-full">
              {heroSpec.webpSrcSet && (
                <source type="image/webp" srcSet={heroSpec.webpSrcSet} sizes={heroSpec.sizes} />
              )}
              <img
                src={heroSpec.fallbackSrc}
                alt="Misty green mountain ridges and forests of Coorg in the Western Ghats"
                width={heroSpec.width}
                height={heroSpec.height}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </picture>
          );
        })()}

        {/* Darker, Consistent Mobile Overlay for High-Contrast Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,26,18,0.84) 0%, rgba(12,26,18,0.74) 45%, rgba(12,26,18,0.94) 100%)',
          }}
        />

        {/* Desktop Forest-Charcoal Scrim */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,32,23,0.62) 0%, rgba(16,32,23,0.42) 40%, rgba(16,32,23,0.9) 100%)',
          }}
        />

        {/* Top Breadcrumb Row */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-[88px] sm:pt-28 flex items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#E8EFE6]"
          >
            <Link to="/" className="hover:text-white underline-offset-4 hover:underline transition-colors">
              Home
            </Link>
            <span className="text-[#A8B9A6]" aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#D2DFCF]">Blog</span>
          </nav>

          <span className="text-xs text-[#D2DFCF] tabular-nums">
            {postsArray.length} Coorg Guides
          </span>
        </div>

        {/* Hero Headline Lockup */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-8 pb-9 sm:pt-12 sm:pb-14">
          <div className="max-w-3xl space-y-3 sm:space-y-4">
            <p className="text-[11px] sm:text-[13px] font-medium tracking-[0.05em] sm:tracking-[0.06em] text-[#D7E4D4]">
              Dreamy Vacations · Coorg Travel Resources Hub
            </p>
            <h1
              className="text-[28px] leading-[1.15] sm:text-5xl lg:text-[54px] font-display font-semibold text-[#FAF8F3] tracking-tight sm:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Coorg Travel Guides &amp; Trip Planning Resources
            </h1>
            <p className="text-[15px] leading-[1.6] sm:text-lg text-[#EDF2EB] max-w-2xl sm:leading-relaxed">
              Browse our complete library organised by destination, itinerary, attractions, and accommodation—covering Eastern Coorg (Kushalnagar &amp; Bylakuppe), Madikeri, seasons, and practical route planning.
            </p>

            {/* Quick Anchor Strip to Planning Tools */}
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <Link
                to="/trip-planner"
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#F7F5EE] hover:bg-white text-[#1A3C2B] text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Interactive Trip Planner</span>
              </Link>
              <Link
                to="/blog/places-to-visit-in-coorg"
                className="min-h-[44px] px-5 py-2.5 rounded-lg border border-white/30 bg-[#102117]/70 hover:bg-[#1A3C2B] text-[#FAF8F3] text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0 text-[#CFE0CB]" aria-hidden="true" />
                <span>Attraction Hub</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Compact Top Category Jump Links */}
      <nav
        aria-label="Jump to blog category"
        className="bg-[#EEF2EC] border-b border-[#D3DDD0]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2E4A36] shrink-0 pr-1">
            Jump to:
          </span>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <a
                key={`jump-${cat}`}
                href={cat === 'All' ? '#blog-articles-grid' : `#${toCategoryAnchorId(cat)}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToCategory(cat);
                }}
                aria-current={active ? 'true' : undefined}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 border transition-colors ${
                  active
                    ? 'bg-[#1A3C2B] text-[#FAF8F3] border-[#1A3C2B]'
                    : 'bg-[#FCFBF7] text-[#1D231F] border-[#C8D4C5] hover:border-[#1A3C2B] hover:text-[#1A3C2B]'
                }`}
              >
                <span>{cat === 'All' ? 'All Guides' : cat}</span>
                <span
                  className={`text-[11px] font-mono tabular-nums ${
                    active ? 'text-[#C7D6C4]' : 'text-[#5A655D]'
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Resource Directory Strip: Organised by Destination, Itinerary, Attractions & Accommodation */}
      <section
        aria-labelledby="resource-directory-heading"
        className="max-w-6xl mx-auto px-4 sm:px-8 pt-7 sm:pt-9 pb-2"
      >
        <div className="sr-only">
          <h2 id="resource-directory-heading">Browse Coorg Resources by Topic</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => jumpToCategory('Complete Travel Guides')}
            className="text-left rounded-xl border border-[#D3DDD0] bg-[#FCFBF7] hover:border-[#1A3C2B] p-4 transition-colors cursor-pointer space-y-1"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2E4A36] block">
              Destinations &amp; Overview
            </span>
            <span className="text-sm font-display font-semibold text-[#1D231F] block">
              Regions, Seasons &amp; Transport
            </span>
            <span className="text-xs text-[#4A554E] leading-relaxed block">
              Geography, best time to visit, road routes from Bengaluru &amp; Mysuru.
            </span>
          </button>
          <button
            type="button"
            onClick={() => jumpToCategory('Itineraries')}
            className="text-left rounded-xl border border-[#D3DDD0] bg-[#FCFBF7] hover:border-[#1A3C2B] p-4 transition-colors cursor-pointer space-y-1"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2E4A36] block">
              Itineraries
            </span>
            <span className="text-sm font-display font-semibold text-[#1D231F] block">
              1- to 4-Day Coorg Plans
            </span>
            <span className="text-xs text-[#4A554E] leading-relaxed block">
              Day-by-day plans for weekends, families, kids, and couples.
            </span>
          </button>
          <button
            type="button"
            onClick={() => jumpToCategory('Places & Attractions')}
            className="text-left rounded-xl border border-[#D3DDD0] bg-[#FCFBF7] hover:border-[#1A3C2B] p-4 transition-colors cursor-pointer space-y-1"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2E4A36] block">
              Places &amp; Attractions
            </span>
            <span className="text-sm font-display font-semibold text-[#1D231F] block">
              Top 10 Coorg Landmarks
            </span>
            <span className="text-xs text-[#4A554E] leading-relaxed block">
              Golden Temple, Dubare, Nisargadhama, Harangi, Abbey Falls &amp; Mandalpatti.
            </span>
          </button>
          <button
            type="button"
            onClick={() => jumpToCategory('Where to Stay')}
            className="text-left rounded-xl border border-[#D3DDD0] bg-[#FCFBF7] hover:border-[#1A3C2B] p-4 transition-colors cursor-pointer space-y-1"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2E4A36] block">
              Accommodation
            </span>
            <span className="text-sm font-display font-semibold text-[#1D231F] block">
              Where to Stay &amp; Budgets
            </span>
            <span className="text-xs text-[#4A554E] leading-relaxed block">
              Area comparisons, Kushalnagar vs Madikeri, and family stay planning.
            </span>
          </button>
        </div>
      </section>

      {/* Featured Pillar Strip when browsing All without search */}
      {selectedCategory === 'All' && !searchTerm.trim() && featuredPosts.length > 0 && (
        <section
          id="featured-guides"
          className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 sm:pt-10 pb-6 sm:pb-8"
          aria-labelledby="featured-pillars-heading"
        >
          <div className="rounded-2xl bg-[#EEF2EC]/75 border border-[#C8D4C5] p-5 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#C8D4C5] pb-4 mb-5 sm:mb-6">
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2E4A36]">
                  Featured Starting Points
                </p>
                <h2
                  id="featured-pillars-heading"
                  className="text-2xl sm:text-3xl font-display font-semibold text-[#1D231F] tracking-tight leading-snug"
                >
                  Essential Coorg Planning Guides
                </h2>
              </div>
              <span className="text-xs sm:text-sm text-[#4A554E]">
                Shown once here and excluded from the full listing below
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featuredPosts.map((post) => (
              <Link
                key={post.path}
                to={post.path}
                className="group bg-[#FCFBF7] border border-[#D3DDD0] hover:border-[#1A3C2B] rounded-2xl overflow-hidden flex flex-col transition-colors"
              >
                <div className="aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden relative bg-[#E8EEE6] border-b border-[#D8E2D6]">
                  <BlogCardPhoto
                    src={post.heroImg}
                    alt={post.heroAlt}
                    width={480}
                    height={300}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 270px"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between space-y-2.5">
                  <div className="space-y-1.5">
                    <span className="text-xs font-medium text-[#2E4A36] block">
                      {post.category} · {post.readTime}
                    </span>
                    <h3 className="text-lg font-display font-semibold text-[#1D231F] group-hover:text-[#1A3C2B] transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#353E38] leading-relaxed line-clamp-2">
                    {post.metaDesc}
                  </p>
                </div>
              </Link>
            ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile-First Search & Horizontal Category Bar (Shown below lg) */}
      <div className="lg:hidden max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-2 space-y-3.5">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A655D]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Bylakuppe, Dubare, 2 days..."
            aria-label="Search Coorg travel guides"
            className="w-full min-h-[44px] bg-[#FCFBF7] border border-[#C8D4C5] rounded-xl py-2.5 pl-10 pr-10 text-sm text-[#1D231F] placeholder:text-[#6B766E] focus:outline-none focus:border-[#1A3C2B] transition-colors"
            id="blog-search-input-mobile"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#5A655D] hover:text-[#1D231F] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:-mx-8 sm:px-8"
          role="tablist"
          aria-label="Filter guides by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1A3C2B] text-[#FAF8F3] border-[#1A3C2B]'
                    : 'bg-[#FCFBF7] text-[#353E38] border-[#D3DDD0] hover:border-[#1A3C2B] hover:text-[#1A3C2B]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[11px] font-mono tabular-nums ${
                    active ? 'text-[#C7D6C4]' : 'text-[#5A655D]'
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-5 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          {/* Search Box */}
          <div className="bg-[#FCFBF7] border border-[#D3DDD0] rounded-2xl p-5 space-y-3">
            <h2 className="text-xs font-medium tracking-[0.08em] text-[#2E4A36] uppercase">
              Search Guides
            </h2>
            <div className="relative">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A655D]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Bylakuppe, Dubare, 2 days..."
                aria-label="Search Coorg travel guides"
                className="w-full min-h-[40px] bg-[#F7F5EE] border border-[#C8D4C5] rounded-xl py-2 pl-10 pr-4 text-xs text-[#1D231F] placeholder:text-[#6B766E] focus:outline-none focus:border-[#1A3C2B] transition-colors"
                id="blog-search-input"
              />
            </div>
          </div>

          {/* Categories Filter */}
          <div className="bg-[#FCFBF7] border border-[#D3DDD0] rounded-2xl p-5 space-y-3">
            <h2 className="text-xs font-medium tracking-[0.08em] text-[#2E4A36] uppercase">
              Editorial Categories
            </h2>
            <div className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1A3C2B] text-[#FAF8F3] font-medium'
                      : 'text-[#353E38] hover:bg-[#EEF2EC] hover:text-[#1D231F]'
                  }`}
                  id={`btn-cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                >
                  <span className="leading-snug">{cat}</span>
                  <span
                    className={`text-[11px] font-mono tabular-nums shrink-0 ${
                      selectedCategory === cat ? 'text-[#C7D6C4]' : 'text-[#5A655D]'
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Eastern Gateway Stay Context */}
          <div className="bg-[#FCFBF7] border border-[#C8D4C5] rounded-2xl overflow-hidden">
            <div className="bg-[#1A3C2B] px-5 py-4 space-y-1">
              <span className="text-[11px] font-medium tracking-[0.06em] text-[#C7D6C4] block">
                Kushalnagar Base
              </span>
              <h2 className="text-lg font-display font-semibold text-[#FAF8F3] leading-snug">
                Stay at Dreamy Vacations
              </h2>
            </div>
            <div className="p-5 space-y-3.5">
              <p className="text-xs text-[#353E38] leading-relaxed">
                Set in Chikkathur Village near Kushalnagar—minutes from Bylakuppe’s Golden Temple and convenient for Madikeri day trips, with pool, rain dance, and family rooms.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3C2B] hover:underline"
                >
                  <span>View Room Categories</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#353E38] hover:text-[#1A3C2B] transition-colors"
                >
                  <span>Send Stay Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Articles Grid */}
        <section
          id="blog-articles-grid"
          className="lg:col-span-9 space-y-5 sm:space-y-6 min-w-0 scroll-mt-24"
          aria-label="Travel Articles"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D3DDD0] pb-3.5">
            <span className="text-xs sm:text-sm text-[#4A554E] font-medium tabular-nums">
              {isShowingFeaturedStrip
                ? `More Coorg Guides (${filteredPosts.length})`
                : `Showing ${filteredPosts.length} ${filteredPosts.length === 1 ? 'guide' : 'guides'}`}
            </span>
            <span className="text-xs font-medium text-[#2E4A36]">
              {selectedCategory}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 px-5 bg-[#FCFBF7] rounded-2xl border border-[#D3DDD0] space-y-4">
              <Compass className="w-8 h-8 text-[#1A3C2B]/50 mx-auto" aria-hidden="true" />
              <p className="text-sm text-[#353E38] max-w-md mx-auto leading-relaxed">
                No guides matched &ldquo;{searchTerm}&rdquo;. Try searching Bylakuppe, Dubare, 2-day, or Mandalpatti.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="min-h-[42px] px-4 py-2 text-xs font-semibold text-[#1A3C2B] border border-[#1A3C2B]/40 rounded-lg hover:bg-[#1A3C2B] hover:text-[#FAF8F3] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.path}
                  className="bg-[#FCFBF7] border border-[#D3DDD0] hover:border-[#1A3C2B] rounded-2xl overflow-hidden transition-colors group flex flex-col h-full"
                  id={`blog-card-${post.slug}`}
                >
                  <Link
                    to={post.path}
                    className="aspect-[16/9] md:aspect-[16/10] overflow-hidden relative shrink-0 block bg-[#E8EEE6] border-b border-[#D8E2D6]"
                  >
                    <BlogCardPhoto
                      src={post.heroImg}
                      alt={post.heroAlt}
                      width={480}
                      height={300}
                      sizes="(max-width: 767px) 92vw, 420px"
                    />
                  </Link>

                  <div className="p-4 sm:p-6 flex flex-col justify-between flex-grow space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-medium text-[#2E4A36] block">
                        {post.category} · {post.readTime}
                      </span>
                      <h2 className="text-[19px] sm:text-xl font-display font-semibold text-[#1D231F] leading-snug group-hover:text-[#1A3C2B] transition-colors">
                        <Link to={post.path} className="focus:outline-none">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-[13.5px] sm:text-sm text-[#353E38] leading-relaxed line-clamp-3">
                        {post.metaDesc}
                      </p>
                    </div>

                    <div className="pt-3 flex items-center justify-between border-t border-[#E3EAE1] shrink-0">
                      <span className="text-xs text-[#5A655D] inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#2E4A36]" aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </span>
                      <Link
                        to={post.path}
                        className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3C2B] hover:text-[#132E21] transition-colors"
                      >
                        <span>Read Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Mobile-Only Stay Context Card below Articles */}
          <div className="lg:hidden bg-[#FCFBF7] border border-[#C8D4C5] rounded-2xl overflow-hidden mt-8">
            <div className="bg-[#1A3C2B] px-5 py-4 space-y-1">
              <span className="text-[11px] font-medium tracking-[0.06em] text-[#C7D6C4] block">
                Kushalnagar Base
              </span>
              <h2 className="text-xl font-display font-semibold text-[#FAF8F3] leading-snug">
                Stay at Dreamy Vacations
              </h2>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-[#353E38] leading-relaxed">
                Set in Chikkathur Village near Kushalnagar—minutes from Bylakuppe’s Golden Temple and convenient for Madikeri day trips, with pool, rain dance, and family rooms.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/rooms"
                  className="min-h-[42px] px-4 py-2 rounded-lg bg-[#1A3C2B] hover:bg-[#132E21] text-[#FAF8F3] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>View Room Categories</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/booking"
                  className="min-h-[42px] px-4 py-2 rounded-lg border border-[#C8D4C5] bg-[#EEF2EC] text-[#1A3C2B] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Send Stay Enquiry</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
