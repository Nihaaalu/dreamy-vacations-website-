import type { BlogCategory } from './types';

export type BlogChunkKey =
  | 'places'
  | 'guides'
  | 'itinerary'
  | 'kushalnagar'
  | 'madikeri'
  | 'stay'
  | 'migrated';

export interface BlogPostMetadata {
  slug: string;
  path: string;
  routePrefix: '/blog' | '/travel-guide';
  sourceChunk: BlogChunkKey;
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
  structuredType: 'Article' | 'BlogPosting';
  isAccommodationGuide?: boolean;
  canonicalSlug?: string;
  canonicalPath?: string;
}

export interface CanonicalGuideMetaEntry {
  key: string;
  path: string;
  data: BlogPostMetadata;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Places & Attractions",
  "Complete Travel Guides",
  "Itineraries",
  "Kushalnagar & Tibetan Culture",
  "Madikeri & Western Coorg",
  "Where to Stay"
];

export const MIGRATED_BLOG_REDIRECTS: Record<string, string> = {
  "coorg-trip-plan-2-days": "/travel-guide/coorg-trip-plan-2-days",
  "2-day-coorg-itinerary": "/travel-guide/coorg-trip-plan-2-days",
  "coorg-weekend-trip": "/travel-guide/coorg-trip-plan-2-days",
  "coorg-trip-plan-3-days": "/travel-guide/coorg-trip-plan-3-days",
  "where-to-stay-in-coorg": "/travel-guide/best-place-to-stay-in-coorg",
  "best-place-to-stay-in-coorg": "/travel-guide/best-place-to-stay-in-coorg",
  "best-hotels-in-kushalnagar": "/travel-guide/best-place-to-stay-in-coorg",
  "best-resorts-in-kushalnagar": "/travel-guide/best-place-to-stay-in-coorg",
  "coorg-luxury-stay": "/travel-guide/best-place-to-stay-in-coorg",
  "resorts-near-kushalnagar": "/travel-guide/best-place-to-stay-in-coorg"
};

export const MIGRATED_TRAVEL_GUIDE_METADATA: Record<string, BlogPostMetadata> = {
  "coorg-trip-plan-2-days": {
    "slug": "coorg-trip-plan-2-days",
    "path": "/travel-guide/coorg-trip-plan-2-days",
    "routePrefix": "/travel-guide",
    "sourceChunk": "migrated",
    "title": "Places to Visit in Coorg in 2 Days: Itinerary & Route",
    "seoTitle": "Places to Visit in Coorg in 2 Days: Route, Timings & PDF",
    "metaDesc": "See Dubare, Golden Temple & Nisargadhama on Day 1 and Mandalpatti, Abbey Falls, Omkareshwara & Raja’s Seat on Day 2—with timings, drive times & 3-page PDF.",
    "primaryKeyword": "places to visit in Coorg in 2 days",
    "secondaryKeywords": [
      "places to visit in Coorg for 2 days",
      "places to see in Coorg in 2 days",
      "best places to visit in Coorg in 2 days",
      "2 day Coorg itinerary",
      "Coorg trip plan for 2 days"
    ],
    "category": "Itineraries",
    "heroImg": "/images/places/md.jpeg",
    "heroAlt": "Green Western Ghats valleys framed by drifting white morning clouds from Mandalpatti Peak in Coorg",
    "heroCaption": "Spend Day 1 exploring Kushalnagar and Bylakuppe on gentle eastern roads, then head west into Madikeri’s hills and waterfalls fresh on Day 2.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-10",
    "readTime": "19 min read",
    "featuredRank": 2,
    "structuredType": "Article",
    "canonicalSlug": "coorg-trip-plan-2-days",
    "canonicalPath": "/travel-guide/coorg-trip-plan-2-days"
  },
  "coorg-trip-plan-3-days": {
    "slug": "coorg-trip-plan-3-days",
    "path": "/travel-guide/coorg-trip-plan-3-days",
    "routePrefix": "/travel-guide",
    "sourceChunk": "migrated",
    "title": "3-Day Coorg Trip Plan: Timed Route & Practical Travel Schedule",
    "seoTitle": "3-Day Coorg Trip Plan: Timed Route, Distances & Schedules",
    "metaDesc": "Follow a detailed 3-day Coorg travel schedule with time windows, road distances, opening hours, and drive times across Kushalnagar, Bylakuppe, and Madikeri.",
    "primaryKeyword": "3 day Coorg trip plan",
    "secondaryKeywords": [
      "places to visit in Coorg in 3 days",
      "timed 3 day Coorg route schedule",
      "what to do in Coorg for 3 days",
      "how to plan 3 days trip to Coorg"
    ],
    "category": "Itineraries",
    "heroImg": "/images/places/dubare.jpeg",
    "heroAlt": "Elephants gathered by the river edge at Dubare Elephant Camp in Kushalnagar",
    "heroCaption": "Three days in Coorg lets you separate Eastern Coorg river sights, Bylakuppe culture and relaxed leisure, and Madikeri’s highlands into three balanced, timed days.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-10",
    "readTime": "12 min read",
    "featuredRank": 8,
    "structuredType": "Article",
    "canonicalSlug": "coorg-trip-plan-3-days",
    "canonicalPath": "/travel-guide/coorg-trip-plan-3-days"
  },
  "best-place-to-stay-in-coorg": {
    "slug": "best-place-to-stay-in-coorg",
    "path": "/travel-guide/best-place-to-stay-in-coorg",
    "routePrefix": "/travel-guide",
    "sourceChunk": "migrated",
    "title": "Where to Stay in Coorg: Madikeri vs Kushalnagar",
    "seoTitle": "Where to Stay in Coorg: Madikeri vs Kushalnagar Guide",
    "metaDesc": "Deciding where to stay in Coorg? Compare Madikeri, Kushalnagar, coffee estates & South Coorg by roads, attraction distances, parking, and family rooms.",
    "primaryKeyword": "where to stay in Coorg Madikeri or Kushalnagar",
    "secondaryKeywords": [
      "best place to stay in Coorg",
      "Madikeri vs Kushalnagar where to stay",
      "best resorts in Kushalnagar",
      "resorts near Kushalnagar",
      "best hotels in Kushalnagar for families",
      "group stays in Coorg"
    ],
    "category": "Where to Stay",
    "heroImg": "/images/gallery/unnamed%20(1).webp",
    "heroAlt": "Blue cottage entrance veranda with two wooden chairs, round side table, and blooming pink bougainvillea at Dreamy Vacations in Kushalnagar",
    "heroCaption": "Where you stay in Coorg shapes your whole trip—from easy morning drives and gated parking to how relaxed your afternoons feel.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-08",
    "readTime": "13 min read",
    "featuredRank": 4,
    "structuredType": "Article",
    "isAccommodationGuide": true,
    "canonicalSlug": "best-place-to-stay-in-coorg",
    "canonicalPath": "/travel-guide/best-place-to-stay-in-coorg"
  }
};

