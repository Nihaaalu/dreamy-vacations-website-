import { memo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  Calendar,
  Clock,
  Compass,
  Info,
  MapPin,
  Maximize2,
  Navigation,
  Sparkles,
  Ticket,
} from 'lucide-react';
import type { BlogAttraction } from '../types';

function getPlacesWebpSrcSet(src: string): string | undefined {
  const match = src.match(/^(\/images\/places\/[^.]+)\.jpeg$/);
  return match ? `${match[1]}-480.webp 480w, ${match[1]}.webp 960w` : undefined;
}

export interface GuideDestinationEntry {
  attraction: BlogAttraction;
  regionLabel: string;
}

interface CompleteDestinationGuideProps {
  intro: string[];
  destinations: GuideDestinationEntry[];
  onOpenPhoto: (src: string) => void;
}

interface VerifiedVisitorMeta {
  visitorInfo: string[];
  relatedLink?: { label: string; to: string };
}

export interface GlanceRow {
  id: string;
  number: string;
  destination: string;
  region: string;
  approxDistance: string;
  approxDuration: string;
  timings?: string;
  entryFee?: string;
  bestFor: string;
  nearbyToCombine: string;
}

/**
 * Structured comparison matrix for all 10 Coorg tourist places.
 * Distances and durations are approximate planning estimates from Kushalnagar.
 */
export const COORG_GLANCE_TABLE: GlanceRow[] = [
  {
    id: 'namdroling-monastery-golden-temple',
    number: '01',
    destination: 'Namdroling Monastery (Golden Temple)',
    region: 'Eastern Coorg (Bylakuppe)',
    approxDistance: '~6 km',
    approxDuration: '1.5–2 hrs',
    timings: 'Approx. 7:00 AM – 7:00 PM',
    entryFee: 'Free (confirm locally)',
    bestFor: 'Tibetan culture, architecture, families & seniors',
    nearbyToCombine: 'Cauvery Nisargadhama, Harangi Dam, Bylakuppe cafés',
  },
  {
    id: 'cauvery-nisargadhama',
    number: '02',
    destination: 'Cauvery Nisargadhama',
    region: 'Eastern Coorg (Kushalnagar)',
    approxDistance: '~4 km',
    approxDuration: '1–1.5 hrs',
    timings: 'Approx. 9:00 AM – 5:00 PM',
    entryFee: 'Approx. ₹60 (Weekdays) · ₹80 (Weekends)',
    bestFor: 'Bamboo groves, hanging bridge, kids & midday shade',
    nearbyToCombine: 'Golden Temple, Harangi Dam, Dubare Elephant Camp',
  },
  {
    id: 'dubare-elephant-camp',
    number: '03',
    destination: 'Dubare Elephant Camp',
    region: 'Eastern Coorg (Cauvery Belt)',
    approxDistance: '~14 km',
    approxDuration: '2–2.5 hrs',
    timings: 'Approx. 9:00–11:00 AM & 4:00–5:30 PM',
    entryFee: 'Approx. ₹170 (Weekdays) · ₹275 (Weekends)',
    bestFor: 'Scheduled elephant sessions, riverbanks & families',
    nearbyToCombine: 'Chiklihole Reservoir, Cauvery Nisargadhama, Golden Temple',
  },
  {
    id: 'harangi-dam-tree-park',
    number: '04',
    destination: 'Harangi Dam & Tree Park',
    region: 'Eastern Coorg (Hudgur)',
    approxDistance: '~9 km',
    approxDuration: '1–1.5 hrs',
    timings: 'Approx. 9:00 AM – 7:30 PM (Fountain ~7:00–7:30 PM)',
    entryFee: 'Approx. ₹30 per person',
    bestFor: 'Reservoir backwaters, monsoon spillways & evening musical fountain',
    nearbyToCombine: 'Harangi Elephant Camp, Cauvery Nisargadhama, Namdroling Monastery',
  },
  {
    id: 'chiklihole-reservoir',
    number: '05',
    destination: 'Chiklihole Reservoir',
    region: 'Eastern Coorg (Dubare Edge)',
    approxDistance: '~14–16 km',
    approxDuration: '45–60 mins',
    timings: 'Approx. 9:00 AM – 5:00 PM',
    entryFee: 'Free (confirm locally)',
    bestFor: 'Quiet semicircular spillway, late-afternoon light & photography',
    nearbyToCombine: 'Dubare Elephant Camp, Cauvery Nisargadhama',
  },
  {
    id: 'abbey-falls',
    number: '06',
    destination: 'Abbey Falls',
    region: 'Madikeri & Central Coorg',
    approxDistance: '~37 km (~8 km from Madikeri)',
    approxDuration: '45–60 mins',
    bestFor: 'Coffee-plantation waterfall & monsoon cascades',
    nearbyToCombine: 'Omkareshwara Temple, Madikeri Fort, Raja’s Seat',
  },
  {
    id: 'rajas-seat',
    number: '07',
    destination: 'Raja’s Seat',
    region: 'Madikeri & Western Hills',
    approxDistance: '~31 km (~1 km from Madikeri)',
    approxDuration: '45–75 mins',
    bestFor: 'Golden-hour valley views, sunrise mist & easy paths',
    nearbyToCombine: 'Omkareshwara Temple, Madikeri Fort, Abbey Falls',
  },
  {
    id: 'mandalpatti-peak',
    number: '08',
    destination: 'Mandalpatti Viewpoint',
    region: 'Madikeri & Western Highlands',
    approxDistance: '~48–50 km (~18–20 km from Madikeri)',
    approxDuration: '2.5–3 hrs (with 4x4 jeep)',
    bestFor: '360° Pushpagiri mountain ridges & morning cloud seas',
    nearbyToCombine: 'Abbey Falls (on the return road into Madikeri)',
  },
  {
    id: 'talacauvery-bhagamandala',
    number: '09',
    destination: 'Talacauvery & Bhagamandala',
    region: 'Southern / Southwestern Coorg',
    approxDistance: '~74 km (~44 km from Madikeri)',
    approxDuration: '2.5–3 hrs (+ driving)',
    bestFor: 'Sacred Cauvery origin, Triveni Sangama & hill views',
    nearbyToCombine: 'Bhagamandala Sri Bhagandeshwara Temple & Brahmagiri ridge',
  },
  {
    id: 'omkareshwara-temple-madikeri',
    number: '10',
    destination: 'Omkareshwara Temple, Madikeri',
    region: 'Madikeri Town (Central Coorg)',
    approxDistance: '~31 km (~1 km from Madikeri)',
    approxDuration: '30–45 mins',
    bestFor: '1820 Indo-Islamic & Kodava architecture, quiet Kalyani tank',
    nearbyToCombine: 'Madikeri Fort, Raja’s Seat, Abbey Falls',
  },
];

