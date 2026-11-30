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
} from 'lucide-react';
import type { BlogAttraction } from '../types';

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
    bestFor: 'Morning elephant observation, riverbanks & families',
    nearbyToCombine: 'Chiklihole Reservoir, Cauvery Nisargadhama, Golden Temple',
  },
  {
    id: 'harangi-dam-tree-park',
    number: '04',
    destination: 'Harangi Dam & Tree Park',
    region: 'Eastern Coorg (Hudgur)',
    approxDistance: '~9 km',
    approxDuration: '1–1.5 hrs',
    bestFor: 'Reservoir backwaters, monsoon spillways & easy walks',
    nearbyToCombine: 'Cauvery Nisargadhama, Namdroling Monastery',
  },
  {
    id: 'chiklihole-reservoir',
    number: '05',
    destination: 'Chiklihole Reservoir',
    region: 'Eastern Coorg (Dubare Edge)',
    approxDistance: '~14–16 km',
    approxDuration: '45–60 mins',
    bestFor: 'Quiet semicircular spillway, sunset light & photography',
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
      'Level, paved monastery courtyards make this one of the most accessible stops in Coorg for children and senior travellers.',
      'Active monastic complex—maintain quiet respect inside prayer halls and follow posted photography and dress guidelines.',
      'Prayer hall visiting windows can pause briefly around ritual schedules; confirm locally on arrival.',
    ],
    relatedLink: {
      label: 'Read the Bylakuppe Tibetan Settlement Guide',
      to: '/blog/bylakuppe-tibetan-settlement-guide',
    },
  },
  'cauvery-nisargadhama': {
    visitorInfo: [
      'Entry crosses a pedestrian hanging bridge over the River Cauvery into flat, tree-shaded walking loops.',
      'River flow increases sharply during heavy monsoon months (July–August); stay behind river safety railings.',
      'Ideal midday stop thanks to dense bamboo canopy that stays noticeably cooler than open viewpoints.',
    ],
    relatedLink: {
      label: 'Read the Cauvery Nisargadhama Guide',
      to: '/blog/nisargadhama-guide',
    },
  },
  'dubare-elephant-camp': {
    visitorInfo: [
      'Managed by the Karnataka Forest Department; morning elephant care routines are the primary scheduled window.',
      'River crossing method depends on Cauvery water levels—boats operate when water is high and may pause during heavy July–August floods.',
      'All visitor interactions and viewing distances are regulated on-site by forest staff.',
    ],
    relatedLink: {
      label: 'Read the Dubare Elephant Camp Guide',
      to: '/blog/dubare-elephant-camp-guide',
    },
  },
  'harangi-dam-tree-park': {
    visitorInfo: [
      'Broad open viewpoints, landscaped gardens, and the adjacent Tree Park offer easy walking without steep hill climbs.',
      'Spillway water release is seasonal—most dramatic during monsoon and post-monsoon months (July to December), calmer in late winter and summer.',
      'Pairs naturally with Cauvery Nisargadhama or Bylakuppe on a half-day Eastern Coorg circuit.',
    ],
    relatedLink: {
      label: 'Read the Harangi Dam Travel Guide',
      to: '/blog/harangi-dam-guide',
    },
  },
  'chiklihole-reservoir': {
    visitorInfo: [
      'Quiet, undeveloped forest-edge reservoir with no commercial shops, ticket booths, or restrooms on-site.',
      'Water overflows the semicircular masonry spillway mainly between July and November, receding in drier summer months.',
      'Mobile network can dip along the final forest estate lane—plan to finish your visit comfortably before dusk.',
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
    eyebrow: 'Region I · Kushalnagar & Bylakuppe Belt',
    heading: 'Best Places to Visit in Eastern Coorg',
    paragraphs: [
      'For travellers approaching Kodagu from Bengaluru or Mysuru via NH 275, Eastern Coorg around Kushalnagar is the most practical starting point. Terrain here is noticeably gentler than the steep mountain hairpins around Madikeri, and five of Coorg’s signature attractions—Namdroling Monastery (Golden Temple), Cauvery Nisargadhama, Dubare Elephant Camp, Harangi Dam & Tree Park, and Chiklihole Reservoir—all lie within roughly 4 to 16 km of town.',
      'A sensible Eastern Coorg sequence starts early along the Cauvery riverbank at Dubare Elephant Camp (morning routines), continues to Bylakuppe for the Golden Temple and Tibetan lunch, uses shaded Cauvery Nisargadhama during the warm midday window, and ends at Harangi Dam or peaceful Chiklihole Reservoir before dusk. Because most walkways here are level and drives stay short, this cluster suits families with children, multi-generational groups, and first-time visitors.',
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
      { label: 'Bylakuppe Tibetan Settlement Guide', to: '/blog/bylakuppe-tibetan-settlement-guide' },
      { label: 'Dubare Elephant Camp Guide', to: '/blog/dubare-elephant-camp-guide' },
      { label: 'Cauvery Nisargadhama Guide', to: '/blog/nisargadhama-guide' },
    ],
  },
  {
    id: 'central-western-coorg-madikeri',
    eyebrow: 'Region II · Madikeri & Pushpagiri Highlands',
    heading: 'Best Places to Visit in Madikeri and Western Coorg',
    paragraphs: [
      'Roughly 30 km west of Kushalnagar, the district headquarters of Madikeri sits amid cooler highland ridges, coffee estates, and mist-draped gorges. Grouping Madikeri’s main sights sensibly saves hours of winding road fatigue: Abbey Falls (~8 km north of town), historic Omkareshwara Temple (~1 km from the town centre), and hilltop Raja’s Seat (~1 km) pair naturally into one smooth full-day excursion—especially if you visit Omkareshwara Temple before its midday closing window and finish with late-afternoon valley light at Raja’s Seat.',
      'Mandalpatti Viewpoint (~18–20 km north of Madikeri) deserves separate, weather-aware planning. Because the final ascent requires a licensed local 4x4 jeep on a steep rocky hillside track—and afternoon mist or monsoon rain can wipe out visibility—plan Mandalpatti first thing in the morning on clear days, and avoid driving back and forth between Kushalnagar and Madikeri on consecutive days when one well-structured hill day does the job comfortably.',
    ],
    attractionIds: [
      'abbey-falls',
      'rajas-seat',
      'mandalpatti-peak',
      'omkareshwara-temple-madikeri',
    ],
    links: [
      { label: 'Abbey Falls Practical Guide', to: '/blog/abbey-falls-guide' },
      { label: 'Raja’s Seat Sunset Guide', to: '/blog/rajas-seat-madikeri-guide' },
      { label: 'Mandalpatti 4x4 Jeep Guide', to: '/blog/mandalpatti-guide' },
      { label: 'Madikeri Fort & Omkareshwara Temple Guide', to: '/blog/madikeri-fort-and-omkareshwara-temple-guide' },
    ],
  },
  {
    id: 'southern-coorg-talacauvery-bhagamandala',
    eyebrow: 'Region III · Brahmagiri Hills & Triveni Sangama',
    heading: 'Southern Coorg: Talacauvery and Bhagamandala',
    paragraphs: [
      'Rising on the mist-swept slopes of Brahmagiri Hill in southwestern Kodagu, Talacauvery holds deep religious and geographical importance as the revered source of the River Cauvery, South India’s lifeline river. Eight kilometres down the winding mountain road lies Bhagamandala, where the Cauvery meets the Kannike and the mythical Sujyoti at Triveni Sangama beside the traditional Kerala-and-Kodagu style Sri Bhagandeshwara Temple.',
      'Because Talacauvery lies approximately 74 km southwest of Kushalnagar (~44 km southwest of Madikeri) along winding rural hill roads, treat it honestly as a dedicated half-day excursion—typically on Day 3 of your Coorg itinerary—rather than a quick stop near Kushalnagar or an add-on after a packed Madikeri day.',
    ],
    attractionIds: ['talacauvery-bhagamandala'],
    links: [
      { label: 'Talacauvery & Bhagamandala Complete Guide', to: '/blog/talacauvery-and-bhagamandala-travel-guide' },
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
export default function CompleteDestinationGuide({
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
        className="scroll-mt-24 bg-[#fbf8f1] border border-[#d8cab2] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6 shadow-[0_6px_22px_rgba(35,24,16,0.04)]"
      >
        {/* Destination H3 Header + View Scene Link */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e5dac6] pb-4">
          <div className="space-y-1 min-w-0">
            <span className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#1f4a33] block">
              Destination {num} · {regionLabel}
            </span>
            <h3
              id={`guide-heading-${attraction.id}`}
              className="text-xl sm:text-[26px] font-display font-semibold text-[#231810] leading-snug"
            >
              {num}. {attraction.name}
            </h3>
          </div>

          <a
            href={`#${attraction.id}`}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#4d3a2b] hover:text-[#1f4a33] hover:bg-[#f2e9d8] transition-colors shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#1f4a33]" aria-hidden="true" />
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
            } space-y-3.5 text-[15.5px] sm:text-base text-[#3d2e22] leading-[1.78] max-w-[68ch]`}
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
                className="group block aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#d6c6ac] bg-[#efe5d4] relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4a33]"
              >
                <img
                  src={attraction.image.src}
                  alt={attraction.image.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a130d]/60 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1a130d]/75 backdrop-blur-xs text-[11px] text-[#fbf7ee] font-medium">
                  <Maximize2 className="w-3 h-3 text-[#f0d8a8]" aria-hidden="true" />
                  <span>View Photo</span>
                </span>
              </button>
              {attraction.image.caption && (
                <figcaption className="text-xs text-[#6a5440] italic leading-relaxed px-0.5">
                  {attraction.image.caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>

        {/* 2, 3, 5, 6. Location, Approximate Distance, Best Time & Suggested Duration */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-sm pt-1">
          <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Location &amp; Region</span>
            </dt>
            <dd className="text-[#231810] font-medium leading-snug">
              {attraction.details.location}
            </dd>
          </div>

          <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33] flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Distance (Kushalnagar)</span>
            </dt>
            <dd className="text-[#231810] font-medium leading-snug tabular-nums">
              <span>{attraction.details.distance}</span>
              {attraction.details.distanceMadikeri && (
                <span className="block text-xs font-normal text-[#5e4836] mt-0.5">
                  {attraction.details.distanceMadikeri}
                </span>
              )}
            </dd>
          </div>

          <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Best Time to Visit</span>
            </dt>
            <dd className="text-[#231810] font-medium leading-snug">
              {attraction.details.bestTime}
            </dd>
          </div>

          <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-3.5 space-y-1">
            <dt className="text-[11px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Suggested Time</span>
            </dt>
            <dd className="text-[#231810] font-medium leading-snug tabular-nums">
              {attraction.details.duration}
            </dd>
          </div>
        </dl>

        {/* 4. How to Reach */}
        {attraction.howToReach && (
          <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-4 space-y-1">
            <h4 className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#1f4a33]">
              How to Reach
            </h4>
            <p className="text-sm sm:text-[15px] text-[#3d2e22] leading-[1.72] max-w-[70ch]">
              {attraction.howToReach}
            </p>
          </div>
        )}

        {/* 7 & 8. Important Visitor Information & Practical Travel Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {meta?.visitorInfo && meta.visitorInfo.length > 0 && (
            <div className="bg-[#f5eee0] border border-[#e3d7c3] rounded-xl p-4 space-y-2">
              <h4 className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#1f4a33]">
                Important Visitor Information
              </h4>
              <ul className="space-y-1.5 text-sm text-[#3d2e22] leading-[1.66]">
                {meta.visitorInfo.map((item, vIdx) => (
                  <li key={vIdx} className="flex items-start gap-2">
                    <span
                      className="text-[#1f4a33] font-bold mt-0.5 text-xs shrink-0"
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

          <div className="bg-[#efe6d4] border border-[#d6c5a8] rounded-xl p-4 space-y-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <h4 className="text-[11px] font-sub font-semibold tracking-[0.16em] uppercase text-[#8a541d]">
                Practical Travel Tips
              </h4>
              <p className="text-sm sm:text-[15px] text-[#3b2c20] leading-[1.7]">
                {attraction.tip}
              </p>
            </div>

            {meta?.relatedLink && (
              <div className="pt-2 border-t border-[#dbccb1]">
                <Link
                  to={meta.relatedLink.to}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1f4a33] hover:text-[#122e1f] underline underline-offset-4 decoration-[#b7a386] hover:decoration-[#1f4a33] transition-colors py-1"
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
      className="scroll-mt-24 w-full bg-[#f6f0e4] pt-12 sm:pt-16 pb-8 sm:pb-12 border-t border-[#d8cab2]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-14">
        {/* 1. Complete Travel Guide Header & Fresh Geographical Introduction */}
        <header className="space-y-4 border-b border-[#d9cbb3] pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33]">
              Complete Kodagu Travel Guide · All 10 Destinations
            </span>
            <a
              href="#coorg-route-atlas"
              className="min-h-[44px] sm:min-h-[34px] px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#4d3a2b] hover:text-[#1f4a33] hover:bg-[#efe6d4] transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#1f4a33] shrink-0" aria-hidden="true" />
              <span>Back to Route Atlas</span>
            </a>
          </div>

          <h2
            id="complete-guide-heading"
            className="text-2xl sm:text-4xl font-display font-semibold text-[#231810] tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Best Places to Visit in Coorg: Complete Travel Guide
          </h2>

          <div className="space-y-3.5 text-base sm:text-[17px] text-[#3d2e22] leading-[1.8] max-w-[72ch]">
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
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm border-t border-[#e4d7c1] pt-4">
              {destinations.map(({ attraction }, idx) => {
                const num = attraction.number
                  ? String(attraction.number).padStart(2, '0')
                  : String(idx + 1).padStart(2, '0');
                return (
                  <li key={attraction.id}>
                    <a
                      href={`#guide-${attraction.id}`}
                      className="flex items-center gap-2.5 min-h-[40px] sm:min-h-0 py-1.5 sm:py-1 text-[#3d2e22] hover:text-[#1f4a33] transition-colors"
                    >
                      <span className="font-mono text-xs font-semibold text-[#1f4a33] tabular-nums shrink-0">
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
            <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
              Quick Comparison Matrix
            </span>
            <h2
              id="coorg-glance-heading"
              className="text-2xl sm:text-3xl font-display font-semibold text-[#231810] tracking-tight leading-[1.15]"
            >
              All 10 Coorg Tourist Places at a Glance
            </h2>
            <p className="text-sm sm:text-[15.5px] text-[#4b3828] leading-[1.72] max-w-[72ch]">
              Compare region, approximate road distance from Kushalnagar, typical visit duration,
              and sensible nearby pairings to plan each day without unnecessary backtracking.
            </p>
          </div>

          {/* Desktop / Tablet Structured HTML Table */}
          <div className="hidden lg:block overflow-x-auto rounded-2xl border border-[#d6c6ac] bg-[#fbf8f1] shadow-[0_6px_22px_rgba(35,24,16,0.04)]">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                Comparison of the 10 best places to visit in Coorg by region, approximate distance
                from Kushalnagar, approximate visit duration, best traveller fit, and nearby
                attractions to combine.
              </caption>
              <thead>
                <tr className="border-b border-[#d6c6ac] bg-[#f1e7d5]">
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1f4a33] font-semibold"
                  >
                    Destination
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1f4a33] font-semibold"
                  >
                    Region
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1f4a33] font-semibold"
                  >
                    Approx. Distance from Kushalnagar
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1f4a33] font-semibold"
                  >
                    Approx. Visit Duration
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1f4a33] font-semibold"
                  >
                    Best For
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-xs font-sub uppercase tracking-wider text-[#1f4a33] font-semibold"
                  >
                    Nearby Attractions to Combine
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5dac6]">
                {COORG_GLANCE_TABLE.map((row) => (
                  <tr key={row.id} className="hover:bg-[#f6efe2] transition-colors">
                    <th scope="row" className="px-4 py-3.5 align-top font-semibold text-[#231810]">
                      <a
                        href={`#guide-${row.id}`}
                        className="hover:text-[#1f4a33] underline decoration-[#ccb99a] underline-offset-4 hover:decoration-[#1f4a33] transition-colors"
                      >
                        <span className="font-mono text-xs text-[#1f4a33] mr-1.5 tabular-nums">
                          {row.number}.
                        </span>
                        {row.destination}
                      </a>
                    </th>
                    <td className="px-4 py-3.5 align-top text-[#433224]">{row.region}</td>
                    <td className="px-4 py-3.5 align-top text-[#231810] font-medium tabular-nums">
                      {row.approxDistance}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#433224] tabular-nums whitespace-nowrap">
                      {row.approxDuration}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#433224] leading-relaxed">
                      {row.bestFor}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#433224] leading-relaxed">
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
                className="bg-[#fbf8f1] border border-[#d6c6ac] rounded-xl p-4 space-y-2.5"
              >
                <div className="border-b border-[#e4d8c3] pb-2 flex items-baseline justify-between gap-2">
                  <a
                    href={`#guide-${row.id}`}
                    className="text-base font-display font-semibold text-[#231810] hover:text-[#1f4a33] leading-snug"
                  >
                    <span className="font-mono text-xs text-[#1f4a33] mr-1.5 tabular-nums">
                      {row.number}.
                    </span>
                    {row.destination}
                  </a>
                </div>
                <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm">
                  <div className="col-span-2">
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33]">
                      Region
                    </dt>
                    <dd className="text-[#3d2e22]">{row.region}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33]">
                      From Kushalnagar
                    </dt>
                    <dd className="text-[#231810] font-medium tabular-nums">
                      {row.approxDistance}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33]">
                      Visit Duration
                    </dt>
                    <dd className="text-[#3d2e22] tabular-nums">{row.approxDuration}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33]">
                      Best For
                    </dt>
                    <dd className="text-[#3d2e22] leading-snug">{row.bestFor}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[10px] font-sub font-semibold uppercase tracking-wider text-[#1f4a33]">
                      Nearby to Combine
                    </dt>
                    <dd className="text-[#4a3728] leading-snug">{row.nearbyToCombine}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-[#634d3a] italic leading-relaxed">
            All road distances and visit durations above are approximate planning estimates and vary
            with route selection, weekend traffic, hill fog, and seasonal monsoon weather. Please
            verify current visiting hours and local entry guidelines before setting out.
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
                className="scroll-mt-24 space-y-6 sm:space-y-8 border-t border-[#d9cbb3] pt-8 sm:pt-10"
              >
                <div className="space-y-3">
                  <span className="text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
                    {cluster.eyebrow}
                  </span>
                  <h2
                    id={`regional-heading-${cluster.id}`}
                    className="text-2xl sm:text-3xl lg:text-[36px] font-display font-semibold text-[#231810] tracking-tight leading-[1.14]"
                    style={{ textWrap: 'balance' }}
                  >
                    {cluster.heading}
                  </h2>
                  <div className="space-y-3 text-[15.5px] sm:text-[17px] text-[#3d2e22] leading-[1.8] max-w-[72ch]">
                    {cluster.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="space-y-6 sm:space-y-8">
                  {entries.map((entry) => renderDestinationCard(entry))}
                </div>

                {cluster.links.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#dfd2bc]">
                    {cluster.links.map((lnk) => (
                      <Link
                        key={lnk.to}
                        to={lnk.to}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f4a33] hover:text-[#122e1f] underline underline-offset-4 decoration-[#b7a386] hover:decoration-[#1f4a33] transition-colors py-1"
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
        <aside className="bg-[#efe6d4] border border-[#d2c1a3] rounded-2xl p-4 sm:p-6 flex items-start gap-3 text-sm text-[#423123] leading-[1.72]">
          <Info className="w-4 h-4 text-[#1f4a33] shrink-0 mt-1" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#231810]">
              Seasonal &amp; Local Verification Note:{' '}
            </strong>
            Opening hours, forest-department river crossings at Dubare, jeep access to Mandalpatti,
            and temple schedules at Talacauvery and Omkareshwara Temple can change seasonally or
            during heavy monsoon advisories. Check current district updates via{' '}
            <a
              href="https://kodagu.nic.in/en/tourism/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1f4a33] font-medium underline underline-offset-4 hover:text-[#122e1f]"
            >
              Kodagu District Tourism
            </a>{' '}
            or{' '}
            <a
              href="https://www.karnatakatourism.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1f4a33] font-medium underline underline-offset-4 hover:text-[#122e1f]"
            >
              Karnataka Tourism
            </a>{' '}
            before your travel dates.
          </p>
        </aside>
      </div>
    </section>
  );
}
