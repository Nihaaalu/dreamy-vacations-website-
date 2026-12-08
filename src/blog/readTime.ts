import { COORG_2_DAY_SUMMARY } from './coorg2DayItineraryPdf';
import { stripInlineLinks } from './inlineLinksCore';
import type { BlogPost, BlogPostInput } from './types';

export const READING_WORDS_PER_MINUTE = 200;

function countWords(text?: string): number {
  if (!text) return 0;
  const cleaned = stripInlineLinks(text).replace(/<[^>]+>/g, ' ').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function countWordList(list?: string[]): number {
  if (!list || list.length === 0) return 0;
  let total = 0;
  for (const item of list) total += countWords(item);
  return total;
}

/**
 * Single shared word-count calculation based on the visible editorial content
 * rendered for an article (excluding navigation chrome and site boilerplate).
 */
export function calculateArticleWordCount(post: BlogPost | BlogPostInput, slug?: string): number {
  const effectiveSlug = slug || post.canonicalSlug || '';
  const isFlagshipPlacesGuide = effectiveSlug === 'places-to-visit-in-coorg';

  let words =
    countWords(post.title) +
    countWords(post.heroSubtitle) +
    countWordList(post.intro);

  if (!isFlagshipPlacesGuide) {
    words += countWordList(post.discoverPoints) + countWords(post.conclusion);

    if (post.quickSummary) {
      words +=
        countWords(post.quickSummary.heading) +
        countWords(post.quickSummary.subtitle);
      for (const item of post.quickSummary.items) {
        words += countWords(item.label) + countWords(item.value);
      }
    }

    if (post.visitorInfo) {
      words +=
        countWords(post.visitorInfo.heading) +
        countWords(post.visitorInfo.subtitle) +
        countWords(post.visitorInfo.note);
      for (const item of post.visitorInfo.items) {
        words += countWords(item.label) + countWords(item.value);
      }
    }

    if (post.highlights) {
      for (const item of post.highlights) {
        words += countWords(item.label) + countWords(item.value);
      }
    }

    if (post.stayRecommendation) {
      words +=
        countWords(post.stayRecommendation.heading) +
        countWords(post.stayRecommendation.text);
    }
  }

  if (effectiveSlug === 'coorg-trip-plan-2-days') {
    for (const day of COORG_2_DAY_SUMMARY) {
      words += countWords(day.dayHeading);
      for (const stop of day.items) {
        words += countWords(stop.time) + countWords(stop.title);
      }
    }
  }

  const renderedSections = isFlagshipPlacesGuide
    ? post.sections.filter((sec) => Boolean(sec.attractions || sec.routePlanner))
    : post.sections;

  for (const sec of renderedSections) {
    words +=
      countWords(sec.heading) +
      countWordList(sec.paragraphs) +
      countWordList(sec.bullets) +
      countWords(sec.callout?.title) +
      countWords(sec.callout?.text) +
      countWords(sec.pullQuote?.text) +
      countWords(sec.pullQuote?.note);

    if (sec.subsections) {
      for (const sub of sec.subsections) {
        words +=
          countWords(sub.heading) +
          countWordList(sub.paragraphs) +
          countWordList(sub.bullets);
      }
    }

    if (sec.table) {
      words += countWords(sec.table.caption) + countWordList(sec.table.headers);
      for (const row of sec.table.rows) {
        words += countWordList(row);
      }
    }

    if (sec.routePlanner) {
      words +=
        countWords(sec.routePlanner.intro) +
        countWords(sec.routePlanner.disclaimer);
      for (const region of sec.routePlanner.regions) {
        words +=
          countWords(region.region) +
          countWords(region.title) +
          countWordList(region.stops) +
          countWords(region.note) +
          countWords(region.distanceNote);
      }
    }

    if (sec.attractions) {
      for (const attr of sec.attractions) {
        words +=
          countWords(attr.name) +
          countWords(attr.tagline) +
          countWords(attr.summary) +
          countWords(attr.tip);

        if (!isFlagshipPlacesGuide) {
          words += countWords(attr.whyVisit) + countWords(attr.howToReach);
        }

        const d = attr.details;
        words +=
          countWords(d.location) +
          countWords(d.distance) +
          countWords(d.distanceMadikeri) +
          countWords(d.duration) +
          countWords(d.bestTime) +
          countWords(d.visitingHours) +
          countWords(d.entryFee) +
          countWords(d.parkingAccessibility) +
          countWords(d.transportRequirements) +
          countWords(d.seasonalRestrictions);

        if (d.sessions) {
          for (const ses of d.sessions) {
            words +=
              countWords(ses.label) +
              countWords(ses.time) +
              countWords(ses.note);
          }
        }
        if (d.entryFees) {
          for (const fee of d.entryFees) {
            words += countWords(fee.label) + countWords(fee.value);
          }
        }
        if (d.specialAttraction) {
          words +=
            countWords(d.specialAttraction.label) +
            countWords(d.specialAttraction.time);
        }
      }
    }
  }

  for (const faq of post.faqs || []) {
    words += countWords(faq.q) + countWords(faq.a);
  }

  return words;
}

export function calculateReadTimeMinutes(post: BlogPost | BlogPostInput, slug?: string): number {
  const words = calculateArticleWordCount(post, slug);
  return Math.max(1, Math.round(words / READING_WORDS_PER_MINUTE));
}

export function getArticleReadTime(post: BlogPost | BlogPostInput, slug?: string): string {
  return `${calculateReadTimeMinutes(post, slug)} min read`;
}

/**
 * Normalizes a post map so every entry's `readTime` is derived from the single
 * shared word-count calculation (~200 wpm) rather than hardcoded per-post strings.
 */
export function withCalculatedReadTime(
  posts: Record<string, BlogPostInput | BlogPost>
): Record<string, BlogPost> {
  const normalized: Record<string, BlogPost> = {};
  for (const [slug, post] of Object.entries(posts)) {
    normalized[slug] = {
      ...post,
      readTime: getArticleReadTime(post, slug),
    };
  }
  return normalized;
}
