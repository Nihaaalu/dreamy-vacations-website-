import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import {
  ALL_CANONICAL_GUIDES,
  BLOG_CATEGORIES,
  CANONICAL_BLOG_POSTS,
  MIGRATED_TRAVEL_GUIDES,
  resolveGuideCard,
} from '../blogData';
import { GUIDES_DATA, type GuideData } from '../guidesData';
import type { BlogPost } from './types';
import { COORG_2_DAY_SUMMARY } from './coorg2DaySummaryData';
import { ALL_CANONICAL_GUIDE_METADATA } from './blogMetadata';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import { renderInlineLinksHtml, stripInlineLinks } from './inlineLinksCore';
import {
  ABOUT_PAGE_CONTENT,
  ACCOMMODATION_CATEGORY_ITEMS,
  CONTACT_PAGE_CONTENT,
  HOME_PAGE_CONTENT,
  RESORT_CONTACT_INFO,
  ROOMS_PAGE_CONTENT,
} from '../sitePagesContent';
import {
  BLOG_CARD_SIZES,
  BLOG_FEATURED_CARD_SIZES,
  BLOG_HERO_SIZES,
  BLOG_INLINE_SIZES,
  getBlogHeroPreloadTagHtml,
  renderPrerenderPictureHtml,
} from '../lib/responsiveImages';

const SITE_ORIGIN = 'https://www.dreamyvacations.in';
const GOOGLE_MAPS_URL = RESORT_CONTACT_INFO.googleMapsUrl;
const WHATSAPP_URL = getWhatsAppEnquiryUrl('/');
const REDIRECTED_TRAVEL_GUIDE_SLUGS = new Set(['resorts-near-kushalnagar']);

function toAbsoluteEncodedImageUrl(imgPath: string): string {
  const fullUrl = imgPath.startsWith('http') ? imgPath : `${SITE_ORIGIN}${imgPath}`;
  return encodeURI(fullUrl);
}

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'Dreamy Vacations',
  url: `${SITE_ORIGIN}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_ORIGIN}/images/logo/logo.png`,
  },
  telephone: '+91 99029 60484',
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_ORIGIN}/#website`,
  url: `${SITE_ORIGIN}/`,
  name: 'Dreamy Vacations',
  publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  inLanguage: 'en-IN',
};

const FLAGSHIP_GLANCE_ROWS = [
  ['01. Namdroling Monastery (Golden Temple)', 'Eastern Coorg (Bylakuppe)', '~6 km (1.5–2 hrs)', 'Approx. 7:00 AM – 7:00 PM · Entry: Free (confirm locally)', 'Tibetan culture, architecture, families & seniors', 'Cauvery Nisargadhama, Harangi Dam, Bylakuppe cafés'],
  ['02. Cauvery Nisargadhama', 'Eastern Coorg (Kushalnagar)', '~4 km (1–1.5 hrs)', 'Approx. 9:00 AM – 5:00 PM · Approx. ₹60 wkdays / ₹80 wkends (confirm locally)', 'Bamboo groves, hanging bridge, kids & midday shade', 'Golden Temple, Harangi Dam, Dubare Elephant Camp'],
  ['03. Dubare Elephant Camp', 'Eastern Coorg (Cauvery Belt)', '~14 km (2–2.5 hrs)', 'Approx. 9:00–11:00 AM & 4:00–5:30 PM · Approx. ₹170 wkdays / ₹275 wkends (confirm locally)', 'Scheduled elephant sessions, riverbanks & families', 'Chiklihole Reservoir, Cauvery Nisargadhama, Golden Temple'],
  ['04. Harangi Dam & Tree Park', 'Eastern Coorg (Hudgur)', '~9 km (1–1.5 hrs)', 'Approx. 9:00 AM – 7:30 PM (Fountain ~7:00–7:30 PM) · Approx. ₹30 (confirm locally)', 'Reservoir backwaters, monsoon spillways & evening musical fountain', 'Harangi Elephant Camp, Cauvery Nisargadhama, Namdroling Monastery'],
  ['05. Chiklihole Reservoir', 'Eastern Coorg (Dubare Edge)', '~14–16 km (45–60 mins)', 'Approx. 9:00 AM – 5:00 PM · Entry: Free (confirm locally)', 'Quiet semicircular spillway, late-afternoon light & photography', 'Dubare Elephant Camp, Cauvery Nisargadhama'],
  ['06. Abbey Falls', 'Madikeri & Central Coorg', '~37 km (~8 km from Madikeri · 45–60 mins)', 'Approx. 9:00 AM – 5:00 PM · Nominal gate fee (confirm locally)', 'Coffee-plantation waterfall & monsoon cascades', 'Omkareshwara Temple, Madikeri Fort, Raja’s Seat'],
  ['07. Raja’s Seat', 'Madikeri & Western Hills', '~31 km (~1 km from Madikeri · 45–75 mins)', 'Approx. 5:30 AM – 7:30 PM · Nominal gate fee (confirm locally)', 'Golden-hour valley views, sunrise mist & easy paths', 'Omkareshwara Temple, Madikeri Fort, Abbey Falls'],
  ['08. Mandalpatti Viewpoint', 'Madikeri & Western Highlands', '~48–50 km (~18–20 km from Madikeri · 2.5–3 hrs)', 'Daylight hours · Licensed 4x4 jeep & checkpost fee (confirm locally)', '360° Pushpagiri mountain ridges & morning cloud seas', 'Abbey Falls (on the return road into Madikeri)'],
  ['09. Talacauvery & Bhagamandala', 'Southern / Southwestern Coorg', '~74 km (~44 km from Madikeri · 2.5–3 hrs)', 'Approx. 6:00 AM – 6:30 PM · Free temple entry (confirm locally)', 'Sacred Cauvery origin, Triveni Sangama & hill views', 'Bhagamandala Sri Bhagandeshwara Temple & Brahmagiri ridge'],
  ['10. Omkareshwara Temple, Madikeri', 'Madikeri Town (Central Coorg)', '~31 km (~1 km from Madikeri · 30–45 mins)', 'Approx. 6:30 AM–12:00 PM & 5:00–8:00 PM · Free (confirm locally)', '1820 Indo-Islamic & Kodava architecture, quiet Kalyani tank', 'Madikeri Fort, Raja’s Seat, Abbey Falls'],
];

const PLACE_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/places/gold.jpeg': { width: 743, height: 1020 },
  '/images/places/nisa.jpeg': { width: 1440, height: 960 },
  '/images/places/dubare.jpeg': { width: 1280, height: 640 },
  '/images/places/harangi.jpeg': { width: 750, height: 400 },
  '/images/places/chick.jpeg': { width: 1020, height: 501 },
  '/images/places/ab.jpeg': { width: 1200, height: 1200 },
  '/images/places/raja.jpeg': { width: 273, height: 205 },
  '/images/places/md.jpeg': { width: 1440, height: 960 },
  '/images/places/tala.png': { width: 1448, height: 1086 },
  '/images/places/omkar.png': { width: 1086, height: 1448 },
};

const KNOWN_PUBLIC_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  ...PLACE_IMAGE_DIMENSIONS,
  '/images/Act/swim.jpeg': { width: 1536, height: 1024 },
  '/images/rooms/df1/df1.jpeg': { width: 578, height: 768 },
  '/images/couple%20Rooms/C1.jpg': { width: 578, height: 768 },
  '/images/family/f1.jpeg': { width: 1448, height: 1086 },
  '/images/gallery/unnamed.webp': { width: 765, height: 1020 },
  '/images/gallery/unnamed%20(1).webp': { width: 1360, height: 1020 },
  '/images/gallery/unnamed%20(2).webp': { width: 765, height: 1020 },
  '/images/gallery/unnamed%20(3).webp': { width: 765, height: 1020 },
  '/images/resort/dreamy-vacations-cottage-porch.webp': { width: 1360, height: 1020 },
  '/images/resort/dreamy-vacations-courtyard.webp': { width: 765, height: 1020 },
  '/images/resort/dreamy-vacations-swimming-pool.webp': { width: 765, height: 1020 },
  '/images/resort/dreamy-vacations-garden-walkway.webp': { width: 765, height: 1020 },
  '/images/resort/dreamy-vacations-evening-dining.webp': { width: 765, height: 1020 },
};

const ROOM_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

function resolveFirstPublicFolderImage(
  folderName: string,
  fallback: { src: string; width: number; height: number }
): { src: string; width: number; height: number } {
  const dirPath = path.resolve(process.cwd(), 'public', 'images', folderName);
  if (!fs.existsSync(dirPath)) return fallback;
  const files = fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && ROOM_IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  if (files.length === 0) return fallback;
  const src = `/images/${encodeURIComponent(folderName)}/${encodeURIComponent(files[0])}`;
  const dims = KNOWN_PUBLIC_IMAGE_DIMENSIONS[src] || { width: fallback.width, height: fallback.height };
  return { src, width: dims.width, height: dims.height };
}

