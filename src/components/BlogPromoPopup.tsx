import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';

const SESSION_STORAGE_KEY = 'dv_blog_promo_shown_v1';

const DEFAULT_PROMO_MESSAGE =
  'Enjoy a comfortable stay at Dreamy Vacations, Kushalnagar, while exploring Coorg.';

// Page-specific messages and distances preserved for the four Bylakuppe & Golden Temple blog articles
const BYLAKUPPE_BLOG_MESSAGES: Record<string, string> = {
  '/blog/bylakuppe-tibetan-settlement-guide':
    'Planning to explore Bylakuppe? Stay at Dreamy Vacations, approximately 12–15 minutes away.',
  '/blog/namdroling-monastery-golden-temple-guide':
    'Visiting the Golden Temple? Dreamy Vacations is approximately 12 minutes away.',
  '/blog/tibetan-food-in-bylakuppe':
    'Exploring Tibetan food in Bylakuppe? Stay at Dreamy Vacations, approximately 12–15 minutes away.',
  '/blog/places-near-golden-temple':
    'Exploring attractions near the Golden Temple? Stay at Dreamy Vacations, approximately 12 minutes away.',
};

// Surviving blog articles hosted at /travel-guide/* after SEO URL consolidation
const MIGRATED_BLOG_ARTICLE_ROUTES = new Set([
  '/travel-guide/coorg-trip-plan-2-days',
  '/travel-guide/coorg-trip-plan-3-days',
  '/travel-guide/best-place-to-stay-in-coorg',
]);

// Redirected legacy /blog/* slugs (avoid firing before React Router completes the redirect)
const REDIRECTED_BLOG_ROUTES = new Set([
  '/blog/coorg-trip-plan-2-days',
  '/blog/2-day-coorg-itinerary',
  '/blog/coorg-weekend-trip',
  '/blog/3-day-coorg-itinerary',
  '/blog/coorg-trip-plan-3-days',
  '/blog/where-to-stay-in-coorg',
  '/blog/best-place-to-stay-in-coorg',
  '/blog/best-hotels-in-kushalnagar',
  '/blog/best-resorts-in-kushalnagar',
  '/blog/coorg-luxury-stay',
]);

function isBlogArticleRoute(normalizedPath: string): boolean {
  if (MIGRATED_BLOG_ARTICLE_ROUTES.has(normalizedPath)) {
    return true;
  }
  if (!normalizedPath.startsWith('/blog/') || REDIRECTED_BLOG_ROUTES.has(normalizedPath)) {
    return false;
  }
  const slug = normalizedPath.slice('/blog/'.length);
  return slug.length > 0 && !slug.includes('/');
}

// In-memory fallback in case sessionStorage is unavailable in restricted contexts
let shownInMemorySession = false;

function hasShownPromoInSession(): boolean {
  if (shownInMemorySession) return true;
  try {
    return window.sessionStorage.getItem(SESSION_STORAGE_KEY) === '1';
  } catch {
    return shownInMemorySession;
  }
}

function markPromoShownInSession(): void {
  shownInMemorySession = true;
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
  } catch {
    // Fallback flag already set
  }
}

/**
 * Compact, non-blocking promotional popup shown once per browsing session
 * strictly on blog article pages (/blog/:slug and migrated /travel-guide/* articles).
 * Styled in Dreamy Vacations' black (#111111), beige (#e2d7c5), and brown (#6b5b4b) palette.
 */
export default function BlogPromoPopup() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const isEligibleRoute = isBlogArticleRoute(normalizedPath);
  const promoMessage = BYLAKUPPE_BLOG_MESSAGES[normalizedPath] ?? DEFAULT_PROMO_MESSAGE;
  const [isVisible, setIsVisible] = useState(false);
  const shownPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    // Hide immediately on non-eligible routes or after navigating away from the route where it appeared
    if (!isEligibleRoute) {
      setIsVisible(false);
      return;
    }

    if (shownPathnameRef.current && shownPathnameRef.current !== normalizedPath) {
      setIsVisible(false);
      return;
    }

    if (hasShownPromoInSession()) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (hasShownPromoInSession()) return;
      markPromoShownInSession();
      shownPathnameRef.current = normalizedPath;
      setIsVisible(true);
    }, 900);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isEligibleRoute, normalizedPath]);

  useEffect(() => {
    if (!isVisible) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVisible(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  const handleClose = () => {
    markPromoShownInSession();
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && isEligibleRoute && (
        <motion.aside
          key="blog-promo-popup"
          role="dialog"
          aria-modal="false"
          aria-labelledby="blog-promo-heading"
          aria-describedby="blog-promo-message"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 sm:inset-x-auto sm:right-6 mx-auto sm:mx-0 z-[35] w-auto max-w-[348px] sm:w-[344px] rounded-2xl bg-[#111111]/[0.97] text-[#e2d7c5] border border-[#6b5b4b]/60 shadow-[0_18px_48px_rgba(0,0,0,0.52)] overflow-hidden pointer-events-auto"
          style={{
            bottom: 'calc(max(0.75rem, env(safe-area-inset-bottom)) + 3.6rem)',
          }}
          id="blog-promo-popup"
        >
          {/* Subtle warm brown brand accent strip */}
          <div className="h-[3px] w-full bg-gradient-to-r from-[#6b5b4b] via-[#b8a188] to-[#6b5b4b]" />

          <div className="relative px-5 pt-4 pb-5">
            {/* Visible Close (×) Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close promotional popup"
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#1d1916] hover:bg-[#6b5b4b] text-[#e2d7c5] hover:text-white border border-[#6b5b4b]/50 inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2d7c5]"
              id="blog-promo-close-btn"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="pr-9 space-y-2">
              <p className="text-[10px] font-sub font-semibold uppercase tracking-[0.22em] text-[#b8a188]">
                Dreamy Vacations · Kushalnagar
              </p>

              <h2
                id="blog-promo-heading"
                className="font-display text-[22px] sm:text-[23px] font-semibold text-[#e2d7c5] leading-[1.2] tracking-tight"
              >
                Planning a Trip to Coorg?
              </h2>

              <p
                id="blog-promo-message"
                className="text-[13px] sm:text-[13.5px] leading-[1.58] text-[#e2d7c5]/82 font-light"
              >
                {promoMessage}
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#6b5b4b]/30">
              <a
                href="https://www.dreamyvacations.in/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#e2d7c5] hover:bg-[#6b5b4b] text-[#0d0d0d] hover:text-white border border-[#e2d7c5]/30 font-sub font-semibold text-[11.5px] uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2d7c5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
                id="blog-promo-cta-btn"
              >
                <span>Explore Dreamy Vacations</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
