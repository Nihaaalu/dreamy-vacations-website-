import {
  CANONICAL_BLOG_METADATA,
  MIGRATED_TRAVEL_GUIDE_METADATA,
  resolveCanonicalBlogSlug,
  type BlogChunkKey,
} from './blogMetadata';
import { getArticleReadTime } from './readTime';
import type { BlogPost, BlogPostInput } from './types';

const loadedChunkCache = new Map<BlogChunkKey, Promise<Record<string, BlogPost>>>();
const resolvedPostCache = new Map<string, BlogPost>();

function normalizeChunkPosts(
  rawPosts: Record<string, BlogPostInput | BlogPost>,
  routePrefix: '/blog' | '/travel-guide'
): Record<string, BlogPost> {
  const result: Record<string, BlogPost> = {};
  for (const [slug, post] of Object.entries(rawPosts)) {
    const normalized: BlogPost = {
      ...post,
      readTime: getArticleReadTime(post, slug),
    };
    result[slug] = normalized;
    resolvedPostCache.set(`${routePrefix}:${slug}`, normalized);
  }
  return result;
}

function loadChunk(chunkKey: BlogChunkKey): Promise<Record<string, BlogPost>> {
  const existing = loadedChunkCache.get(chunkKey);
  if (existing) return existing;

  const loaderPromise = (async () => {
    switch (chunkKey) {
      case 'places': {
        const mod = await import('./placesToVisitPost');
        return normalizeChunkPosts(mod.PLACES_TO_VISIT_POST, '/blog');
      }
      case 'guides': {
        const mod = await import('./guidesPosts');
        return normalizeChunkPosts(mod.GUIDES_POSTS, '/blog');
      }
      case 'itinerary': {
        const mod = await import('./itineraryPosts');
        return normalizeChunkPosts(mod.ITINERARY_POSTS, '/blog');
      }
      case 'kushalnagar': {
        const mod = await import('./kushalnagarTibetanPosts');
        return normalizeChunkPosts(mod.KUSHALNAGAR_TIBETAN_POSTS, '/blog');
      }
      case 'madikeri': {
        const mod = await import('./madikeriWesternPosts');
        return normalizeChunkPosts(mod.MADIKERI_WESTERN_POSTS, '/blog');
      }
      case 'stay': {
        const mod = await import('./stayPosts');
        return normalizeChunkPosts(mod.STAY_POSTS, '/blog');
      }
      case 'migrated': {
        const mod = await import('./migratedTravelGuides');
        return normalizeChunkPosts(mod.MIGRATED_TRAVEL_GUIDES, '/travel-guide');
      }
    }
  })();

  loadedChunkCache.set(chunkKey, loaderPromise);
  return loaderPromise;
}

export function getCachedBlogPost(
  routePrefix: '/blog' | '/travel-guide',
  slug?: string
): BlogPost | null {
  if (routePrefix === '/travel-guide') {
    if (!slug) return null;
    return resolvedPostCache.get(`/travel-guide:${slug}`) || null;
  }
  const canonicalSlug = resolveCanonicalBlogSlug(slug);
  return resolvedPostCache.get(`/blog:${canonicalSlug}`) || null;
}

export async function loadBlogPostByRoute(
  routePrefix: '/blog' | '/travel-guide',
  slug?: string
): Promise<BlogPost | null> {
  if (routePrefix === '/travel-guide') {
    if (!slug || !MIGRATED_TRAVEL_GUIDE_METADATA[slug]) return null;
    const cached = resolvedPostCache.get(`/travel-guide:${slug}`);
    if (cached) return cached;
    const chunk = await loadChunk('migrated');
    return chunk[slug] || null;
  }

  const canonicalSlug = resolveCanonicalBlogSlug(slug);
  const cached = resolvedPostCache.get(`/blog:${canonicalSlug}`);
  if (cached) return cached;

  const meta =
    CANONICAL_BLOG_METADATA[canonicalSlug] ||
    CANONICAL_BLOG_METADATA['complete-coorg-travel-guide'];
  const chunk = await loadChunk(meta.sourceChunk);
  return chunk[meta.slug] || null;
}
