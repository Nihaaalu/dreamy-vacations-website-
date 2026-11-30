import type { BlogPost } from '../types';

export type CoorgSceneId =
  | 'coorg-hero'
  | 'golden-temple'
  | 'nisargadhama-river'
  | 'dubare-elephants'
  | 'harangi-dam'
  | 'chiklihole-reservoir'
  | 'abbey-falls'
  | 'rajas-seat'
  | 'mandalpatti-peak'
  | 'talacauvery-hills'
  | 'omkareshwara-temple'
  | 'coffee-estate'
  | 'dreamy-base';

export type WaterZoneKind = 'waterfall' | 'spillway' | 'river' | 'reservoir' | 'pool';

export interface SceneWaterZone {
  /** Normalized 0..1 coordinates relative to the 16:9 artwork frame */
  x: number;
  y: number;
  w: number;
  h: number;
  kind: WaterZoneKind;
  intensity?: number;
}

export interface SceneMobileFraming {
  /** Horizontal subject focal percentage (0..100) tailored for narrow mobile screens */
  focalX: number;
  /** Vertical focal percentage (0..100) */
  focalY: number;
  /** Responsive mobile scale (>= 1.14) so subject fills viewport with clean parallax bleed */
  scale: number;
  /** Vertical shift percentage (-12..0) lifting lower-half subjects into balanced phone framing */
  shiftY: number;
}

export interface SceneCinematicMotion {
  /** Horizontal camera drift [startPx, endPx] across pinned scroll progress (desktop) */
  panX: [number, number];
  /** Vertical camera drift [startPx, endPx] across pinned scroll progress */
  panY: [number, number];
  /** Camera dolly zoom [startScale, endScale] across pinned scroll progress */
  scale: [number, number];
  /** Foreground foliage horizontal parting distance (px) */
  foliageSpread: number;
  /** Atmospheric scroll-driven overlay effect unique to the destination */
  atmosphere: 'sun-bloom' | 'mist-lift' | 'cloud-part' | 'water-spray' | 'golden-glow';
}

export interface ScenePalette {
  id: CoorgSceneId;
  label: string;
  eyebrow: string;
  locationTag: string;
  imageSrc: string;
  imageAlt: string;
  /** CSS object-position for desktop/tablet landscape framing */
  focalPosition: string;
  /** Per-destination mobile portrait framing to keep main subject centered & balanced */
  mobileFraming: SceneMobileFraming;
  /** Per-destination scroll-progress-driven cinematic camera choreography */
  motion: SceneCinematicMotion;
  /** Optimal desktop sky alignment so HTML titles sit in clean open parchment sky */
  titleAlign: 'center' | 'left' | 'right';
  /** Calibrated living water zones rendered by LivingSceneCanvas */
  waterZones: SceneWaterZone[];
  /** Normalized sun origin for subtle volumetric light rays */
  sunOrigin: { x: number; y: number };
  /** Normalized vertical position of valley mist ribbon */
  mistBandY: number;
  /** Stronger billowing cloud-sea animation (e.g. Mandalpatti / Raja's Seat) */
  cloudSea?: boolean;
  /** Gentle warm prayer-flag / temple light shimmer */
  hasPrayerFlags?: boolean;
  /** Warm amber lighting accent for natural golden-hour scenes like Raja's Seat */
  warmLight?: boolean;
  /** Accent swatch for UI rules */
  accentHex: string;
  /** Base warm parchment fallback background while image decodes */
  fallbackBg: string;
}

