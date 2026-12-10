export const RESORT_CONTACT_INFO = {
  propertyName: 'Dreamy Vacations',
  address: 'Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.',
  addressLines: [
    'Harangi Reservoir Road,',
    'Chikkathur Village,',
    'Kushalnagar, Karnataka 571232,',
    'India.',
  ],
  coordinates: '12.486260, 75.940539',
  phoneDisplay: '+91 99029 60484',
  phoneHref: 'tel:+919902960484',
  googleMapsUrl: 'https://maps.app.goo.gl/4BtwEt1ggcWm6x5v9',
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',
} as const;

export interface SharedAccommodationCategory {
  id: 'couples' | 'families' | 'group-booking';
  title: string;
  homeDescription: string;
  roomsPageIntro: string;
  coverAlt: string;
  route: string;
  staticCoverImage: string;
  staticCoverWidth: number;
  staticCoverHeight: number;
}

export const ACCOMMODATION_CATEGORY_ITEMS: readonly SharedAccommodationCategory[] = [
  {
    id: 'couples',
    title: 'Rooms for Couples',
    homeDescription:
      'Private cottages with king-size double bedding, warm wood finishes, and peaceful garden surroundings for two.',
    roomsPageIntro:
      'Private cottages with king-size double bedding, warm wood finishes, and serene garden surroundings tailored for two.',
    coverAlt:
      'Double bedroom for couples with warm wooden ceiling and crisp linens at Dreamy Vacations Coorg',
    route: '/rooms/couples',
    staticCoverImage: '/images/rooms/df1/df1.jpeg',
    staticCoverWidth: 578,
    staticCoverHeight: 768,
  },
  {
    id: 'families',
    title: 'Rooms for Families',
    homeDescription:
      'Spacious ground-level cottages with cozy interiors and easy access steps from our pool and play areas.',
    roomsPageIntro:
      'Spacious ground-level cottages with comfortable sleeping layouts steps away from our pool and play areas.',
    coverAlt:
      'Ground-level family cottage row with veranda seating surrounded by tropical palms at Dreamy Vacations Coorg',
    route: '/rooms/families',
    staticCoverImage: '/images/family/f1.jpeg',
    staticCoverWidth: 1448,
    staticCoverHeight: 1086,
  },
  {
    id: 'group-booking',
    title: 'Group Booking',
    homeDescription:
      'Adjoining cottages and multi-bed stays around our central courtyard with custom Coorg dining and campfires.',
    roomsPageIntro:
      'Adjoining cottages and multi-bed units arranged around our private courtyard with custom Coorg dining and evening campfires.',
    coverAlt:
      'Aerial view of Dreamy Vacations cottages and open central courtyard for group stays in Kushalnagar, Coorg',
    route: '/rooms/group-booking',
    staticCoverImage: '/images/resort/dreamy-vacations-courtyard.webp',
    staticCoverWidth: 765,
    staticCoverHeight: 1020,
  },
] as const;

export type HomeFacilityIconKey =
  | 'waves'
  | 'sparkles'
  | 'gamepad'
  | 'heart'
  | 'bed'
  | 'car'
  | 'home'
  | 'wifi';