const LODGING_SCHEMA = {
  '@type': 'LodgingBusiness',
  '@id': `${SITE_ORIGIN}/#lodging`,
  name: 'Dreamy Vacations',
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/images/logo/logo.png`,
  image: [
    `${SITE_ORIGIN}/images/rooms/df1/df1.jpeg`,
    `${SITE_ORIGIN}/images/gallery/unnamed%20(1).webp`,
    `${SITE_ORIGIN}/images/Act/swim.jpeg`,
  ],
  description:
    'Family and group accommodation property in Chikkathur Village near Kushalnagar, Coorg with couples rooms, multi-bed family rooms, group stays, outdoor swimming pool, rain dance, indoor games, Wi-Fi, and on-site parking.',
  telephone: '+91 99029 60484',
  hasMap: GOOGLE_MAPS_URL,
  checkinTime: '12:00',
  checkoutTime: '11:00',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Harangi Reservoir Road, Chikkathur Village',
    addressLocality: 'Kushalnagar',
    addressRegion: 'Karnataka',
    postalCode: '571232',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 12.48626,
    longitude: 75.940539,
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Outdoor Swimming Pool', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Rain Dance Area', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Indoor Games', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Campfire Area (Subject to Weather & Availability)', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free On-site Parking', value: true },
  ],
};

interface StaticRoomMeta {
  id: string;
  name: string;
  occupancy: string;
  size: string;
  description: string;
  longDescription: string;
  image: string;
  amenities: string[];
  facilities: string[];
}

const STATIC_ROOMS: StaticRoomMeta[] = [
  {
    id: 'standard-family-room',
    name: 'Standard Family Room',
    occupancy: '2 Adults',
    size: '380 sq.ft.',
    description:
      'An exceptionally spacious room equipped with a comfortable double-bed, suitable for couples or small families seeking a quiet stay near Kushalnagar.',
    longDescription:
      'Our Standard Family Room provides a functional, comfortable staying option with one double bed, modern ensuite bathroom fittings, hot water, LED TV, and direct access to the swimming pool and recreation areas.',
    image: '/images/rooms/df1/df1.jpeg',
    amenities: ['1 Double Bed', 'Flat-screen LED TV', 'Attached modern bathroom', '24/7 hot water', 'Daily housekeeping'],
    facilities: ['Swimming Pool Access', 'Rain Dance', 'Indoor Games', 'Free Wi-Fi', 'On-site Parking'],
  },
  {
    id: 'deluxe-family-room',
    name: 'Deluxe Family Room',
    occupancy: '2 Adults',
    size: '420 sq.ft.',
    description:
      'Upgraded spaciousness featuring a private balcony overlooking the resort swimming pool and landscaped gardens.',
    longDescription:
      'The Deluxe Family Room combines warm wooden false ceilings, tray lighting, a comfortable double bed, in-room seating, tea and coffee maker, and a balcony overlooking the pool and courtyard gardens.',
    image: '/images/rooms/df1/df1.jpeg',
    amenities: [
      '1 Double Bed',
      'Balcony with pool & garden view',
      'Wooden false ceiling with tray lighting',
      'Tea & Coffee maker',
      'Attached modern bathroom',
    ],
    facilities: ['Swimming Pool Access', 'Rain Dance', 'Indoor Games', 'Free Wi-Fi', 'Balcony View'],
  },
  {
    id: 'superior-deluxe-double',
    name: 'Superior Deluxe Double',
    occupancy: '4 Adults',
    size: '320 sq.ft.',
    description:
      'Two-double-bed family room with custom wooden ceiling details, warm ambient lighting, and comfortable sleeping capacity for up to four guests.',
    longDescription:
      'Designed for families of three to four guests who prefer staying together in one room, the Superior Deluxe Double features two double beds, custom wood headboards, ambient lighting, seating area, and attached bathroom.',
    image: '/images/resort/dreamy-vacations-cottage-porch.webp',
    amenities: ['2 Double Beds', 'Custom wood ceiling & ambient lighting', 'Attached modern bathroom', 'Tea & Coffee maker', 'LED TV'],
    facilities: ['Swimming Pool Access', 'Rain Dance', 'Indoor Games', 'Free Wi-Fi', 'On-site Parking'],
  },
  {
    id: 'triple-room',
    name: 'Triple Room',
    occupancy: '6 Adults',
    size: '350 sq.ft.',
    description:
      'Three-double-bed multi-guest room ideal for larger joint families, friends traveling together, or group stays in Coorg.',
    longDescription:
      'Configured with three comfortable double beds and orthopaedic mattresses, the Triple Room accommodates up to six guests together with ensuite washroom, 24-hour hot water, seating space, and full access to resort facilities.',
    image: '/images/resort/dreamy-vacations-evening-dining.webp',
    amenities: ['3 Double Beds', 'Orthopaedic mattresses', 'Modern ensuite washroom', '24-hour hot water', 'LED TV'],
    facilities: ['Swimming Pool Access', 'Rain Dance', 'Indoor Games', 'Free Wi-Fi', 'On-site Parking'],
  },
];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function stripHtmlTags(str: string): string {
  return str.replace(/<[^>]+>/g, '');
}

function extractHeadParts(distHtml: string): { gtmBlock: string; assetTags: string } {
  const gtmMatch = distHtml.match(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/);
  const gtmBlock = gtmMatch
    ? gtmMatch[0]
    : `<!-- Google Tag Manager -->
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      (function () {
        var gtmId = 'GTM-5QVCGLMJ';
        function loadGtm() {
          if (window.__dvGtmLoaded || document.querySelector('script[src*="googletagmanager.com/gtm.js?id=' + gtmId + '"]')) {
            window.__dvGtmLoaded = true;
            return;
          }
          window.__dvGtmLoaded = true;
          window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtm.js?id=' + gtmId;
          document.head.appendChild(s);
        }
        var interactionEvents = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
        function onInteraction() {
          for (var i = 0; i < interactionEvents.length; i++) {
            window.removeEventListener(interactionEvents[i], onInteraction);
          }
          loadGtm();
        }
        for (var i = 0; i < interactionEvents.length; i++) {
          window.addEventListener(interactionEvents[i], onInteraction, { once: true, passive: true });
        }
        function scheduleIdleLoad() {
          if ('requestIdleCallback' in window) {
            window.requestIdleCallback(loadGtm, { timeout: 2500 });
          } else {
            window.setTimeout(loadGtm, 1500);
          }
        }
        if (document.readyState === 'complete') {
          scheduleIdleLoad();
        } else {
          window.addEventListener('load', scheduleIdleLoad, { once: true });
        }
      })();
    </script>
    <!-- End Google Tag Manager -->`;

  const assetMatches =
    distHtml.match(/<(?:script type="module"|link rel="(?:modulepreload|stylesheet)")[^>]*>(?:<\/script>)?/g) || [];
  return {
    gtmBlock,
    assetTags: assetMatches.join('\n    '),
  };
}

function renderSiteHeader(): string {
  return `<header class="py-4 px-6 border-b border-white/10 flex justify-between items-center" role="banner">
        <a href="/" aria-label="Dreamy Vacations Resort Homepage">
          <picture>
            <source srcset="/images/logo/logo.webp" type="image/webp" />
            <img src="/images/logo/logo.png" alt="Dreamy Vacations Resort Logo" width="280" height="159" class="h-9 w-auto object-contain" />
          </picture>
        </a>
        <nav aria-label="Main Navigation" class="flex flex-wrap gap-4 text-xs font-medium uppercase tracking-wider text-[#e2d7c5]">
          <a href="/rooms" class="hover:text-white">Rooms</a>
          <a href="/rooms/families" class="hover:text-white">Family Rooms</a>
          <a href="/gallery" class="hover:text-white">Gallery</a>
          <a href="/about" class="hover:text-white">About</a>
          <a href="/blog" class="hover:text-white">Blog</a>
          <a href="/trip-planner" class="hover:text-white">Trip Planner</a>
          <a href="/booking" class="px-4 py-1.5 bg-[#6b5b4b] text-white rounded-full">Enquire Now</a>
        </nav>
      </header>`;
}

function renderSiteFooter(): string {
  return `<footer class="py-12 px-6 border-t border-white/10 bg-[#080808] text-white/60 text-xs">
        <div class="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 class="text-[#e2d7c5] font-semibold uppercase tracking-wider mb-3">Dreamy Vacations</h3>
            <p class="leading-relaxed">Family and group accommodation property in Chikkathur Village near Kushalnagar, Coorg with outdoor swimming pool, rain dance, indoor games, Wi-Fi, and on-site parking.</p>
          </div>
          <div>
            <h3 class="text-[#e2d7c5] font-semibold uppercase tracking-wider mb-3">Accommodation</h3>
            <ul class="space-y-2">
              <li><a href="/rooms" class="hover:text-white">All Rooms &amp; Property Overview</a></li>
              <li><a href="/rooms/families" class="hover:text-white">Family Rooms in Coorg</a></li>
              <li><a href="/rooms/couples" class="hover:text-white">Rooms for Couples</a></li>
              <li><a href="/rooms/group-booking" class="hover:text-white">Group Booking</a></li>
              <li><a href="/gallery" class="hover:text-white">Gallery</a></li>
              <li><a href="/about" class="hover:text-white">About Us</a></li>
              <li><a href="/contact" class="hover:text-white">Contact &amp; Directions</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-[#e2d7c5] font-semibold uppercase tracking-wider mb-3">Coorg Travel Guides</h3>
            <ul class="space-y-2">
              <li><a href="/blog/places-to-visit-in-coorg" class="hover:text-white">Best Places to Visit in Coorg</a></li>
              <li><a href="/travel-guide/coorg-trip-plan-2-days" class="hover:text-white">Coorg Trip Plan (2 Days)</a></li>
              <li><a href="/blog/best-time-to-visit-coorg" class="hover:text-white">Best Time to Visit Coorg</a></li>
              <li><a href="/travel-guide/best-place-to-stay-in-coorg" class="hover:text-white">Where to Stay in Coorg</a></li>
              <li><a href="/blog/bylakuppe-tibetan-settlement-guide" class="hover:text-white">Bylakuppe &amp; Golden Temple</a></li>
              <li><a href="/blog/kushalnagar-tourist-places" class="hover:text-white">Kushalnagar Tourist Places</a></li>
              <li><a href="/trip-planner" class="hover:text-white">Coorg Trip Planner</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-[#e2d7c5] font-semibold uppercase tracking-wider mb-3">Location &amp; Contact</h3>
            <p>Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.</p>
            <p class="mt-2"><a href="tel:+919902960484" class="text-[#e2d7c5]">+91 99029 60484</a></p>
            <p class="mt-1"><a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="underline text-[#e2d7c5]">View on Google Maps</a></p>
          </div>
        </div>
      </footer>`;
}

interface PageShellOptions {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article';
  robotsContent?: string;
  omitCanonical?: boolean;
  extraHeadTags?: string;
  schemas: Record<string, unknown>[];
  bodyHtml: string;
  gtmBlock: string;
  assetTags: string;
}

function renderHtmlDocument(opts: PageShellOptions): string {
  const ogType = opts.ogType || 'website';
  const ogImageAlt = opts.ogImageAlt || opts.title;
  const robotsContent =
    opts.robotsContent || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const canonicalTag = opts.omitCanonical
    ? ''
    : `\n    <link rel="canonical" href="${escapeHtml(opts.canonical)}" />`;
  const ogUrlTag = opts.omitCanonical
    ? ''
    : `\n    <meta property="og:url" content="${escapeHtml(opts.canonical)}" />`;
  const jsonLdScript =
    opts.schemas.length > 0
      ? `<script id="dynamic-seo-jsonld" type="application/ld+json">${safeJsonLd({
          '@context': 'https://schema.org',
          '@graph': opts.schemas,
        })}</script>`
      : '';

  return `<!doctype html>
<html lang="en">
  <head>
    ${opts.gtmBlock}
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(opts.title)}</title>
    <meta name="description" content="${escapeHtml(opts.description)}" />
    <meta name="robots" content="${escapeHtml(robotsContent)}" />${canonicalTag}
    <link rel="icon" type="image/png" href="/images/logo/logo.png" />
    <link rel="preload" as="font" href="/fonts/cormorant-garamond-latin.woff2" type="font/woff2" crossorigin />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Dreamy Vacations" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="${escapeHtml(opts.title)}" />
    <meta property="og:description" content="${escapeHtml(opts.description)}" />${ogUrlTag}
    <meta property="og:image" content="${escapeHtml(opts.ogImage)}" />
    <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(opts.title)}" />
    <meta name="twitter:description" content="${escapeHtml(opts.description)}" />
    <meta name="twitter:image" content="${escapeHtml(opts.ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />
    ${opts.extraHeadTags || ''}
    ${jsonLdScript}
    ${opts.assetTags}
  </head>
  <body class="bg-[#0d0d0d] text-white">
    <div id="root">
      ${renderSiteHeader()}
      ${opts.bodyHtml}
      ${renderSiteFooter()}
    </div>
  </body>
</html>`;
}

function buildHomepageRootHtml(): string {
  const accommodationCardsHtml = ACCOMMODATION_CATEGORY_ITEMS.map(
    (category) => `<article class="bg-[#141414] border border-white/5 rounded-xl overflow-hidden">
              <a href="${escapeHtml(category.route)}" aria-label="Explore ${escapeHtml(category.title)}" class="block">
                ${renderPrerenderPictureHtml({
                  src: category.staticCoverImage,
                  alt: category.coverAlt,
                  sizes: '(max-width: 767px) 92vw, 400px',
                  minWidth: 480,
                  maxWidth: 640,
                  loading: 'lazy',
                  className: 'w-full h-56 object-cover',
                  fallbackWidth: category.staticCoverWidth,
                  fallbackHeight: category.staticCoverHeight,
                })}
              </a>
              <div class="p-5">
                <h3 class="font-display text-lg text-white mb-2">
                  <a href="${escapeHtml(category.route)}" class="hover:text-[#e2d7c5]">${escapeHtml(category.title)}</a>
                </h3>
                <p class="text-xs text-white/60 mb-4 leading-relaxed">${escapeHtml(category.homeDescription)}</p>
                <a href="${escapeHtml(category.route)}" class="text-xs text-[#e2d7c5] font-semibold hover:underline">Explore &rarr;</a>
              </div>
            </article>`
  ).join('\n            ');

  const facilitiesHtml = HOME_PAGE_CONTENT.facilities.items
    .map(
      (fac) => `<div class="p-4 bg-[#141414] rounded-lg">
              <h3 class="font-semibold text-sm text-[#e2d7c5] mb-1">${escapeHtml(fac.name)}</h3>
              <p class="text-xs text-white/60">${escapeHtml(fac.desc)}</p>
            </div>`
    )
    .join('\n            ');

  const galleryHtml = HOME_PAGE_CONTENT.gallery.staticPreviewImages
    .map((img) =>
      renderPrerenderPictureHtml({
        src: img.src,
        alt: img.alt,
        sizes: '(max-width: 767px) 92vw, 400px',
        minWidth: 480,
        maxWidth: 640,
        loading: 'lazy',
        className: 'w-full h-72 object-cover rounded-xl',
        fallbackWidth: img.width,
        fallbackHeight: img.height,
      })
    )
    .join('\n            ');

  const attractionCardsHtml = HOME_PAGE_CONTENT.attractions.cards
    .map(
      (card) => `<article class="bg-[#141414] p-4 rounded-lg space-y-2">
              <p class="text-[10px] font-mono text-[#e2d7c5] uppercase">${escapeHtml(card.driveLabel)}</p>
              <h3 class="text-[#e2d7c5] font-display text-base"><a href="${escapeHtml(card.to)}" class="hover:underline">${escapeHtml(card.title)}</a></h3>
              <p>${escapeHtml(card.description)}</p>
            </article>`
    )
    .join('\n            ');

  const attractionLinksHtml = [
    ...HOME_PAGE_CONTENT.attractions.primaryLinks,
    ...HOME_PAGE_CONTENT.attractions.secondaryLinks,
  ]
    .map(
      (link) => `<a href="${escapeHtml(link.to)}" class="hover:text-white underline">${escapeHtml(link.label)} &rarr;</a>`
    )
    .join('\n            ');

  const reviewsHtml = HOME_PAGE_CONTENT.reviews.items
    .map(
      (rev) => `<article class="bg-[#141414] p-6 rounded-xl border border-white/5 space-y-4">
              <p class="text-sm text-white/85 italic leading-relaxed">&ldquo;${escapeHtml(rev.text)}&rdquo;</p>
              <div>
                <h3 class="text-sm font-semibold text-white">${escapeHtml(rev.name)}</h3>
                <p class="text-xs text-white/50">Verified Guest Stay &bull; ${escapeHtml(rev.location)}</p>
              </div>
            </article>`
    )
    .join('\n            ');

  return `<div id="root">
      ${renderSiteHeader()}
      <main id="main-content">
        <section class="min-h-screen flex flex-col items-center justify-center py-20 px-6 text-center max-w-4xl mx-auto" aria-labelledby="hero-title">
          <h1 id="hero-title" class="text-4xl md:text-5xl font-display font-medium text-white mb-4">
            <span class="block">${escapeHtml(HOME_PAGE_CONTENT.hero.titleLine1)}</span>
            <span class="block text-lg md:text-xl font-normal text-[#e2d7c5] mt-2 tracking-wide uppercase">${escapeHtml(HOME_PAGE_CONTENT.hero.titleLine2)}</span>
          </h1>
          <p class="text-xs uppercase tracking-[0.25em] text-[#e2d7c5] mb-6 font-semibold">${escapeHtml(HOME_PAGE_CONTENT.hero.tagline)}</p>
          <p class="text-base text-white/80 max-w-xl mx-auto leading-relaxed mb-8">${escapeHtml(HOME_PAGE_CONTENT.hero.description)}</p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="inline-block px-8 py-3.5 bg-[#6b5b4b] text-white font-semibold rounded-full text-xs uppercase tracking-widest hover:bg-[#85725f] transition-colors">Book Now</a>
            <a href="${RESORT_CONTACT_INFO.phoneHref}" class="inline-block px-8 py-3.5 bg-[#6b5b4b] text-white font-semibold rounded-full text-xs uppercase tracking-widest hover:bg-[#85725f] transition-colors">Call Now</a>
          </div>
        </section>

        <section class="py-10 px-6 bg-[#e2d7c5] text-[#0d0d0d] text-center" aria-label="Guest trust highlight">
          <p class="font-display font-medium text-xl max-w-3xl mx-auto">${escapeHtml(HOME_PAGE_CONTENT.trustBar.quote)}</p>
          <p class="text-xs uppercase tracking-[0.18em] text-[#6b5b4b] font-semibold mt-3">${escapeHtml(HOME_PAGE_CONTENT.trustBar.caption)}</p>
        </section>

        <section class="py-16 px-6 max-w-6xl mx-auto border-t border-white/5" aria-labelledby="gallery-preview-heading">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-7">
              <a href="${escapeHtml(HOME_PAGE_CONTENT.galleryPreview.ctaTo)}" aria-label="Explore Dreamy Vacations photo gallery" class="block overflow-hidden rounded-2xl border border-white/10">
                ${renderPrerenderPictureHtml({
                  src: HOME_PAGE_CONTENT.galleryPreview.staticImage,
                  alt: HOME_PAGE_CONTENT.galleryPreview.imageAlt,
                  sizes: '(max-width: 1023px) 92vw, 720px',
                  minWidth: 480,
                  maxWidth: 960,
                  loading: 'lazy',
                  className: 'w-full h-auto object-cover',
                  fallbackWidth: HOME_PAGE_CONTENT.galleryPreview.staticWidth,
                  fallbackHeight: HOME_PAGE_CONTENT.galleryPreview.staticHeight,
                })}
              </a>
            </div>
            <div class="lg:col-span-5 space-y-4">
              <p class="text-xs uppercase tracking-[0.2em] text-[#e2d7c5] font-semibold">${escapeHtml(HOME_PAGE_CONTENT.galleryPreview.eyebrow)}</p>
              <h2 id="gallery-preview-heading" class="text-3xl font-display text-white">${escapeHtml(HOME_PAGE_CONTENT.galleryPreview.heading)}</h2>
              <p class="text-sm text-white/75 leading-relaxed">${escapeHtml(HOME_PAGE_CONTENT.galleryPreview.description)}</p>
              <p class="text-xs text-[#e2d7c5]/70">${escapeHtml(HOME_PAGE_CONTENT.galleryPreview.caption)}</p>
              <a href="${escapeHtml(HOME_PAGE_CONTENT.galleryPreview.ctaTo)}" class="inline-block px-6 py-3 bg-[#e2d7c5] text-[#0d0d0d] rounded-full text-xs uppercase tracking-widest font-semibold">${escapeHtml(HOME_PAGE_CONTENT.galleryPreview.ctaLabel)}</a>
            </div>
          </div>
        </section>

        <section class="py-16 px-6 max-w-5xl mx-auto border-t border-white/5" aria-labelledby="overview-heading">
          <h2 id="overview-heading" class="text-2xl md:text-3xl font-display text-white mb-6 text-center">${escapeHtml(HOME_PAGE_CONTENT.editorialIntro.heading)}</h2>
          <div class="space-y-4 text-sm md:text-base text-white/75 leading-relaxed">
            ${HOME_PAGE_CONTENT.editorialIntro.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n            ')}
          </div>
        </section>

        <section class="py-16 px-6 max-w-6xl mx-auto border-t border-white/5" aria-labelledby="accommodation-heading">
          <h2 id="accommodation-heading" class="text-2xl md:text-3xl font-display text-white mb-4 text-center">${escapeHtml(HOME_PAGE_CONTENT.accommodation.heading)}</h2>
          <p class="text-sm text-white/65 text-center max-w-2xl mx-auto mb-10">${escapeHtml(HOME_PAGE_CONTENT.accommodation.description)}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${accommodationCardsHtml}
          </div>
          <div class="text-center mt-8">
            <a href="${escapeHtml(HOME_PAGE_CONTENT.accommodation.viewAllTo)}" class="inline-block text-xs uppercase tracking-wider text-[#e2d7c5] font-semibold hover:text-white underline">${escapeHtml(HOME_PAGE_CONTENT.accommodation.viewAllLabel)} &rarr;</a>
          </div>
        </section>

        <section class="py-16 px-6 max-w-5xl mx-auto border-t border-white/5" aria-labelledby="amenities-heading">
          <h2 id="amenities-heading" class="text-2xl md:text-3xl font-display text-white mb-8 text-center">${escapeHtml(HOME_PAGE_CONTENT.facilities.heading)}</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            ${facilitiesHtml}
          </div>
        </section>

        <section class="py-16 px-6 max-w-6xl mx-auto border-t border-white/5" aria-labelledby="gallery-heading">
          <h2 id="gallery-heading" class="text-2xl md:text-3xl font-display text-white mb-8 text-center">${escapeHtml(HOME_PAGE_CONTENT.gallery.heading)}</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${galleryHtml}
          </div>
          <div class="text-center mt-8">
            <a href="${escapeHtml(HOME_PAGE_CONTENT.gallery.ctaTo)}" class="inline-block text-xs uppercase tracking-wider text-[#e2d7c5] font-semibold hover:text-white underline">${escapeHtml(HOME_PAGE_CONTENT.gallery.ctaLabel)} &rarr;</a>
          </div>
        </section>

        <section class="py-16 px-6 max-w-6xl mx-auto border-t border-white/5" aria-labelledby="sightseeing-heading">
          <h2 id="sightseeing-heading" class="text-2xl md:text-3xl font-display text-white mb-6 text-center">${escapeHtml(HOME_PAGE_CONTENT.attractions.heading)}</h2>
          <p class="text-sm text-white/70 max-w-3xl mx-auto text-center mb-8 leading-relaxed">${escapeHtml(HOME_PAGE_CONTENT.attractions.description)}</p>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-white/70">
            ${attractionCardsHtml}
          </div>
          <div class="flex flex-wrap justify-center gap-4 mt-8 text-xs font-semibold text-[#e2d7c5]">
            ${attractionLinksHtml}
          </div>
        </section>

        <section class="py-16 px-6 max-w-6xl mx-auto border-t border-white/5" aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" class="text-2xl md:text-3xl font-display text-white mb-8 text-center">${escapeHtml(HOME_PAGE_CONTENT.reviews.heading)}</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${reviewsHtml}
          </div>
        </section>

        <section class="py-16 px-6 max-w-4xl mx-auto border-t border-white/5 text-center" aria-labelledby="contact-heading">
          <h2 id="contact-heading" class="text-2xl md:text-3xl font-display text-white mb-6">${escapeHtml(HOME_PAGE_CONTENT.location.heading)}</h2>
          <address class="not-italic text-sm text-white/70 space-y-2 mb-6">
            <p><strong>${escapeHtml(RESORT_CONTACT_INFO.propertyName)}:</strong> ${escapeHtml(RESORT_CONTACT_INFO.address)}</p>
            <p><strong>Check-in:</strong> ${escapeHtml(RESORT_CONTACT_INFO.checkIn)} &middot; <strong>Check-out:</strong> ${escapeHtml(RESORT_CONTACT_INFO.checkOut)}</p>
            <p><strong>Phone:</strong> <a href="${RESORT_CONTACT_INFO.phoneHref}" class="text-[#e2d7c5] hover:underline">${escapeHtml(RESORT_CONTACT_INFO.phoneDisplay)}</a></p>
            <p><strong>Directions:</strong> <a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="text-[#e2d7c5] hover:underline">Get Directions on Google Maps</a></p>
          </address>
          <a href="/contact" class="inline-block px-6 py-2.5 bg-[#141414] border border-white/10 text-xs uppercase tracking-wider text-white rounded-lg hover:border-[#e2d7c5]">View Driving Directions &amp; Contact Details</a>
        </section>
      </main>
      ${renderSiteFooter()}
    </div>`;
}

function buildBlogIndexHtml(gtmBlock: string, assetTags: string): string {
  const title = 'Coorg Travel Guides & Resources | Dreamy Vacations';
  const description =
    'Browse Coorg travel guides by destination, itinerary, attractions, and accommodation—covering Kushalnagar, Bylakuppe, Madikeri, and practical trip planning.';
  const canonical = `${SITE_ORIGIN}/blog`;
  const ogImage = `${SITE_ORIGIN}/images/places/gold.jpeg`;

  const postsArray = ALL_CANONICAL_GUIDES.map(({ key, path: entryPath, data }) => ({
    slug: key,
    path: entryPath,
    ...data,
  })).sort((a, b) => (a.featuredRank ?? 999) - (b.featuredRank ?? 999));

  const blogSchema = {
    '@type': 'Blog',
    name: 'Dreamy Vacations Coorg Travel Guides & Resources',
    url: canonical,
    description,
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: canonical },
    ],
  };

  const renderBlogCard = (p: (typeof postsArray)[number], isFeatured: boolean): string => {
    const dims = KNOWN_PUBLIC_IMAGE_DIMENSIONS[p.heroImg] || { width: 480, height: 300 };
    const altText = p.heroAlt || p.title;
    return `<article class="bg-[#121212] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <a href="${escapeHtml(p.path)}" class="block overflow-hidden">
                ${renderPrerenderPictureHtml({
                  src: p.heroImg,
                  alt: altText,
                  sizes: isFeatured ? BLOG_FEATURED_CARD_SIZES : BLOG_CARD_SIZES,
                  minWidth: 480,
                  maxWidth: 640,
                  loading: 'lazy',
                  className: 'w-full h-48 object-cover',
                  fallbackWidth: dims.width,
                  fallbackHeight: dims.height,
                })}
              </a>
              <div class="p-5 space-y-2">
                <span class="text-[10px] font-mono text-[#e2d7c5]">${escapeHtml(p.category)} • ${escapeHtml(p.readTime)}</span>
                <h3 class="text-lg font-display text-white">
                  <a href="${escapeHtml(p.path)}" class="hover:text-[#e2d7c5]">${escapeHtml(p.title)}</a>
                </h3>
                <p class="text-xs text-white/65 leading-relaxed">${escapeHtml(p.metaDesc)}</p>
              </div>
            </article>`;
  };

  const seenIndexPaths = new Set<string>();
  const pillarPosts = postsArray
    .filter((p) => {
      if ((p.featuredRank ?? 999) > 4 || seenIndexPaths.has(p.path)) return false;
      seenIndexPaths.add(p.path);
      return true;
    })
    .slice(0, 4);
  const pillarHtml = pillarPosts.map((p) => renderBlogCard(p, true)).join('\n          ');

  const toCategoryAnchorId = (category: string) =>
    `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

  const renderedCategories: Array<{ category: string; id: string; count: number }> = [];
  const categorySectionsHtml = BLOG_CATEGORIES.map((category) => {
    const items = postsArray.filter((p) => {
      if (p.category !== category || seenIndexPaths.has(p.path)) return false;
      seenIndexPaths.add(p.path);
      return true;
    });
    if (items.length === 0) return '';
    const sectionId = toCategoryAnchorId(category);
    renderedCategories.push({ category, id: sectionId, count: items.length });
    const cardsHtml = items.map((p) => renderBlogCard(p, false)).join('\n          ');

    return `<section id="${escapeHtml(sectionId)}" class="space-y-4">
        <h2 class="text-2xl font-display text-[#e2d7c5] border-b border-white/10 pb-2">${escapeHtml(category)}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${cardsHtml}
        </div>
      </section>`;
  })
    .filter(Boolean)
    .join('\n      ');

  const jumpLinksHtml = [
    `<a href="#featured-guides" class="px-3 py-1.5 rounded-lg border border-white/15 bg-[#121212] hover:border-[#e2d7c5] text-xs text-white/85">Essential Guides (${pillarPosts.length})</a>`,
    ...renderedCategories.map(
      ({ category, id, count }) =>
        `<a href="#${escapeHtml(id)}" class="px-3 py-1.5 rounded-lg border border-white/15 bg-[#121212] hover:border-[#e2d7c5] text-xs text-white/85">${escapeHtml(category)} (${count})</a>`
    ),
    `<a href="/trip-planner" class="px-3 py-1.5 rounded-lg border border-[#e2d7c5]/40 bg-[#121212] hover:border-[#e2d7c5] text-xs text-[#e2d7c5]">Interactive Trip Planner</a>`,
  ].join('\n            ');

  const blogHeroPictureHtml = renderPrerenderPictureHtml({
    src: '/images/places/md.jpeg',
    alt: 'Misty green mountain ridges and forests of Coorg in the Western Ghats',
    sizes: BLOG_HERO_SIZES,
    minWidth: 480,
    maxWidth: 960,
    loading: 'eager',
    fetchPriority: 'high',
    className: 'w-full max-h-80 object-cover rounded-2xl',
    fallbackWidth: 1440,
    fallbackHeight: 960,
  });

  const bodyHtml = `<main class="max-w-5xl mx-auto px-6 py-16 space-y-12">
        <nav aria-label="Breadcrumb">
          <ol class="flex flex-wrap gap-2 text-xs text-white/60">
            <li><a href="/">Home</a> /</li>
            <li>Blog</li>
          </ol>
        </nav>
        <header class="space-y-4 text-center">
          ${blogHeroPictureHtml}
          <h1 class="text-4xl font-display text-white">Coorg Travel Guides &amp; Trip Planning Resources</h1>
          <p class="text-sm text-white/75 max-w-2xl mx-auto">Browse our complete library organised by destination, itinerary, attractions, and accommodation—covering Eastern Coorg (Kushalnagar &amp; Bylakuppe), Madikeri, seasons, and practical route planning.</p>
        </header>
        <nav aria-label="Jump to blog category" class="flex flex-wrap items-center justify-center gap-2">
            ${jumpLinksHtml}
        </nav>
        <section id="featured-guides" class="space-y-4">
          <h2 class="text-2xl font-display text-[#e2d7c5] border-b border-white/10 pb-2">Essential Coorg Planning Guides</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${pillarHtml}
          </div>
        </section>
        ${categorySectionsHtml}
      </main>`;

  return renderHtmlDocument({
    title,
    description,
    canonical,
    ogImage,
    ogImageAlt: 'Namdroling Monastery Golden Temple in Bylakuppe near Kushalnagar, Coorg',
    ogType: 'website',
    extraHeadTags: getBlogHeroPreloadTagHtml('/images/places/md.jpeg'),
    schemas: [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, blogSchema, breadcrumbSchema],
    bodyHtml,
    gtmBlock,
    assetTags,
  });
}

function buildBlogPostHtml(
  slug: string,
  post: BlogPost,
  gtmBlock: string,
  assetTags: string,
  routePrefix: '/blog' | '/travel-guide' = '/blog'
): string {
  const canonicalSlug = post.canonicalSlug || slug;
  const isTravelGuideRoute = routePrefix === '/travel-guide';
  const isFlagshipPlacesGuide = !isTravelGuideRoute && canonicalSlug === 'places-to-visit-in-coorg';
  const canonicalPath = isTravelGuideRoute
    ? post.canonicalPath || `/travel-guide/${canonicalSlug}`
    : `/blog/${canonicalSlug}`;
  const canonical = `${SITE_ORIGIN}${canonicalPath}`;
  const fullTitle = post.seoTitle;
  const ogImage = toAbsoluteEncodedImageUrl(post.heroImg);

  const articleSchema = isFlagshipPlacesGuide
    ? {
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        headline: post.title,
        alternativeHeadline: post.heroSubtitle,
        description: post.metaDesc,
        image: {
          '@type': 'ImageObject',
          url: ogImage,
          width: 1440,
          height: 960,
          caption: post.heroAlt || post.title,
        },
        datePublished: `${post.publishedDate}T08:00:00+05:30`,
        dateModified: `${post.updatedDate}T09:00:00+05:30`,
        inLanguage: 'en-IN',
        isAccessibleForFree: true,
        articleSection: post.category,
        keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
        about: {
          '@type': 'Place',
          name: 'Coorg (Kodagu), Karnataka, India',
        },
        author: {
          '@type': 'Organization',
          '@id': `${SITE_ORIGIN}/#editorial-team`,
          name: 'Dreamy Vacations Travel Team',
          url: `${SITE_ORIGIN}/about`,
        },
        publisher: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonical,
        },
      }
    : {
        '@type': post.structuredType === 'Article' ? 'Article' : 'BlogPosting',
        '@id': `${canonical}#article`,
        headline: post.title,
        description: post.metaDesc,
        image: [ogImage],
        datePublished: `${post.publishedDate}T08:00:00+05:30`,
        dateModified: `${post.updatedDate}T09:00:00+05:30`,
        inLanguage: 'en-IN',
        articleSection: post.category,
        keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
        author: {
          '@type': 'Organization',
          '@id': `${SITE_ORIGIN}/#editorial-team`,
          name: 'Dreamy Vacations Travel Team',
          url: `${SITE_ORIGIN}/about`,
        },
        publisher: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonical,
        },
      };

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: post.category,
        item: `${SITE_ORIGIN}/blog`,
      },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
    ],
  };

  const postSchemas: Record<string, unknown>[] = [
    ORGANIZATION_SCHEMA,
    WEBSITE_SCHEMA,
    articleSchema,
    breadcrumbSchema,
  ];

  if (post.isAccommodationGuide) {
    postSchemas.push(LODGING_SCHEMA);
  }

  if (post.attractionSchema) {
    postSchemas.push({
      '@type': 'TouristAttraction',
      '@id': `${canonical}#attraction`,
      name: post.attractionSchema.name,
      description: post.attractionSchema.description,
      image: ogImage,
      url: canonical,
      address: {
        '@type': 'PostalAddress',
        addressLocality: post.attractionSchema.addressLocality,
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
      ...(post.attractionSchema.openingHours
        ? { openingHours: post.attractionSchema.openingHours }
        : {}),
      ...(typeof post.attractionSchema.isAccessibleForFree === 'boolean'
        ? { isAccessibleForFree: post.attractionSchema.isAccessibleForFree }
        : {}),
    });
  }

  if (isFlagshipPlacesGuide) {
    const orderedAttractions = post.sections.flatMap((sec) => sec.attractions || []);
    if (orderedAttractions.length > 0) {
      postSchemas.push({
        '@type': 'ItemList',
        '@id': `${canonical}#destinations-list`,
        name: '10 Best Places to Visit in Coorg',
        description:
          'Geographical guide to the 10 top tourist attractions across Eastern Coorg (Kushalnagar), Madikeri, and Western Coorg.',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: orderedAttractions.length,
        itemListElement: orderedAttractions.map((attr, idx) => {
          const attrImage = attr.image?.src
            ? toAbsoluteEncodedImageUrl(attr.image.src)
            : undefined;
          return {
            '@type': 'ListItem',
            position: attr.number ?? idx + 1,
            item: {
              '@type': 'TouristAttraction',
              name: attr.name,
              description: attr.tagline,
              url: `${canonical}#${attr.id}`,
              ...(attrImage ? { image: attrImage } : {}),
            },
          };
        }),
      });
    }
  }

  if (post.faqs && post.faqs.length > 0) {
    postSchemas.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: stripInlineLinks(faq.a),
        },
      })),
    });
  }

  const discoverHtml = post.discoverPoints?.length
    ? `<section class="space-y-3">
          <h2>What You&apos;ll Discover</h2>
          <ul>${post.discoverPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
        </section>`
    : '';

  const visitorInfoHtml = post.visitorInfo
    ? `<section id="visitor-information" class="space-y-3">
          <h2>${escapeHtml(post.visitorInfo.heading)}</h2>
          ${post.visitorInfo.subtitle ? `<p>${escapeHtml(post.visitorInfo.subtitle)}</p>` : ''}
          <dl>${post.visitorInfo.items
            .map((it) => `<dt>${escapeHtml(it.label)}</dt><dd>${escapeHtml(it.value)}</dd>`)
            .join('')}</dl>
          ${post.visitorInfo.note ? `<p>${escapeHtml(post.visitorInfo.note)}</p>` : ''}
          ${
            post.visitorInfo.directions
              ? `<p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(
                  post.visitorInfo.directions.mapsQuery
                )}" rel="noopener noreferrer">${escapeHtml(post.visitorInfo.directions.label)}</a></p>`
              : ''
          }
        </section>`
    : '';

  const quickSummaryHtml = !post.visitorInfo && post.quickSummary?.items?.length
    ? `<section class="space-y-3">
          <h2>${escapeHtml(post.quickSummary.heading || 'Planning Your Coorg Trip?')}</h2>
          <dl>${post.quickSummary.items
            .map((it) => `<dt>${escapeHtml(it.label)}</dt><dd>${escapeHtml(it.value)}</dd>`)
            .join('')}</dl>
        </section>`
    : '';

  const shouldShowToc = Boolean((post.tocGroups && post.tocGroups.length > 0) || post.sections.length >= 4);
  const tocHtml = shouldShowToc
    ? post.tocGroups?.length
      ? `<nav aria-label="Article table of contents">
            <h2>In This Guide</h2>
            ${post.tocGroups
              .map(
                (g) => `<div><h3><a href="#${escapeHtml(g.sectionId)}">${escapeHtml(g.region)}</a></h3><ul>${g.items
                  .map((item) => `<li><a href="#${escapeHtml(item.id)}">${escapeHtml(item.label)}</a></li>`)
                  .join('')}</ul></div>`
              )
              .join('\n          ')}
          </nav>`
      : `<nav aria-label="Article table of contents">
            <h2>In This Guide</h2>
            <ol>${post.sections
              .map((s) => `<li><a href="#${escapeHtml(s.id)}">${escapeHtml(s.heading)}</a></li>`)
              .join('\n          ')}</ol>
          </nav>`
    : '';

  const sectionsHtml = post.sections
    .map((sec) => {
      const paras = (sec.paragraphs || []).map((p) => `<p>${renderInlineLinksHtml(p, escapeHtml)}</p>`).join('\n          ');
      const pullQuote = sec.pullQuote
        ? `<blockquote><p>${escapeHtml(sec.pullQuote.text)}</p>${
            sec.pullQuote.note ? `<small>${escapeHtml(sec.pullQuote.note)}</small>` : ''
          }</blockquote>`
        : '';
      const attractions = (sec.attractions || [])
        .map((a) => {
          const imgDims = isFlagshipPlacesGuide && a.image ? PLACE_IMAGE_DIMENSIONS[a.image.src] : undefined;
          const imgHtml = a.image
            ? `<figure>${renderPrerenderPictureHtml({
                src: a.image.src,
                alt: a.image.alt,
                sizes: '(max-width: 767px) 94vw, 480px',
                minWidth: 480,
                maxWidth: 960,
                loading: 'lazy',
                fallbackWidth: imgDims?.width,
                fallbackHeight: imgDims?.height,
              })}${
                a.image.caption ? `<figcaption>${escapeHtml(a.image.caption)}</figcaption>` : ''
              }</figure>`
            : '';
          return `<article id="${escapeHtml(a.id)}" class="space-y-3">
            ${imgHtml}
            <h3>${a.number ? `${a.number}. ` : ''}${escapeHtml(a.name)}</h3>
            <p><em>${escapeHtml(a.tagline)}</em></p>
            <p>${escapeHtml(a.summary)}</p>
            ${a.whyVisit ? `<p>${escapeHtml(a.whyVisit)}</p>` : ''}
            ${a.howToReach ? `<p><strong>How to reach:</strong> ${escapeHtml(a.howToReach)}</p>` : ''}
            <dl>
              <dt>Location</dt><dd>${escapeHtml(a.details.location)}</dd>
              <dt>Distance</dt><dd>${escapeHtml(a.details.distance)}${
            a.details.distanceMadikeri ? ` (${escapeHtml(a.details.distanceMadikeri)})` : ''
          }</dd>
              <dt>Suggested visit</dt><dd>${escapeHtml(a.details.duration)}</dd>
              <dt>Best time</dt><dd>${escapeHtml(a.details.bestTime)}</dd>
              ${a.details.visitingHours ? `<dt>Visiting hours</dt><dd>${escapeHtml(a.details.visitingHours)}</dd>` : ''}
              ${
                a.details.sessions?.length
                  ? `<dt>Activity sessions</dt><dd>${escapeHtml(
                      a.details.sessions.map((s) => `${s.label}: ${s.time}`).join(' · ')
                    )}</dd>`
                  : ''
              }
              ${
                a.details.specialAttraction
                  ? `<dt>${escapeHtml(a.details.specialAttraction.label)}</dt><dd>${escapeHtml(
                      a.details.specialAttraction.time
                    )}</dd>`
                  : ''
              }
              ${a.details.entryFee ? `<dt>Entry fee</dt><dd>${escapeHtml(a.details.entryFee)}</dd>` : ''}
              ${
                a.details.entryFees?.length
                  ? `<dt>Entry fee</dt><dd>${escapeHtml(
                      a.details.entryFees.map((f) => `${f.label}: ${f.value}`).join(' · ')
                    )}</dd>`
                  : ''
              }
            </dl>
            <p><strong>Travel Tip:</strong> ${escapeHtml(a.tip)}</p>
          </article>`;
        })
        .join('\n          ');
      const routePlanner = sec.routePlanner
        ? `<div class="space-y-4">
            ${sec.routePlanner.intro ? `<p>${escapeHtml(sec.routePlanner.intro)}</p>` : ''}
            ${sec.routePlanner.regions
              .map(
                (r) => `<div><h3>${escapeHtml(r.region)}: ${escapeHtml(r.title)}</h3><p>${escapeHtml(
                  r.stops.join(' -> ')
                )}</p><p>${escapeHtml(r.note)}</p><p>${escapeHtml(r.distanceNote)}</p></div>`
              )
              .join('\n            ')}
            <p><em>${escapeHtml(sec.routePlanner.disclaimer)}</em></p>
          </div>`
        : '';
      const subs = (sec.subsections || [])
        .map((sub) => {
          const sp = (sub.paragraphs || []).map((p) => `<p>${renderInlineLinksHtml(p, escapeHtml)}</p>`).join('\n            ');
          const sb = sub.bullets?.length
            ? `<ul>${sub.bullets.map((b) => `<li>${renderInlineLinksHtml(b, escapeHtml)}</li>`).join('')}</ul>`
            : '';
          const sd = sub.directions
            ? `<p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(
                sub.directions.mapsQuery
              )}" rel="noopener noreferrer">${escapeHtml(sub.directions.label)}</a></p>`
            : '';
          return `<div class="space-y-2">
            <h3>${escapeHtml(sub.heading)}</h3>
            ${sp}
            ${sb}
            ${sd}
          </div>`;
        })
        .join('\n          ');
      const bullets = sec.bullets?.length
        ? `<ul>${sec.bullets.map((b) => `<li>${renderInlineLinksHtml(b, escapeHtml)}</li>`).join('')}</ul>`
        : '';
      const table = sec.table
        ? `<table>${sec.table.caption ? `<caption>${escapeHtml(sec.table.caption)}</caption>` : ''}<thead><tr>${sec.table.headers
            .map((h) => `<th>${escapeHtml(h)}</th>`)
            .join('')}</tr></thead><tbody>${sec.table.rows
            .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
            .join('')}</tbody></table>`
        : '';
      const directions = sec.directions
        ? `<p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(
            sec.directions.mapsQuery
          )}" rel="noopener noreferrer">${escapeHtml(sec.directions.label)}</a></p>`
        : '';
      const links = sec.links?.length
        ? `<ul>${sec.links.map((l) => `<li><a href="${escapeHtml(l.to)}">${escapeHtml(l.label)}</a></li>`).join('')}</ul>`
        : '';
      const callout = sec.callout
        ? `<aside><strong>${escapeHtml(sec.callout.title)}:</strong> ${renderInlineLinksHtml(sec.callout.text, escapeHtml)}</aside>`
        : '';
      const image = sec.image
        ? `<figure>${renderPrerenderPictureHtml({
            src: sec.image.src,
            alt: sec.image.alt,
            sizes: BLOG_INLINE_SIZES,
            minWidth: 480,
            maxWidth: 960,
            loading: 'lazy',
            fallbackWidth: 960,
            fallbackHeight: 540,
          })}${
            sec.image.caption ? `<figcaption>${escapeHtml(sec.image.caption)}</figcaption>` : ''
          }</figure>`
        : '';

      return `<section id="${escapeHtml(sec.id)}" class="space-y-4">
          <h2>${escapeHtml(sec.heading)}</h2>
          ${paras}
          ${pullQuote}
          ${attractions}
          ${routePlanner}
          ${subs}
          ${bullets}
          ${table}
          ${directions}
          ${links}
          ${callout}
          ${image}
        </section>`;
    })
    .join('\n        ');

  const highlightsHtml = post.highlights?.length
    ? `<section class="space-y-3">
          <h2>Quick Reference &amp; Travel Facts</h2>
          <dl>
            ${post.highlights.map((h) => `<dt>${escapeHtml(h.label)}</dt><dd>${escapeHtml(h.value)}</dd>`).join('')}
          </dl>
        </section>`
    : '';

  const baseStayLinks = post.stayRecommendation?.links || [];
  const defaultStayLinks = [
    { label: 'Family Rooms', to: '/rooms/families' },
    { label: 'Couple Rooms', to: '/rooms/couples' },
    { label: 'Group Booking', to: '/rooms/group-booking' },
    { label: 'Contact & Directions', to: '/contact' },
  ];
  const mergedStayLinks = [...baseStayLinks];
  for (const fallbackLink of defaultStayLinks) {
    if (!mergedStayLinks.some((l) => l.to === fallbackLink.to)) {
      mergedStayLinks.push(fallbackLink);
    }
  }
  const stayHtml = post.stayRecommendation
    ? `<section id="dreamy-vacations-accommodation" class="space-y-3">
          <h2>${escapeHtml(post.stayRecommendation.heading)}</h2>
          <p>${renderInlineLinksHtml(post.stayRecommendation.text, escapeHtml)}</p>
          <ul>${mergedStayLinks
            .map((l) => `<li><a href="${escapeHtml(l.to)}">${escapeHtml(l.label)}</a></li>`)
            .join('')}</ul>
        </section>`
    : '';

  const faqsHtml = post.faqs.length
    ? `<section id="article-faqs" class="space-y-4">
          <h2>Frequently Asked Questions</h2>
          ${post.faqs
            .map((f) => `<div><h3>${escapeHtml(f.q)}</h3><p>${renderInlineLinksHtml(f.a, escapeHtml)}</p></div>`)
            .join('\n          ')}
        </section>`
    : '';

  const seenRelatedPaths = new Set<string>([canonicalPath]);
  const relatedHtml = post.relatedSlugs
    .map((rel) => resolveGuideCard(rel))
    .filter((entry): entry is NonNullable<typeof entry> => {
      if (!entry || seenRelatedPaths.has(entry.path)) return false;
      seenRelatedPaths.add(entry.path);
      return true;
    })
    .map((entry) => `<li><a href="${escapeHtml(entry.path)}">${escapeHtml(entry.data.title)}</a></li>`)
    .join('\n            ');

  const flagshipAttractions = isFlagshipPlacesGuide
    ? post.sections.flatMap((sec) => sec.attractions || [])
    : [];

  const flagshipRouteSection = isFlagshipPlacesGuide
    ? post.sections.find((sec) => sec.id === 'geographical-travel-planner') || null
    : null;

  const flagshipComparisonTableHtml =
    isFlagshipPlacesGuide && flagshipAttractions.length > 0
      ? `<section id="coorg-places-comparison-table" class="space-y-3">
            <h2>10 Best Places in Coorg: Quick Comparison Table</h2>
            <table>
              <thead>
                <tr>
                  <th>Attraction</th>
                  <th>Region</th>
                  <th>Approximate distance from Kushalnagar</th>
                  <th>Suggested visit duration</th>
                  <th>Entry fee (approx. — confirm locally)</th>
                </tr>
              </thead>
              <tbody>
                ${flagshipAttractions
                  .map(
                    (a) => `<tr>
                  <td><a href="#${escapeHtml(a.id)}">${escapeHtml(a.name)}</a></td>
                  <td>${escapeHtml(a.details.region || a.details.location)}</td>
                  <td>${escapeHtml(a.details.distance)}</td>
                  <td>${escapeHtml(a.details.duration)}</td>
                  <td>${escapeHtml(a.details.tableEntryFee || a.details.entryFee || 'Confirm locally on-site')}</td>
                </tr>`
                  )
                  .join('\n                ')}
              </tbody>
            </table>
          </section>`
      : '';

  const flagshipRouteHtml =
    isFlagshipPlacesGuide && flagshipRouteSection && flagshipRouteSection.routePlanner
      ? `<section id="${escapeHtml(flagshipRouteSection.id)}" class="space-y-4">
            <h2>${escapeHtml(flagshipRouteSection.heading)}</h2>
            ${(flagshipRouteSection.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('\n            ')}
            ${flagshipRouteSection.routePlanner.regions
              .map(
                (r) => `<div><h3>${escapeHtml(r.region)}: ${escapeHtml(r.title)}</h3><ul>${r.stops
                  .map((s) => `<li>${escapeHtml(s)}</li>`)
                  .join('')}</ul><p>${escapeHtml(r.note)}</p><p>${escapeHtml(r.distanceNote)}</p></div>`
              )
              .join('\n            ')}
            <p><em>${escapeHtml(flagshipRouteSection.routePlanner.disclaimer)}</em></p>
            ${
              flagshipRouteSection.links?.length
                ? `<ul>${flagshipRouteSection.links
                    .map((l) => `<li><a href="${escapeHtml(l.to)}">${escapeHtml(l.label)}</a></li>`)
                    .join('')}</ul>`
                : ''
            }
          </section>`
      : '';

  const flagshipDestinationsHtml = isFlagshipPlacesGuide
    ? `${post.intro.map((p) => `<p>${renderInlineLinksHtml(p, escapeHtml)}</p>`).join('\n          ')}
          ${flagshipComparisonTableHtml}
          <section aria-labelledby="coorg-visual-journey-heading" class="space-y-6">
            <h2 id="coorg-visual-journey-heading">Top 10 Places to Visit in Coorg</h2>
            ${flagshipAttractions
              .map((a) => {
                const imgDims = a.image ? PLACE_IMAGE_DIMENSIONS[a.image.src] : undefined;
                const imgHtml = a.image
                  ? `<figure>${renderPrerenderPictureHtml({
                      src: a.image.src,
                      alt: a.image.alt,
                      sizes: '(max-width: 767px) 94vw, 480px',
                      minWidth: 480,
                      maxWidth: 960,
                      loading: 'lazy',
                      fallbackWidth: imgDims?.width,
                      fallbackHeight: imgDims?.height,
                    })}</figure>`
                  : '';
                return `<article id="${escapeHtml(a.id)}" class="space-y-3">
              ${imgHtml}
              <h3>${a.number ? `${String(a.number).padStart(2, '0')}. ` : ''}${escapeHtml(a.name)}</h3>
              <p>${escapeHtml(a.tagline)}</p>
              <p>${escapeHtml(a.summary)}</p>
              <dl>
                <dt>Location</dt><dd>${escapeHtml(a.details.location)}</dd>
                <dt>Distance from Kushalnagar</dt><dd>${escapeHtml(a.details.distance)}${
                  a.details.distanceMadikeri ? ` (${escapeHtml(a.details.distanceMadikeri)})` : ''
                }</dd>
                <dt>Recommended Duration</dt><dd>${escapeHtml(a.details.duration)}</dd>
                ${a.details.visitingHours ? `<dt>Opening Hours</dt><dd>${escapeHtml(a.details.visitingHours)}</dd>` : ''}
                ${
                  a.details.sessions?.length
                    ? `<dt>Opening Hours</dt><dd>${escapeHtml(
                        a.details.sessions.map((s) => `${s.label}: ${s.time}`).join(' · ')
                      )}</dd>`
                    : ''
                }
                ${
                  a.details.specialAttraction
                    ? `<dt>${escapeHtml(a.details.specialAttraction.label)}</dt><dd>${escapeHtml(
                        a.details.specialAttraction.time
                      )}</dd>`
                    : ''
                }
                ${a.details.entryFee ? `<dt>Entry Fee</dt><dd>${escapeHtml(a.details.entryFee)}</dd>` : ''}
                ${
                  a.details.entryFees?.length
                    ? `<dt>Entry Fee</dt><dd>${escapeHtml(
                        a.details.entryFees.map((f) => `${f.label}: ${f.value}`).join(' · ')
                      )}</dd>`
                    : ''
                }
                ${
                  a.details.parkingAccessibility
                    ? `<dt>Parking &amp; Accessibility</dt><dd>${escapeHtml(a.details.parkingAccessibility)}</dd>`
                    : ''
                }
                ${
                  a.details.transportRequirements
                    ? `<dt>Transport Requirements</dt><dd>${escapeHtml(a.details.transportRequirements)}</dd>`
                    : ''
                }
                ${
                  a.details.seasonalRestrictions
                    ? `<dt>Seasonal Notes &amp; Restrictions</dt><dd>${escapeHtml(a.details.seasonalRestrictions)}</dd>`
                    : ''
                }
              </dl>
              ${a.tip ? `<p><strong>Visitor tip:</strong> ${escapeHtml(a.tip)}</p>` : ''}
              ${
                a.guideLink
                  ? `<p><a href="${escapeHtml(a.guideLink.to)}">${escapeHtml(a.guideLink.label)}</a></p>`
                  : ''
              }
            </article>`;
              })
              .join('\n            ')}
          </section>
          ${flagshipRouteHtml}
          <section id="dreamy-vacations-accommodation" class="space-y-3">
            <h2>Where to Stay in Coorg? Discover Dreamy Vacations, Kushalnagar</h2>
            <p>Choosing one comfortable base makes a multi-day Coorg itinerary far smoother than changing hotels mid-trip. Located at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India, Dreamy Vacations places families, couples, and travel groups minutes from Eastern Coorg&apos;s headline stops—Cauvery Nisargadhama (~4 km), Namdroling Monastery / Golden Temple (~6 km), Harangi Dam (~9 km), Dubare Elephant Camp (~14 km), and Chiklihole Reservoir (~15 km)—while keeping Madikeri an easy ~31 km day drive west along NH 275. Phone / WhatsApp: +91 99029 60484.</p>
            <p><a href="/travel-guide/best-place-to-stay-in-coorg">Where to Stay in Coorg Guide</a> | <a href="/booking">Book Your Stay</a> | <a href="/">Visit Website</a> | <a href="/rooms">Explore All Rooms</a> | <a href="/rooms/families">Rooms for Families</a> | <a href="/rooms/couples">Rooms for Couples</a> | <a href="/rooms/group-booking">Group Booking</a> | <a href="/contact">Contact &amp; Directions</a> | <a href="/gallery">Property Gallery</a></p>
          </section>`
    : '';

  const coorg2DaySummaryHtml =
    canonicalSlug === 'coorg-trip-plan-2-days'
      ? `<section id="coorg-2-day-summary" aria-labelledby="coorg-2-day-summary-heading" class="space-y-4">
            <h2 id="coorg-2-day-summary-heading">2-Day Coorg Itinerary Summary</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${COORG_2_DAY_SUMMARY.map(
                (day) => `<div>
                <h3>${escapeHtml(day.dayHeading)}</h3>
                <ul>
                  ${day.items
                    .map((item) => `<li><strong>${escapeHtml(item.time)}</strong> – ${escapeHtml(item.title)}</li>`)
                    .join('\n                  ')}
                </ul>
              </div>`
              ).join('\n              ')}
            </div>
            <p>Download 2-Day Coorg Itinerary (PDF) available on this page.</p>
          </section>`
      : '';

  const flagshipLeadHtml = isFlagshipPlacesGuide
    ? flagshipDestinationsHtml
    : `${visitorInfoHtml}
          ${discoverHtml}
          ${quickSummaryHtml}
          ${post.intro.map((p) => `<p>${renderInlineLinksHtml(p, escapeHtml)}</p>`).join('\n          ')}
          ${coorg2DaySummaryHtml}
          ${tocHtml}`;

  const authorshipDisclosureHtml = `<section id="editorial-authorship-disclosure" class="space-y-3">
            <h2>Written by: Dreamy Vacations Travel Team</h2>
            <p>Prepared by the hospitality team at Dreamy Vacations, Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India. Travel information is compiled from official Karnataka tourism portals, monastic resources, and local Kodagu route familiarity.</p>
            <dl>
              <dt>Published</dt><dd>${escapeHtml(post.publishedDate)}</dd>
              <dt>Last Updated</dt><dd>${escapeHtml(post.updatedDate)}</dd>
              <dt>Last Verified</dt><dd>${escapeHtml(post.lastVerifiedDate || post.updatedDate)}</dd>
            </dl>
            ${
              post.sources?.length
                ? `<div><h3>Reference Sources</h3><ul>${post.sources
                    .map(
                      (src) =>
                        `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                          src.label
                        )}</a></li>`
                    )
                    .join('')}</ul></div>`
                : ''
            }
            <p><strong>Accommodation &amp; Accuracy Disclosure:</strong> Dreamy Vacations operates an accommodation property at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India. Attraction timings, entry fees, and road distances are compiled from linked reference sources and local checks; unverified or seasonal details are marked approximate and should be confirmed locally before setting out.</p>
          </section>`;

  const heroPictureHtml = renderPrerenderPictureHtml({
    src: post.heroImg,
    alt: post.heroAlt,
    sizes: BLOG_HERO_SIZES,
    minWidth: 480,
    maxWidth: 960,
    loading: 'eager',
    fetchPriority: 'high',
    fallbackWidth: isFlagshipPlacesGuide ? 1440 : 1200,
    fallbackHeight: isFlagshipPlacesGuide ? 960 : 638,
  });

  const bodyHtml = `<main class="max-w-4xl mx-auto px-6 py-14 space-y-8">
        <nav aria-label="Breadcrumb">
          <ol class="flex flex-wrap gap-2 text-xs text-white/60">
            <li><a href="/">Home</a> /</li>
            <li><a href="/blog">${escapeHtml(post.category)}</a> /</li>
            <li>${escapeHtml(post.title)}</li>
          </ol>
        </nav>
        <article class="space-y-8">
          <header class="space-y-3">
            <span>${escapeHtml(post.category)} • ${escapeHtml(post.readTime)} • Updated ${escapeHtml(post.updatedDate)}</span>
            <h1 class="text-4xl font-display text-white">${escapeHtml(post.title)}</h1>
            ${post.heroSubtitle ? `<p class="text-lg italic">${escapeHtml(post.heroSubtitle)}</p>` : ''}
            <p class="text-white/75">${escapeHtml(post.metaDesc)}</p>
          </header>
          <figure>
            ${heroPictureHtml}
            ${post.heroCaption ? `<figcaption>${escapeHtml(post.heroCaption)}</figcaption>` : ''}
          </figure>
          ${flagshipLeadHtml}
          ${isFlagshipPlacesGuide ? '' : sectionsHtml}
          ${isFlagshipPlacesGuide ? '' : highlightsHtml}
          ${isFlagshipPlacesGuide ? '' : stayHtml}
          ${
            isFlagshipPlacesGuide
              ? ''
              : `<section class="space-y-2">
            <h2>Before You Go</h2>
            <p>${renderInlineLinksHtml(post.conclusion, escapeHtml)}</p>
          </section>`
          }
          ${faqsHtml}
          ${authorshipDisclosureHtml}
          <section class="space-y-2">
            <h2>Related Travel Guides</h2>
            <ul>
              ${relatedHtml}
            </ul>
          </section>
        </article>
      </main>`;

  const heroPreloadTag = getBlogHeroPreloadTagHtml(post.heroImg);
  const extraHeadTags = isFlagshipPlacesGuide
    ? `<meta property="article:published_time" content="${escapeHtml(post.publishedDate)}T08:00:00+05:30" />
    <meta property="article:modified_time" content="${escapeHtml(post.updatedDate)}T09:00:00+05:30" />
    <meta property="article:section" content="${escapeHtml(post.category)}" />
    <meta property="og:image:width" content="1440" />
    <meta property="og:image:height" content="960" />
    ${heroPreloadTag}`
    : `<meta property="article:published_time" content="${escapeHtml(post.publishedDate)}T08:00:00+05:30" />
    <meta property="article:modified_time" content="${escapeHtml(post.updatedDate)}T09:00:00+05:30" />
    <meta property="article:section" content="${escapeHtml(post.category)}" />
    ${heroPreloadTag}`;

  return renderHtmlDocument({
    title: fullTitle,
    description: post.metaDesc,
    canonical,
    ogImage,
    ogImageAlt: post.heroAlt || post.title,
    ogType: 'article',
    extraHeadTags,
    schemas: postSchemas,
    bodyHtml,
    gtmBlock,
    assetTags,
  });
}

