import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, Check, Share2 } from 'lucide-react';
import type { BlogPost } from '../types';
import { BLOG_HERO_SIZES, getResponsiveImageSpec } from '../../lib/responsiveImages';

type HeroPostFields = Pick<
  BlogPost,
  'title' | 'heroSubtitle' | 'metaDesc' | 'category' | 'heroImg' | 'heroAlt' | 'readTime'
>;

interface CoorgEditorialHeroProps {
  post: HeroPostFields;
  copied: boolean;
  onShare: () => void;
  formattedDate: string;
  eyebrow?: string;
  ctaLabel?: string;
  parentCrumb?: { label: string; to: string; state?: unknown };
}

function getHeroObjectPosition(src: string): string {
  if (src === '/images/places/gold.jpeg') return 'object-[50%_28%]';
  if (src === '/images/places/omkar.png') return 'object-[50%_24%]';
  if (src === '/images/places/tala.png') return 'object-[50%_32%]';
  if (src === '/images/rooms/df1/df1.jpeg') return 'object-[50%_58%]';
  if (src === '/images/gallery/unnamed%20(3).webp') return 'object-[50%_62%]';
  return 'object-center';
}

/**
 * Natural photographic hero used consistently across all Coorg travel guide articles.
 * - Uses genuine Coorg and Dreamy Vacations photography from project assets.
 * - Zero AI illustrations, zero parallax scroll listeners, zero animated canvases.
 * - High-contrast scrim ensures effortless legibility on mobile and desktop.
 * - Preserves exact H1, subtitle, breadcrumbs, and publication metadata.
 */
const CoorgEditorialHero = memo(function CoorgEditorialHero({
  post,
  copied,
  onShare,
  formattedDate,
  eyebrow,
  ctaLabel = 'Explore the 10 Places',
  parentCrumb = { label: 'Blog', to: '/blog' },
}: CoorgEditorialHeroProps) {
  const subtitleText = post.heroSubtitle || post.metaDesc;
  const heroSpec = getResponsiveImageSpec(post.heroImg, {
    sizes: BLOG_HERO_SIZES,
    minWidth: 480,
    maxWidth: 960,
    fallbackWidth: 1440,
    fallbackHeight: 960,
  });
  const objectPosition = getHeroObjectPosition(post.heroImg);
  const resolvedEyebrow = eyebrow || `Dreamy Vacations Travel Guide · ${post.category}`;

  return (
    <header
      className="relative w-full sm:min-h-[50svh] sm:max-h-[540px] bg-[#162B20] overflow-hidden flex flex-col justify-between"
      aria-label="Article introduction"
    >
      {/* Genuine Coorg / Dreamy Vacations Photograph */}
      <picture className="absolute inset-0 block w-full h-full">
        {heroSpec.webpSrcSet && (
          <source
            type="image/webp"
            srcSet={heroSpec.webpSrcSet}
            sizes={heroSpec.sizes}
          />
        )}
        <img
          src={heroSpec.fallbackSrc}
          alt={post.heroAlt}
          width={heroSpec.width}
          height={heroSpec.height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${objectPosition}`}
        />
      </picture>

      {/* Darker, Consistent Mobile Overlay for High-Contrast Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none sm:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,26,18,0.82) 0%, rgba(12,26,18,0.72) 45%, rgba(12,26,18,0.94) 100%)',
        }}
      />

      {/* Desktop Forest-Charcoal Scrim */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,32,23,0.62) 0%, rgba(16,32,23,0.4) 38%, rgba(16,32,23,0.9) 100%)',
        }}
      />

      {/* Top Row: Clean Aligned Breadcrumb + Share Control */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-8 pt-[88px] sm:pt-28 flex items-center justify-between gap-3 sm:gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#E8EFE6] sm:text-[#E5ECE3] min-w-0 overflow-hidden"
        >
          <Link to="/" className="hover:text-white underline-offset-4 hover:underline transition-colors shrink-0">
            Home
          </Link>
          <span className="text-[#A8B9A6] shrink-0" aria-hidden="true">/</span>
          <Link
            to={parentCrumb.to}
            state={parentCrumb.state}
            className="hover:text-white underline-offset-4 hover:underline transition-colors shrink-0"
          >
            {parentCrumb.label}
          </Link>
          <span className="text-[#A8B9A6] shrink-0" aria-hidden="true">/</span>
          <span
            aria-current="page"
            className="text-[#D2DFCF] sm:text-[#C7D6C4] truncate max-w-[165px] sm:max-w-[320px]"
          >
            {post.title}
          </span>
        </nav>

        <button
          type="button"
          onClick={onShare}
          aria-label="Share this travel guide"
          className="min-h-[38px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg border border-white/25 bg-[#102117]/80 sm:bg-[#162B20]/60 hover:bg-[#1A3C2B] text-[#FAF8F3] text-xs font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          id="btn-blog-share"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#CFE0CB]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Editorial Headline Lockup */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-8 pt-8 pb-8 sm:pt-14 sm:pb-14">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <p className="text-[11px] sm:text-[13px] font-medium tracking-[0.05em] sm:tracking-[0.06em] text-[#D7E4D4] sm:text-[#D3E0D0] leading-snug">
            {resolvedEyebrow}
          </p>

          <h1
            className="text-[28px] leading-[1.15] sm:text-5xl lg:text-[54px] font-display font-semibold text-[#FAF8F3] tracking-tight sm:leading-[1.08] break-words"
            style={{ textWrap: 'balance' }}
          >
            {post.title}
          </h1>

          <p className="text-[15px] leading-[1.6] sm:text-lg lg:text-xl font-sans text-[#EDF2EB] sm:text-[#E7ECE5] max-w-2xl sm:leading-relaxed">
            {subtitleText}
          </p>

          <div className="pt-2 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
            <a
              href="#article-start"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-5 py-2.5 rounded-lg bg-[#F7F5EE] hover:bg-white text-[#1A3C2B] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>{ctaLabel}</span>
              <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-[13px] text-[#DCE6DA] sm:text-[#D3E0D0]">
              <span>{post.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {formattedDate}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
});

export default CoorgEditorialHero;
