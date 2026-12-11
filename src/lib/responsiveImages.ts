import {
  OPTIMIZED_IMAGES_MANIFEST,
  type OptimizedImageEntry,
  type OptimizedImageVariant,
} from './optimizedImagesManifest';

export interface ResponsiveImageSpec {
  fallbackSrc: string;
  webpSrcSet?: string;
  sizes: string;
  defaultWebpSrc?: string;
  width: number;
  height: number;
}

export function getOptimizedEntry(keyOrUrl: string): OptimizedImageEntry | undefined {
  if (!keyOrUrl) return undefined;
  const direct = OPTIMIZED_IMAGES_MANIFEST[keyOrUrl];
  if (direct) return direct;

  try {
    const decoded = decodeURIComponent(keyOrUrl);
    if (OPTIMIZED_IMAGES_MANIFEST[decoded]) {
      return OPTIMIZED_IMAGES_MANIFEST[decoded];
    }
    const encoded = decoded
      .split('/')
      .map((seg, idx) => (idx === 0 && seg === '' ? '' : encodeURIComponent(seg)))
      .join('/');
    if (OPTIMIZED_IMAGES_MANIFEST[encoded]) {
      return OPTIMIZED_IMAGES_MANIFEST[encoded];
    }
  } catch {
    // Ignore malformed URI sequences
  }

  return undefined;
}

/**
 * Picks the smallest optimized WebP variant whose width is >= targetWidth,
 * or the largest available variant when the source image is narrower.
 */
export function getBestWebpVariant(
  keyOrUrl: string,
  targetWidth: number
): OptimizedImageVariant | undefined {
  const entry = getOptimizedEntry(keyOrUrl);
  if (!entry || entry.variants.length === 0) return undefined;

  const sorted = [...entry.variants].sort((a, b) => a.w - b.w);
  for (const variant of sorted) {
    if (variant.w >= targetWidth) return variant;
  }
  return sorted[sorted.length - 1];
}

/**
 * Builds a responsive WebP srcset string between minWidth and maxWidth.
 * Never upscales past native dimensions; always returns at least one variant if available.
 */
export function getResponsiveWebpSrcSet(
  keyOrUrl: string,
  options: { minWidth?: number; maxWidth?: number } = {}
): string | undefined {
  const entry = getOptimizedEntry(keyOrUrl);
  if (!entry || entry.variants.length === 0) return undefined;

  const minW = options.minWidth ?? 480;
  const maxW = options.maxWidth ?? 960;

  const sorted = [...entry.variants].sort((a, b) => a.w - b.w);
  let filtered = sorted.filter((v) => v.w >= minW && v.w <= maxW);

  if (filtered.length === 0) {
    // Source image may be narrower than minW (e.g. raja.jpeg 273px) or only larger variants exist
    const underMax = sorted.filter((v) => v.w <= maxW);
    filtered = underMax.length > 0 ? [underMax[underMax.length - 1]] : [sorted[0]];
  }

  return filtered.map((v) => `${v.src} ${v.w}w`).join(', ');
}

/**
 * Unified specification shared by CoorgEditorialHero, BlogPostDetail, BlogList,
 * CoorgDestinationShowcase, DreamyBaseFinale, and prerenderPlugin so prerendered HTML
 * and React select the exact same WebP resource without duplicate downloads.
 */
export function getResponsiveImageSpec(
  keyOrUrl: string,
  options: {
    sizes: string;
    minWidth?: number;
    maxWidth?: number;
    fallbackWidth?: number;
    fallbackHeight?: number;
  }
): ResponsiveImageSpec {
  const entry = getOptimizedEntry(keyOrUrl);
  const webpSrcSet = getResponsiveWebpSrcSet(keyOrUrl, {
    minWidth: options.minWidth ?? 480,
    maxWidth: options.maxWidth ?? 960,
  });
  const defaultVariant = getBestWebpVariant(keyOrUrl, options.maxWidth ?? 960);

  return {
    fallbackSrc: keyOrUrl,
    webpSrcSet,
    sizes: options.sizes,
    defaultWebpSrc: defaultVariant?.src,
    width: entry?.width ?? options.fallbackWidth ?? 960,
    height: entry?.height ?? options.fallbackHeight ?? 640,
  };
}

/**
 * Exact shared sizes attribute for full-bleed blog hero images so <link rel="preload">,
 * prerendered <picture>, and React CoorgEditorialHero always select the identical variant.
 */
export const BLOG_HERO_SIZES = '100vw';
export const BLOG_CARD_SIZES = '(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 360px';
export const BLOG_FEATURED_CARD_SIZES = '(max-width: 767px) 94vw, 480px';
export const BLOG_INLINE_SIZES = '(max-width: 767px) 92vw, 960px';

export function getBlogHeroPreloadTagHtml(heroImg: string): string {
  const spec = getResponsiveImageSpec(heroImg, {
    sizes: BLOG_HERO_SIZES,
    minWidth: 480,
    maxWidth: 960,
  });
  if (!spec.webpSrcSet) {
    return `<link rel="preload" as="image" href="${heroImg}" fetchpriority="high" />`;
  }
  return `<link rel="preload" as="image" type="image/webp" imagesrcset="${spec.webpSrcSet}" imagesizes="${spec.sizes}" fetchpriority="high" />`;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderPrerenderPictureHtml(options: {
  src: string;
  alt: string;
  sizes: string;
  minWidth?: number;
  maxWidth?: number;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
  pictureClassName?: string;
  fallbackWidth?: number;
  fallbackHeight?: number;
}): string {
  const spec = getResponsiveImageSpec(options.src, {
    sizes: options.sizes,
    minWidth: options.minWidth ?? 480,
    maxWidth: options.maxWidth ?? 960,
    fallbackWidth: options.fallbackWidth,
    fallbackHeight: options.fallbackHeight,
  });

  const loadingAttr = options.loading ? ` loading="${options.loading}"` : '';
  const priorityAttr = options.fetchPriority ? ` fetchpriority="${options.fetchPriority}"` : '';
  const classAttr = options.className ? ` class="${escapeAttr(options.className)}"` : '';
  const imgTag = `<img src="${escapeAttr(spec.fallbackSrc)}" alt="${escapeAttr(options.alt)}" width="${spec.width}" height="${spec.height}"${loadingAttr}${priorityAttr} decoding="async"${classAttr} />`;

  if (!spec.webpSrcSet) {
    return imgTag;
  }

  const picClassAttr = options.pictureClassName ? ` class="${escapeAttr(options.pictureClassName)}"` : '';
  return `<picture${picClassAttr}><source type="image/webp" srcset="${escapeAttr(spec.webpSrcSet)}" sizes="${escapeAttr(spec.sizes)}" />${imgTag}</picture>`;
}