function buildRoomsHubHtml(gtmBlock: string, assetTags: string): string {
  const title = 'Coorg Resort & Accommodation Near Kushalnagar | Dreamy Vacations';
  const description =
    'Explore couples rooms, spacious family suites, and group accommodations at Dreamy Vacations near Kushalnagar, Coorg—with swimming pool, rain dance, indoor games, and easy access to Bylakuppe and Madikeri.';
  const canonical = `${SITE_ORIGIN}/rooms`;
  const ogImage = `${SITE_ORIGIN}/images/rooms/df1/df1.jpeg`;

  const coupleThumb = resolveFirstPublicFolderImage('couple Rooms', {
    src: '/images/couple%20Rooms/C1.jpg',
    width: 578,
    height: 768,
  });
  const familyThumb = resolveFirstPublicFolderImage('family', {
    src: '/images/family/f1.jpeg',
    width: 1448,
    height: 1086,
  });
  const categoryThumbs: Record<'couples' | 'families' | 'group-booking', { src: string; width: number; height: number }> = {
    couples: coupleThumb,
    families: familyThumb,
    'group-booking': familyThumb,
  };

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Rooms', item: canonical },
    ],
  };

  const categoryCardsHtml = ACCOMMODATION_CATEGORY_ITEMS.map((card, idx) => {
    const thumb = categoryThumbs[card.id];
    return `<article class="bg-[#121212] border border-white/10 rounded-xl overflow-hidden flex flex-col">
            <a href="${escapeHtml(card.route)}" aria-label="Explore ${escapeHtml(card.title)}" class="block">
              ${renderPrerenderPictureHtml({
                src: thumb.src,
                alt: card.coverAlt,
                sizes: '(max-width: 767px) 92vw, 380px',
                minWidth: 480,
                maxWidth: 640,
                loading: idx === 0 ? 'eager' : 'lazy',
                className: 'w-full h-56 object-cover',
                fallbackWidth: thumb.width,
                fallbackHeight: thumb.height,
              })}
            </a>
            <div class="p-6 space-y-3">
              <h2 class="text-xl font-display text-white"><a href="${escapeHtml(card.route)}">${escapeHtml(card.title)}</a></h2>
              <p class="text-sm text-white/70">${escapeHtml(card.roomsPageIntro)}</p>
              <a href="${escapeHtml(card.route)}" class="text-[#e2d7c5] text-xs uppercase tracking-wider">Explore Rooms &rarr;</a>
            </div>
          </article>`;
  }).join('\n          ');

  const roomsWhatsappUrl = getWhatsAppEnquiryUrl('/rooms');

  const bodyHtml = `<main class="max-w-5xl mx-auto px-6 py-16 space-y-12">
        <header class="space-y-3 text-center">
          <p class="text-xs uppercase tracking-[0.2em] text-[#e2d7c5]">${escapeHtml(ROOMS_PAGE_CONTENT.eyebrow)}</p>
          <h1 class="text-4xl font-display text-white">${escapeHtml(ROOMS_PAGE_CONTENT.h1)}</h1>
          <p class="text-white/75 max-w-2xl mx-auto">${escapeHtml(ROOMS_PAGE_CONTENT.intro)}</p>
        </header>
        <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${categoryCardsHtml}
        </section>
        <section class="space-y-5" aria-labelledby="why-kushalnagar-heading">
          <h2 id="why-kushalnagar-heading" class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(ROOMS_PAGE_CONTENT.whyKushalnagar.heading)}</h2>
          ${ROOMS_PAGE_CONTENT.whyKushalnagar.paragraphs
            .map((p) => `<p class="text-sm text-white/75 leading-relaxed">${escapeHtml(p)}</p>`)
            .join('\n          ')}
          <div class="space-y-3">
            <h3 class="text-base font-semibold text-[#e2d7c5]">${escapeHtml(ROOMS_PAGE_CONTENT.whyKushalnagar.facilitiesHeading)}</h3>
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-white/75">
              ${ROOMS_PAGE_CONTENT.whyKushalnagar.verifiedFacilities
                .map((item) => `<li>${escapeHtml(item)}</li>`)
                .join('\n              ')}
            </ul>
          </div>
          <p class="text-sm text-white/75">
            <a href="${roomsWhatsappUrl}" target="_blank" rel="noopener noreferrer" class="underline text-[#e2d7c5]">Enquire on WhatsApp (${escapeHtml(RESORT_CONTACT_INFO.phoneDisplay)})</a>
            |
            <a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="underline text-[#e2d7c5]">Google Maps Directions</a>
          </p>
        </section>
        <section class="space-y-4">
          <h3 class="text-xl font-display text-white">${escapeHtml(ROOMS_PAGE_CONTENT.landmarks.heading)}</h3>
          <ul class="space-y-2 text-sm text-white/75">
            ${ROOMS_PAGE_CONTENT.landmarks.distances
              .map((row) => `<li><strong>${escapeHtml(row.place)}:</strong> ${escapeHtml(row.distance)}</li>`)
              .join('\n            ')}
          </ul>
        </section>
        <section class="space-y-3">
          <h3 class="text-base font-semibold text-[#e2d7c5]">${escapeHtml(ROOMS_PAGE_CONTENT.planning.heading)}</h3>
          <ul class="space-y-2 text-sm">
            ${ROOMS_PAGE_CONTENT.planning.guides
              .map((guide) => `<li><a href="${escapeHtml(guide.to)}" class="text-[#e2d7c5] underline">${escapeHtml(guide.label)}</a></li>`)
              .join('\n            ')}
          </ul>
        </section>
        <section class="space-y-2">
          <h3 class="text-base font-display text-white">${escapeHtml(ROOMS_PAGE_CONTENT.advisory.heading)}</h3>
          <p class="text-sm text-white/70 leading-relaxed">${escapeHtml(ROOMS_PAGE_CONTENT.advisory.text)}</p>
        </section>
      </main>`;

  return renderHtmlDocument({
    title,
    description,
    canonical,
    ogImage,
    schemas: [LODGING_SCHEMA, breadcrumbSchema],
    bodyHtml,
    gtmBlock,
    assetTags,
  });
}