/**
 * Verified, appropriately qualified visitor notes and internal deep-dive links
 * matching existing Dreamy Vacations guides (no fabricated fees, timings, or facilities).
 */
const VERIFIED_VISITOR_META: Record<string, VerifiedVisitorMeta> = {
  'namdroling-monastery-golden-temple': {
    visitorInfo: [
      'Visiting hours are approximately 7:00 AM – 7:00 PM with free entry (confirm locally on festival days); level, paved courtyards make this one of the most accessible stops in Coorg for children and senior travellers.',
      'Active monastic complex—maintain quiet respect inside prayer halls and follow posted photography and dress guidelines.',
      'Prayer hall access can pause briefly during monastic rituals; allow unhurried time across the main courtyard and Zangdok Palri Temple.',
    ],
    relatedLink: {
      label: 'Read the Namdroling Monastery (Golden Temple) Guide',
      to: '/blog/namdroling-monastery-golden-temple-guide',
    },
  },
  'cauvery-nisargadhama': {
    visitorInfo: [
      'Open approximately 9:00 AM – 5:00 PM; entry fee is approx. ₹60 per person on weekdays and ₹80 per person on weekends (confirm locally).',
      'Entry crosses a pedestrian hanging bridge over the River Cauvery into flat, tree-shaded walking loops ideal during warm midday hours.',
      'River flow increases sharply during heavy monsoon months (July–August); stay behind river safety railings.',
    ],
    relatedLink: {
      label: 'Read the Cauvery Nisargadhama Guide',
      to: '/blog/nisargadhama-guide',
    },
  },
  'dubare-elephant-camp': {
    visitorInfo: [
      'Operates in two scheduled sessions: Morning (approx. 9:00 AM – 11:00 AM) and Evening (approx. 4:00 PM – 5:30 PM); entry fee is approx. ₹170 per person on weekdays and ₹275 per person on weekends (confirm locally).',
      'River crossing method depends on Cauvery water levels—boats operate when water is high and may pause during heavy July–August floods.',
      'Managed by the Karnataka Forest Department; all visitor interactions and viewing distances are regulated on-site by forest staff.',
    ],
    relatedLink: {
      label: 'Read the Dubare Elephant Camp Guide',
      to: '/blog/dubare-elephant-camp-guide',
    },
  },
  'harangi-dam-tree-park': {
    visitorInfo: [
      'Visiting hours are 9:00 AM – 7:30 PM with an entry fee of ₹30 per person; the musical fountain runs in the evening from 7:00 PM – 7:30 PM.',
      'Broad open viewpoints, landscaped gardens, and the adjacent Tree Park offer easy walking without steep hill climbs.',
      'Spillway water release is seasonal—most dramatic during monsoon and post-monsoon months (July to December); pairs easily with nearby Harangi Elephant Camp.',
    ],
    relatedLink: {
      label: 'Read the Harangi Dam Travel Guide',
      to: '/blog/harangi-dam-guide',
    },
  },
  'chiklihole-reservoir': {
    visitorInfo: [
      'Visiting hours are 9:00 AM – 5:00 PM with free entry; there are no commercial shops or restrooms on-site.',
      'Water overflows the semicircular masonry spillway mainly between July and November, receding in drier summer months.',
      'Mobile network can dip along the final forest estate lane—plan to arrive by mid-afternoon and depart cleanly before the 5:00 PM closing time.',
    ],
    relatedLink: {
      label: 'Read the Chiklihole Reservoir Guide',
      to: '/blog/chiklihole-guide',
    },
  },
  'abbey-falls': {
    visitorInfo: [
      'Reached via roughly 150–200 concrete steps winding down through coffee and spice plantations, with the same climb back up.',
      'Viewing is restricted to the hanging bridge opposite the waterfall; entering the water or climbing onto wet rocks is prohibited.',
      'Waterfall volume peaks between July and December and runs noticeably lighter during peak summer (April–May).',
    ],
    relatedLink: {
      label: 'Read the Abbey Falls Practical Guide',
      to: '/blog/abbey-falls-guide',
    },
  },
  'rajas-seat': {
    visitorInfo: [
      'Paved hilltop garden walkways make Raja’s Seat easy for families with young children and senior travellers.',
      'Clear valley views are most reliable from October to May; thick monsoon mist can occasionally cloak the ridge.',
      'Weekend sunsets attract heavy town crowds and parking congestion around central Madikeri.',
    ],
    relatedLink: {
      label: 'Read the Raja’s Seat Sunset Guide',
      to: '/blog/rajas-seat-madikeri-guide',
    },
  },
  'mandalpatti-peak': {
    visitorInfo: [
      'Private hatchbacks and sedans park at the lower checkpost; licensed local 4x4 jeeps handle the steep, rocky hillside ascent.',
      'Access can be restricted or fogged out during heavy monsoon alerts (especially July–August).',
      'Because the uphill jeep track is bumpy and exposed to cool ridge winds, it is best avoided with infants or anyone sensitive to rough rides.',
    ],
    relatedLink: {
      label: 'Read the Mandalpatti Peak 4x4 Jeep Guide',
      to: '/blog/mandalpatti-guide',
    },
  },
  'talacauvery-bhagamandala': {
    visitorInfo: [
      'Active pilgrimage shrines—dress modestly and check local temple midday closing hours before planning your arrival.',
      'Climbing the stone steps above the main spring tank leads to a breezy Brahmagiri ridge viewpoint (optional if travelling with seniors).',
      'Located ~74 km southwest of Kushalnagar (~44 km from Madikeri); best planned as a dedicated half-day outing rather than rushed.',
    ],
    relatedLink: {
      label: 'Read the Talacauvery & Bhagamandala Guide',
      to: '/blog/talacauvery-and-bhagamandala-travel-guide',
    },
  },
  'omkareshwara-temple-madikeri': {
    visitorInfo: [
      'Active Shiva temple inside Madikeri town with level stone pathways and a calm central Kalyani water tank—comfortable for every age group.',
      'Midday break typically runs roughly 12:00 PM to 5:00 PM, so schedule either a morning visit or late afternoon stop before Raja’s Seat.',
      'Footwear is removed outside the main entrance, and modest temple attire is expected.',
    ],
    relatedLink: {
      label: 'Read the Madikeri Fort & Omkareshwara Temple Guide',
      to: '/blog/madikeri-fort-and-omkareshwara-temple-guide',
    },
  },
};

