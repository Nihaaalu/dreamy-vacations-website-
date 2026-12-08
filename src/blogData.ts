import { GUIDES_POSTS } from './blog/guidesPosts';
import { ITINERARY_POSTS } from './blog/itineraryPosts';
import { KUSHALNAGAR_TIBETAN_POSTS } from './blog/kushalnagarTibetanPosts';
import { MADIKERI_WESTERN_POSTS } from './blog/madikeriWesternPosts';
import { MIGRATED_TRAVEL_GUIDES as RAW_MIGRATED_TRAVEL_GUIDES } from './blog/migratedTravelGuides';
import { PLACES_TO_VISIT_POST } from './blog/placesToVisitPost';
import {
  calculateArticleWordCount,
  calculateReadTimeMinutes,
  getArticleReadTime,
  withCalculatedReadTime,
} from './blog/readTime';
import { STAY_POSTS } from './blog/stayPosts';
import type {
  BlogCategory,
  BlogFAQ,
  BlogHighlight,
  BlogLink,
  BlogPost,
  BlogSection,
  BlogTable,
} from './blog/types';

export type {
  BlogCategory,
  BlogFAQ,
  BlogHighlight,
  BlogLink,
  BlogPost,
  BlogSection,
  BlogTable,
};

export { calculateArticleWordCount, calculateReadTimeMinutes, getArticleReadTime };

export const MIGRATED_TRAVEL_GUIDES: Record<string, BlogPost> =
  withCalculatedReadTime(RAW_MIGRATED_TRAVEL_GUIDES);

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Places & Attractions',
  'Complete Travel Guides',
  'Itineraries',
  'Kushalnagar & Tibetan Culture',
  'Madikeri & Western Coorg',
  'Where to Stay',
];

export const CANONICAL_BLOG_POSTS: Record<string, BlogPost> = withCalculatedReadTime({
  ...PLACES_TO_VISIT_POST,
  ...GUIDES_POSTS,
  ...ITINERARY_POSTS,
  ...KUSHALNAGAR_TIBETAN_POSTS,
  ...MADIKERI_WESTERN_POSTS,
  ...STAY_POSTS,
});

export const MIGRATED_BLOG_REDIRECTS: Record<string, string> = {
  'coorg-trip-plan-2-days': '/travel-guide/coorg-trip-plan-2-days',
  '2-day-coorg-itinerary': '/travel-guide/coorg-trip-plan-2-days',
  'coorg-weekend-trip': '/travel-guide/coorg-trip-plan-2-days',
  '3-day-coorg-itinerary': '/travel-guide/coorg-trip-plan-3-days',
  'coorg-trip-plan-3-days': '/travel-guide/coorg-trip-plan-3-days',
  'where-to-stay-in-coorg': '/travel-guide/best-place-to-stay-in-coorg',
  'best-place-to-stay-in-coorg': '/travel-guide/best-place-to-stay-in-coorg',
  'best-hotels-in-kushalnagar': '/travel-guide/best-place-to-stay-in-coorg',
  'best-resorts-in-kushalnagar': '/travel-guide/best-place-to-stay-in-coorg',
  'coorg-luxury-stay': '/travel-guide/best-place-to-stay-in-coorg',
  'resorts-near-kushalnagar': '/travel-guide/best-place-to-stay-in-coorg',
};

export const BLOG_POSTS: Record<string, BlogPost> = {
  ...CANONICAL_BLOG_POSTS,
};

export interface CanonicalGuideEntry {
  key: string;
  path: string;
  data: BlogPost;
}

export const ALL_CANONICAL_GUIDES: CanonicalGuideEntry[] = [
  ...Object.entries(MIGRATED_TRAVEL_GUIDES).map(([key, data]) => ({
    key,
    path: data.canonicalPath || `/travel-guide/${key}`,
    data,
  })),
  ...Object.entries(CANONICAL_BLOG_POSTS).map(([key, data]) => ({
    key,
    path: `/blog/${key}`,
    data,
  })),
];

export function resolveGuideCard(slug: string): CanonicalGuideEntry | null {
  if (CANONICAL_BLOG_POSTS[slug]) {
    return {
      key: slug,
      path: `/blog/${slug}`,
      data: CANONICAL_BLOG_POSTS[slug],
    };
  }
  if (MIGRATED_TRAVEL_GUIDES[slug]) {
    const data = MIGRATED_TRAVEL_GUIDES[slug];
    return {
      key: slug,
      path: data.canonicalPath || `/travel-guide/${slug}`,
      data,
    };
  }
  const redirectTarget = MIGRATED_BLOG_REDIRECTS[slug];
  if (redirectTarget) {
    const targetKey = redirectTarget.replace(/^\/travel-guide\//, '');
    const data = MIGRATED_TRAVEL_GUIDES[targetKey];
    if (data) {
      return {
        key: targetKey,
        path: redirectTarget,
        data,
      };
    }
  }
  return null;
}

export function resolveCanonicalBlogSlug(slug?: string): string {
  if (!slug) return 'complete-coorg-travel-guide';
  if (CANONICAL_BLOG_POSTS[slug]) return slug;
  return 'complete-coorg-travel-guide';
}