function buildRoomCategoryHtml(
  category: 'couples' | 'families' | 'group-booking',
  gtmBlock: string,
  assetTags: string
): string {
  const configs = {
    couples: {
      title: 'Rooms for Couples in Coorg | Dreamy Vacations, Kushalnagar',
      description:
        'Peaceful double-bed cottages for couples near Kushalnagar, Coorg with private ensuite bathrooms, swimming pool access, and calm Chikkathur village surroundings.',
      h1: 'Rooms for Couples in Coorg',
      breadcrumbName: 'Rooms for Couples',
      ogImage: `${SITE_ORIGIN}/images/rooms/df1/df1.jpeg`,
      intro:
        'Designed for two guests looking for calm village greenery, private king-size double bedding, warm wooden ceilings, and quick drives to Bylakuppe, Dubare, and Madikeri.',
      roomSummaries: [
        'Deluxe Family Room (420 sq.ft., 1 Double Bed, private balcony overlooking pool and gardens)',
        'Standard Family Room (380 sq.ft., 1 Double Bed, quiet ground-level layout with modern ensuite bathroom)',
      ],
      extraSectionTitle: 'Couple-Friendly Stays Near Kushalnagar & Bylakuppe',
      extraSectionText:
        'Wake up to peaceful greenery in Chikkathur Village, explore Namdroling Monastery (Golden Temple) and Kaveri Nisargadhama in the morning, relax by the outdoor swimming pool in the afternoon, and drive west to Raja\'s Seat or Mandalpatti on your hill-sightseeing day.',
    },
    families: {
      title: 'Family Rooms in Coorg | Dreamy Vacations, Kushalnagar',
      description:
        'Explore family accommodation at Dreamy Vacations near Kushalnagar, Coorg, with spacious room options, pool access and family-friendly facilities.',
      h1: 'Family Rooms in Coorg',
      breadcrumbName: 'Family Rooms in Coorg',
      ogImage: `${SITE_ORIGIN}/images/resort/dreamy-vacations-cottage-porch.webp`,
      intro:
        'Spacious ground-level cottages and multi-bed rooms built for parents, children, and multi-generational families visiting Coorg. Enjoy flat grounds, an outdoor swimming pool, rain dance, indoor games, and easy highway access near Kushalnagar.',
      roomSummaries: [
        'Standard Family Room (380 sq.ft., 1 Double Bed — suited for parents with a young child or couples)',
        'Deluxe Family Room (420 sq.ft., 1 Double Bed with private balcony overlooking pool and gardens)',
        'Superior Deluxe Double (320 sq.ft., 2 Double Beds — suited for families of 3 to 4 staying together in one room)',
        'Triple Room (350 sq.ft., 3 Double Beds — suited for joint families or groups of up to 6 guests)',
      ],
      extraSectionTitle: 'Choosing the Right Family Room in Coorg',
      extraSectionText:
        'Small families of 2 to 3 guests typically pick our Standard or Deluxe Family Room, families of 4 prefer the two-double-bed Superior Deluxe Double so everyone sleeps comfortably in one room, and extended families of 5 to 6 guests choose our three-double-bed Triple Room or adjoining ground-level cottages close to the pool and dining courtyard.',
    },
    'group-booking': {
      title: 'Group Accommodation & Cottage Stays in Coorg | Dreamy Vacations',
      description:
        'Group accommodations near Kushalnagar, Coorg for friends, reunions, and corporate teams with multi-bed rooms, adjoining cottages, custom dining, campfire, and coach parking.',
      h1: 'Group Booking & Multi-Bed Stays in Coorg',
      breadcrumbName: 'Group Booking',
      ogImage: `${SITE_ORIGIN}/images/resort/dreamy-vacations-evening-dining.webp`,
      intro:
        'Adjoining cottages and multi-bed rooms arranged around our private courtyard in Chikkathur Village near Kushalnagar, tailored for friends trips, family reunions, college groups, and corporate retreats.',
      roomSummaries: [
        'Triple Rooms (3 Double Beds, up to 6 guests per room) for shared group stays',
        'Superior Deluxe Double Rooms (2 Double Beds, up to 4 guests per room)',
        'Adjoining ground-level cottages with courtyard access, custom Coorg meals on request, rain dance, swimming pool, evening campfire, and bus/tempo-traveller parking',
      ],
      extraSectionTitle: 'Easy Highway Access for Group Vehicles',
      extraSectionText:
        'Because Dreamy Vacations sits on gentler eastern Coorg terrain near Kushalnagar, large tempo travellers and tourist coaches reach the property smoothly without navigating steep hill lanes, with ample free on-site parking inside the grounds.',
    },
  };

  const cfg = configs[category];
  const canonical = `${SITE_ORIGIN}/rooms/${category}`;
  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Rooms', item: `${SITE_ORIGIN}/rooms` },
      { '@type': 'ListItem', position: 3, name: cfg.breadcrumbName, item: canonical },
    ],
  };

  const bodyHtml = `<main class="max-w-4xl mx-auto px-6 py-16 space-y-10">
        <nav aria-label="Breadcrumb">
          <ol class="flex flex-wrap gap-2 text-xs text-white/60">
            <li><a href="/">Home</a> /</li>
            <li><a href="/rooms">Rooms</a> /</li>
            <li>${escapeHtml(cfg.breadcrumbName)}</li>
          </ol>
        </nav>
        <header class="space-y-4">
          <h1 class="text-4xl font-display text-white">${escapeHtml(cfg.h1)}</h1>
          <p class="text-white/75 leading-relaxed">${escapeHtml(cfg.intro)}</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">Room Options &amp; Capacities</h2>
          <ul class="space-y-2 text-sm text-white/80">
            ${cfg.roomSummaries.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(cfg.extraSectionTitle)}</h2>
          <p class="text-sm text-white/75 leading-relaxed">${escapeHtml(cfg.extraSectionText)}</p>
        </section>
        <section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">Property Facilities &amp; Location</h2>
          <p class="text-sm text-white/75">Guests enjoy our outdoor swimming pool, rain dance area, indoor games (carrom, chess, table tennis), evening campfire area (subject to weather), complimentary Wi-Fi, and free on-site parking at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.</p>
          <p class="text-sm"><a href="${getWhatsAppEnquiryUrl(`/rooms/${category}`)}" class="text-[#e2d7c5] underline">Enquire Now on WhatsApp (+91 99029 60484)</a> | <a href="${GOOGLE_MAPS_URL}" class="text-[#e2d7c5] underline">Google Maps Directions</a></p>
        </section>
        <section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">Nearby Attractions &amp; Coorg Travel Guides</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/blog/places-to-visit-in-coorg" class="text-[#e2d7c5] underline">Best Places to Visit in Coorg (10 Attractions)</a></li>
            <li><a href="/travel-guide/coorg-trip-plan-2-days" class="text-[#e2d7c5] underline">Coorg Trip Plan for 2 Days</a></li>
            <li><a href="/blog/best-time-to-visit-coorg" class="text-[#e2d7c5] underline">Best Time to Visit Coorg (Month-by-Month Guide)</a></li>
            <li><a href="/travel-guide/best-place-to-stay-in-coorg" class="text-[#e2d7c5] underline">Where to Stay in Coorg: Area Comparison</a></li>
            <li><a href="/blog/kushalnagar-tourist-places" class="text-[#e2d7c5] underline">Kushalnagar Tourist Places</a></li>
          </ul>
        </section>
      </main>`;

  return renderHtmlDocument({
    title: cfg.title,
    description: cfg.description,
    canonical,
    ogImage: cfg.ogImage,
    schemas: [LODGING_SCHEMA, breadcrumbSchema],
    bodyHtml,
    gtmBlock,
    assetTags,
  });
}