export const SCENE_PALETTES: Record<CoorgSceneId, ScenePalette> = {
  'coorg-hero': {
    id: 'coorg-hero',
    label: 'Coorg Coffee Hills & Waterfall Valley',
    eyebrow: 'Illustrated Coorg Travel Journal',
    locationTag: 'Kodagu · Western Ghats',
    imageSrc: '/images/blog-scenes/coorg-hero.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Coorg hills, terraced coffee plantations, a cascading valley waterfall, and a quiet timber cottage',
    focalPosition: '50% 56%',
    mobileFraming: { focalX: 50, focalY: 62, scale: 1.14, shiftY: -4 },
    motion: {
      panX: [0, 0],
      panY: [0, -20],
      scale: [1.0, 1.07],
      foliageSpread: 72,
      atmosphere: 'sun-bloom',
    },
    titleAlign: 'center',
    waterZones: [
      { x: 0.44, y: 0.45, w: 0.11, h: 0.23, kind: 'waterfall', intensity: 1.0 },
      { x: 0.35, y: 0.66, w: 0.25, h: 0.28, kind: 'river', intensity: 0.9 },
    ],
    sunOrigin: { x: 0.62, y: 0.2 },
    mistBandY: 0.44,
    accentHex: '#1f4a33',
    fallbackBg: '#efe5d2',
  },
  'golden-temple': {
    id: 'golden-temple',
    label: 'Namdroling Monastery',
    eyebrow: 'Golden Temple · Kushalnagar',
    locationTag: 'Bylakuppe · Eastern Coorg',
    imageSrc: '/images/blog-scenes/namdroling-monastery.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Namdroling Monastery (Golden Temple) in Bylakuppe near Kushalnagar framed by Tibetan prayer flags',
    focalPosition: '36% 52%',
    mobileFraming: { focalX: 28, focalY: 60, scale: 1.18, shiftY: -4 },
    motion: {
      panX: [20, -10],
      panY: [10, -12],
      scale: [1.02, 1.09],
      foliageSpread: 64,
      atmosphere: 'sun-bloom',
    },
    titleAlign: 'right',
    waterZones: [],
    sunOrigin: { x: 0.72, y: 0.2 },
    mistBandY: 0.47,
    hasPrayerFlags: true,
    warmLight: true,
    accentHex: '#9a681f',
    fallbackBg: '#f2e6cf',
  },
  'nisargadhama-river': {
    id: 'nisargadhama-river',
    label: 'Cauvery Nisargadhama',
    eyebrow: 'River Island & Bamboo Grove · Kushalnagar',
    locationTag: 'NH 275 · River Cauvery',
    imageSrc: '/images/blog-scenes/cauvery-nisargadhama.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Cauvery Nisargadhama showing its wooden hanging bridge, dense bamboo groves, and flowing River Cauvery',
    focalPosition: '46% 58%',
    mobileFraming: { focalX: 22, focalY: 72, scale: 1.22, shiftY: -6 },
    motion: {
      panX: [-12, 14],
      panY: [14, -14],
      scale: [1.0, 1.1],
      foliageSpread: 88,
      atmosphere: 'mist-lift',
    },
    titleAlign: 'center',
    waterZones: [{ x: 0.14, y: 0.72, w: 0.62, h: 0.24, kind: 'river', intensity: 1.0 }],
    sunOrigin: { x: 0.68, y: 0.21 },
    mistBandY: 0.46,
    accentHex: '#255a3c',
    fallbackBg: '#ece7d3',
  },
  'dubare-elephants': {
    id: 'dubare-elephants',
    label: 'Dubare Elephant Camp',
    eyebrow: 'Riverbank Sanctuary · Kushalnagar',
    locationTag: 'Cauvery Forest Belt',
    imageSrc: '/images/blog-scenes/dubare-elephant-camp.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Dubare Elephant Camp with Asian elephants along the forested riverbank of the Cauvery',
    focalPosition: '44% 58%',
    mobileFraming: { focalX: 33, focalY: 76, scale: 1.3, shiftY: -10 },
    motion: {
      panX: [-18, 16],
      panY: [12, -10],
      scale: [1.01, 1.08],
      foliageSpread: 68,
      atmosphere: 'mist-lift',
    },
    titleAlign: 'center',
    waterZones: [{ x: 0.32, y: 0.72, w: 0.32, h: 0.24, kind: 'river', intensity: 0.95 }],
    sunOrigin: { x: 0.68, y: 0.21 },
    mistBandY: 0.52,
    accentHex: '#375835',
    fallbackBg: '#eee5d1',
  },
  'harangi-dam': {
    id: 'harangi-dam',
    label: 'Harangi Dam & Tree Park',
    eyebrow: 'Reservoir & Woodland · Kushalnagar',
    locationTag: 'Hudgur · Eastern Coorg',
    imageSrc: '/images/blog-scenes/harangi-dam.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Harangi Dam near Kushalnagar with green terraced embankments, calm backwaters, and foaming spillway gates',
    focalPosition: '58% 58%',
    mobileFraming: { focalX: 70, focalY: 74, scale: 1.3, shiftY: -10 },
    motion: {
      panX: [-20, 14],
      panY: [16, -12],
      scale: [1.01, 1.09],
      foliageSpread: 60,
      atmosphere: 'water-spray',
    },
    titleAlign: 'center',
    waterZones: [
      { x: 0.5, y: 0.52, w: 0.38, h: 0.08, kind: 'reservoir', intensity: 0.75 },
      { x: 0.64, y: 0.62, w: 0.16, h: 0.18, kind: 'spillway', intensity: 1.08 },
      { x: 0.45, y: 0.78, w: 0.28, h: 0.2, kind: 'river', intensity: 0.95 },
    ],
    sunOrigin: { x: 0.68, y: 0.21 },
    mistBandY: 0.48,
    accentHex: '#2f656c',
    fallbackBg: '#ebe4d2',
  },
  'chiklihole-reservoir': {
    id: 'chiklihole-reservoir',
    label: 'Chiklihole Reservoir',
    eyebrow: 'Semicircular Spillway · Kushalnagar',
    locationTag: 'Dubare Forest Edge',
    imageSrc: '/images/blog-scenes/chiklihole-reservoir.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Chiklihole Reservoir featuring its curved semicircular stone spillway and quiet forest backwaters',
    focalPosition: '58% 60%',
    mobileFraming: { focalX: 63, focalY: 76, scale: 1.28, shiftY: -9 },
    motion: {
      panX: [16, -14],
      panY: [10, -14],
      scale: [1.09, 1.01],
      foliageSpread: 56,
      atmosphere: 'golden-glow',
    },
    titleAlign: 'center',
    waterZones: [
      { x: 0.08, y: 0.54, w: 0.47, h: 0.2, kind: 'reservoir', intensity: 0.8 },
      { x: 0.54, y: 0.57, w: 0.24, h: 0.19, kind: 'spillway', intensity: 1.0 },
      { x: 0.43, y: 0.76, w: 0.24, h: 0.22, kind: 'river', intensity: 0.9 },
    ],
    sunOrigin: { x: 0.69, y: 0.21 },
    mistBandY: 0.45,
    accentHex: '#2f656c',
    fallbackBg: '#ebe4d2',
  },
  'abbey-falls': {
    id: 'abbey-falls',
    label: 'Abbey Falls',
    eyebrow: 'Coffee Gorge Waterfall · Madikeri',
    locationTag: 'Central Coorg Hills',
    imageSrc: '/images/blog-scenes/abbey-falls.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Abbey Falls cascading down dark granite rocks into a misty gorge surrounded by coffee and cardamom plants',
    focalPosition: '60% 54%',
    mobileFraming: { focalX: 62, focalY: 56, scale: 1.18, shiftY: -4 },
    motion: {
      panX: [-10, 10],
      panY: [-20, 18],
      scale: [1.01, 1.09],
      foliageSpread: 78,
      atmosphere: 'water-spray',
    },
    titleAlign: 'left',
    waterZones: [
      { x: 0.61, y: 0.24, w: 0.14, h: 0.58, kind: 'waterfall', intensity: 1.18 },
      { x: 0.41, y: 0.76, w: 0.28, h: 0.18, kind: 'river', intensity: 0.95 },
    ],
    sunOrigin: { x: 0.59, y: 0.22 },
    mistBandY: 0.54,
    accentHex: '#245d66',
    fallbackBg: '#e8e4d6',
  },
  'rajas-seat': {
    id: 'rajas-seat',
    label: 'Raja’s Seat',
    eyebrow: 'Hilltop Sunset Garden · Madikeri',
    locationTag: 'Western Valley Overlook',
    imageSrc: '/images/blog-scenes/rajas-seat.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Raja’s Seat viewing pavilion in Madikeri with its arched white mantapa, diamond-lattice parapet, hilltop garden lawn, and misty Western Ghats backdrop',
    focalPosition: '36% 54%',
    mobileFraming: { focalX: 31, focalY: 56, scale: 1.18, shiftY: -3 },
    motion: {
      panX: [-16, 16],
      panY: [10, -12],
      scale: [1.0, 1.08],
      foliageSpread: 64,
      atmosphere: 'golden-glow',
    },
    titleAlign: 'center',
    waterZones: [],
    sunOrigin: { x: 0.69, y: 0.21 },
    mistBandY: 0.48,
    cloudSea: true,
    warmLight: true,
    accentHex: '#8d5226',
    fallbackBg: '#f2e3cb',
  },
  'mandalpatti-peak': {
    id: 'mandalpatti-peak',
    label: 'Mandalpatti Viewpoint',
    eyebrow: 'Cloud-Swept Shola Ridges · Pushpagiri',
    locationTag: '1,600 m Elevation · North of Madikeri',
    imageSrc: '/images/blog-scenes/mandalpatti-viewpoint.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Mandalpatti Viewpoint with emerald shola ridges rising above a sea of drifting valley clouds',
    focalPosition: '56% 52%',
    mobileFraming: { focalX: 60, focalY: 62, scale: 1.24, shiftY: -6 },
    motion: {
      panX: [12, -16],
      panY: [22, -16],
      scale: [1.02, 1.1],
      foliageSpread: 72,
      atmosphere: 'cloud-part',
    },
    titleAlign: 'center',
    waterZones: [],
    sunOrigin: { x: 0.69, y: 0.21 },
    mistBandY: 0.46,
    cloudSea: true,
    accentHex: '#24543a',
    fallbackBg: '#eae6d9',
  },
  'talacauvery-hills': {
    id: 'talacauvery-hills',
    label: 'Talacauvery & Bhagamandala',
    eyebrow: 'Sacred Source of River Cauvery · Brahmagiri',
    locationTag: 'Western Coorg Highlands',
    imageSrc: '/images/blog-scenes/talacauvery-bhagamandala.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Sri Bhagandeshwara Temple in Bhagamandala near Talacauvery showing its carved golden Kerala-style wooden gable roof, tiered terracotta-and-white tower, stone courtyard, and misty Brahmagiri hills',
    focalPosition: '48% 54%',
    mobileFraming: { focalX: 48, focalY: 60, scale: 1.2, shiftY: -5 },
    motion: {
      panX: [-12, 14],
      panY: [20, -14],
      scale: [1.01, 1.09],
      foliageSpread: 60,
      atmosphere: 'cloud-part',
    },
    titleAlign: 'center',
    waterZones: [],
    sunOrigin: { x: 0.6, y: 0.24 },
    mistBandY: 0.48,
    accentHex: '#63482b',
    fallbackBg: '#ece5d4',
  },
  'omkareshwara-temple': {
    id: 'omkareshwara-temple',
    label: 'Omkareshwara Temple, Madikeri',
    eyebrow: '1820 Indo-Islamic & Kodava Shrine · Madikeri',
    locationTag: 'Central Madikeri · Kodagu',
    imageSrc: '/images/blog-scenes/omkareshwara-temple.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Omkareshwara Temple in Madikeri featuring its central golden-domed Kalyani water pavilion, stone causeway, red-striped temple wall, terracotta-tiled sanctum, and calm reflective tank',
    focalPosition: '50% 54%',
    mobileFraming: { focalX: 44, focalY: 58, scale: 1.18, shiftY: -4 },
    motion: {
      panX: [0, 0],
      panY: [14, -12],
      scale: [1.09, 1.01],
      foliageSpread: 62,
      atmosphere: 'golden-glow',
    },
    titleAlign: 'center',
    waterZones: [{ x: 0.04, y: 0.68, w: 0.92, h: 0.3, kind: 'pool', intensity: 0.85 }],
    sunOrigin: { x: 0.69, y: 0.21 },
    mistBandY: 0.43,
    warmLight: true,
    accentHex: '#7c4d25',
    fallbackBg: '#efe5d2',
  },
  'coffee-estate': {
    id: 'coffee-estate',
    label: 'Coorg Coffee Country',
    eyebrow: 'Shaded Robusta & Arabica Hills · Kodagu',
    locationTag: 'Chikkathur · Suntikoppa · Siddapur',
    imageSrc: '/images/blog-scenes/coorg-coffee-estates.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of shaded Coorg coffee hills with red coffee cherries, white blossoms, silver-oak trees, and a red-earth trail',
    focalPosition: '50% 55%',
    mobileFraming: { focalX: 50, focalY: 60, scale: 1.18, shiftY: -4 },
    motion: {
      panX: [-12, 12],
      panY: [10, -14],
      scale: [1.0, 1.07],
      foliageSpread: 62,
      atmosphere: 'sun-bloom',
    },
    titleAlign: 'center',
    waterZones: [],
    sunOrigin: { x: 0.61, y: 0.16 },
    mistBandY: 0.44,
    accentHex: '#1f4a33',
    fallbackBg: '#efe5d1',
  },
  'dreamy-base': {
    id: 'dreamy-base',
    label: 'Dreamy Vacations, Kushalnagar',
    eyebrow: 'Quiet Eastern Coorg Base · Chikkathur Village',
    locationTag: 'Near Kushalnagar · Kodagu',
    imageSrc: '/images/blog-scenes/dreamy-vacations-base.jpg',
    imageAlt:
      'Hand-painted botanical gouache illustration of Dreamy Vacations cottages and tranquil village courtyard surrounded by trees in Chikkathur near Kushalnagar, Coorg',
    focalPosition: '50% 56%',
    mobileFraming: { focalX: 50, focalY: 60, scale: 1.18, shiftY: -4 },
    motion: {
      panX: [-10, 10],
      panY: [12, -12],
      scale: [1.0, 1.06],
      foliageSpread: 52,
      atmosphere: 'sun-bloom',
    },
    titleAlign: 'center',
    waterZones: [],
    sunOrigin: { x: 0.69, y: 0.21 },
    mistBandY: 0.45,
    accentHex: '#4f3a29',
    fallbackBg: '#f0e6d2',
  },
};