interface RegionalClusterConfig {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  attractionIds: string[];
  links: Array<{ label: string; to: string }>;
}

const REGIONAL_CLUSTERS: RegionalClusterConfig[] = [
  {
    id: 'eastern-coorg-kushalnagar',
    eyebrow: 'Region I · Kushalnagar & Bylakuppe Belt (01–05)',
    heading: 'Best Places to Visit Near Kushalnagar (Eastern Coorg)',
    paragraphs: [
      'For travellers approaching Kodagu from Bengaluru or Mysuru via NH 275, Eastern Coorg around Kushalnagar is the most practical starting point. Terrain here is noticeably gentler than the steep mountain hairpins around Madikeri, and five of the best tourist places in Coorg—Namdroling Monastery (Golden Temple), Cauvery Nisargadhama, Dubare Elephant Camp, Harangi Dam & Tree Park (plus nearby Harangi Elephant Camp), and Chiklihole Reservoir—all lie within roughly 4 to 16 km of town.',
      'A sensible Eastern Coorg sequence starts with Dubare Elephant Camp’s morning session (9:00 AM – 11:00 AM; evening session also runs 4:00 PM – 5:30 PM), continues to Bylakuppe for the Golden Temple (7:00 AM – 7:00 PM, free entry) and Tibetan lunch, uses shaded Cauvery Nisargadhama (9:00 AM – 5:00 PM) during the warm afternoon, visits Chiklihole Reservoir before its 5:00 PM closing time, or wraps up the evening at Harangi Dam (open 9:00 AM – 7:30 PM, with its musical fountain from 7:00 PM – 7:30 PM).',
    ],
    attractionIds: [
      'namdroling-monastery-golden-temple',
      'cauvery-nisargadhama',
      'dubare-elephant-camp',
      'harangi-dam-tree-park',
      'chiklihole-reservoir',
    ],
    links: [
      { label: 'Kushalnagar Tourist Places Guide', to: '/blog/kushalnagar-tourist-places' },
      { label: 'Namdroling Monastery (Golden Temple) Guide', to: '/blog/namdroling-monastery-golden-temple-guide' },
      { label: 'Bylakuppe Tibetan Settlement Guide', to: '/blog/bylakuppe-tibetan-settlement-guide' },
      { label: 'Dubare Elephant Camp Guide', to: '/blog/dubare-elephant-camp-guide' },
      { label: 'Cauvery Nisargadhama Guide', to: '/blog/nisargadhama-guide' },
      { label: 'Harangi Dam Travel Guide', to: '/blog/harangi-dam-guide' },
      { label: 'Chiklihole Reservoir Guide', to: '/blog/chiklihole-guide' },
    ],
  },
  {
    id: 'central-western-coorg-madikeri',
    eyebrow: 'Region II · Madikeri, Western & Brahmagiri Hills (06–10)',
    heading: 'Best Places to Visit in Madikeri and Western Coorg',
    paragraphs: [
      'Roughly 30 km west of Kushalnagar, the district headquarters of Madikeri sits amid cooler highland ridges, coffee estates, and mist-draped gorges. Grouping the main places to visit in Madikeri sensibly saves hours of winding road fatigue: Abbey Falls (~8 km north of town), historic Omkareshwara Temple (~1 km from the town centre), and hilltop Raja’s Seat (~1 km) pair naturally into one smooth full-day excursion—especially if you visit Omkareshwara Temple outside its midday break and finish with late-afternoon valley light at Raja’s Seat.',
      'Two western highland stops need dedicated timing: Mandalpatti Viewpoint (~18–20 km north of Madikeri) requires a licensed local 4x4 jeep on clear early mornings before fog rolls in, while Talacauvery and Bhagamandala (~44 km southwest of Madikeri; ~74 km from Kushalnagar) sit high in the Brahmagiri Hills and work best as a dedicated half-day excursion on Day 3 rather than being squeezed into a packed Madikeri day.',
    ],
    attractionIds: [
      'abbey-falls',
      'rajas-seat',
      'mandalpatti-peak',
      'talacauvery-bhagamandala',
      'omkareshwara-temple-madikeri',
    ],
    links: [
      { label: 'Abbey Falls Practical Guide', to: '/blog/abbey-falls-guide' },
      { label: 'Raja’s Seat Sunset Guide', to: '/blog/rajas-seat-madikeri-guide' },
      { label: 'Mandalpatti 4x4 Jeep Guide', to: '/blog/mandalpatti-guide' },
      { label: 'Talacauvery & Bhagamandala Guide', to: '/blog/talacauvery-and-bhagamandala-travel-guide' },
      { label: 'Madikeri Fort & Omkareshwara Temple Guide', to: '/blog/madikeri-fort-and-omkareshwara-temple-guide' },
      { label: 'Complete Coorg Travel Guide', to: '/blog/complete-coorg-travel-guide' },
    ],
  },
];