function buildIndividualRoomHtml(room: StaticRoomMeta, gtmBlock: string, assetTags: string): string {
  const canonical = `${SITE_ORIGIN}/rooms/${room.id}`;
  const title = `${room.name} | Dreamy Vacations Kushalnagar, Coorg`;
  const description = `${room.description} Capacity: ${room.occupancy}. Enquire via WhatsApp for availability at Dreamy Vacations in Kushalnagar, Coorg.`;
  const ogImage = toAbsoluteEncodedImageUrl(room.image);

  const roomSchema = {
    '@type': 'HotelRoom',
    name: room.name,
    description: room.longDescription,
    image: ogImage,
    occupancy: {
      '@type': 'QuantitativeValue',
      value: room.occupancy,
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: room.size,
    },
    containedInPlace: {
      '@id': `${SITE_ORIGIN}/#lodging`,
    },
  };

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Rooms', item: `${SITE_ORIGIN}/rooms` },
      { '@type': 'ListItem', position: 3, name: room.name, item: canonical },
    ],
  };

  const bodyHtml = `<main class="max-w-4xl mx-auto px-6 py-16 space-y-8">
        <nav aria-label="Breadcrumb">
          <ol class="flex flex-wrap gap-2 text-xs text-white/60">
            <li><a href="/">Home</a> /</li>
            <li><a href="/rooms">Rooms</a> /</li>
            <li>${escapeHtml(room.name)}</li>
          </ol>
        </nav>
        <header class="space-y-3">
          <h1 class="text-4xl font-display text-white">${escapeHtml(room.name)}</h1>
          <p class="text-xs text-[#e2d7c5]">Capacity: ${escapeHtml(room.occupancy)} • Room Size: ${escapeHtml(room.size)}</p>
          <p class="text-white/75 leading-relaxed">${escapeHtml(room.longDescription)}</p>
        </header>
        <section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">Room Amenities</h2>
          <ul class="space-y-1 text-sm text-white/80">
            ${room.amenities.map((a) => `<li>${escapeHtml(a)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">Included Resort Facilities</h2>
          <ul class="space-y-1 text-sm text-white/80">
            ${room.facilities.map((f) => `<li>${escapeHtml(f)}</li>`).join('\n            ')}
          </ul>
          <p class="text-sm"><a href="${WHATSAPP_URL}" class="text-[#e2d7c5] underline">Enquire Now on WhatsApp (+91 99029 60484)</a></p>
        </section>
      </main>`;

  return renderHtmlDocument({
    title,
    description,
    canonical,
    ogImage,
    schemas: [roomSchema, breadcrumbSchema],
    bodyHtml,
    gtmBlock,
    assetTags,
  });
}

function buildTravelGuideHtml(slug: string, guide: GuideData, gtmBlock: string, assetTags: string): string {
  const canonical = `${SITE_ORIGIN}/travel-guide/${slug}`;
  const title = `${guide.title} | Dreamy Vacations Coorg`;
  const description = guide.subtitle;
  const ogImage = `${SITE_ORIGIN}/images/places/gold.jpeg`;

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog & Travel Guides', item: `${SITE_ORIGIN}/blog` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: canonical },
    ],
  };

  const timelineHtml = guide.timeline
    .map(
      (block) => `<section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(block.day)}</h2>
          <p class="text-sm text-white/70">${escapeHtml(block.title)}</p>
          <ol class="space-y-3">
            ${block.activities
              .map(
                (act) => `<li><strong>${escapeHtml(act.time)} — ${escapeHtml(act.title)}:</strong> ${escapeHtml(
                  stripHtmlTags(act.desc)
                )}</li>`
              )
              .join('\n            ')}
          </ol>
        </section>`
    )
    .join('\n        ');

  const bodyHtml = `<main class="max-w-4xl mx-auto px-6 py-16 space-y-10">
        <header class="space-y-3">
          <h1 class="text-4xl font-display text-white">${escapeHtml(guide.title)}</h1>
          <p class="text-white/75">${escapeHtml(guide.subtitle)}</p>
        </header>
        <section class="space-y-3">
          ${guide.introParagraphs.map((p) => `<p class="text-sm text-white/80 leading-relaxed">${escapeHtml(stripHtmlTags(p))}</p>`).join('\n          ')}
        </section>
        ${timelineHtml}
        <section class="space-y-3">
          <h2 class="text-2xl font-display text-[#e2d7c5]">In-Depth Coorg Blog Guides</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/blog/places-to-visit-in-coorg" class="text-[#e2d7c5] underline">Best Places to Visit in Coorg: 10 Attractions &amp; Travel Guide</a></li>
            <li><a href="/travel-guide/coorg-trip-plan-2-days" class="text-[#e2d7c5] underline">Coorg Trip Plan for 2 Days: Complete Itinerary &amp; Travel Guide</a></li>
            <li><a href="/blog/best-time-to-visit-coorg" class="text-[#e2d7c5] underline">Best Time to Visit Coorg: Weather, Seasons &amp; Month-by-Month Guide</a></li>
            <li><a href="/travel-guide/best-place-to-stay-in-coorg" class="text-[#e2d7c5] underline">Where to Stay in Coorg: Best Areas for Families, Couples &amp; Groups</a></li>
          </ul>
        </section>
      </main>`;

  return renderHtmlDocument({
    title,
    description,
    canonical,
    ogImage,
    schemas: [breadcrumbSchema],
    bodyHtml,
    gtmBlock,
    assetTags,
  });
}

function buildStaticMarketingPages(gtmBlock: string, assetTags: string): Array<{ route: string; html: string }> {
  const pages: Array<{
    route: string;
    title: string;
    description: string;
    ogImage: string;
    h1: string;
    breadcrumbName: string;
    schemas: Record<string, unknown>[];
    sectionsHtml: string;
  }> = [
    {
      route: 'about',
      title: 'About Dreamy Vacations | Kushalnagar, Coorg Stay',
      description:
        'Learn about Dreamy Vacations in Chikkathur Village near Kushalnagar, Coorg—our family-friendly accommodation, on-site facilities, and location near Bylakuppe and Madikeri.',
      ogImage: `${SITE_ORIGIN}/images/resort/dreamy-vacations-cottage-porch.webp`,
      h1: ABOUT_PAGE_CONTENT.h1,
      breadcrumbName: 'About',
      schemas: [ORGANIZATION_SCHEMA, LODGING_SCHEMA],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">${escapeHtml(ABOUT_PAGE_CONTENT.intro)}</p>
        <section class="space-y-4">
          <h2 class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(ABOUT_PAGE_CONTENT.story.heading)}</h2>
          ${ABOUT_PAGE_CONTENT.story.paragraphs
            .map((p) => `<p class="text-sm text-white/75 leading-relaxed">${escapeHtml(p)}</p>`)
            .join('\n          ')}
        </section>
        <section class="space-y-4">
          <h2 class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(ABOUT_PAGE_CONTENT.nearbyAttractions.headingFull)}</h2>
          <p class="text-sm text-white/75 leading-relaxed">${escapeHtml(ABOUT_PAGE_CONTENT.nearbyAttractions.intro)}</p>
          <p class="text-xs uppercase tracking-wider text-[#e2d7c5]">${escapeHtml(ABOUT_PAGE_CONTENT.nearbyAttractions.hubTitle)} — ${escapeHtml(ABOUT_PAGE_CONTENT.nearbyAttractions.hubSubtitle)}</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${ABOUT_PAGE_CONTENT.nearbyAttractions.routes
              .map(
                (route) => `<article class="bg-[#121212] border border-white/10 rounded-xl p-6 space-y-3">
              <p class="text-xs uppercase tracking-wider text-[#e2d7c5]">${escapeHtml(route.duration)}</p>
              <h3 class="text-xl font-display text-white">${escapeHtml(route.name)}</h3>
              <p class="text-sm text-white/70 leading-relaxed">${escapeHtml(route.description)}</p>
              <ul class="space-y-1 text-sm text-white/80">
                ${route.includes.map((stop) => `<li>${escapeHtml(stop)}</li>`).join('\n                ')}
              </ul>
              ${route.plan ? `<p class="text-xs text-white/70"><strong>${escapeHtml(route.plan.label)}:</strong> ${escapeHtml(route.plan.value)}</p>` : ''}
              ${route.extension ? `<p class="text-xs text-white/70"><strong>Optional Extension:</strong> ${escapeHtml(route.extension)}</p>` : ''}
            </article>`
              )
              .join('\n            ')}
          </div>
        </section>
        <section class="space-y-4">
          <h2 class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(ABOUT_PAGE_CONTENT.whyChooseUs.heading)}</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${ABOUT_PAGE_CONTENT.whyChooseUs.items
              .map(
                (item) => `<div class="space-y-1">
              <h3 class="text-base font-semibold text-[#e2d7c5]">${escapeHtml(item.title)}</h3>
              <p class="text-sm text-white/70 leading-relaxed">${escapeHtml(item.desc)}</p>
            </div>`
              )
              .join('\n            ')}
          </div>
        </section>
        <nav aria-label="Explore Dreamy Vacations" class="pt-4">
          <ul class="flex flex-wrap gap-4 text-sm">
            ${ABOUT_PAGE_CONTENT.explorationLinks
              .map((link) => `<li><a href="${escapeHtml(link.to)}" class="text-[#e2d7c5] underline">${escapeHtml(link.label)}</a></li>`)
              .join('\n            ')}
          </ul>
        </nav>`,
    },
    {
      route: 'contact',
      title: 'Contact & Directions | Dreamy Vacations Kushalnagar, Coorg',
      description:
        'Contact Dreamy Vacations at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India. Phone and WhatsApp (+91 99029 60484), GPS coordinates, and location details.',
      ogImage: `${SITE_ORIGIN}/images/logo/logo.png`,
      h1: CONTACT_PAGE_CONTENT.h1,
      breadcrumbName: 'Contact',
      schemas: [LODGING_SCHEMA],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">${escapeHtml(CONTACT_PAGE_CONTENT.intro)}</p>
        <section class="space-y-4" aria-labelledby="contact-channels-heading">
          <h2 id="contact-channels-heading" class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(CONTACT_PAGE_CONTENT.channelsHeading)}</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article class="bg-[#121212] border border-white/10 rounded-xl p-6 space-y-3">
              <h3 class="text-xl font-display text-white">${escapeHtml(CONTACT_PAGE_CONTENT.channels.phone.title)}</h3>
              <p class="text-sm text-white/70">${escapeHtml(CONTACT_PAGE_CONTENT.channels.phone.description)}</p>
              <p class="font-mono text-sm text-[#e2d7c5]">${escapeHtml(RESORT_CONTACT_INFO.phoneDisplay)}</p>
              <p><a href="${RESORT_CONTACT_INFO.phoneHref}" class="text-[#e2d7c5] underline">${escapeHtml(CONTACT_PAGE_CONTENT.channels.phone.ctaLabel)}</a></p>
            </article>
            <article class="bg-[#121212] border border-white/10 rounded-xl p-6 space-y-3">
              <h3 class="text-xl font-display text-white">${escapeHtml(CONTACT_PAGE_CONTENT.channels.whatsapp.title)}</h3>
              <p class="text-sm text-white/70">${escapeHtml(CONTACT_PAGE_CONTENT.channels.whatsapp.description)}</p>
              <p class="font-mono text-sm text-emerald-400">${escapeHtml(RESORT_CONTACT_INFO.phoneDisplay)}</p>
              <p><a href="${getWhatsAppEnquiryUrl('/contact')}" target="_blank" rel="noopener noreferrer" class="text-[#e2d7c5] underline">${escapeHtml(CONTACT_PAGE_CONTENT.channels.whatsapp.ctaLabel)}</a></p>
            </article>
            <article class="bg-[#121212] border border-white/10 rounded-xl p-6 space-y-3">
              <h3 class="text-xl font-display text-white">${escapeHtml(CONTACT_PAGE_CONTENT.channels.location.title)}</h3>
              <address class="not-italic text-sm text-white/70 leading-relaxed">${escapeHtml(RESORT_CONTACT_INFO.address)}</address>
              <p class="font-mono text-xs text-[#e2d7c5]">Coordinates: ${escapeHtml(RESORT_CONTACT_INFO.coordinates)}</p>
              <p><a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="text-[#e2d7c5] underline">Open in Google Maps</a></p>
            </article>
          </div>
        </section>
        <section class="space-y-3" aria-labelledby="interactive-location-map-heading">
          <h2 id="interactive-location-map-heading" class="text-2xl font-display text-[#e2d7c5]">${escapeHtml(CONTACT_PAGE_CONTENT.mapSection.heading)}</h2>
          <p class="text-sm text-white/75">${escapeHtml(RESORT_CONTACT_INFO.address)}</p>
          <p class="text-sm text-white/70 leading-relaxed">${escapeHtml(CONTACT_PAGE_CONTENT.mapSection.staticDescription)}</p>
          <p class="text-sm"><a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="text-[#e2d7c5] underline">${escapeHtml(CONTACT_PAGE_CONTENT.mapSection.navigateLabel)}</a></p>
        </section>
        <nav aria-label="Helpful planning links" class="pt-4">
          <ul class="flex flex-wrap gap-4 text-sm">
            ${CONTACT_PAGE_CONTENT.planningLinks
              .map((link) => `<li><a href="${escapeHtml(link.to)}" class="text-[#e2d7c5] underline">${escapeHtml(link.label)}</a></li>`)
              .join('\n            ')}
          </ul>
        </nav>`,
    },
    {
      route: 'gallery',
      title: 'Photo Gallery | Dreamy Vacations Kushalnagar, Coorg',
      description:
        'Browse real photographs of Dreamy Vacations in Chikkathur Village near Kushalnagar, Coorg—including guest rooms, cottages, outdoor swimming pool, indoor games, and evening courtyard views.',
      ogImage: `${SITE_ORIGIN}/images/gallery/unnamed.webp`,
      h1: 'Dreamy Vacations Property & Room Photo Gallery',
      breadcrumbName: 'Gallery',
      schemas: [],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">Browse photographs of our guest rooms, wooden-ceiling interiors, ground-level cottages, outdoor swimming pool, rain dance area, indoor games room, and Chikkathur Village greenery in Kushalnagar, Coorg.</p>
        <p class="text-sm"><a href="/rooms/families" class="text-[#e2d7c5] underline">View Family Rooms</a> | <a href="/rooms/couples" class="text-[#e2d7c5] underline">View Couples Rooms</a> | <a href="/rooms/group-booking" class="text-[#e2d7c5] underline">View Group Stays</a></p>`,
    },
    {
      route: 'booking',
      title: 'Room Availability & Stay Enquiry | Dreamy Vacations Coorg',
      description:
        'Send a direct room availability enquiry for Dreamy Vacations in Kushalnagar, Coorg via WhatsApp or phone (+91 99029 60484) for couples, families, and groups.',
      ogImage: `${SITE_ORIGIN}/images/rooms/df1/df1.jpeg`,
      h1: 'Check Room Availability at Dreamy Vacations, Coorg',
      breadcrumbName: 'Stay Enquiry',
      schemas: [LODGING_SCHEMA],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">Enquire directly with our Kushalnagar desk for couples rooms, multi-bed family rooms, or group stays. Share your check-in date, check-out date, and guest count on WhatsApp or by phone for prompt availability confirmation.</p>
        <p class="text-sm"><a href="${WHATSAPP_URL}" class="text-[#e2d7c5] underline">Enquire Now via WhatsApp (+91 99029 60484)</a> | <a href="tel:+919902960484" class="text-[#e2d7c5] underline">Call +91 99029 60484</a></p>`,
    },
    {
      route: 'group-booking',
      title: 'Group Booking & Corporate Retreats in Coorg | Dreamy Vacations',
      description:
        'Enquire for group stays, family reunions, and corporate retreats at Dreamy Vacations near Kushalnagar, Coorg—with multi-bed rooms, custom dining, campfire, and coach parking.',
      ogImage: `${SITE_ORIGIN}/images/resort/dreamy-vacations-evening-dining.webp`,
      h1: 'Group Booking & Corporate Retreats in Kushalnagar, Coorg',
      breadcrumbName: 'Group Booking',
      schemas: [LODGING_SCHEMA],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">Host family reunions, friends getaways, or corporate offsites at Dreamy Vacations near Kushalnagar, Coorg. Enjoy adjoining cottages, 2-bed and 3-bed group rooms, swimming pool, rain dance, indoor games, custom meal plans, campfire setups, and free parking for tourist coaches and tempo travellers.</p>
        <p class="text-sm"><a href="/rooms/group-booking" class="text-[#e2d7c5] underline">Explore Group Room Configurations</a> | <a href="${WHATSAPP_URL}" class="text-[#e2d7c5] underline">Enquire for Group Availability</a></p>`,
    },
    {
      route: 'trip-planner',
      title: 'Interactive Coorg Trip Planner & PDF Itinerary Builder | Dreamy Vacations',
      description:
        'Use our interactive Coorg Trip Planner tool to generate a custom day-by-day schedule for your dates and group size with shareable link and printable PDF export.',
      ogImage: `${SITE_ORIGIN}/images/places/dubare.jpeg`,
      h1: 'Interactive Coorg Trip Planner & PDF Itinerary Builder',
      breadcrumbName: 'Trip Planner',
      schemas: [],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">Select your arrival and departure dates, number of adults and children, and generate a day-by-day Coorg itinerary structured around Kushalnagar, Bylakuppe Tibetan Monastery, Dubare Elephant Camp, Harangi Dam, Abbey Falls, Mandalpatti Peak, and Raja's Seat—with shareable link and printable PDF export.</p>
        <ul class="space-y-2 text-sm">
          <li><a href="/blog/coorg-trip-planner" class="text-[#e2d7c5] underline">Read Our Coorg Trip Planning Framework &amp; Methodology</a></li>
          <li><a href="/travel-guide/coorg-trip-plan-2-days" class="text-[#e2d7c5] underline">Read Our 2-Day Coorg Trip Plan</a></li>
          <li><a href="/travel-guide/coorg-trip-plan-3-days" class="text-[#e2d7c5] underline">Read Our 3-Day Coorg Itinerary</a></li>
          <li><a href="/blog/places-to-visit-in-coorg" class="text-[#e2d7c5] underline">Browse Best Places to Visit in Coorg</a></li>
        </ul>`,
    },
    {
      route: 'privacy',
      title: 'Privacy Policy | Dreamy Vacations Kushalnagar, Coorg',
      description:
        'Read the Dreamy Vacations Privacy Policy explaining how stay enquiries, Coorg Trip Planner itineraries, and analytics data are handled.',
      ogImage: `${SITE_ORIGIN}/images/logo/logo.png`,
      h1: 'Privacy Policy',
      breadcrumbName: 'Privacy Policy',
      schemas: [ORGANIZATION_SCHEMA],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">This Privacy Policy explains how Dreamy Vacations handles information shared when you browse our website, generate a Coorg trip itinerary, or contact our Kushalnagar desk regarding room availability.</p>
        <section class="space-y-2"><h2 class="text-xl font-display text-[#e2d7c5]">1. Information You Share Voluntarily</h2><p class="text-sm text-white/75 leading-relaxed">Our website does not require account registration or online card payments. When you enquire via WhatsApp, phone, or our stay enquiry form, you voluntarily share details such as your name, dates, guest count, and room preferences.</p></section>
        <section class="space-y-2"><h2 class="text-xl font-display text-[#e2d7c5]">2. How We Use Your Details</h2><p class="text-sm text-white/75 leading-relaxed">Enquiry details are used solely to check room availability, answer travel questions, and coordinate direct reservations. We do not sell, rent, or trade guest contact information.</p></section>
        <section class="space-y-2"><h2 class="text-xl font-display text-[#e2d7c5]">3. Contact Our Desk</h2><p class="text-sm text-white/75 leading-relaxed">${escapeHtml(RESORT_CONTACT_INFO.propertyName)}, ${escapeHtml(RESORT_CONTACT_INFO.address)} &middot; <a href="${RESORT_CONTACT_INFO.phoneHref}" class="text-[#e2d7c5] underline">${escapeHtml(RESORT_CONTACT_INFO.phoneDisplay)}</a></p></section>
        <p class="text-sm"><a href="/terms" class="text-[#e2d7c5] underline">Read Terms of Service</a> | <a href="/contact" class="text-[#e2d7c5] underline">Contact &amp; Directions</a></p>`,
    },
    {
      route: 'terms',
      title: 'Terms of Service | Dreamy Vacations Kushalnagar, Coorg',
      description:
        'Read the Dreamy Vacations Terms of Service covering room enquiries, check-in and check-out guidelines, and Coorg travel guide information.',
      ogImage: `${SITE_ORIGIN}/images/logo/logo.png`,
      h1: 'Terms of Service',
      breadcrumbName: 'Terms of Service',
      schemas: [ORGANIZATION_SCHEMA],
      sectionsHtml: `<p class="text-white/75 leading-relaxed">These Terms of Service outline general guidelines for using the Dreamy Vacations website, Coorg travel guides, trip planner, and direct stay enquiry channels.</p>
        <section class="space-y-2"><h2 class="text-xl font-display text-[#e2d7c5]">1. Stay Enquiries &amp; Confirmation</h2><p class="text-sm text-white/75 leading-relaxed">Submitting a room enquiry through this website, WhatsApp, or phone requests availability information and does not constitute an automatic booking confirmation. Reservations and tariffs are confirmed directly by our Kushalnagar desk.</p></section>
        <section class="space-y-2"><h2 class="text-xl font-display text-[#e2d7c5]">2. Check-In &amp; Check-Out Guidelines</h2><p class="text-sm text-white/75 leading-relaxed">Standard property timings are check-in from ${escapeHtml(RESORT_CONTACT_INFO.checkIn)} and check-out by ${escapeHtml(RESORT_CONTACT_INFO.checkOut)}. Valid government-issued photo identification is required at check-in.</p></section>
        <section class="space-y-2"><h2 class="text-xl font-display text-[#e2d7c5]">3. Travel Guides &amp; Sightseeing Information</h2><p class="text-sm text-white/75 leading-relaxed">Road distances, visiting hours, and attraction entry fees listed in our Coorg travel guides are practical estimates and should be confirmed locally prior to visiting.</p></section>
        <p class="text-sm"><a href="/privacy" class="text-[#e2d7c5] underline">Read Privacy Policy</a> | <a href="/rooms" class="text-[#e2d7c5] underline">Explore Rooms</a></p>`,
    },
  ];

  return pages.map((page) => {
    const canonical = `${SITE_ORIGIN}/${page.route}`;
    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: page.breadcrumbName, item: canonical },
      ],
    };

    const bodyHtml = `<main class="max-w-4xl mx-auto px-6 py-16 space-y-8">
        <nav aria-label="Breadcrumb">
          <ol class="flex flex-wrap gap-2 text-xs text-white/60">
            <li><a href="/">Home</a> /</li>
            <li>${escapeHtml(page.breadcrumbName)}</li>
          </ol>
        </nav>
        <h1 class="text-4xl font-display text-white">${escapeHtml(page.h1)}</h1>
        <div class="space-y-6">${page.sectionsHtml}</div>
      </main>`;

    return {
      route: page.route,
      html: renderHtmlDocument({
        title: page.title,
        description: page.description,
        canonical,
        ogImage: page.ogImage,
        schemas: [...page.schemas, breadcrumbSchema],
        bodyHtml,
        gtmBlock,
        assetTags,
      }),
    };
  });
}