export const HOME_PAGE_CONTENT = {
  hero: {
    miniWordmark: 'DREAMY VACATIONS',
    titleLine1: 'Dreamy Vacations',
    titleLine2: 'Family Resort in Kushalnagar, Coorg',
    tagline: 'WHERE DREAMS UNFOLD',
    description: 'Comfortable family and group accommodation in Kushalnagar, Coorg.',
  },
  trustBar: {
    quote: '"Welcoming guests to Coorg with comfort and care."',
    caption: 'Trusted by hundreds of families visiting Coorg',
  },
  galleryPreview: {
    eyebrow: 'A GLIMPSE OF DREAMY VACATIONS',
    heading: 'Every Corner Has a Story.',
    description:
      'Explore the rooms, beautiful surroundings and little moments that make your stay in Coorg special.',
    caption: 'Cottages · Courtyards · Poolside Views',
    locationMarker: 'Chikkathur Village · Kushalnagar',
    ctaLabel: 'EXPLORE OUR GALLERY',
    ctaTo: '/gallery',
    staticImage: '/images/resort/dreamy-vacations-cottage-porch.webp',
    staticWidth: 1360,
    staticHeight: 1020,
    imageAlt:
      'Bougainvillea-framed veranda seating outside a cottage at Dreamy Vacations in Kushalnagar, Coorg',
  },
  editorialIntro: {
    eyebrow: 'A TRANQUIL RETREAT IN KODAGU',
    heading: 'A Peaceful Family Resort in Kushalnagar, Coorg',
    paragraphs: [
      'Dreamy Vacations is a peaceful resort located in Chikkathur Village near Kushalnagar, Coorg. Set amidst calm village surroundings away from high-density traffic bottlenecks, our property is tailored for families, couples, and traveling groups seeking clean, comfortable accommodation and warm local hospitality.',
      'Positioned at the eastern gateway to Coorg, our resort offers spacious rooms, an outdoor swimming pool with filtered water, an active musical rain dance arena, tabletop indoor games, and cozy evening campfire setups. With flat, easily navigable roadways from Bangalore and Mysore via the expressway, you can check in easily without the fatigue of steep mountain hairpin bends.',
    ],
  },
  accommodation: {
    eyebrow: 'LUXURY ACCOMMODATION',
    heading: 'Our Accommodation',
    description:
      'Thoughtfully arranged cottages and multi-bed suites tailored for couples, families, and traveling groups in Kushalnagar.',
    viewAllLabel: 'VIEW ALL ACCOMMODATION',
    viewAllTo: '/rooms',
  },
  facilities: {
    eyebrow: 'EDITORIAL CURATION',
    heading: 'On-Site Resort Facilities',
    items: [
      {
        iconKey: 'waves' as HomeFacilityIconKey,
        name: 'Swimming Pool',
        desc: 'A pristine outdoor sanctuary to refresh and unwind.',
      },
      {
        iconKey: 'sparkles' as HomeFacilityIconKey,
        name: 'Rain Dance',
        desc: 'Immersive rhythmic mist system with private ambient sound.',
      },
      {
        iconKey: 'gamepad' as HomeFacilityIconKey,
        name: 'Indoor Games',
        desc: 'Carrom, chess, and curated tabletop recreation for quiet afternoons.',
      },
      {
        iconKey: 'heart' as HomeFacilityIconKey,
        name: 'Family Friendly',
        desc: 'Sober, private, and exceptionally safe grounds for child-friendly leisure.',
      },
      {
        iconKey: 'bed' as HomeFacilityIconKey,
        name: 'Premium Bedding',
        desc: 'Spacious accommodations outfitted with exceptionally cozy, high-quality mattresses.',
      },
      {
        iconKey: 'car' as HomeFacilityIconKey,
        name: 'Secure Parking',
        desc: 'Spacious on-site private space for vehicles and travel buses.',
      },
      {
        iconKey: 'home' as HomeFacilityIconKey,
        name: 'Outdoor Seating',
        desc: 'Symmetric landscape sitting zones flanked by luxury native greenery.',
      },
      {
        iconKey: 'wifi' as HomeFacilityIconKey,
        name: 'Free WiFi',
        desc: 'High-speed fiber connectivity running seamlessly across all rooms.',
      },
    ],
  },
  gallery: {
    eyebrow: 'FINE ARCHITECTURE',
    heading: 'Resort Gallery',
    ctaLabel: 'View Full Gallery',
    ctaTo: '/gallery',
    previewAlts: [
      'Outdoor freshwater swimming pool surrounded by tropical greenery at Dreamy Vacations in Kushalnagar, Coorg',
      'Landscaped garden walkway and cottages at Dreamy Vacations resort in Chikkathur Village, Coorg',
      'Evening courtyard and dining space at Dreamy Vacations family resort in Kushalnagar, Coorg',
    ],
    staticPreviewImages: [
      {
        src: '/images/resort/dreamy-vacations-swimming-pool.webp',
        alt: 'Outdoor freshwater swimming pool surrounded by tropical greenery at Dreamy Vacations in Kushalnagar, Coorg',
        width: 765,
        height: 1020,
      },
      {
        src: '/images/resort/dreamy-vacations-garden-walkway.webp',
        alt: 'Landscaped garden walkway and cottages at Dreamy Vacations resort in Chikkathur Village, Coorg',
        width: 765,
        height: 1020,
      },
      {
        src: '/images/resort/dreamy-vacations-evening-dining.webp',
        alt: 'Evening courtyard and dining space at Dreamy Vacations family resort in Kushalnagar, Coorg',
        width: 765,
        height: 1020,
      },
    ],
  },
  attractions: {
    eyebrow: 'CENTRAL GATEWAY LOCATION',
    heading: 'Places to Visit Near Kushalnagar & Coorg Sightseeing',
    description:
      "Basing yourself in Kushalnagar allows you to experience Coorg's most celebrated cultural, wildlife, and natural attractions without unnecessary backtracking. Plan an optimized 2-day or 3-day Coorg travel itinerary with renowned sights located just minutes away.",
    cards: [
      {
        to: '/blog/namdroling-monastery-golden-temple-guide',
        driveLabel: '12 MINS DRIVE (6 KM)',
        title: 'Namdroling Golden Temple',
        description:
          "South India's iconic Tibetan settlement in Bylakuppe with 60-foot and 58-foot gilded Buddha statues, tranquil prayer halls, and traditional Tibetan handicraft markets.",
      },
      {
        to: '/blog/nisargadhama-guide',
        driveLabel: '8 MINS DRIVE (4 KM)',
        title: 'Kaveri Nisargadhama',
        description:
          'A 64-acre lush island formed by the River Cauvery, featuring a picturesque suspension bridge, bamboo groves, rabbit burrow park, and deer sanctuary.',
      },
      {
        to: '/blog/dubare-elephant-camp-guide',
        driveLabel: '20 MINS DRIVE (14 KM)',
        title: 'Dubare Elephant Camp',
        description:
          'Historic riverside camp on the banks of the Cauvery where travelers can observe elephant morning bathing rituals, feeding, and calm river rafting.',
      },
      {
        to: '/blog/harangi-dam-guide',
        driveLabel: '15 MINS DRIVE (9 KM)',
        title: 'Harangi Dam & Reservoir',
        description:
          'An impressive masonry reservoir surrounded by dense forest foliage, featuring a quiet tree park with landscaped walking trails and calm waterways.',
      },
    ],
    primaryLinks: [
      { to: '/blog/places-to-visit-in-coorg', label: 'Best Places to Visit in Coorg' },
      { to: '/travel-guide/coorg-trip-plan-2-days', label: '2-Day Coorg Trip Plan' },
      { to: '/trip-planner', label: 'Custom Trip Planner' },
    ],
    secondaryLinks: [
      { to: '/blog/best-time-to-visit-coorg', label: 'Best Time to Visit Coorg' },
      { to: '/travel-guide/best-place-to-stay-in-coorg', label: 'Where to Stay in Coorg' },
      { to: '/blog/bylakuppe-tibetan-settlement-guide', label: 'Bylakuppe & Golden Temple Guide' },
      { to: '/blog', label: 'All Coorg Guides' },
    ],
  },
  reviews: {
    eyebrow: 'GUEST VOICES',
    heading: 'What Guests Say',
    items: [
      {
        name: 'Suresh Kumar',
        location: 'Bangalore',
        text: 'Very comfortable stay with family. The suites are exceptionally clean, spacious, and the surrounding Coorg atmosphere is wonderfully peaceful.',
      },
      {
        name: 'Priyanka Patel',
        location: 'Mumbai',
        text: 'Excellent rooms and a pristine swimming pool. The children thoroughly loved the play areas. A trustworthy retreat for family reunions!',
      },
      {
        name: "Rohan D'Souza",
        location: 'Mangalore',
        text: 'Peaceful atmosphere and friendly staff. It feels like an exclusive luxury property while remaining deeply comfortable and authentic.',
      },
    ],
  },
  location: {
    eyebrow: 'KUSHALNAGAR, COORG',
    heading: 'Find Us',
    timingLabel: 'TIMING REGIME',
    directionsLabel: 'Get Directions',
    callLabel: 'Call Resort',
  },
} as const;