/**
 * Complete crawlable editorial reading section placed after all 10 full-screen
 * destination scenes and the Dreamy Vacations stay showcase.
 * Provides:
 * - Distinct Kodagu geographical introduction
 * - All 10 Coorg Tourist Places at a Glance (responsive 6-column comparison table)
 * - 3 Regional Deep-Dive H2 sections (Eastern Coorg, Madikeri & Western Coorg, Southern Coorg)
 * - Detailed H3 destination guides with Overview, Location, Distance, How to Reach,
 *   Best Time, Suggested Duration, Visitor Info, Tips, Photos & Internal Links.
 */
const CompleteDestinationGuide = memo(function CompleteDestinationGuide({
  intro,
  destinations,
  onOpenPhoto,
}: CompleteDestinationGuideProps) {
  const byId = new Map<string, GuideDestinationEntry>();
  destinations.forEach((entry) => {
    byId.set(entry.attraction.id, entry);
  });

  const renderDestinationCard = (entry: GuideDestinationEntry) => {
    const { attraction, regionLabel } = entry;
    const num = attraction.number ? String(attraction.number).padStart(2, '0') : '00';
    const meta = VERIFIED_VISITOR_META[attraction.id];
    const hasPhoto = Boolean(attraction.image?.src);

    return (
      <article
        key={attraction.id}
        id={`guide-${attraction.id}`}
        aria-labelledby={`guide-heading-${attraction.id}`}
        className="scroll-mt-24 bg-[#FCFBF7] border border-[#D3DDD0] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6"
      >
        {/* Destination H3 Header + View Scene Link */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DFE6DC] pb-4">
          <div className="space-y-1 min-w-0">
            <span className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#2E4A36] block">
              Destination {num} · {regionLabel}
            </span>
            <h3
              id={`guide-heading-${attraction.id}`}
              className="text-xl sm:text-[26px] font-display font-semibold text-[#1D231F] leading-snug"
            >
              {num}. {attraction.name}
            </h3>
          </div>

          <a
            href={`#${attraction.id}`}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#353E38] hover:text-[#1A3C2B] hover:bg-[#EEF2EC] transition-colors shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#1A3C2B]" aria-hidden="true" />
            <span>View Scene</span>
          </a>
        </div>

        {/* 1. Overview & What Makes It Special + Verified Real Photograph */}
        <div
          className={
            hasPhoto
              ? 'grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start'
              : 'space-y-3.5'
          }
        >
          <div
            className={`${
              hasPhoto ? 'md:col-span-7' : ''
            } space-y-3.5 text-[15.5px] sm:text-base text-[#353E38] leading-[1.78] max-w-[68ch]`}
          >
            <p>{attraction.summary}</p>
            {attraction.whyVisit && <p>{attraction.whyVisit}</p>}
          </div>

          {hasPhoto && attraction.image && (
            <figure className="md:col-span-5 space-y-2">
              <button
                type="button"
                onClick={() => onOpenPhoto(attraction.image!.src)}
                aria-label={`View full photograph of ${attraction.name}`}
                className="group block aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D3DDD0] bg-[#E8EEE6] relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3C2B]"
              >
                <picture className="block w-full h-full">
                  {getPlacesWebpSrcSet(attraction.image.src) && (
                    <source
                      type="image/webp"
                      srcSet={getPlacesWebpSrcSet(attraction.image.src)}
                      sizes="(max-width: 767px) 92vw, 420px"
                    />
                  )}
                  <img
                    src={attraction.image.src}
                    alt={attraction.image.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#122219]/65 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#122219]/85 text-[11px] text-[#FAF8F3] font-medium">
                  <Maximize2 className="w-3 h-3 text-[#C7D6C4]" aria-hidden="true" />
                  <span>View Photo</span>
                </span>
              </button>
              {attraction.image.caption && (
                <figcaption className="text-xs text-[#5A655D] italic leading-relaxed px-0.5">
                  {attraction.image.caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>

        {/* 2, 3, 5, 6. Location, Approximate Distance, Best Time & Suggested Duration */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-sm pt-1">
          <div className="bg-[#EEF2EC] border border-[#D8E1D5] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Location &amp; Region</span>
            </dt>
            <dd className="text-[#1D231F] font-medium leading-snug">
              {attraction.details.location}
            </dd>
          </div>

          <div className="bg-[#EEF2EC] border border-[#D8E1D5] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36] flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Distance (Kushalnagar)</span>
            </dt>
            <dd className="text-[#1D231F] font-medium leading-snug tabular-nums">
              <span>{attraction.details.distance}</span>
              {attraction.details.distanceMadikeri && (
                <span className="block text-xs font-normal text-[#5A655D] mt-0.5">
                  {attraction.details.distanceMadikeri}
                </span>
              )}
            </dd>
          </div>

          <div className="bg-[#EEF2EC] border border-[#D8E1D5] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Best Time to Visit</span>
            </dt>
            <dd className="text-[#1D231F] font-medium leading-snug">
              {attraction.details.bestTime}
            </dd>
          </div>

          <div className="bg-[#EEF2EC] border border-[#D8E1D5] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Suggested Time</span>
            </dt>
            <dd className="text-[#1D231F] font-medium leading-snug tabular-nums">
              {attraction.details.duration}
            </dd>
          </div>
        </dl>

        {/* Verified Visiting Hours, Activity Sessions, Entry Fees & Special Attractions */}
        {(attraction.details.visitingHours ||
          (attraction.details.sessions && attraction.details.sessions.length > 0) ||
          attraction.details.entryFee ||
          (attraction.details.entryFees && attraction.details.entryFees.length > 0) ||
          attraction.details.specialAttraction) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
            {(attraction.details.visitingHours ||
              (attraction.details.sessions && attraction.details.sessions.length > 0)) && (
              <div className="bg-[#E6ECE4] border border-[#C8D4C5] rounded-xl p-3.5 sm:p-4 space-y-2">
                <span className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1A3C2B] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {attraction.details.sessions ? 'Activity Session Timings' : 'Visiting Hours'}
                  </span>
                </span>
                {attraction.details.visitingHours && (
                  <p className="text-[#1D231F] font-semibold tabular-nums">
                    {attraction.details.visitingHours}
                  </p>
                )}
                {attraction.details.sessions && (
                  <ul className="space-y-1 text-[#1D231F]">
                    {attraction.details.sessions.map((session) => (
                      <li key={session.label} className="tabular-nums leading-snug">
                        <span className="font-semibold">{session.label}:</span> {session.time}
                        {session.note && (
                          <span className="block text-xs text-[#2E4A36] mt-0.5">
                            {session.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {attraction.details.specialAttraction && (
                  <div className="pt-2 mt-1 border-t border-[#C8D4C5] flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#2E4A36] tabular-nums">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {attraction.details.specialAttraction.label}:{' '}
                      {attraction.details.specialAttraction.time}
                    </span>
                  </div>
                )}
              </div>
            )}

            {(attraction.details.entryFee ||
              (attraction.details.entryFees && attraction.details.entryFees.length > 0)) && (
              <div className="bg-[#E6ECE4] border border-[#C8D4C5] rounded-xl p-3.5 sm:p-4 space-y-2">
                <span className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1A3C2B] flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Entry Fee</span>
                </span>
                {attraction.details.entryFee && (
                  <p className="text-[#1D231F] font-semibold tabular-nums">
                    {attraction.details.entryFee}
                  </p>
                )}
                {attraction.details.entryFees && (
                  <ul className="space-y-1 text-[#1D231F]">
                    {attraction.details.entryFees.map((fee) => (
                      <li key={fee.label} className="tabular-nums leading-snug">
                        <span className="font-semibold">{fee.label}:</span> {fee.value}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}

        {/* 4. How to Reach */}
        {attraction.howToReach && (
          <div className="bg-[#EEF2EC] border border-[#D8E1D5] rounded-xl p-4 space-y-1">
            <h4 className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#2E4A36]">
              How to Reach
            </h4>
            <p className="text-sm sm:text-[15px] text-[#353E38] leading-[1.72] max-w-[70ch]">
              {attraction.howToReach}
            </p>
          </div>
        )}

        {/* 7 & 8. Important Visitor Information & Practical Travel Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {meta?.visitorInfo && meta.visitorInfo.length > 0 && (
            <div className="bg-[#EEF2EC] border border-[#D8E1D5] rounded-xl p-4 space-y-2">
              <h4 className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#2E4A36]">
                Important Visitor Information
              </h4>
              <ul className="space-y-1.5 text-sm text-[#353E38] leading-[1.66]">
                {meta.visitorInfo.map((item, vIdx) => (
                  <li key={vIdx} className="flex items-start gap-2">
                    <span
                      className="text-[#1A3C2B] font-bold mt-0.5 text-xs shrink-0"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-[#E6ECE4] border border-[#C8D4C5] rounded-xl p-4 space-y-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <h4 className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#1A3C2B]">
                Practical Travel Tips
              </h4>
              <p className="text-sm sm:text-[15px] text-[#353E38] leading-[1.7]">
                {attraction.tip}
              </p>
            </div>

            {meta?.relatedLink && (
              <div className="pt-2 border-t border-[#C8D4C5]">
                <Link
                  to={meta.relatedLink.to}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1A3C2B] hover:text-[#132E21] underline underline-offset-4 decoration-[#A7B8A4] hover:decoration-[#1A3C2B] transition-colors py-1"
                >
                  <span>{meta.relatedLink.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="complete-coorg-travel-guide"
      aria-labelledby="complete-guide-heading"
      className="scroll-mt-24 w-full bg-[#F7F5EE] pt-12 sm:pt-16 pb-8 sm:pb-12 border-t border-[#D3DDD0]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-14">
        {/* 1. Complete Travel Guide Header & Fresh Geographical Introduction */}
        <header className="space-y-4 border-b border-[#D3DDD0] pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#2E4A36]">
              Complete Kodagu Travel Guide · All 10 Destinations
            </span>
            <a
              href="#coorg-route-atlas"
              className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#353E38] hover:text-[#1A3C2B] hover:bg-[#EEF2EC] transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#1A3C2B] shrink-0" aria-hidden="true" />
              <span>Back to Route Atlas</span>
            </a>
          </div>

          <h2
            id="complete-guide-heading"
            className="text-2xl sm:text-4xl font-display font-semibold text-[#1D231F] tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Best Places to Visit in Coorg: Complete Travel Guide
          </h2>

          <div className="space-y-3.5 text-base sm:text-[17px] text-[#353E38] leading-[1.8] max-w-[72ch]">
            <p>
              Officially known as <strong>Kodagu</strong>, Coorg spans over 4,100 square kilometres
              of river valleys, coffee slopes, and Western Ghats ridges in southern Karnataka. While{' '}
              <strong>Madikeri</strong> serves as the misty hill district headquarters in the west,{' '}
              <strong>Kushalnagar</strong> forms the welcoming eastern plateau gateway for
              travellers driving in from Bengaluru or Mysuru along NH 275.
            </p>
            {intro.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Quick Jump Directory Within the Detailed Guide */}
          <nav aria-label="Detailed destination guide index" className="pt-2">
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm border-t border-[#DFE6DC] pt-4">
              {destinations.map(({ attraction }, idx) => {
                const num = attraction.number
                  ? String(attraction.number).padStart(2, '0')
                  : String(idx + 1).padStart(2, '0');
                return (
                  <li key={attraction.id}>
                    <a
                      href={`#guide-${attraction.id}`}
                      className="flex items-center gap-2.5 min-h-[40px] sm:min-h-0 py-1.5 sm:py-1 text-[#353E38] hover:text-[#1A3C2B] transition-colors"
                    >
                      <span className="font-mono text-xs font-semibold text-[#1A3C2B] tabular-nums shrink-0">
                        {num}.
                      </span>
                      <span className="leading-snug">{attraction.name}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </header>

        {/* 2. All 10 Coorg Tourist Places at a Glance (Responsive Comparison Table) */}
        <section
          id="coorg-places-at-a-glance"
          aria-labelledby="coorg-glance-heading"
          className="scroll-mt-24 space-y-4 sm:space-y-5"
        >
          <div className="space-y-1.5">
            <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#2E4A36] block">
              Quick Comparison Matrix
            </span>
            <h2
              id="coorg-glance-heading"
              className="text-2xl sm:text-3xl font-display font-semibold text-[#1D231F] tracking-tight leading-[1.15]"
            >
              All 10 Coorg Tourist Places at a Glance
            </h2>
            <p className="text-sm sm:text-[15.5px] text-[#353E38] leading-[1.72] max-w-[72ch]">
              Compare region, approximate road distance from Kushalnagar, typical visit duration,
              approximate timings and entry fees (all subject to local confirmation), and sensible
              nearby pairings to plan each day without unnecessary backtracking.
            </p>
          </div>

          {/* Desktop / Tablet Structured HTML Table */}
          <div className="hidden lg:block overflow-x-auto rounded-2xl border border-[#D3DDD0] bg-[#FCFBF7]">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                Comparison of the 10 best places to visit in Coorg by region, approximate distance
                from Kushalnagar, approximate visit duration, approximate visiting hours and entry
                fees (subject to local confirmation), best traveller fit, and nearby attractions to
                combine.
              </caption>
              <thead>
                <tr className="border-b border-[#C8D4C5] bg-[#EEF2EC]">
                  <th
                    scope="col"
                    className="px-3.5 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1A3C2B] font-semibold"
                  >
                    Destination
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1A3C2B] font-semibold"
                  >
                    Region
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1A3C2B] font-semibold"
                  >
                    Approximate Distance
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1A3C2B] font-semibold"
                  >
                    Approx. Timings &amp; Fee (Confirm Locally)
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1A3C2B] font-semibold"
                  >
                    Best For
                  </th>
                  <th
                    scope="col"
                    className="px-3.5 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1A3C2B] font-semibold"
                  >
                    Nearby to Combine
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE6DC]">
                {COORG_GLANCE_TABLE.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F3F6F1] transition-colors">
                    <th scope="row" className="px-3.5 py-3.5 align-top font-semibold text-[#1D231F]">
                      <a
                        href={`#guide-${row.id}`}
                        className="hover:text-[#1A3C2B] underline decoration-[#B5C4B2] underline-offset-4 hover:decoration-[#1A3C2B] transition-colors"
                      >
                        <span className="font-mono text-xs text-[#1A3C2B] mr-1.5 tabular-nums">
                          {row.number}.
                        </span>
                        {row.destination}
                      </a>
                    </th>
                    <td className="px-3.5 py-3.5 align-top text-[#353E38]">{row.region}</td>
                    <td className="px-3.5 py-3.5 align-top text-[#1D231F] font-medium tabular-nums">
                      <span>{row.approxDistance}</span>
                      <span className="block text-xs font-normal text-[#5A655D] mt-0.5">
                        {row.approxDuration}
                      </span>
                    </td>
                    <td className="px-3.5 py-3.5 align-top text-[#1D231F] leading-snug tabular-nums">
                      {row.timings || row.entryFee ? (
                        <div className="space-y-0.5">
                          {row.timings && <span className="block text-xs font-medium">{row.timings}</span>}
                          {row.entryFee && (
                            <span className="block text-xs text-[#1A3C2B] font-semibold">
                              Entry: {row.entryFee}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-[#5A655D]">Subject to local confirmation</span>
                      )}
                    </td>
                    <td className="px-3.5 py-3.5 align-top text-[#353E38] leading-relaxed">
                      {row.bestFor}
                    </td>
                    <td className="px-3.5 py-3.5 align-top text-[#353E38] leading-relaxed">
                      {row.nearbyToCombine}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile & Small Tablet Stacked Cards (Zero Horizontal Overflow) */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {COORG_GLANCE_TABLE.map((row) => (
              <div
                key={row.id}
                className="bg-[#FCFBF7] border border-[#D3DDD0] rounded-xl p-4 space-y-2.5"
              >
                <div className="border-b border-[#DFE6DC] pb-2 flex items-baseline justify-between gap-2">
                  <a
                    href={`#guide-${row.id}`}
                    className="text-base font-display font-semibold text-[#1D231F] hover:text-[#1A3C2B] leading-snug"
                  >
                    <span className="font-mono text-xs text-[#1A3C2B] mr-1.5 tabular-nums">
                      {row.number}.
                    </span>
                    {row.destination}
                  </a>
                </div>
                <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm">
                  <div className="col-span-2">
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36]">
                      Region
                    </dt>
                    <dd className="text-[#353E38]">{row.region}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36]">
                      From Kushalnagar
                    </dt>
                    <dd className="text-[#1D231F] font-medium tabular-nums">
                      {row.approxDistance}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36]">
                      Visit Duration
                    </dt>
                    <dd className="text-[#353E38] tabular-nums">{row.approxDuration}</dd>
                  </div>
                  {row.timings && (
                    <div className="col-span-2">
                      <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36]">
                        Timings
                      </dt>
                      <dd className="text-[#1D231F] font-medium tabular-nums leading-snug">
                        {row.timings}
                      </dd>
                    </div>
                  )}
                  {row.entryFee && (
                    <div className="col-span-2">
                      <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36]">
                        Entry Fee
                      </dt>
                      <dd className="text-[#1A3C2B] font-semibold tabular-nums leading-snug">
                        {row.entryFee}
                      </dd>
                    </div>
                  )}
                  <div className="col-span-2">
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36]">
                      Best For
                    </dt>
                    <dd className="text-[#353E38] leading-snug">{row.bestFor}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#2E4A36]">
                      Nearby to Combine
                    </dt>
                    <dd className="text-[#353E38] leading-snug">{row.nearbyToCombine}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-[#5A655D] italic leading-relaxed">
            All road distances and visit durations above are approximate planning estimates and vary
            with route selection, weekend traffic, hill fog, and seasonal monsoon weather. Also near
            Harangi Dam:{' '}
            <a
              href="#guide-harangi-elephant-camp"
              className="not-italic font-medium text-[#1A3C2B] underline underline-offset-4 hover:text-[#132E21]"
            >
              Harangi Elephant Camp
            </a>{' '}
            (Morning: 9:00 AM – 11:00 AM; Evening: 4:00 PM – 5:30 PM; Entry: ₹80 per person —
            confirm session timings locally before visiting).
          </p>
        </section>

        {/* 3. Regional Deep-Dive H2 Sections Wrapping All 10 Detailed Destination Cards */}
        <div className="space-y-12 sm:space-y-16">
          {REGIONAL_CLUSTERS.map((cluster) => {
            const entries = cluster.attractionIds
              .map((id) => byId.get(id))
              .filter((item): item is GuideDestinationEntry => Boolean(item));

            if (entries.length === 0) return null;

            return (
              <section
                key={cluster.id}
                id={cluster.id}
                aria-labelledby={`regional-heading-${cluster.id}`}
                className="scroll-mt-24 space-y-6 sm:space-y-8 border-t border-[#D3DDD0] pt-8 sm:pt-10"
              >
                <div className="space-y-3">
                  <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#2E4A36] block">
                    {cluster.eyebrow}
                  </span>
                  <h2
                    id={`regional-heading-${cluster.id}`}
                    className="text-2xl sm:text-3xl lg:text-[36px] font-display font-semibold text-[#1D231F] tracking-tight leading-[1.14]"
                    style={{ textWrap: 'balance' }}
                  >
                    {cluster.heading}
                  </h2>
                  <div className="space-y-3 text-[15.5px] sm:text-[17px] text-[#353E38] leading-[1.8] max-w-[72ch]">
                    {cluster.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="space-y-6 sm:space-y-8">
                  {entries.map((entry) => renderDestinationCard(entry))}

                  {cluster.id === 'eastern-coorg-kushalnagar' && (
                    <article
                      id="guide-harangi-elephant-camp"
                      aria-labelledby="guide-heading-harangi-elephant-camp"
                      className="scroll-mt-24 bg-[#FCFBF7] border border-[#D3DDD0] rounded-2xl p-4 sm:p-8 space-y-5"
                    >
                      <div className="space-y-1 border-b border-[#DFE6DC] pb-4">
                        <span className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#2E4A36] block">
                          Nearby Eastern Coorg Highlight · Kushalnagar &amp; Harangi Belt
                        </span>
                        <h3
                          id="guide-heading-harangi-elephant-camp"
                          className="text-xl sm:text-[24px] font-display font-semibold text-[#1D231F] leading-snug"
                        >
                          Harangi Elephant Camp
                        </h3>
                        <p className="text-sm sm:text-[15.5px] text-[#353E38] leading-[1.72] max-w-[68ch] pt-1">
                          Located close to Harangi Dam in Eastern Coorg, Harangi Elephant Camp is an
                          easy companion stop when visiting the Harangi reservoir and Kushalnagar
                          circuit. Plan around its scheduled morning and evening camp sessions.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                        <div className="bg-[#E6ECE4] border border-[#C8D4C5] rounded-xl p-3.5 sm:p-4 space-y-2">
                          <span className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1A3C2B] flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Activity Session Timings</span>
                          </span>
                          <ul className="space-y-1.5 text-[#1D231F]">
                            <li className="tabular-nums leading-snug">
                              <span className="font-semibold">Morning session:</span> 9:00 AM – 11:00 AM
                              <span className="block text-xs text-[#2E4A36] mt-0.5">
                                Session timings are subject to local confirmation before visiting.
                              </span>
                            </li>
                            <li className="tabular-nums leading-snug">
                              <span className="font-semibold">Evening session:</span> 4:00 PM – 5:30 PM
                            </li>
                          </ul>
                        </div>

                        <div className="bg-[#E6ECE4] border border-[#C8D4C5] rounded-xl p-3.5 sm:p-4 space-y-2">
                          <span className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1A3C2B] flex items-center gap-1.5">
                            <Ticket className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Entry Fee</span>
                          </span>
                          <p className="text-[#1D231F] font-semibold tabular-nums">₹80 per person</p>
                          <p className="text-xs text-[#5A655D] leading-relaxed">
                            Pairs conveniently with Harangi Dam (9:00 AM – 7:30 PM; musical fountain
                            7:00 PM – 7:30 PM) on the same Kushalnagar loop.
                          </p>
                        </div>
                      </div>
                    </article>
                  )}
                </div>

                {cluster.links.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#D3DDD0]">
                    {cluster.links.map((lnk) => (
                      <Link
                        key={lnk.to}
                        to={lnk.to}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A3C2B] hover:text-[#132E21] underline underline-offset-4 decoration-[#A7B8A4] hover:decoration-[#1A3C2B] transition-colors py-1"
                      >
                        <span>{lnk.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* 4. Local Planning & Official Verification Note */}
        <aside className="bg-[#EEF2EC] border border-[#C8D4C5] rounded-2xl p-4 sm:p-6 flex items-start gap-3 text-sm text-[#353E38] leading-[1.72]">
          <Info className="w-4 h-4 text-[#1A3C2B] shrink-0 mt-1" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#1D231F]">
              Seasonal &amp; Local Verification Note:{' '}
            </strong>
            Opening hours, forest-department river crossings at Dubare, jeep access to Mandalpatti,
            and temple schedules at Talacauvery and Omkareshwara Temple can change seasonally or
            during heavy monsoon advisories. Check current district updates via{' '}
            <a
              href="https://kodagu.nic.in/en/tourism/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1A3C2B] font-medium underline underline-offset-4 hover:text-[#132E21]"
            >
              Kodagu District Tourism
            </a>{' '}
            or{' '}
            <a
              href="https://www.karnatakatourism.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1A3C2B] font-medium underline underline-offset-4 hover:text-[#132E21]"
            >
              Karnataka Tourism
            </a>{' '}
            before your travel dates.
          </p>
        </aside>
      </div>
    </section>
  );
});

export default CompleteDestinationGuide;