export const CANONICAL_BLOG_METADATA: Record<string, BlogPostMetadata> = {
  "places-to-visit-in-coorg": {
    "slug": "places-to-visit-in-coorg",
    "path": "/blog/places-to-visit-in-coorg",
    "routePrefix": "/blog",
    "sourceChunk": "places",
    "title": "Best Places to Visit in Coorg",
    "heroSubtitle": "A practical 10-attraction directory across Eastern Coorg (Kushalnagar) and Western Coorg (Madikeri) with distances, timings, entry fees, and realistic route clusters.",
    "seoTitle": "Best Places to Visit in Coorg",
    "metaDesc": "Discover 10 top landmarks across Kushalnagar and Madikeri with approximate distances, visiting hours, approximate entry fees, and practical route clusters.",
    "primaryKeyword": "best places to visit in Coorg",
    "secondaryKeywords": [
      "best tourist places in Coorg",
      "Coorg sightseeing places",
      "places to visit in Coorg with family",
      "Coorg tourist attractions",
      "best places to visit near Kushalnagar",
      "places to visit in Madikeri",
      "places to visit in Kodagu",
      "Namdroling Monastery Golden Temple",
      "Cauvery Nisargadhama",
      "Dubare Elephant Camp",
      "Harangi Dam",
      "Chiklihole Reservoir",
      "Abbey Falls",
      "Raja’s Seat Madikeri",
      "Mandalpatti Viewpoint",
      "Talacauvery and Bhagamandala",
      "Omkareshwara Temple Madikeri"
    ],
    "category": "Places & Attractions",
    "heroImg": "/images/places/md.jpeg",
    "heroAlt": "Misty green hills and sweeping valleys of Coorg in the Western Ghats, Karnataka",
    "heroCaption": "Morning mist drifting across Kodagu’s forested ridges—part of a landscape that spans quiet eastern monasteries, Cauvery river islands, reservoirs, and misty hilltop viewpoints.",
    "publishedDate": "2026-11-20",
    "updatedDate": "2026-12-10",
    "readTime": "19 min read",
    "featuredRank": 1,
    "structuredType": "BlogPosting",
    "canonicalSlug": "places-to-visit-in-coorg"
  },
  "complete-coorg-travel-guide": {
    "slug": "complete-coorg-travel-guide",
    "path": "/blog/complete-coorg-travel-guide",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "Complete Coorg Travel Guide: Geography, Culture, Itinerary & Planning",
    "seoTitle": "Complete Coorg Travel Guide: Culture, Regions & Planning",
    "metaDesc": "Plan your Kodagu trip with region comparisons, seasonal weather, Kodava and Tibetan heritage notes, transport options, and practical etiquette.",
    "primaryKeyword": "complete Coorg travel guide",
    "secondaryKeywords": [
      "plan a cultural travel itinerary for a trip to Kodagu",
      "Kodagu cultural travel itinerary",
      "Coorg travel guide",
      "Coorg geography and regions"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/places/md.jpeg",
    "heroAlt": "Panoramic green ridges of Mandalpatti rising above morning valley mist in Coorg",
    "heroCaption": "Coorg blends misty hills around Madikeri with gentle river plateaus and Tibetan monasteries around Kushalnagar.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-10",
    "readTime": "10 min read",
    "featuredRank": 6,
    "structuredType": "Article"
  },
  "best-time-to-visit-coorg": {
    "slug": "best-time-to-visit-coorg",
    "path": "/blog/best-time-to-visit-coorg",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "Best Time to Visit Coorg: Weather, Seasons & Month-by-Month Guide",
    "seoTitle": "Best Time to Visit Coorg: Weather & Month-by-Month Guide",
    "metaDesc": "Find the best time to visit Coorg with our month-by-month weather guide covering winter mist, coffee blossom spring, monsoon waterfalls and travel tips.",
    "primaryKeyword": "Best time to visit Coorg",
    "secondaryKeywords": [
      "Coorg weather by month",
      "Coorg in monsoon",
      "Coorg in summer",
      "Coorg coffee blossom season",
      "Kushalnagar vs Madikeri weather"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/places/raja.jpeg",
    "heroAlt": "Misty morning gardens and arched pavilion at Raja’s Seat viewpoint in Madikeri, Coorg",
    "heroCaption": "Morning mist settles over Raja’s Seat in Madikeri while eastern Kushalnagar often enjoys gentler rain and brighter sunshine.",
    "publishedDate": "2026-08-05",
    "updatedDate": "2026-12-10",
    "readTime": "9 min read",
    "featuredRank": 3,
    "structuredType": "Article"
  },
  "how-to-reach-coorg": {
    "slug": "how-to-reach-coorg",
    "path": "/blog/how-to-reach-coorg",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "How to Reach Coorg by Road, Train, Bus & Flight: Complete Transit Guide",
    "seoTitle": "How to Reach Coorg: Nearest Airport, Train, Bus & Road",
    "metaDesc": "Learn how to reach Coorg and Kushalnagar by car, KSRTC bus, train via Mysuru or Hassan, and nearby airports including Mysuru, Kannur and Bengaluru.",
    "primaryKeyword": "How to reach Coorg",
    "secondaryKeywords": [
      "nearest airport to Coorg",
      "nearest railway station to Coorg",
      "KSRTC bus to Kushalnagar",
      "Bangalore to Coorg distance"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/places/harangi.jpeg",
    "heroAlt": "Tree-lined eastern Coorg gateway plains near Harangi Dam and Kushalnagar",
    "heroCaption": "Highway travelers arriving from Mysuru or Bengaluru enter Coorg directly through Kushalnagar’s broad eastern plains.",
    "publishedDate": "2026-08-06",
    "updatedDate": "2026-12-05",
    "readTime": "5 min read",
    "featuredRank": 6,
    "structuredType": "Article"
  },
  "coorg-travel-tips-first-time-visitors": {
    "slug": "coorg-travel-tips-first-time-visitors",
    "path": "/blog/coorg-travel-tips-first-time-visitors",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "Coorg Travel Tips for First-Time Visitors: Practical Dos, Don’ts & Safety",
    "seoTitle": "Coorg Travel Tips for First-Time Visitors: Practical Guide",
    "metaDesc": "Practical Coorg travel tips for first-time visitors: seasonal packing lists, cash and offline maps, monastery etiquette, driving notes and crowd timing.",
    "primaryKeyword": "Coorg travel tips",
    "secondaryKeywords": [
      "Coorg first time visitor guide",
      "what to pack for Coorg",
      "Coorg driving tips"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/places/dubare.jpeg",
    "heroAlt": "Riverside path and forest canopy along the Cauvery River in Coorg",
    "heroCaption": "Preparing appropriate footwear, layers, and realistic driving windows helps first-time travelers enjoy Coorg effortlessly.",
    "publishedDate": "2026-08-12",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "coorg-road-trip": {
    "slug": "coorg-road-trip",
    "path": "/blog/coorg-road-trip",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "Coorg Road Trip Guide: Expressways, Fuel Stops & Safe Hill Driving",
    "seoTitle": "Coorg Road Trip Guide: Routes, Stops & Safe Hill Driving",
    "metaDesc": "Plan a smooth Coorg road trip from Bangalore or Mysore via the Mysuru Expressway and NH 275, with breakfast stops, fuel stations, parking and hill tips.",
    "primaryKeyword": "Coorg road trip guide",
    "secondaryKeywords": [
      "Bangalore to Coorg road trip",
      "road condition Bangalore to Kushalnagar",
      "Coorg highway stops"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/places/md.jpeg",
    "heroAlt": "Winding green Western Ghats ridge horizon above Coorg driving corridors",
    "heroCaption": "Smooth expressway lanes bring travelers to Kushalnagar’s green corridors before ascending west toward Madikeri.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "coorg-from-bangalore": {
    "slug": "coorg-from-bangalore",
    "path": "/blog/coorg-from-bangalore",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "Coorg Trip from Bangalore: Beating Weekend Traffic & Smart Departure Windows",
    "seoTitle": "Coorg Trip from Bangalore: Distance, Timing & Weekend Plan",
    "metaDesc": "Plan a Coorg trip from Bangalore (220–235 km to Kushalnagar): best Friday and Saturday departure times, KSRTC buses, traffic tips and a 2-day route.",
    "primaryKeyword": "Coorg trip from Bangalore",
    "secondaryKeywords": [
      "Bangalore to Coorg distance",
      "Bangalore to Kushalnagar weekend trip",
      "Coorg weekend from Bangalore"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/Act/swim.jpeg",
    "heroAlt": "Illuminated outdoor swimming pool with cascading waterfall spout, patterned stone deck, and palm foliage at Dreamy Vacations in Kushalnagar",
    "heroCaption": "Reaching Kushalnagar directly from Bengaluru leaves time for a calm evening swim rather than late-night hill driving.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "coorg-from-mysore": {
    "slug": "coorg-from-mysore",
    "path": "/blog/coorg-from-mysore",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "Coorg Trip from Mysore: 90-Minute Highway Escapes, Buses & Day Loops",
    "seoTitle": "Coorg Trip from Mysore: Distance, KSRTC Buses & Day Plans",
    "metaDesc": "Plan a Coorg trip from Mysore (85 km / 1.5–2 hrs to Kushalnagar): driving routes, KSRTC bus options, 1-day vs overnight itineraries and Bylakuppe stops.",
    "primaryKeyword": "Coorg trip from Mysore",
    "secondaryKeywords": [
      "Mysore to Kushalnagar distance",
      "Mysore to Coorg one day trip",
      "Mysore to Bylakuppe bus"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/places/nisa.jpeg",
    "heroAlt": "Green bamboo pathways at Kaveri Nisargadhama just 85 km west of Mysore",
    "heroCaption": "Mysuru sits just 85 km east of Kushalnagar, turning eastern Coorg into an effortless quick escape.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "coorg-trip-planner": {
    "slug": "coorg-trip-planner",
    "path": "/blog/coorg-trip-planner",
    "routePrefix": "/blog",
    "sourceChunk": "guides",
    "title": "Coorg Trip Planning Framework: How to Sequence 1 to 4 Days Without Backtracking",
    "seoTitle": "Coorg Trip Planning Framework: Route Rules & Sequencing",
    "metaDesc": "Learn how to plan a Coorg trip across 1 to 4 days: region clustering, morning anchors, closing-hour rules, base strategy, and links to our interactive builder.",
    "primaryKeyword": "how to plan a trip to Coorg",
    "secondaryKeywords": [
      "Coorg trip planning framework",
      "Coorg route sequencing tips",
      "how to plan a Coorg itinerary"
    ],
    "category": "Complete Travel Guides",
    "heroImg": "/images/places/dubare.jpeg",
    "heroAlt": "Visitors observing elephants by the river at Dubare Elephant Camp in eastern Coorg",
    "heroCaption": "Morning-sensitive spots like Dubare Elephant Camp and Mandalpatti determine how the rest of your daily route should flow.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-10",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "1-day-coorg-itinerary": {
    "slug": "1-day-coorg-itinerary",
    "path": "/blog/1-day-coorg-itinerary",
    "routePrefix": "/blog",
    "sourceChunk": "itinerary",
    "title": "1-Day Coorg Itinerary: Kushalnagar & Bylakuppe Route With Realistic Timings",
    "seoTitle": "1-Day Coorg Itinerary: Kushalnagar & Bylakuppe Day Plan",
    "metaDesc": "Have 1 day in Coorg? Follow our realistic Eastern Coorg route covering Dubare, Golden Temple, Nisargadhama & either Harangi Dam or Chiklihole—with return times.",
    "primaryKeyword": "1 day Coorg itinerary",
    "secondaryKeywords": [
      "one day Coorg trip plan",
      "Kushalnagar 1 day itinerary",
      "Coorg day trip from Mysore",
      "places to visit in Coorg in 1 day"
    ],
    "category": "Itineraries",
    "heroImg": "/images/places/gold.jpeg",
    "heroAlt": "Namdroling Monastery Golden Temple rising under warm eastern Coorg skies",
    "heroCaption": "With only one day in Coorg, focusing strictly on Kushalnagar and Bylakuppe replaces uphill traffic with four close-knit stops and a realistic return drive.",
    "publishedDate": "2026-08-20",
    "updatedDate": "2026-12-10",
    "readTime": "10 min read",
    "structuredType": "Article"
  },
  "3-day-coorg-itinerary": {
    "slug": "3-day-coorg-itinerary",
    "path": "/blog/3-day-coorg-itinerary",
    "routePrefix": "/blog",
    "sourceChunk": "itinerary",
    "title": "Relaxed 3-Day Coorg Itinerary for Families & Leisure Travellers",
    "seoTitle": "Relaxed 3-Day Coorg Itinerary: Family & Leisure Travel Plan",
    "metaDesc": "Unwind with a slow-paced 3-day Coorg family and leisure itinerary featuring gentle mornings, shaded Kushalnagar walks, resort pool afternoons, and easy Madikeri views.",
    "primaryKeyword": "relaxed 3 day Coorg family itinerary",
    "secondaryKeywords": [
      "3 day Coorg itinerary for families",
      "slow paced Coorg 3 day trip",
      "Coorg leisure itinerary with kids and seniors",
      "3 days in Coorg without rushing"
    ],
    "category": "Itineraries",
    "heroImg": "/images/Act/swim.jpeg",
    "heroAlt": "Illuminated outdoor swimming pool with cascading water spout, stone deck, and tropical palms at Dreamy Vacations in Kushalnagar",
    "heroCaption": "A leisure-first 3-day Coorg stay balances calm morning sightseeing around Kushalnagar with unhurried poolside afternoons and zero hotel-hopping.",
    "publishedDate": "2026-08-18",
    "updatedDate": "2026-12-10",
    "readTime": "8 min read",
    "featuredRank": 9,
    "structuredType": "BlogPosting"
  },
  "4-day-coorg-itinerary": {
    "slug": "4-day-coorg-itinerary",
    "path": "/blog/4-day-coorg-itinerary",
    "routePrefix": "/blog",
    "sourceChunk": "itinerary",
    "title": "4-Day Coorg Itinerary: Kushalnagar, Madikeri, Talacauvery & South Coorg",
    "seoTitle": "4-Day Coorg Itinerary: Kushalnagar, Madikeri & Talacauvery",
    "metaDesc": "Planning 4 days in Coorg? Combine Kushalnagar and Madikeri with Talacauvery, Bhagamandala Sangam, coffee estate drives and optional South Coorg stops.",
    "primaryKeyword": "4 day Coorg itinerary",
    "secondaryKeywords": [
      "4 days in Coorg trip plan",
      "Coorg Talacauvery Bhagamandala itinerary",
      "extended Coorg holiday",
      "Coorg 3 nights 4 days itinerary"
    ],
    "category": "Itineraries",
    "heroImg": "/images/places/tala.png",
    "heroAlt": "Sri Bhagandeshwara Temple at Bhagamandala along the sacred western Coorg route to Talacauvery",
    "heroCaption": "A four-day schedule stretches comfortably beyond Madikeri into the western Brahmagiri valleys of Bhagamandala and Talacauvery.",
    "publishedDate": "2026-08-22",
    "updatedDate": "2026-12-05",
    "readTime": "5 min read",
    "structuredType": "Article"
  },
  "coorg-family-trip": {
    "slug": "coorg-family-trip",
    "path": "/blog/coorg-family-trip",
    "routePrefix": "/blog",
    "sourceChunk": "itinerary",
    "title": "Coorg Family Trip Guide: Multi-Generational Comfort for Seniors, Parents & Kids",
    "seoTitle": "Coorg Family Trip Guide: Senior-Friendly Stops & Stays",
    "metaDesc": "Plan a relaxed Coorg family trip with parents, seniors and kids: compare flat Kushalnagar walks vs Madikeri stairs, motion sickness tips & family rooms.",
    "primaryKeyword": "Coorg family trip",
    "secondaryKeywords": [
      "family resort in Kushalnagar",
      "Coorg with parents and seniors",
      "family friendly attractions in Coorg",
      "multi-generational Coorg itinerary"
    ],
    "category": "Itineraries",
    "heroImg": "/images/rooms/df1/df1.jpeg",
    "heroAlt": "Guest bedroom with dark wood bed, crisp white linens with burgundy runner, wooden wardrobe, vanity mirror, and recessed wood ceiling at Dreamy Vacations in Kushalnagar",
    "heroCaption": "Spacious multi-bed rooms, level lawns, and short driving loops help kids, parents, and grandparents travel together comfortably.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-05",
    "readTime": "5 min read",
    "structuredType": "Article"
  },
  "coorg-with-kids": {
    "slug": "coorg-with-kids",
    "path": "/blog/coorg-with-kids",
    "routePrefix": "/blog",
    "sourceChunk": "itinerary",
    "title": "Coorg with Kids: Elephants, Hanging Bridges, Pool Time & Parent Packing Guide",
    "seoTitle": "Coorg with Kids: Best Activities, Safety & Packing Guide",
    "metaDesc": "Parent-friendly guide to Coorg with toddlers and kids: Dubare elephants, Nisargadhama hanging bridge, Harangi fountain, pool breaks & packing checklist.",
    "primaryKeyword": "Coorg trip with kids",
    "secondaryKeywords": [
      "kid friendly places in Coorg",
      "Dubare Elephant Camp with kids",
      "Coorg with toddlers",
      "family resorts with pool Kushalnagar"
    ],
    "category": "Itineraries",
    "heroImg": "/images/Act/swim.jpeg",
    "heroAlt": "Illuminated outdoor swimming pool with cascading waterfall spout, patterned stone deck, palms, and covered red-roofed pavilion at Dreamy Vacations in Kushalnagar",
    "heroCaption": "Pairing short morning wildlife outings with afternoon swimming pool and indoor games time keeps children happy all holiday.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "coorg-couple-trip": {
    "slug": "coorg-couple-trip",
    "path": "/blog/coorg-couple-trip",
    "routePrefix": "/blog",
    "sourceChunk": "itinerary",
    "title": "Coorg Couple Trip: Quiet Reservoirs, Misty Sunsets & Unhurried Escapes",
    "seoTitle": "Coorg Couple Trip: Quiet Reservoirs, Drives & Balcony Stays",
    "metaDesc": "Plan a quiet Coorg couple trip away from noon crowds: late-afternoon Chiklihole Reservoir, early Namdroling calm, coffee drives, Raja’s Seat & balconies.",
    "primaryKeyword": "Coorg couple trip",
    "secondaryKeywords": [
      "romantic places in Coorg",
      "quiet resorts in Kushalnagar for couples",
      "Coorg honeymoon itinerary",
      "Chiklihole sunset Coorg"
    ],
    "category": "Itineraries",
    "heroImg": "/images/gallery/unnamed.webp",
    "heroAlt": "Illuminated curved garden walkway arches bordered by greenery and yellow bamboo fencing at night at Dreamy Vacations in Kushalnagar",
    "heroCaption": "Quiet village walkways, uncrowded reservoirs, and early morning monastery stillness set the tone for a restful couples break.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "bylakuppe-tibetan-settlement-guide": {
    "slug": "bylakuppe-tibetan-settlement-guide",
    "path": "/blog/bylakuppe-tibetan-settlement-guide",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Bylakuppe Tibetan Settlement: History, Culture, Monasteries & Visitor Guide",
    "heroSubtitle": "Discover India’s oldest Tibetan settlement near Kushalnagar: the 1961 founding of Lugsung Samdupling, Dickyi Larsoe, Sera Jey and Namdroling monasteries, daily settlement life, etiquette, and directions.",
    "seoTitle": "Bylakuppe Tibetan Settlement: History, Monasteries & Culture",
    "metaDesc": "Explore Bylakuppe Tibetan Settlement near Kushalnagar: 1961 Lugsung Samdupling & 1969 Dickyi Larsoe history, Sera Jey & Namdroling monasteries, food & etiquette.",
    "primaryKeyword": "Bylakuppe Tibetan Settlement",
    "secondaryKeywords": [
      "Tibetan settlement in Coorg",
      "Lugsung Samdupling",
      "Dickyi Larsoe Bylakuppe",
      "Sera Jey Monastery Bylakuppe",
      "Bylakuppe culture and history",
      "Bylakuppe near Kushalnagar"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/gold.jpeg",
    "heroAlt": "Gilded Tibetan roofs and courtyard architecture at Namdroling Monastery inside Bylakuppe Tibetan Settlement near Kushalnagar",
    "heroCaption": "Monastic landmarks and quiet settlement lanes in Bylakuppe, located roughly 6 km east of Kushalnagar across the Kodagu–Mysuru border.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-08",
    "readTime": "8 min read",
    "featuredRank": 7,
    "structuredType": "Article"
  },
  "namdroling-monastery-golden-temple-guide": {
    "slug": "namdroling-monastery-golden-temple-guide",
    "path": "/blog/namdroling-monastery-golden-temple-guide",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Namdroling Monastery (Golden Temple), Bylakuppe: Timings, Entry Fee & Visitor Guide",
    "heroSubtitle": "Complete visitor guide to Namdroling Monastery in Bylakuppe, Coorg: approx. 7:00 AM–7:00 PM timings, free entry, dress code, photography rules, three 60-ft golden Buddha statues, Zangdok Palri Temple, prayers, and directions.",
    "seoTitle": "Namdroling Monastery (Golden Temple): Timings, Rules & Guide",
    "metaDesc": "Visit Namdroling Monastery (Golden Temple) in Bylakuppe, Coorg: 7 AM–7 PM hours, free entry, dress & photo rules, Padmasambhava Vihara & Zangdok Palri Temple.",
    "primaryKeyword": "Namdroling Monastery",
    "secondaryKeywords": [
      "Golden Temple Coorg timings",
      "Namdroling Monastery Golden Temple",
      "Things to do in Namdroling Monastery",
      "Golden Temple Kushalnagar timings",
      "Bylakuppe Monastery",
      "Golden Temple Bylakuppe timings",
      "Namdroling Monastery dress code",
      "Golden Temple entry fee",
      "Padmasambhava Buddhist Vihara",
      "Zangdok Palri Temple"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/gold.jpeg",
    "heroAlt": "Namdroling Monastery Golden Temple (Padmasambhava Buddhist Vihara) multi-tiered gilded Tibetan roof in Bylakuppe, Coorg",
    "heroCaption": "The Padmasambhava Buddhist Vihara at Namdroling Monastery in Bylakuppe—open daily (approx. 7:00 AM to 7:00 PM) with free entry.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-08",
    "readTime": "8 min read",
    "featuredRank": 8,
    "structuredType": "Article"
  },
  "tibetan-food-in-bylakuppe": {
    "slug": "tibetan-food-in-bylakuppe",
    "path": "/blog/tibetan-food-in-bylakuppe",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Tibetan Food in Bylakuppe: Best Dishes, Local Cafés & Handicraft Shopping",
    "heroSubtitle": "A focused local food and market guide to Bylakuppe near Kushalnagar: momos, thukpa, thenthuk, tingmo, shyaphaley, butter tea, vegetarian dishes, trusted Tibetan cafés, and handicraft arcades.",
    "seoTitle": "Tibetan Food in Bylakuppe: Dishes, Local Cafés & Markets",
    "metaDesc": "Taste authentic Tibetan food in Bylakuppe near Kushalnagar: momos, thukpa, thenthuk, tingmo, shyaphaley, butter tea, veg dishes, cafés & craft markets.",
    "primaryKeyword": "Tibetan Food in Bylakuppe",
    "secondaryKeywords": [
      "best restaurants in Bylakuppe",
      "momos in Bylakuppe",
      "thukpa and thenthuk Bylakuppe",
      "vegetarian Tibetan food Bylakuppe",
      "Bylakuppe cafés near Golden Temple",
      "Tibetan handicraft shopping Bylakuppe"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/gold.jpeg",
    "heroAlt": "Monastery approach lane in Bylakuppe where family-run Tibetan kitchens and handicraft cooperatives welcome visitors",
    "heroCaption": "Family-run Tibetan kitchens, tea cafés, and cooperative craft arcades sit within walking distance of the Namdroling Monastery road in Bylakuppe.",
    "publishedDate": "2026-08-02",
    "updatedDate": "2026-12-05",
    "readTime": "6 min read",
    "structuredType": "Article"
  },
  "kushalnagar-tourist-places": {
    "slug": "kushalnagar-tourist-places",
    "path": "/blog/kushalnagar-tourist-places",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Kushalnagar Tourist Places: Top Sights, 1-Day Family Route, Timings & Distances",
    "seoTitle": "Kushalnagar Tourist Places: Sightseeing, Family Route & Hours",
    "metaDesc": "Visit the best Kushalnagar tourist places in one day with family: Golden Temple, Nisargadhama, Dubare, Harangi Dam & Chiklihole—with distances, hours & fees.",
    "primaryKeyword": "Kushalnagar tourist places",
    "secondaryKeywords": [
      "kushalnagar tourist places in one day with family",
      "places to visit in Kushalnagar",
      "Kushalnagar sightseeing",
      "eastern Coorg attractions",
      "Kushalnagar near Coorg"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/nisa.jpeg",
    "heroAlt": "Shaded bamboo groves and paved pathways inside Kaveri Nisargadhama river island in Kushalnagar",
    "heroCaption": "Kaveri Nisargadhama sits barely 4 km from Kushalnagar town along the gentle eastern edge of Kodagu.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-10",
    "readTime": "10 min read",
    "featuredRank": 5,
    "structuredType": "Article"
  },
  "things-to-do-in-kushalnagar": {
    "slug": "things-to-do-in-kushalnagar",
    "path": "/blog/things-to-do-in-kushalnagar",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Things to Do in Kushalnagar Beyond Quick Sightseeing Checklists",
    "seoTitle": "Things to Do in Kushalnagar: Culture, Rivers & Slow Travel",
    "metaDesc": "Discover the best things to do in Kushalnagar: morning monastery walks, Cauvery river trails, Tibetan cafés, Harangi fountain evenings & relaxed stays.",
    "primaryKeyword": "Things to do in Kushalnagar",
    "secondaryKeywords": [
      "eastern Coorg activities",
      "Kushalnagar offbeat experiences",
      "what to do in Kushalnagar at night"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/chick.jpeg",
    "heroAlt": "Water cascading evenly over the semi-circular weir of Chiklihole Reservoir near Kushalnagar",
    "heroCaption": "Late-afternoon calm at Chiklihole Reservoir, an unhurried alternative to busier tourist viewpoints.",
    "publishedDate": "2026-08-18",
    "updatedDate": "2026-12-07",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "places-near-golden-temple": {
    "slug": "places-near-golden-temple",
    "path": "/blog/places-near-golden-temple",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Places Near Golden Temple, Bylakuppe: Distances & Day Plans",
    "heroSubtitle": "Discover the best places near Namdroling Monastery (Golden Temple) in Bylakuppe: Tibetan markets, Sera Jey & nearby monasteries, Cauvery Nisargadhama, Harangi Dam, Dubare Elephant Camp, and Chiklihole Reservoir with distances and day routes.",
    "seoTitle": "Places Near Golden Temple, Bylakuppe: Distances & Routes",
    "metaDesc": "Explore top places near Golden Temple (Namdroling Monastery) in Bylakuppe: Nisargadhama (~10 km), Harangi Dam (~15 km), Dubare (~18 km) & half/full-day routes.",
    "primaryKeyword": "Places Near Golden Temple",
    "secondaryKeywords": [
      "places to visit near Namdroling Monastery",
      "places near Golden Temple Coorg",
      "Golden Temple Bylakuppe itinerary",
      "attractions near Bylakuppe Kushalnagar",
      "half day trip near Golden Temple"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/gold.jpeg",
    "heroAlt": "Gilded Tibetan roofs of Namdroling Monastery (Golden Temple) in Bylakuppe, starting point for eastern Coorg sightseeing",
    "heroCaption": "Namdroling Monastery in Bylakuppe connects effortlessly to nearby monasteries, Cauvery river islands, reservoirs, and Dubare along flat eastern Coorg roads.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-08",
    "readTime": "8 min read",
    "structuredType": "Article"
  },
  "dubare-elephant-camp-guide": {
    "slug": "dubare-elephant-camp-guide",
    "path": "/blog/dubare-elephant-camp-guide",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Dubare Elephant Camp Timings, Entry Fee & Visitor Guide (Coorg)",
    "heroSubtitle": "Morning (9:00 AM – 11:00 AM) and evening (4:00 PM – 5:30 PM) session timings, weekday/weekend entry fees (₹170 / ₹275), Cauvery river crossing logistics, and responsible visitor conduct.",
    "seoTitle": "Dubare Elephant Camp: Morning & Evening Sessions & Fees",
    "metaDesc": "Plan your Dubare Elephant Camp visit near Kushalnagar: 9–11 AM & 4–5:30 PM timings, ₹170/₹275 entry fees, river crossing tips & directions.",
    "primaryKeyword": "Dubare Elephant Camp timings",
    "secondaryKeywords": [
      "Dubare Elephant Camp entry fee",
      "Dubare Elephant Camp visitor guide",
      "Cauvery river rafting Dubare",
      "Kushalnagar to Dubare distance"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/dubare.jpeg",
    "heroAlt": "Elephants accompanied by mahouts along the grassy riverside enclosure at Dubare Elephant Camp",
    "heroCaption": "Dubare Elephant Camp sits on the forested banks of the River Cauvery, roughly 14 km from Kushalnagar.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-07",
    "readTime": "6 min read",
    "structuredType": "Article"
  },
  "nisargadhama-guide": {
    "slug": "nisargadhama-guide",
    "path": "/blog/nisargadhama-guide",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Cauvery Nisargadhama Timings, Entry Fee & Visitor Guide (Kushalnagar)",
    "heroSubtitle": "Visiting hours (9:00 AM – 5:00 PM), weekday & weekend entry fees (₹60 / ₹80), rope hanging bridge, bamboo forest trails, deer park, and family visitor tips.",
    "seoTitle": "Cauvery Nisargadhama: Hanging Bridge, Bamboo Trails & Fees",
    "metaDesc": "Visit Cauvery Nisargadhama near Kushalnagar: 9 AM–5 PM timings, ₹60/₹80 entry fees, suspension bridge, bamboo trails, deer park & directions.",
    "primaryKeyword": "Cauvery Nisargadhama timings",
    "secondaryKeywords": [
      "Nisargadhama entry fee",
      "Kaveri Nisargadhama Kushalnagar",
      "Nisargadhama travel guide",
      "Kushalnagar hanging bridge"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/nisa.jpeg",
    "heroAlt": "Shaded garden pathways flanked by ornamental huts and bamboo trees inside Kaveri Nisargadhama",
    "heroCaption": "Walking paths inside the 64-acre Cauvery Nisargadhama island reserve remain cool beneath dense bamboo canopies.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-07",
    "readTime": "5 min read",
    "structuredType": "Article"
  },
  "harangi-dam-guide": {
    "slug": "harangi-dam-guide",
    "path": "/blog/harangi-dam-guide",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Harangi Dam Timings, Entry Fee, Musical Fountain & Tree Park Guide",
    "heroSubtitle": "Visiting hours (9:00 AM – 7:30 PM), ₹30 entry fee, evening musical fountain (7:00 PM – 7:30 PM), Harangi Tree Park, nearby Harangi Elephant Camp, and best monsoon months.",
    "seoTitle": "Harangi Dam Kushalnagar: Timings, Fee & Musical Fountain",
    "metaDesc": "Visit Harangi Dam near Kushalnagar: 9 AM–7:30 PM timings, ₹30 entry fee, 7:00 PM musical fountain, Tree Park, Harangi Elephant Camp & monsoon tips.",
    "primaryKeyword": "Harangi Dam timings",
    "secondaryKeywords": [
      "Harangi Dam entry fee",
      "Harangi Dam musical fountain timings",
      "Harangi Tree Park Coorg",
      "Harangi Elephant Camp timings"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/harangi.jpeg",
    "heroAlt": "Harangi Dam spillway gates discharging white water into landscaped gardens below in Kushalnagar",
    "heroCaption": "During peak monsoon and post-monsoon inflows, Harangi Dam’s spillway cascades contrast sharply against manicured green lawns.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-07",
    "readTime": "5 min read",
    "structuredType": "Article"
  },
  "chiklihole-guide": {
    "slug": "chiklihole-guide",
    "path": "/blog/chiklihole-guide",
    "routePrefix": "/blog",
    "sourceChunk": "kushalnagar",
    "title": "Chiklihole Reservoir Timings, Entry Fee & Offbeat Visitor Guide (Coorg)",
    "heroSubtitle": "Visiting timings (9:00 AM – 5:00 PM), free entry, directions via Dubare/Nanjarayapatna, best monsoon-to-autumn overflow months, and practical tips for Coorg’s quiet semi-circular dam.",
    "seoTitle": "Chiklihole Reservoir Coorg: Curved Dam Timings & Route",
    "metaDesc": "Visit Chiklihole Reservoir near Kushalnagar: 9 AM–5 PM timings, free entry, directions via Dubare, curved spillway overflow season & tips.",
    "primaryKeyword": "Chiklihole Reservoir timings",
    "secondaryKeywords": [
      "Chiklihole Dam entry fee",
      "Chiklihole Dam Coorg",
      "offbeat places in Coorg",
      "places near Dubare Elephant Camp"
    ],
    "category": "Kushalnagar & Tibetan Culture",
    "heroImg": "/images/places/chick.jpeg",
    "heroAlt": "Water flowing symmetrically over the curved semi-circular spillway of Chiklihole Reservoir",
    "heroCaption": "The semi-circular spillway at Chiklihole creates a distinctive curved sheet of water when the reservoir brims.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-07",
    "readTime": "5 min read",
    "structuredType": "Article"
  },
  "mandalpatti-guide": {
    "slug": "mandalpatti-guide",
    "path": "/blog/mandalpatti-guide",
    "routePrefix": "/blog",
    "sourceChunk": "madikeri",
    "title": "Mandalpatti Peak Coorg: Best Time (Morning vs Evening), 4x4 Jeep & Safety Guide",
    "heroSubtitle": "Morning vs evening at Mandalpatti Peak: compare typical visibility, mountain weather, mandatory 4x4 jeep logistics, checkpost timings, and safety rules without hype.",
    "seoTitle": "Mandalpatti Peak Coorg: Morning vs Evening, 4x4 Jeep & Tips",
    "metaDesc": "Best time to visit Mandalpatti Peak—morning or evening? Compare visibility, weather, mandatory 4x4 jeep logistics, checkpost timings, and safety precautions.",
    "primaryKeyword": "best time to visit Mandalpatti Peak morning or evening",
    "secondaryKeywords": [
      "Mandalpatti Peak Coorg",
      "Mandalpatti jeep safari guide",
      "Mandalpatti viewpoint timings",
      "Kushalnagar to Mandalpatti distance"
    ],
    "category": "Madikeri & Western Coorg",
    "heroImg": "/images/places/md.jpeg",
    "heroAlt": "Sweeping clouds rolling across lush green mountain ridges at Mandalpatti Peak in Coorg",
    "heroCaption": "Morning visits to Mandalpatti often offer broader visibility across the Pushpagiri ridges, though mountain weather and mist shift quickly at ~1,600 metres.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-08",
    "readTime": "6 min read",
    "structuredType": "Article"
  },
  "abbey-falls-guide": {
    "slug": "abbey-falls-guide",
    "path": "/blog/abbey-falls-guide",
    "routePrefix": "/blog",
    "sourceChunk": "madikeri",
    "title": "Abbey Falls, Coorg: Timings, Steps & Season Guide",
    "heroSubtitle": "Practical guide to Abbey Falls near Madikeri: approx. 9:00 AM–5:00 PM visiting window, ~150–200 concrete coffee-estate steps, peak waterfall months, safety rules & directions.",
    "seoTitle": "Abbey Falls, Madikeri: Timings, Steps & Season Guide",
    "metaDesc": "Visit Abbey Falls near Madikeri (~8 km from town, ~37 km from Kushalnagar): approx. 9 AM–5 PM hours, ~200 estate steps, peak monsoon flow & safety tips.",
    "primaryKeyword": "Abbey Falls visitor guide",
    "secondaryKeywords": [
      "Abbey Falls Madikeri timings",
      "Abbey Falls Coorg entry fee",
      "Kushalnagar to Abbey Falls distance",
      "Abbey Falls steps"
    ],
    "category": "Madikeri & Western Coorg",
    "heroImg": "/images/places/ab.jpeg",
    "heroAlt": "White mountain water cascading over dark basalt cliffs at Abbey Falls surrounded by dense foliage",
    "heroCaption": "Abbey Falls drops ~70 feet over dark granite rocks framed by privately managed coffee and cardamom slopes.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "rajas-seat-madikeri-guide": {
    "slug": "rajas-seat-madikeri-guide",
    "path": "/blog/rajas-seat-madikeri-guide",
    "routePrefix": "/blog",
    "sourceChunk": "madikeri",
    "title": "Raja’s Seat Madikeri: Sunrise & Sunset Timings, Valley Views & Family Guide",
    "heroSubtitle": "Complete visitor guide to Raja’s Seat in central Madikeri: approx. 5:30 AM–7:30 PM garden hours, best sunrise mist vs sunset golden-hour windows, toy train, and accessibility.",
    "seoTitle": "Raja’s Seat Madikeri, Coorg: Timings, Sunset & Guide",
    "metaDesc": "Visit Raja’s Seat in Madikeri, Coorg: approx. 5:30 AM–7:30 PM hours, best sunrise & sunset windows, senior-friendly paths, toy train & nearby sights.",
    "primaryKeyword": "Raja’s Seat guide",
    "secondaryKeywords": [
      "Rajas Seat Madikeri timings",
      "Rajas Seat sunset time",
      "viewpoints in Madikeri",
      "Madikeri evening places"
    ],
    "category": "Madikeri & Western Coorg",
    "heroImg": "/images/places/raja.jpeg",
    "heroAlt": "Historic stone arched pavilion standing amid misty green lawns at Raja’s Seat in Madikeri",
    "heroCaption": "The stone pavilion at Raja’s Seat looks out toward sweeping Western Ghats valleys that gather golden light and cool mist at dusk.",
    "publishedDate": "2026-08-25",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "madikeri-fort-and-omkareshwara-temple-guide": {
    "slug": "madikeri-fort-and-omkareshwara-temple-guide",
    "path": "/blog/madikeri-fort-and-omkareshwara-temple-guide",
    "routePrefix": "/blog",
    "sourceChunk": "madikeri",
    "title": "Omkareshwara Temple & Madikeri Fort: Architecture, Timings & Heritage Guide",
    "heroSubtitle": "Explore central Madikeri’s two walkable heritage landmarks: the 1820 Indo-Islamic & Kodava Omkareshwara Temple (with midday break timings) and 17th-century Madikeri Fort & museum.",
    "seoTitle": "Omkareshwara Temple & Madikeri Fort: Timings & Guide",
    "metaDesc": "Visit Omkareshwara Temple (1820, free entry, midday break ~12–5 PM) and 17th-century Madikeri Fort in Coorg: timings, museum closures & pairing tips.",
    "primaryKeyword": "Omkareshwara Temple and Madikeri Fort",
    "secondaryKeywords": [
      "Omkareshwara Temple Madikeri timings",
      "Madikeri Fort museum timings",
      "Madikeri Fort history",
      "heritage places in Coorg"
    ],
    "category": "Madikeri & Western Coorg",
    "heroImg": "/images/places/omkar.png",
    "heroAlt": "Omkareshwara Temple in Madikeri featuring its golden dome, terracotta courtyard roof, and reflection in the calm Kalyani temple tank",
    "heroCaption": "Built in 1820 by Lingarajendra II, Omkareshwara Temple unites a central dome, four corner minarets, Kodava-Kerala tiled roofs, and a peaceful fish-filled Kalyani tank.",
    "publishedDate": "2026-08-26",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "talacauvery-and-bhagamandala-travel-guide": {
    "slug": "talacauvery-and-bhagamandala-travel-guide",
    "path": "/blog/talacauvery-and-bhagamandala-travel-guide",
    "routePrefix": "/blog",
    "sourceChunk": "madikeri",
    "title": "Talacauvery & Bhagamandala Travel Guide: Timings, Cauvery Origin & Route",
    "heroSubtitle": "Complete guide to Bhagamandala Triveni Sangam and Talacauvery in the Brahmagiri Hills: approx. 6:00 AM–6:30 PM temple hours, free entry, dress code, Brahmagiri steps & driving route.",
    "seoTitle": "Talacauvery & Bhagamandala Guide: Timings, Route & Rules",
    "metaDesc": "Plan a visit to Bhagamandala Triveni Sangam & Talacauvery in Coorg: approx. 6 AM–6:30 PM hours, free temple entry, driving distances & dress etiquette.",
    "primaryKeyword": "Talacauvery and Bhagamandala travel guide",
    "secondaryKeywords": [
      "Talakaveri Coorg timings",
      "Bhagamandala Triveni Sangam",
      "Kushalnagar to Talacauvery distance",
      "Kodagu spiritual sites"
    ],
    "category": "Madikeri & Western Coorg",
    "heroImg": "/images/places/tala.png",
    "heroAlt": "Sri Bhagandeshwara Temple tiered courtyard at Bhagamandala along the sacred route to Talacauvery in Western Coorg",
    "heroCaption": "Bhagamandala’s traditional tiered temple gateway sits 8 km below Talacauvery on the scenic western approach into the Brahmagiri Hills.",
    "publishedDate": "2026-08-27",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "coffee-estates-and-scenic-drives-coorg": {
    "slug": "coffee-estates-and-scenic-drives-coorg",
    "path": "/blog/coffee-estates-and-scenic-drives-coorg",
    "routePrefix": "/blog",
    "sourceChunk": "madikeri",
    "title": "Coffee Estates & Scenic Drives in Coorg: Robusta, Arabica & Best Loops",
    "seoTitle": "Coffee Estates & Scenic Drives in Coorg: Seasons & Routes",
    "metaDesc": "Explore Coorg’s shade-grown coffee culture and scenic driving loops linking Kushalnagar, Siddapur, Suntikoppa & Madikeri—blossom season, harvest & tips.",
    "primaryKeyword": "Coffee estates Coorg scenic drives",
    "secondaryKeywords": [
      "coffee plantations around Kushalnagar",
      "scenic drives in Coorg",
      "Coorg coffee blossom season",
      "where to buy Coorg coffee and spices"
    ],
    "category": "Madikeri & Western Coorg",
    "heroImg": "/images/places/nisa.jpeg",
    "heroAlt": "Shaded lush woodland canopy along country roads between Kushalnagar and Siddapur in Coorg",
    "heroCaption": "Coorg’s multi-layered agroforestry keeps silver oak canopies humming with birdlife above dark green coffee bushes and pepper vines.",
    "publishedDate": "2026-08-29",
    "updatedDate": "2026-12-05",
    "readTime": "4 min read",
    "structuredType": "Article"
  },
  "kushalnagar-vs-madikeri": {
    "slug": "kushalnagar-vs-madikeri",
    "path": "/blog/kushalnagar-vs-madikeri",
    "routePrefix": "/blog",
    "sourceChunk": "stay",
    "title": "Kushalnagar vs Madikeri: A Practical Side-by-Side Comparison",
    "seoTitle": "Kushalnagar vs Madikeri: Practical Stay & Route Comparison",
    "metaDesc": "Kushalnagar vs Madikeri compared fairly: elevation, weather, road gradients, attraction distances, parking, dining, and which Coorg base fits your trip.",
    "primaryKeyword": "Kushalnagar vs Madikeri",
    "secondaryKeywords": [
      "should I stay in Kushalnagar or Madikeri",
      "difference between Kushalnagar and Madikeri",
      "Kushalnagar to Madikeri distance",
      "Coorg stay comparison"
    ],
    "category": "Where to Stay",
    "heroImg": "/images/places/nisa.jpeg",
    "heroAlt": "Tree-shaded island walkway at Kaveri Nisargadhama near Kushalnagar",
    "heroCaption": "Kushalnagar offers gentler river plains in the east while Madikeri commands steeper ridge-top scenery ~30 km west.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-08",
    "readTime": "6 min read",
    "featuredRank": 10,
    "structuredType": "Article"
  },
  "coorg-budget-trip": {
    "slug": "coorg-budget-trip",
    "path": "/blog/coorg-budget-trip",
    "routePrefix": "/blog",
    "sourceChunk": "stay",
    "title": "Smart Budget Planning for Coorg: Transit, Entry Fees & Saving Tips",
    "seoTitle": "Coorg Budget Trip Guide: Free Sights, Fees & Transit Tips",
    "metaDesc": "Plan an affordable Coorg trip without cutting comfort: approximate entry fees, free Kushalnagar sights, KSRTC bus routes, multi-bed rooms & weekday savings.",
    "primaryKeyword": "Coorg budget trip planning",
    "secondaryKeywords": [
      "affordable Coorg trip",
      "free places to visit in Coorg",
      "Coorg entry fees",
      "KSRTC bus to Kushalnagar"
    ],
    "category": "Where to Stay",
    "heroImg": "/images/gallery/unnamed%20(3).webp",
    "heroAlt": "Warmly illuminated glass-walled evening dining and indoor lounge pavilion beside courtyard trees at Dreamy Vacations in Kushalnagar",
    "heroCaption": "Smart routing around Kushalnagar, free eastern landmarks, and shared multi-bed rooms keep a Coorg trip comfortable and economical.",
    "publishedDate": "2026-07-15",
    "updatedDate": "2026-12-10",
    "readTime": "5 min read",
    "structuredType": "Article"
  }
};

export const ALL_CANONICAL_GUIDE_METADATA: CanonicalGuideMetaEntry[] = [
  ...Object.entries(MIGRATED_TRAVEL_GUIDE_METADATA).map(([key, data]) => ({
    key,
    path: data.canonicalPath || `/travel-guide/${key}`,
    data,
  })),
  ...Object.entries(CANONICAL_BLOG_METADATA).map(([key, data]) => ({
    key,
    path: `/blog/${key}`,
    data,
  })),
];

export function resolveCanonicalBlogSlug(slug?: string): string {
  if (!slug) return 'complete-coorg-travel-guide';
  if (CANONICAL_BLOG_METADATA[slug]) return slug;
  return 'complete-coorg-travel-guide';
}

export function resolveGuideCardMeta(slug: string): CanonicalGuideMetaEntry | null {
  if (CANONICAL_BLOG_METADATA[slug]) {
    return {
      key: slug,
      path: `/blog/${slug}`,
      data: CANONICAL_BLOG_METADATA[slug],
    };
  }
  if (MIGRATED_TRAVEL_GUIDE_METADATA[slug]) {
    const data = MIGRATED_TRAVEL_GUIDE_METADATA[slug];
    return {
      key: slug,
      path: data.canonicalPath || `/travel-guide/${slug}`,
      data,
    };
  }
  const redirectTarget = MIGRATED_BLOG_REDIRECTS[slug];
  if (redirectTarget) {
    const targetKey = redirectTarget.replace(/^\/travel-guide\//, '');
    const data = MIGRATED_TRAVEL_GUIDE_METADATA[targetKey];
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
