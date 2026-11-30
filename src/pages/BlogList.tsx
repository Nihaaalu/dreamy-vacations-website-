import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Compass, Search, ArrowRight, Clock, BookOpen, MapPin } from 'lucide-react';
import { BLOG_CATEGORIES, CANONICAL_BLOG_POSTS } from '../blogData';
import CoorgDioramaArt from '../blog/storytelling/CoorgDioramaArt';

export default function BlogList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...BLOG_CATEGORIES];

  const postsArray = useMemo(
    () =>
      Object.entries(CANONICAL_BLOG_POSTS)
        .map(([slug, data]) => ({ slug, ...data }))
        .sort((a, b) => (a.featuredRank ?? 999) - (b.featuredRank ?? 999)),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: postsArray.length };
    for (const cat of BLOG_CATEGORIES) {
      counts[cat] = postsArray.filter((p) => p.category === cat).length;
    }
    return counts;
  }, [postsArray]);

  const featuredPosts = useMemo(
    () => postsArray.filter((p) => (p.featuredRank ?? 999) <= 4).slice(0, 4),
    [postsArray]
  );

  const filteredPosts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return postsArray.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.metaDesc.toLowerCase().includes(q) ||
        post.primaryKeyword.toLowerCase().includes(q) ||
        post.secondaryKeywords.some((k) => k.toLowerCase().includes(q)) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [postsArray, searchTerm, selectedCategory]);

  return (
    <div
      className="min-h-screen bg-[#f6f0e4] font-sans text-[#2c2017] pb-36 sm:pb-28 overflow-x-clip"
      id="blog-list-root"
    >
      {/* Illustrated Botanical Coorg Travel Journal Header */}
      <header className="relative overflow-hidden border-b border-[#d6c6ac] pt-28 sm:pt-32 pb-16 sm:pb-24 mb-12 bg-[#f6f0e4]">
        <CoorgDioramaArt scene="coorg-hero" compact isHero />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[7] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 68% 54% at 50% 42%, rgba(251,246,234,0.82) 0%, rgba(251,246,234,0.44) 56%, rgba(251,246,234,0) 86%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center space-y-4 sm:space-y-5">
          <span className="text-[11px] uppercase font-sub tracking-[0.25em] text-[#1f4a33] font-semibold block">
            Illustrated Kodagu &amp; Eastern Coorg Journal
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-[58px] font-display font-semibold text-[#1e140c] tracking-tight leading-[1.06] max-w-4xl mx-auto"
            style={{
              textWrap: 'balance',
              textShadow: '0 1px 18px rgba(251, 246, 234, 0.94)',
            }}
          >
            Coorg Travel Guides, Tibetan Heritage &amp; Itineraries
          </h1>
          <p
            className="text-sm sm:text-base md:text-lg font-display italic text-[#332419] font-medium max-w-2xl mx-auto leading-relaxed"
            style={{
              textShadow: '0 1px 14px rgba(251, 246, 234, 0.95)',
            }}
          >
            Explore Bylakuppe’s Tibetan monasteries, Kushalnagar river islands, and coffee country alongside practical Madikeri mountain guides and realistic day-by-day itineraries.
          </p>

          {/* Quick Anchor Strip to Planning Tools */}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3 text-[11px] font-sub font-semibold tracking-[0.14em] uppercase">
            <Link
              to="/travel-guide"
              className="px-4 py-2 rounded-lg border border-[#cdbda2] bg-[#fbf8f1]/90 text-[#2c2017] hover:text-[#1f4a33] hover:border-[#1f4a33] transition-colors inline-flex items-center gap-1.5 shadow-xs"
            >
              <MapPin className="w-3.5 h-3.5 text-[#1f4a33]" aria-hidden="true" /> Attraction Hub
            </Link>
            <Link
              to="/trip-planner"
              className="px-4 py-2 rounded-lg bg-[#1f4a33] hover:bg-[#173927] text-[#fbf8f1] transition-colors inline-flex items-center gap-1.5 shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" /> Interactive Trip Planner
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Pillar Strip when browsing All without search */}
      {selectedCategory === 'All' && !searchTerm.trim() && featuredPosts.length > 0 && (
        <section
          className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-14"
          aria-labelledby="featured-pillars-heading"
        >
          <div className="flex items-center justify-between mb-5">
            <h2
              id="featured-pillars-heading"
              className="text-xs font-sub uppercase tracking-[0.22em] text-[#1f4a33] font-semibold"
            >
              Essential Starting Guides
            </h2>
            <span className="text-xs font-sans text-[#6e5742] hidden sm:inline">
              Recommended reading for first-time Coorg planners
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-[#fbf8f1] border border-[#d6c6ac] hover:border-[#1f4a33] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 shadow-[0_8px_24px_rgba(35,24,16,0.05)]"
              >
                <div className="h-44 overflow-hidden relative bg-[#efe5d4]">
                  <img
                    src={post.heroImg}
                    alt={post.heroAlt}
                    width={480}
                    height={176}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f160e]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-[10px] font-sub font-semibold uppercase tracking-wider text-[#fbf7ee]">
                    {post.category} · {post.readTime}
                  </span>
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                  <h3 className="text-lg font-display font-semibold text-[#231810] group-hover:text-[#1f4a33] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#5b4736] leading-relaxed line-clamp-2">
                    {post.metaDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          {/* Search Box */}
          <div className="bg-[#fbf8f1] border border-[#d8cab2] rounded-2xl p-5 space-y-3 shadow-xs">
            <h2 className="text-xs font-sub font-semibold tracking-[0.18em] text-[#1f4a33] uppercase">
              Search Guides
            </h2>
            <div className="relative">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7c6550]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Bylakuppe, Dubare, 2 days..."
                aria-label="Search Coorg travel guides"
                className="w-full bg-[#f5eee0] border border-[#d6c6ac] rounded-xl py-2.5 pl-10 pr-4 text-xs text-[#231810] placeholder:text-[#866f58] focus:outline-none focus:border-[#1f4a33] transition-colors"
                id="blog-search-input"
              />
            </div>
          </div>

          {/* Categories Filter */}
          <div className="bg-[#fbf8f1] border border-[#d8cab2] rounded-2xl p-5 space-y-3 shadow-xs">
            <h2 className="text-xs font-sub font-semibold tracking-[0.18em] text-[#1f4a33] uppercase">
              Editorial Categories
            </h2>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-xs tracking-wide transition-all flex items-center justify-between cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1f4a33] text-[#fbf8f1] font-semibold shadow-xs'
                      : 'text-[#4a3728] hover:bg-[#f2e9d8] hover:text-[#231810]'
                  }`}
                  id={`btn-cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                >
                  <span className="pr-2">{cat}</span>
                  <span
                    className={`text-[10px] font-mono ${
                      selectedCategory === cat ? 'text-[#e5d6b8]' : 'text-[#7c6550]'
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Eastern Gateway Stay Context */}
          <div className="bg-[#fbf8f1] border border-[#cdbda2] rounded-2xl p-5 space-y-3.5 relative overflow-hidden shadow-xs">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-[#1f4a33]" />
            <span className="text-[10px] uppercase font-sub font-semibold tracking-[0.18em] text-[#1f4a33] block">
              Kushalnagar Base
            </span>
            <h2 className="text-lg font-display font-semibold text-[#231810] leading-snug">
              Stay at Dreamy Vacations
            </h2>
            <p className="text-xs text-[#4f3c2c] leading-relaxed">
              Set in Chikkathur Village near Kushalnagar—minutes from Bylakuppe’s Golden Temple and convenient for Madikeri day trips, with pool, rain dance, and family rooms.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f4a33] hover:underline"
              >
                View Room Categories <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5f4a38] hover:text-[#1f4a33] transition-colors"
              >
                Send Stay Enquiry <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Articles Grid */}
        <section className="lg:col-span-9 space-y-6" aria-label="Travel Articles">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d9cbb3] pb-4">
            <span className="text-xs text-[#6a5440] font-medium">
              Showing {filteredPosts.length} {filteredPosts.length === 1 ? 'guide' : 'guides'}
            </span>
            <span className="text-xs text-[#1f4a33] font-sub font-semibold uppercase tracking-wider">
              {selectedCategory}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-[#fbf8f1] rounded-2xl border border-[#d8cab2] space-y-4">
              <Compass className="w-8 h-8 text-[#1f4a33]/50 mx-auto" aria-hidden="true" />
              <p className="text-sm text-[#5b4736]">
                No guides matched &ldquo;{searchTerm}&rdquo;. Try searching Bylakuppe, Dubare, 2-day, or Mandalpatti.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 text-xs font-semibold text-[#1f4a33] border border-[#1f4a33]/40 rounded-lg hover:bg-[#1f4a33] hover:text-[#fbf8f1] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPosts.map((post, idx) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.22) }}
                  className="bg-[#fbf8f1] border border-[#d8cab2] hover:border-[#1f4a33] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(35,24,16,0.05)] transition-all group flex flex-col h-full"
                  id={`blog-card-${post.slug}`}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="aspect-[16/10] overflow-hidden relative shrink-0 block bg-[#efe5d4]"
                  >
                    <img
                      src={post.heroImg}
                      alt={post.heroAlt}
                      width={480}
                      height={300}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-medium text-[#1f4a33] block">
                        {post.category} · {post.readTime}
                      </span>
                      <h2 className="text-xl font-display font-semibold text-[#231810] leading-snug group-hover:text-[#1f4a33] transition-colors">
                        <Link to={`/blog/${post.slug}`} className="focus:outline-none">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-[#4e3b2b] leading-relaxed line-clamp-3">
                        {post.metaDesc}
                      </p>
                    </div>

                    <div className="pt-3 flex items-center justify-between border-t border-[#e5dac6] shrink-0">
                      <span className="text-xs text-[#6d5642] inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#1f4a33]" aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </span>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#1f4a33] hover:text-[#122e1f] transition-colors"
                      >
                        <span>Read Guide</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