export interface ArticleStoryConfig {
  openingScene: CoorgSceneId;
  eyebrow: string;
  scrollCue: string;
  endingScene: CoorgSceneId;
}

export function getArticleStoryConfig(slug: string, post: BlogPost): ArticleStoryConfig {
  const s = slug.toLowerCase();

  if (s === 'places-to-visit-in-coorg') {
    return {
      openingScene: 'coorg-hero',
      eyebrow: 'Illustrated Coorg Travel Journal',
      scrollCue: 'Scroll to explore Coorg',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('omkareshwara') || s.includes('madikeri-fort')) {
    return {
      openingScene: 'omkareshwara-temple',
      eyebrow: 'Madikeri Heritage & Sacred Architecture',
      scrollCue: 'Scroll into Madikeri heritage',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('golden-temple') || s.includes('bylakuppe') || s.includes('tibetan')) {
    return {
      openingScene: 'golden-temple',
      eyebrow: 'Tibetan Cultural Journey · Eastern Coorg',
      scrollCue: 'Scroll into Bylakuppe',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('nisargadhama')) {
    return {
      openingScene: 'nisargadhama-river',
      eyebrow: 'River Island & Bamboo Grove · Kushalnagar',
      scrollCue: 'Scroll across the hanging bridge',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('dubare')) {
    return {
      openingScene: 'dubare-elephants',
      eyebrow: 'Riverbank Sanctuary · Eastern Coorg',
      scrollCue: 'Scroll along the Cauvery',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('harangi')) {
    return {
      openingScene: 'harangi-dam',
      eyebrow: 'Reservoir & Woodland · Kushalnagar',
      scrollCue: 'Scroll to explore Harangi',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('chiklihole') || s.includes('best-time-to-visit') || s.includes('monsoon')) {
    return {
      openingScene: 'chiklihole-reservoir',
      eyebrow: s.includes('best-time')
        ? 'Seasons & Mist Across Kodagu'
        : 'Semicircular Spillway · Eastern Coorg',
      scrollCue: 'Scroll through Coorg’s seasons',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('abbey')) {
    return {
      openingScene: 'abbey-falls',
      eyebrow: 'Coffee Gorge Waterfall · Madikeri',
      scrollCue: 'Scroll down into the gorge',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('rajas-seat')) {
    return {
      openingScene: 'rajas-seat',
      eyebrow: 'Western Valley Overlook · Madikeri',
      scrollCue: 'Scroll into sunset light',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('mandalpatti')) {
    return {
      openingScene: 'mandalpatti-peak',
      eyebrow: 'Highland Shola Ridges · Pushpagiri',
      scrollCue: 'Scroll into the misty peaks',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('talacauvery') || s.includes('bhagamandala')) {
    return {
      openingScene: 'talacauvery-hills',
      eyebrow: 'Sacred Brahmagiri Highlands · Western Coorg',
      scrollCue: 'Scroll up Brahmagiri Hill',
      endingScene: 'dreamy-base',
    };
  }

  if (
    s.includes('where-to-stay') ||
    s.includes('best-place-to-stay') ||
    s.includes('hotels') ||
    s.includes('resorts') ||
    s.includes('luxury-stay') ||
    s.includes('budget-trip')
  ) {
    return {
      openingScene: 'dreamy-base',
      eyebrow: 'Coorg Stay & Neighbourhood Guide',
      scrollCue: 'Scroll to compare Coorg regions',
      endingScene: 'dreamy-base',
    };
  }

  if (s.includes('coffee') || s.includes('estate')) {
    return {
      openingScene: 'coffee-estate',
      eyebrow: 'Plantation Lanes & Spice Trails · Kodagu',
      scrollCue: 'Scroll through coffee country',
      endingScene: 'dreamy-base',
    };
  }

  if (
    s.includes('kushalnagar') ||
    s.includes('family') ||
    s.includes('kids') ||
    s.includes('2-day') ||
    s.includes('3-day')
  ) {
    return {
      openingScene: 'coorg-hero',
      eyebrow:
        post.category === 'Itineraries'
          ? 'Illustrated Day-by-Day Route'
          : 'Eastern Coorg & Kodagu Guide',
      scrollCue: 'Scroll to begin your journey',
      endingScene: 'dreamy-base',
    };
  }

  return {
    openingScene: 'coffee-estate',
    eyebrow: `${post.category} · Coorg Travel Journal`,
    scrollCue: 'Scroll to begin your journey',
    endingScene: 'dreamy-base',
  };
}

export function isValidSceneId(value?: string): value is CoorgSceneId {
  return Boolean(value && value in SCENE_PALETTES);
}

export function getSectionScene(
  sectionId: string,
  heading: string,
  slug: string,
  sectionIndex: number
): CoorgSceneId | null {
  const text = `${sectionId} ${heading}`.toLowerCase();

  if (text.includes('omkareshwara') || text.includes('madikeri fort')) {
    return 'omkareshwara-temple';
  }
  if (
    text.includes('golden temple') ||
    text.includes('bylakuppe') ||
    text.includes('tibetan') ||
    text.includes('namdroling')
  ) {
    return 'golden-temple';
  }
  if (text.includes('nisargadhama') || text.includes('bamboo')) {
    return 'nisargadhama-river';
  }
  if (
    text.includes('dubare') ||
    text.includes('elephant') ||
    text.includes('nagarhole') ||
    text.includes('southern coorg')
  ) {
    return 'dubare-elephants';
  }
  if (text.includes('harangi')) {
    return 'harangi-dam';
  }
  if (
    text.includes('chiklihole') ||
    text.includes('monsoon') ||
    text.includes('june') ||
    text.includes('northern coorg') ||
    text.includes('somwarpet')
  ) {
    return 'chiklihole-reservoir';
  }
  if (text.includes('abbey') || text.includes('waterfall')) {
    return 'abbey-falls';
  }
  if (text.includes('raja')) {
    return 'rajas-seat';
  }
  if (text.includes('mandalpatti') || text.includes('day 2') || text.includes('madikeri')) {
    return 'mandalpatti-peak';
  }
  if (text.includes('talacauvery') || text.includes('bhagamandala') || text.includes('western')) {
    return 'talacauvery-hills';
  }
  if (
    text.includes('dreamy') ||
    text.includes('where to stay') ||
    text.includes('staying in') ||
    text.includes('base')
  ) {
    return 'dreamy-base';
  }
  if (
    text.includes('coffee') ||
    text.includes('estate') ||
    text.includes('spring') ||
    text.includes('best time') ||
    text.includes('season')
  ) {
    return 'coffee-estate';
  }
  if (text.includes('kushalnagar') || text.includes('eastern coorg') || text.includes('day 1')) {
    return 'coorg-hero';
  }
  if (
    text.includes('route') ||
    text.includes('itinerary') ||
    text.includes('geographical') ||
    text.includes('hidden')
  ) {
    return sectionIndex === 0 ? null : 'coffee-estate';
  }

  if (sectionIndex === 1) {
    return slug.includes('madikeri') ? 'omkareshwara-temple' : 'golden-temple';
  }
  if (sectionIndex === 3) {
    return 'nisargadhama-river';
  }
  return null;
}

export function getAttractionScene(
  attractionId: string,
  explicitSceneId?: string
): CoorgSceneId | null {
  if (isValidSceneId(explicitSceneId)) {
    return explicitSceneId;
  }
  const id = attractionId.toLowerCase();
  if (id.includes('omkareshwara') || id.includes('fort')) return 'omkareshwara-temple';
  if (id.includes('namdroling') || id.includes('bylakuppe') || id.includes('tibetan'))
    return 'golden-temple';
  if (id.includes('nisargadhama')) return 'nisargadhama-river';
  if (id.includes('dubare') || id.includes('nagarhole')) return 'dubare-elephants';
  if (id.includes('harangi')) return 'harangi-dam';
  if (id.includes('chiklihole') || id.includes('honnamana')) return 'chiklihole-reservoir';
  if (
    id.includes('abbey') ||
    id.includes('mallalli') ||
    id.includes('iruppu') ||
    id.includes('chelavara')
  )
    return 'abbey-falls';
  if (id.includes('raja')) return 'rajas-seat';
  if (
    id.includes('mandalpatti') ||
    id.includes('kotebetta') ||
    id.includes('tadiandamol') ||
    id.includes('pushpagiri')
  )
    return 'mandalpatti-peak';
  if (id.includes('talacauvery') || id.includes('bhagamandala')) return 'talacauvery-hills';
  if (id.includes('coffee') || id.includes('estate')) return 'coffee-estate';
  return null;
}