export const ROOMS_PAGE_CONTENT = {
  eyebrow: 'Accommodations · Kushalnagar, Coorg',
  h1: 'Accommodations in Coorg',
  intro:
    'Dreamy Vacations is a quiet family and group accommodation property in Chikkathur Village near Kushalnagar. Select your stay category below to view room photographs, capacities, facilities, and direct availability enquiries.',
  whyKushalnagar: {
    eyebrow: 'Chikkathur Village · Eastern Coorg',
    heading: 'Why Choose a Stay Near Kushalnagar, Coorg?',
    paragraphs: [
      'Explore the cultural and natural side of eastern Coorg from Kushalnagar, then continue towards Madikeri’s waterfalls, hills, and viewpoints without changing hotels mid-trip. Because Kushalnagar sits right where the Mysuru–Bengaluru highway (NH 275) enters Kodagu on level plateau roads, families with children, senior citizens, and road-trip groups arrive comfortably without steep late-evening hill climbs.',
      'Our property at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India keeps you away from busy main-street noise while placing Bylakuppe’s Tibetan monasteries, Cauvery river islands, and wildlife camps minutes away.',
    ],
    facilitiesHeading: 'Verified On-Site Facilities',
    verifiedFacilities: [
      'Filtered outdoor swimming pool with safe family access',
      'Musical rain dance arena for families and groups',
      'Indoor games hall (carrom, chess, table tennis)',
      'Evening campfire setups in our courtyard (where available)',
      'Complimentary high-speed fiber Wi-Fi across rooms & common zones',
      'Spacious gated on-site parking for cars, tempo travellers & coaches',
    ],
  },
  landmarks: {
    eyebrow: 'Approximate Drives From Our Property',
    heading: 'Nearby Coorg Landmarks',
    distances: [
      { place: 'Kaveri Nisargadhama', distance: '~4 km · 8 mins' },
      { place: 'Namdroling Monastery (Golden Temple), Bylakuppe', distance: '~6 km · 12 mins' },
      { place: 'Harangi Dam & Tree Park', distance: '~9 km · 15 mins' },
      { place: 'Dubare Elephant Camp', distance: '~14 km · 20 mins' },
      { place: 'Chiklihole Reservoir', distance: '~16 km · 22 mins' },
      { place: 'Madikeri (Abbey Falls, Fort & Raja’s Seat)', distance: '~30 km · 45–55 mins' },
    ],
  },
  planning: {
    heading: 'Plan Your Coorg Itinerary',
    guides: [
      { label: 'Best Places to Visit in Coorg', to: '/blog/places-to-visit-in-coorg' },
      { label: 'Coorg Trip Plan for 2 Days', to: '/travel-guide/coorg-trip-plan-2-days' },
      { label: 'Best Time to Visit Coorg', to: '/blog/best-time-to-visit-coorg' },
      { label: 'Where to Stay in Coorg', to: '/travel-guide/best-place-to-stay-in-coorg' },
      { label: 'Kushalnagar Tourist Places', to: '/blog/kushalnagar-tourist-places' },
      { label: 'Bylakuppe Tibetan Settlement Guide', to: '/blog/bylakuppe-tibetan-settlement-guide' },
    ],
  },
  advisory: {
    heading: 'Important General Terms & Check-In Details',
    text: 'Standard check-in time is 12:00 PM and check-out is 11:00 AM. Government-authorized photo ID verification is mandatory for all adult guests at reception. Direct stay enquiries can be made via WhatsApp or phone at +91 99029 60484 to confirm current room availability and group meal preferences.',
  },
} as const;

