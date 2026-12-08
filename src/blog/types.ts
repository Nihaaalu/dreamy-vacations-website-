export type BlogCategory =
  | 'Places & Attractions'
  | 'Complete Travel Guides'
  | 'Itineraries'
  | 'Kushalnagar & Tibetan Culture'
  | 'Madikeri & Western Coorg'
  | 'Where to Stay';

export interface BlogFAQ {
  q: string;
  a: string;
}

export interface BlogHighlight {
  label: string;
  value: string;
}

export interface BlogLink {
  label: string;
  to: string;
}

export interface BlogDirectionsLink {
  label: string;
  mapsQuery: string;
}

export interface BlogVisitorInfo {
  heading: string;
  subtitle?: string;
  items: { label: string; value: string }[];
  note?: string;
  directions?: BlogDirectionsLink;
}

export interface BlogSubsection {
  id?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  directions?: BlogDirectionsLink;
}

export interface BlogTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface BlogAttraction {
  id: string;
  number?: number;
  name: string;
  tagline: string;
  summary: string;
  whyVisit?: string;
  howToReach?: string;
  sceneId?: string;
  sceneSubtitle?: string;
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  details: {
    region?: string;
    location: string;
    distance: string;
    distanceMadikeri?: string;
    duration: string;
    bestTime: string;
    visitingHours?: string;
    sessions?: { label: string; time: string; note?: string }[];
    entryFee?: string;
    entryFees?: { label: string; value: string }[];
    tableEntryFee?: string;
    specialAttraction?: { label: string; time: string };
    parkingAccessibility?: string;
    transportRequirements?: string;
    seasonalRestrictions?: string;
    quickTimingFee?: string;
    mapsQuery?: string;
  };
  tip: string;
  guideLink?: BlogLink;
  layout?: 'split-left' | 'split-right' | 'wide' | 'editorial';
}

export interface BlogRouteGroup {
  region: string;
  title: string;
  stops: string[];
  note: string;
  distanceNote: string;
}

export interface BlogRoutePlanner {
  intro?: string;
  disclaimer: string;
  regions: BlogRouteGroup[];
}

export interface BlogTocGroup {
  region: string;
  subtitle?: string;
  sectionId: string;
  items: { id: string; label: string }[];
}

export interface BlogQuickSummary {
  heading?: string;
  subtitle?: string;
  items: { label: string; value: string }[];
}

export interface BlogSection {
  id: string;
  regionLabel?: string;
  heading: string;
  paragraphs?: string[];
  subsections?: BlogSubsection[];
  attractions?: BlogAttraction[];
  bullets?: string[];
  table?: BlogTable;
  routePlanner?: BlogRoutePlanner;
  pullQuote?: {
    text: string;
    note?: string;
  };
  sectionBanner?: {
    src: string;
    alt: string;
    caption?: string;
  };
  links?: BlogLink[];
  directions?: BlogDirectionsLink;
  callout?: {
    title: string;
    text: string;
  };
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
}

export interface BlogPost {
  title: string;
  heroSubtitle?: string;
  seoTitle: string;
  metaDesc: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: BlogCategory;
  heroImg: string;
  heroAlt: string;
  heroCaption?: string;
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  featuredRank?: number;
  discoverPoints?: string[];
  visitorInfo?: BlogVisitorInfo;
  quickSummary?: BlogQuickSummary;
  tocGroups?: BlogTocGroup[];
  intro: string[];
  sections: BlogSection[];
  highlights?: BlogHighlight[];
  relatedSlugs: string[];
  stayRecommendation?: {
    heading: string;
    text: string;
    links: BlogLink[];
  };
  conclusion: string;
  faqs: BlogFAQ[];
  structuredType: 'Article' | 'BlogPosting';
  lastVerifiedDate?: string;
  sources?: { label: string; url: string }[];
  attractionSchema?: {
    name: string;
    description: string;
    addressLocality: string;
    isAccessibleForFree?: boolean;
    openingHours?: string;
  };
  isAccommodationGuide?: boolean;
  canonicalSlug?: string;
  canonicalPath?: string;
}

/**
 * Authoring input type for blog articles. `readTime` is intentionally omitted so
 * every article's reading time is calculated automatically (~200 wpm) from its
 * actual editorial text via `withCalculatedReadTime`.
 */
export type BlogPostInput = Omit<BlogPost, 'readTime'>;
