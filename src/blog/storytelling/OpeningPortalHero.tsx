import { memo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ChevronRight, ChevronDown, Share2, Check } from 'lucide-react';
import type { BlogPost } from '../types';
import { SCENE_PALETTES, type ArticleStoryConfig } from './sceneThemes';
import CoorgDioramaArt from './CoorgDioramaArt';
import { useIsMobile, useSceneViewport } from './useViewportPerf';

interface OpeningPortalHeroProps {
  post: BlogPost;
  storyConfig: ArticleStoryConfig;
  copied: boolean;
  onShare: () => void;
  formattedDate: string;
}

/**
 * Full-screen illustrated Coorg travel campaign opening.
 * - Preserves exact desktop and mobile design, copy, typography, and artwork composition.
 * - Uses desktop-only scroll parallax so mobile renders smoothly with zero scroll-listener cost.
 */
const OpeningPortalHero = memo(function OpeningPortalHero({
  post,
  storyConfig,
  copied,
  onShare,
  formattedDate,
}: OpeningPortalHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const runwayRef = useRef<HTMLDivElement>(null);
  const { isActive } = useSceneViewport(runwayRef, true);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 28,
    restDelta: 0.001,
  });

  const backY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const zoomScale = useTransform(smoothProgress, [0, 1], [1.0, 1.07]);
  const foliageSpread = useTransform(smoothProgress, [0, 0.9], [0, 76]);
  const frontY = useTransform(smoothProgress, [0, 1], [0, -20]);
  const titleY = useTransform(smoothProgress, [0, 0.85], [0, -26]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.55, 0.95], [1, 0.96, 0.12]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.22], [1, 0]);

  const useDesktopParallax = !isMobile && !prefersReducedMotion;
  const subtitleText = post.heroSubtitle || post.metaDesc;
  const palette = SCENE_PALETTES[storyConfig.openingScene];

  const titleAlignmentClass =
    palette.titleAlign === 'right'
      ? 'md:ml-auto md:mr-6 md:text-right md:items-end'
      : palette.titleAlign === 'left'
        ? 'md:mr-auto md:ml-6 md:text-left md:items-start'
        : 'mx-auto text-center items-center';

  return (
    <header
      ref={runwayRef}
      className="relative w-full md:min-h-[112vh] bg-[#f6f0e4]"
      aria-label="Article introduction"
    >
      <div className="relative md:sticky md:top-0 w-full min-h-[78svh] sm:min-h-[88svh] md:h-[100svh] overflow-hidden flex flex-col justify-between">
        <CoorgDioramaArt
          scene={storyConfig.openingScene}
          backY={useDesktopParallax ? backY : undefined}
          zoomScale={useDesktopParallax ? zoomScale : undefined}
          foliageSpread={useDesktopParallax ? foliageSpread : undefined}
          frontY={useDesktopParallax ? frontY : undefined}
          isHero
          isActive={isActive}
          shouldLoad
          isMobile={isMobile}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[7] pointer-events-none"
          style={{
            background:
              palette.titleAlign === 'right'
                ? 'radial-gradient(ellipse 56% 36% at 68% 26%, rgba(251,246,234,0.74) 0%, rgba(251,246,234,0.34) 52%, rgba(251,246,234,0) 84%)'
                : palette.titleAlign === 'left'
                  ? 'radial-gradient(ellipse 56% 36% at 34% 26%, rgba(251,246,234,0.74) 0%, rgba(251,246,234,0.34) 52%, rgba(251,246,234,0) 84%)'
                  : 'radial-gradient(ellipse 68% 36% at 50% 25%, rgba(251,246,234,0.76) 0%, rgba(251,246,234,0.34) 54%, rgba(251,246,234,0) 86%)',
          }}
        />

        <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-22 sm:pt-28 flex items-center justify-between gap-2">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-medium text-[#2f2217] bg-[#fbf7ee]/90 sm:bg-[#fbf7ee]/74 sm:backdrop-blur-sm px-2.5 sm:px-3 py-1 rounded-full min-w-0"
          >
            <Link to="/" className="hover:text-[#1f4a33] transition-colors shrink-0">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-[#7a624b] shrink-0" aria-hidden="true" />
            <Link to="/blog" className="hover:text-[#1f4a33] transition-colors shrink-0">
              Blog
            </Link>
            <ChevronRight className="w-3 h-3 text-[#7a624b] shrink-0 hidden sm:block" aria-hidden="true" />
            <span className="text-[#1f4a33] font-semibold hidden sm:inline truncate max-w-[220px]">
              {post.category}
            </span>
          </nav>

          <button
            type="button"
            onClick={onShare}
            aria-label="Share this travel guide"
            className="min-h-[38px] sm:min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fbf7ee]/90 sm:bg-[#fbf7ee]/74 hover:bg-[#1f4a33] text-[#2f2217] hover:text-[#fbf8f1] sm:backdrop-blur-sm text-[11px] font-medium transition-colors cursor-pointer shrink-0"
            id="btn-blog-share"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1f4a33]" aria-hidden="true" />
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

        <motion.div
          style={useDesktopParallax ? { y: titleY, opacity: titleOpacity } : undefined}
          className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-10 flex-grow flex flex-col justify-start pt-4 sm:pt-7 md:pt-8"
        >
          <div className={`max-w-3xl flex flex-col space-y-2 sm:space-y-3 ${titleAlignmentClass}`}>
            <div className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] font-sub font-semibold tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[#1c452f]">
              <span className="hidden sm:inline-block w-6 h-px bg-[#1c452f]/50" aria-hidden="true" />
              <span>{storyConfig.eyebrow}</span>
              <span className="hidden sm:inline-block w-6 h-px bg-[#1c452f]/50" aria-hidden="true" />
            </div>

            <h1
              className="text-[30px] sm:text-5xl md:text-[62px] lg:text-[72px] font-display font-bold uppercase text-[#1e140c] tracking-[0.02em] leading-[1.03]"
              style={{
                textWrap: 'balance',
                textShadow:
                  '0 1px 22px rgba(251, 246, 234, 0.94), 0 0 42px rgba(251, 246, 234, 0.7)',
              }}
            >
              {post.title}
            </h1>

            <p
              className="text-[14.5px] sm:text-lg md:text-[20px] font-display italic font-medium text-[#2d2015] max-w-xl leading-snug"
              style={{
                textShadow:
                  '0 1px 16px rgba(251, 246, 234, 0.96), 0 0 28px rgba(251, 246, 234, 0.74)',
              }}
            >
              {subtitleText}
            </p>

            <div
              className="flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs font-sub tracking-[0.12em] uppercase text-[#4b3828] pt-0.5"
              style={{
                textShadow: '0 1px 12px rgba(251, 246, 234, 0.95)',
              }}
            >
              <span>{post.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {formattedDate}</span>
            </div>
          </div>
        </motion.div>

        <div className="relative z-20 pb-20 sm:pb-9 flex flex-col items-center">
          <motion.a
            href="#article-start"
            style={useDesktopParallax ? { opacity: cueOpacity } : undefined}
            className="min-h-[44px] sm:min-h-[38px] inline-flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-full bg-[#192c20]/90 sm:bg-[#192c20]/78 hover:bg-[#1f4a33] text-[#fbf7ee] sm:backdrop-blur-sm transition-colors"
          >
            <span className="text-[10px] sm:text-[11px] font-sub font-semibold tracking-[0.2em] uppercase">
              {storyConfig.scrollCue}
            </span>
            <ChevronDown className="w-4 h-4 text-[#f0d8a8] coorg-scroll-pulse" aria-hidden="true" />
          </motion.a>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-20 sm:h-24 z-[8] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(246,240,228,0) 0%, rgba(246,240,228,0.68) 72%, rgba(246,240,228,1) 100%)',
          }}
        />
      </div>
    </header>
  );
});

export default OpeningPortalHero;