export type AboutRouteIconKey = 'compass' | 'car';
export type AboutValueIconKey = 'coffee' | 'trees' | 'waves' | 'mapPin' | 'users' | 'gamepad';

export interface AboutScenicRoute {
  id: number;
  name: string;
  duration: string;
  description: string;
  includes: readonly string[];
  plan?: {
    label: string;
    value: string;
  };
  extension?: string;
  iconKey: AboutRouteIconKey;
}

export const ABOUT_PAGE_CONTENT = {
  eyebrow: 'OUR STORY',
  h1: 'Where Comfort Meets Hospitality',
  intro:
    'Nestled in Kushalnagar, Dreamy Vacations offers thoughtfully designed accommodations, family experiences, and memorable stays in Coorg.',
  story: {
    eyebrow: 'ABOUT DREAMY VACATIONS',
    heading: 'Our Heritage & Philosophy',
    paragraphs: [
      'Dreamy Vacations is located in Kushalnagar, Coorg, Karnataka. We provide comfortable accommodation options for families, groups, and travelers looking for a convenient stay experience with essential amenities and recreational facilities.',
      "Located at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India, our property is structured specifically to accommodate those seeking a peaceful rest away from high-density commercial hubs. We offer a perfect balance of tranquility and accessibility, remaining within close driving distance of Coorg's most popular travel sights.",
      'Our facilities are thoughtfully designed for families, couples, and groups, featuring an expansive outdoor swimming pool, rain dance area, spacious family accommodations, and comfortable recreational spaces. We are committed to maintaining high standards of cleanliness, attentive service, and a peaceful atmosphere to ensure a relaxing and memorable stay.',
    ],
  },
  nearbyAttractions: {
    eyebrow: 'EXPLORE THE SURROUNDINGS',
    headingLine1: 'Perfectly Positioned',
    headingLine2: "Near Coorg's Best Attractions",
    headingFull: "Perfectly Positioned Near Coorg's Best Attractions",
    intro:
      "Stay in a peaceful location while remaining within easy driving distance of Coorg's most celebrated destinations.",
    hubTitle: 'Dreamy Vacations',
    hubSubtitle: 'Our Resort (Kushalnagar)',
    routes: [
      {
        id: 1,
        name: 'Kushalnagar Explorer',
        duration: 'Full-Day Scenic Route',
        description:
          'Discover the highlights surrounding Dreamy Vacations on a thoughtfully planned full-day journey, combining cultural landmarks, wildlife experiences, scenic reservoirs, and nature retreats—all within a comfortable driving route.',
        includes: [
          'Harangi Dam',
          'Namdroling Monastery (Golden Temple)',
          'Kaveri Nisargadhama',
          'Dubare Elephant Camp',
          'Chiklihole Reservoir',
        ],
        plan: {
          label: 'Ideal Plan',
          value: 'Begin after breakfast and comfortably return by evening.',
        },
        iconKey: 'compass' as AboutRouteIconKey,
      },
      {
        id: 2,
        name: 'Madikeri Scenic Drive',
        duration: 'Approx. Full-Day Tour',
        description:
          "Journey through Coorg's beautiful highlands and mist-covered lookouts, taking you from stunning waterfalls to panoramic mountaintops.",
        includes: ["Raja's Seat", 'Abbey Falls', 'Mandalpatti Peak'],
        extension:
          "Continue onward to Bhagamandala and Talacauvery if you wish to experience Coorg's scenic highlands and spiritual landmarks during the same journey.",
        iconKey: 'car' as AboutRouteIconKey,
      },
    ] as readonly AboutScenicRoute[],
  },
  whyChooseUs: {
    eyebrow: 'OUR VALUES',
    heading: 'Why Choose Us',
    items: [
      {
        iconKey: 'coffee' as AboutValueIconKey,
        title: 'Freshly Prepared Cuisine',
        desc: 'Enjoy freshly prepared vegetarian and non-vegetarian meals made with quality ingredients, thoughtfully served to provide a comfortable dining experience for every guest.',
      },
      {
        iconKey: 'trees' as AboutValueIconKey,
        title: 'Peaceful Environment',
        desc: 'Nestled in a serene village setting in Kushalnagar, away from high-density commercial noise.',
      },
      {
        iconKey: 'waves' as AboutValueIconKey,
        title: 'Swimming Pool',
        desc: 'An expansive outdoor swimming pool and active rain dance setup for safe family recreation.',
      },
      {
        iconKey: 'mapPin' as AboutValueIconKey,
        title: 'Prime Location',
        desc: 'Convenient travel proximity to the Golden Temple, Kaveri Nisargadhama, and Dubare Elephant Camp.',
      },
      {
        iconKey: 'users' as AboutValueIconKey,
        title: 'Family Friendly',
        desc: 'A safe, peaceful resort environment thoughtfully designed for multi-generational comfort.',
      },
      {
        iconKey: 'gamepad' as AboutValueIconKey,
        title: 'Indoor Activities',
        desc: 'Spacious common areas and recreational options to keep everyone entertained during leisure hours.',
      },
    ],
  },
  explorationLinks: [
    { to: '/rooms', label: 'Explore Rooms' },
    { to: '/rooms/families', label: 'Family Rooms in Coorg' },
    { to: '/blog/places-to-visit-in-coorg', label: 'Best Places to Visit in Coorg' },
    { to: '/travel-guide/coorg-trip-plan-2-days', label: '2-Day Coorg Trip Plan' },
    { to: '/contact', label: 'Directions & Contact' },
  ],
} as const;