function writeRouteHtml(distDir: string, routePath: string, html: string): void {
  const cleanRoute = routePath.replace(/^\/+|\/+$/g, '');
  if (!cleanRoute) return;

  // 1. Write flat clean-URL HTML file (e.g. dist/blog.html, dist/rooms/families.html)
  // so Vercel cleanUrls serves route-specific HTML directly without SPA homepage fallback.
  const flatFilePath = path.join(distDir, `${cleanRoute}.html`);
  fs.mkdirSync(path.dirname(flatFilePath), { recursive: true });
  fs.writeFileSync(flatFilePath, html, 'utf-8');

  // 2. Also write directory index HTML (e.g. dist/blog/index.html, dist/rooms/families/index.html)
  // so directory-style static servers and preview hosts serve the exact same static HTML.
  const dirIndexPath = path.join(distDir, cleanRoute, 'index.html');
  fs.mkdirSync(path.dirname(dirIndexPath), { recursive: true });
  fs.writeFileSync(dirIndexPath, html, 'utf-8');
}

function buildNotFoundHtml(gtmBlock: string, assetTags: string): string {
  const title = 'Page Not Found (404) | Dreamy Vacations';
  const description =
    'The page you requested could not be found on Dreamy Vacations. Explore our rooms, Coorg travel guides, photo gallery, or contact our Kushalnagar desk.';
  const ogImage = `${SITE_ORIGIN}/images/logo/logo.png`;

  const bodyHtml = `<main id="main-content" class="max-w-3xl mx-auto px-6 py-24 text-center space-y-8">
        <div class="space-y-4">
          <p class="text-xs font-mono uppercase tracking-[0.22em] text-[#e2d7c5]">Error 404</p>
          <h1 class="text-4xl md:text-5xl font-display font-light text-white">Page Not Found</h1>
          <p class="text-sm md:text-base text-white/70 max-w-xl mx-auto leading-relaxed">The page you requested does not exist or may have moved. Use the links below to continue exploring Dreamy Vacations in Kushalnagar, Coorg.</p>
        </div>
        <div class="flex flex-wrap justify-center gap-4 text-xs uppercase tracking-widest font-semibold">
          <a href="/" class="px-7 py-3 bg-[#6b5b4b] text-white rounded-full hover:bg-[#85725f]">Back to Homepage</a>
          <a href="/rooms" class="px-7 py-3 bg-white/5 border border-white/15 text-[#e2d7c5] rounded-full hover:bg-white/10">Explore Rooms</a>
          <a href="/blog" class="px-7 py-3 bg-white/5 border border-white/15 text-white rounded-full hover:bg-white/10">Coorg Travel Guides</a>
          <a href="/trip-planner" class="px-7 py-3 bg-white/5 border border-white/15 text-white rounded-full hover:bg-white/10">Trip Planner</a>
          <a href="/contact" class="px-7 py-3 bg-white/5 border border-white/15 text-white rounded-full hover:bg-white/10">Contact Us</a>
        </div>
      </main>`;

  return renderHtmlDocument({
    title,
    description,
    canonical: `${SITE_ORIGIN}/404`,
    ogImage,
    ogImageAlt: 'Dreamy Vacations Resort in Kushalnagar, Coorg',
    robotsContent: 'noindex, follow',
    omitCanonical: true,
    schemas: [],
    bodyHtml,
    gtmBlock,
    assetTags,
  });
}