export const CONTACT_PAGE_CONTENT = {
  eyebrow: 'Find Us',
  h1: 'Contact & Location',
  intro:
    'Get in touch with Dreamy Vacations. Reach us over standard phone calls, secure WhatsApp chats, or locate us easily on your journey to Coorg.',
  channelsHeading: 'Contact Channels',
  channels: {
    phone: {
      title: 'Call Support',
      description: 'For booking queries, reservations, or route guidance assistance.',
      ctaLabel: 'Call Directly',
    },
    whatsapp: {
      title: 'WhatsApp Chat',
      description: 'Message us on WhatsApp for rapid responses regarding room availability.',
      ctaLabel: 'Start WhatsApp',
    },
    location: {
      title: 'Resort Location',
      copyLabel: 'Copy',
      mapsLabel: 'Maps',
    },
  },
  mapSection: {
    heading: 'Interactive Location Map',
    navigateLabel: 'Navigate via GPS',
    staticDescription:
      'Dreamy Vacations is pinned on Google Maps at Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India (GPS coordinates: 12.486260, 75.940539). Use the GPS link above for turn-by-turn road directions from Mysuru, Bengaluru, Kushalnagar town, or Madikeri.',
  },
  planningLinks: [
    { to: '/rooms', label: 'Explore Accommodation' },
    { to: '/rooms/families', label: 'Family Rooms in Coorg' },
    { to: '/travel-guide/coorg-trip-plan-2-days', label: '2-Day Coorg Trip Plan' },
    { to: '/blog/places-to-visit-in-coorg', label: 'Best Places to Visit in Coorg' },
  ],
} as const;