export function prerenderBlogPlugin(): Plugin {
  return {
    name: 'dreamy-vacations-prerender-routes',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const distIndexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(distIndexPath)) {
        return;
      }

      // Verify exact metadata & reading-time parity between lightweight client manifest and full build-time articles
      if (ALL_CANONICAL_GUIDE_METADATA.length !== ALL_CANONICAL_GUIDES.length) {
        throw new Error(
          `[prerender] Blog metadata count mismatch: manifest has ${ALL_CANONICAL_GUIDE_METADATA.length}, full data has ${ALL_CANONICAL_GUIDES.length}.`
        );
      }
      const metaByPath = new Map(ALL_CANONICAL_GUIDE_METADATA.map((entry) => [entry.path, entry]));
      for (const entry of ALL_CANONICAL_GUIDES) {
        const meta = metaByPath.get(entry.path);
        if (!meta) {
          throw new Error(`[prerender] Missing blogMetadata manifest entry for ${entry.path}`);
        }
        if (
          meta.data.title !== entry.data.title ||
          meta.data.metaDesc !== entry.data.metaDesc ||
          meta.data.readTime !== entry.data.readTime
        ) {
          throw new Error(
            `[prerender] Blog metadata drift detected for ${entry.path} (readTime: "${meta.data.readTime}" vs "${entry.data.readTime}")`
          );
        }
      }

      const distHtml = fs.readFileSync(distIndexPath, 'utf-8');
      const { gtmBlock, assetTags } = extractHeadParts(distHtml);

      // 0. Sync Homepage initial HTML inside dist/index.html from shared HOME_PAGE_CONTENT
      const syncedHomepageHtml = distHtml.replace(
        /<div id="root">[\s\S]*?<\/div>\s*(?=<script\b|<\/body>)/i,
        `${buildHomepageRootHtml()}\n    `
      );
      if (syncedHomepageHtml !== distHtml) {
        fs.writeFileSync(distIndexPath, syncedHomepageHtml, 'utf-8');
      }

      // 1. Blog index & active canonical blog posts only (redirected /blog/* URLs are intentionally omitted)
      writeRouteHtml(distDir, 'blog', buildBlogIndexHtml(gtmBlock, assetTags));
      for (const [slug, post] of Object.entries(CANONICAL_BLOG_POSTS)) {
        writeRouteHtml(distDir, `blog/${slug}`, buildBlogPostHtml(slug, post, gtmBlock, assetTags, '/blog'));
      }

      // 2. Rooms hub, category pages, and individual room detail pages
      writeRouteHtml(distDir, 'rooms', buildRoomsHubHtml(gtmBlock, assetTags));
      writeRouteHtml(distDir, 'rooms/couples', buildRoomCategoryHtml('couples', gtmBlock, assetTags));
      writeRouteHtml(distDir, 'rooms/families', buildRoomCategoryHtml('families', gtmBlock, assetTags));
      writeRouteHtml(distDir, 'rooms/group-booking', buildRoomCategoryHtml('group-booking', gtmBlock, assetTags));
      for (const room of STATIC_ROOMS) {
        writeRouteHtml(distDir, `rooms/${room.id}`, buildIndividualRoomHtml(room, gtmBlock, assetTags));
      }

      // 3. Consolidated surviving /travel-guide/* articles & remaining legacy sub-guides (/travel-guide hub redirects to /blog)
      for (const [slug, post] of Object.entries(MIGRATED_TRAVEL_GUIDES)) {
        writeRouteHtml(
          distDir,
          `travel-guide/${slug}`,
          buildBlogPostHtml(slug, post, gtmBlock, assetTags, '/travel-guide')
        );
      }
      for (const [slug, guide] of Object.entries(GUIDES_DATA)) {
        if (MIGRATED_TRAVEL_GUIDES[slug] || REDIRECTED_TRAVEL_GUIDE_SLUGS.has(slug)) continue;
        writeRouteHtml(distDir, `travel-guide/${slug}`, buildTravelGuideHtml(slug, guide, gtmBlock, assetTags));
      }

      // 4. Core marketing, planning, & legal routes
      for (const page of buildStaticMarketingPages(gtmBlock, assetTags)) {
        writeRouteHtml(distDir, page.route, page.html);
      }

      // 5. Branded 404 page served with HTTP 404 by Vercel for all nonexistent URLs
      fs.writeFileSync(path.join(distDir, '404.html'), buildNotFoundHtml(gtmBlock, assetTags), 'utf-8');
    },
  };
}
