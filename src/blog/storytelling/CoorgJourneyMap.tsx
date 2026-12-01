import { memo, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Compass,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  List,
  BookOpen,
  X,
} from 'lucide-react';

interface JourneyStop {
  id: string;
  order: number;
  number: string;
  name: string;
  shortLabel: string;
  regionKey: 'eastern' | 'western' | 'southern';
  regionLabel: string;
  distanceTag: string;
  timingFee?: string;
  /** Compact desktop East-to-West SVG route marker coordinates (viewBox 0 0 980 144) */
  mapX: number;
  mapY: number;
  labelDy: number;
}

export const COORG_JOURNEY_STOPS: JourneyStop[] = [
  {
    id: 'namdroling-monastery-golden-temple',
    order: 1,
    number: '01',
    name: 'Namdroling Monastery (Golden Temple)',
    shortLabel: 'Golden Temple',
    regionKey: 'eastern',
    regionLabel: 'Eastern Coorg',
    distanceTag: '~6 km',
    timingFee: '7:00 AM – 7:00 PM · Free',
    mapX: 118,
    mapY: 86,
    labelDy: -22,
  },
  {
    id: 'cauvery-nisargadhama',
    order: 2,
    number: '02',
    name: 'Cauvery Nisargadhama',
    shortLabel: 'Nisargadhama',
    regionKey: 'eastern',
    regionLabel: 'Eastern Coorg',
    distanceTag: '~4 km',
    timingFee: '9:00 AM – 5:00 PM · Weekdays ₹60 / Weekends ₹80',
    mapX: 202,
    mapY: 70,
    labelDy: 29,
  },
  {
    id: 'dubare-elephant-camp',
    order: 3,
    number: '03',
    name: 'Dubare Elephant Camp',
    shortLabel: 'Dubare Camp',
    regionKey: 'eastern',
    regionLabel: 'Eastern Coorg',
    distanceTag: '~14 km',
    timingFee: '9:00–11:00 AM & 4:00–5:30 PM · Weekdays ₹170 / Weekends ₹275',
    mapX: 286,
    mapY: 92,
    labelDy: -22,
  },
  {
    id: 'harangi-dam-tree-park',
    order: 4,
    number: '04',
    name: 'Harangi Dam & Tree Park',
    shortLabel: 'Harangi Dam',
    regionKey: 'eastern',
    regionLabel: 'Eastern Coorg',
    distanceTag: '~9 km',
    timingFee: '9:00 AM – 7:30 PM · ₹30 · Fountain 7:00–7:30 PM',
    mapX: 370,
    mapY: 66,
    labelDy: 29,
  },
  {
    id: 'chiklihole-reservoir',
    order: 5,
    number: '05',
    name: 'Chiklihole Reservoir',
    shortLabel: 'Chiklihole',
    regionKey: 'eastern',
    regionLabel: 'Eastern Coorg',
    distanceTag: '~15 km',
    timingFee: '9:00 AM – 5:00 PM · Free',
    mapX: 454,
    mapY: 82,
    labelDy: -22,
  },
  {
    id: 'abbey-falls',
    order: 6,
    number: '06',
    name: 'Abbey Falls',
    shortLabel: 'Abbey Falls',
    regionKey: 'western',
    regionLabel: 'Madikeri Hills',
    distanceTag: '~37 km',
    mapX: 558,
    mapY: 58,
    labelDy: 29,
  },
  {
    id: 'rajas-seat',
    order: 7,
    number: '07',
    name: 'Raja’s Seat',
    shortLabel: 'Raja’s Seat',
    regionKey: 'western',
    regionLabel: 'Madikeri',
    distanceTag: '~31 km',
    mapX: 644,
    mapY: 78,
    labelDy: -22,
  },
  {
    id: 'mandalpatti-peak',
    order: 8,
    number: '08',
    name: 'Mandalpatti Viewpoint',
    shortLabel: 'Mandalpatti',
    regionKey: 'western',
    regionLabel: 'Madikeri Hills',
    distanceTag: '~48 km',
    mapX: 730,
    mapY: 46,
    labelDy: 29,
  },
  {
    id: 'talacauvery-bhagamandala',
    order: 9,
    number: '09',
    name: 'Talacauvery & Bhagamandala',
    shortLabel: 'Talacauvery',
    regionKey: 'southern',
    regionLabel: 'Brahmagiri Hills',
    distanceTag: '~74 km',
    mapX: 816,
    mapY: 82,
    labelDy: -22,
  },
  {
    id: 'omkareshwara-temple-madikeri',
    order: 10,
    number: '10',
    name: 'Omkareshwara Temple, Madikeri',
    shortLabel: 'Omkareshwara',
    regionKey: 'western',
    regionLabel: 'Madikeri',
    distanceTag: '~31 km',
    mapX: 902,
    mapY: 60,
    labelDy: 29,
  },
];

interface CoorgJourneyMapProps {
  activeSectionId: string;
}

/**
 * Compact Interactive Coorg Route Atlas (Navigation Map Only):
 * - Desktop (`md+`): Proportionate horizontal East-to-West illustrated route
 *   with 10 clickable numbered markers + sleek 1-line jump bar.
 * - Mobile (`<768px`): Compact vertical route timeline showing the active stop
 *   by default, expanding cleanly on tap to reveal all 10 numbered stops.
 * - Immediately followed by Full-Screen Scene 01 (Namdroling Monastery).
 */
const CoorgJourneyMap = memo(function CoorgJourneyMap({ activeSectionId }: CoorgJourneyMapProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(COORG_JOURNEY_STOPS[0].id);
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync active scrolled destination scene cleanly
  useEffect(() => {
    const matched = COORG_JOURNEY_STOPS.find((stop) => stop.id === activeSectionId);
    if (matched) {
      setSelectedId(matched.id);
    }
  }, [activeSectionId]);

  // Dismiss quick directory on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const activeIndex = useMemo(() => {
    const idx = COORG_JOURNEY_STOPS.findIndex((s) => s.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [selectedId]);

  const activeStop = COORG_JOURNEY_STOPS[activeIndex];

  const scrollToTarget = (targetId: string) => {
    setDrawerOpen(false);
    setMobileListOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleSelectAndJump = (id: string) => {
    setSelectedId(id);
    scrollToTarget(id);
  };

  const handleStep = (delta: -1 | 1) => {
    const nextIdx = (activeIndex + delta + COORG_JOURNEY_STOPS.length) % COORG_JOURNEY_STOPS.length;
    setSelectedId(COORG_JOURNEY_STOPS[nextIdx].id);
  };

  const fullPathD = useMemo(() => {
    const pts = [{ x: 46, y: 78 }, ...COORG_JOURNEY_STOPS.map((s) => ({ x: s.mapX, y: s.mapY }))];
    return pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  }, []);

  const progressPathD = useMemo(() => {
    const slice = COORG_JOURNEY_STOPS.slice(0, activeIndex + 1);
    const pts = [{ x: 46, y: 78 }, ...slice.map((s) => ({ x: s.mapX, y: s.mapY }))];
    return pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  }, [activeIndex]);

  return (
    <section
      id="coorg-route-atlas"
      aria-labelledby="coorg-journey-map-heading"
      className="scroll-mt-20 w-full bg-[#f6f0e4] border-y border-[#dfd1b8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 sm:py-6 space-y-3 sm:space-y-4">
        {/* Compact Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33]">
              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Interactive Coorg Route Atlas</span>
            </span>
            <h2
              id="coorg-journey-map-heading"
              className="text-xl sm:text-2xl font-display font-semibold text-[#231810] tracking-tight leading-tight"
            >
              East to West Across Coorg
            </h2>
            <p className="text-xs sm:text-sm text-[#5d4836] leading-snug">
              Explore 10 destinations across Coorg, starting from Kushalnagar.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              aria-live="polite"
              className="text-xs font-mono font-semibold text-[#1f4a33] tabular-nums"
            >
              {activeStop.number} / {COORG_JOURNEY_STOPS.length}
            </span>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-[#cdbda2] bg-[#fbf8f1] hover:border-[#1f4a33] hover:text-[#1f4a33] text-xs font-medium text-[#2c2017] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              id="btn-atlas-explore-all"
            >
              <List className="w-3.5 h-3.5 text-[#1f4a33] shrink-0" aria-hidden="true" />
              <span>All 10 Stops</span>
            </button>
          </div>
        </div>

        {/* =============================================================== */}
        {/* DESKTOP (md+): Proportionate Compact Horizontal SVG Route Map   */}
        {/* =============================================================== */}
        <div className="hidden md:block space-y-2.5">
          <div className="rounded-xl bg-[#fbf8f1] border border-[#ddd0b8] px-3 pt-2 pb-1 overflow-hidden">
            <svg
              viewBox="0 0 980 144"
              role="img"
              aria-label="East to West Coorg Route Map from Kushalnagar across 10 destinations"
              className="w-full h-[142px] select-none"
            >
              <defs>
                <linearGradient id="compact-hill-1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e6ddc8" />
                  <stop offset="100%" stopColor="#f5eee0" />
                </linearGradient>
                <linearGradient id="compact-hill-2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d7dfc8" />
                  <stop offset="100%" stopColor="#f1e9d8" />
                </linearGradient>
              </defs>

              {/* Soft Topographic Silhouette */}
              <path
                d="M0 116 Q160 80 340 96 T680 58 T980 42 L980 144 L0 144 Z"
                fill="url(#compact-hill-1)"
              />
              <path
                d="M0 128 Q230 98 460 108 T790 74 T980 58 L980 144 L0 144 Z"
                fill="url(#compact-hill-2)"
                opacity="0.72"
              />

              {/* Subtle East / West Zone Divider */}
              <line
                x1="506"
                y1="14"
                x2="506"
                y2="134"
                stroke="#ccbca1"
                strokeWidth="1"
                strokeDasharray="3 4"
              />

              {/* Base Route Track */}
              <path
                d={fullPathD}
                stroke="#bfa98b"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                fill="none"
                strokeLinecap="round"
              />

              {/* Active Progression Line */}
              <motion.path
                d={progressPathD}
                stroke="#1f4a33"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: 1 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
              />

              {/* Kushalnagar Starting Anchor */}
              <g>
                <circle cx="46" cy="78" r="8.5" fill="#1f4a33" />
                <circle cx="46" cy="78" r="3.2" fill="#f5deaa" />
                <text
                  x="46"
                  y="104"
                  textAnchor="middle"
                  fill="#1f4a33"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  Kushalnagar
                </text>
              </g>

              {/* 10 Clickable Numbered Destination Markers */}
              {COORG_JOURNEY_STOPS.map((stop) => {
                const isSelected = activeStop.id === stop.id;
                const isPassed = stop.order <= activeStop.order;
                const fillHex =
                  stop.regionKey === 'eastern'
                    ? '#1f4a33'
                    : stop.regionKey === 'southern'
                      ? '#5d472b'
                      : '#854c21';

                return (
                  <g
                    key={stop.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select destination ${stop.order}: ${stop.name}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(stop.id)}
                    onDoubleClick={() => handleSelectAndJump(stop.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectAndJump(stop.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none group"
                  >
                    <circle cx={stop.mapX} cy={stop.mapY} r="20" fill="transparent" />

                    {isSelected && (
                      <circle
                        cx={stop.mapX}
                        cy={stop.mapY}
                        r="17"
                        fill={fillHex}
                        opacity="0.18"
                      />
                    )}

                    <circle
                      cx={stop.mapX}
                      cy={stop.mapY}
                      r={isSelected ? 12.5 : 10.5}
                      fill={isSelected || isPassed ? fillHex : '#fbf8f1'}
                      stroke={fillHex}
                      strokeWidth="2"
                      className="transition-transform duration-150 group-hover:scale-110"
                      style={{ transformOrigin: `${stop.mapX}px ${stop.mapY}px` }}
                    />
                    <text
                      x={stop.mapX}
                      y={stop.mapY + 3.5}
                      textAnchor="middle"
                      fill={isSelected || isPassed ? '#fbf8f1' : fillHex}
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {stop.number}
                    </text>

                    <text
                      x={stop.mapX}
                      y={stop.mapY + stop.labelDy}
                      textAnchor="middle"
                      fill={isSelected ? '#1a110a' : '#4a3829'}
                      fontSize={isSelected ? '11' : '10'}
                      fontWeight={isSelected ? '700' : '600'}
                      fontFamily="sans-serif"
                    >
                      {stop.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Sleek Single-Line Destination Navigation Control Bar */}
          <div className="flex items-center justify-between gap-4 px-3.5 py-2 rounded-xl bg-[#fbf8f1] border border-[#ddd0b8]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0 text-sm">
              <span className="font-mono text-xs font-bold text-[#1f4a33] tabular-nums shrink-0">
                {activeStop.number}
              </span>
              <span className="font-display font-semibold text-[#231810] text-base leading-snug">
                {activeStop.name}
              </span>
              <span className="text-xs text-[#69533f] shrink-0 hidden lg:inline">
                · {activeStop.regionLabel} · {activeStop.distanceTag}
              </span>
              {activeStop.timingFee && (
                <span className="text-xs font-medium text-[#1f4a33] shrink-0 hidden xl:inline tabular-nums">
                  · {activeStop.timingFee}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous destination"
                className="w-9 h-9 rounded-lg border border-[#d6c6ac] bg-[#f6f0e4] hover:border-[#1f4a33] text-[#3a2b1f] hover:text-[#1f4a33] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next destination"
                className="w-9 h-9 rounded-lg border border-[#d6c6ac] bg-[#f6f0e4] hover:border-[#1f4a33] text-[#3a2b1f] hover:text-[#1f4a33] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={`#${activeStop.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(activeStop.id);
                }}
                className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#1f4a33] hover:bg-[#173927] text-[#fbf8f1] text-xs font-sub font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                id="btn-atlas-desktop-jump"
              >
                <span>Jump to Scene</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* =============================================================== */}
        {/* MOBILE (<768px): Compact Collapsible Vertical Route Timeline    */}
        {/* =============================================================== */}
        <div className="md:hidden rounded-xl bg-[#fbf8f1] border border-[#ddd0b8] p-3 space-y-2.5">
          {/* Compact Vertical Timeline Header: Kushalnagar -> Active Stop */}
          <div className="relative pl-1">
            <div
              aria-hidden="true"
              className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-[#d6c6ac]"
            />

            <div className="relative flex items-center gap-2.5 pb-2">
              <span className="relative z-10 w-6 h-6 rounded-full bg-[#1f4a33] flex items-center justify-center shrink-0">
                <MapPin className="w-3 h-3 text-[#f4deab]" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-sub font-semibold uppercase tracking-[0.14em] text-[#1f4a33]">
                Kushalnagar Start
              </span>
            </div>

            {!mobileListOpen ? (
              <div className="relative flex items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="relative z-10 w-6 h-6 rounded-full bg-[#1f4a33] text-[#fbf8f1] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {activeStop.number}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-sm font-display font-semibold text-[#231810] leading-snug">
                      {activeStop.name}
                    </span>
                    <span className="block text-[11px] text-[#66503c]">
                      {activeStop.regionLabel} · {activeStop.distanceTag}
                    </span>
                    {activeStop.timingFee && (
                      <span className="block text-[11px] font-medium text-[#1f4a33] tabular-nums">
                        {activeStop.timingFee}
                      </span>
                    )}
                  </div>
                </div>

                <a
                  href={`#${activeStop.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(activeStop.id);
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-[#1f4a33] text-[#fbf8f1] text-[11px] font-sub font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-1 shrink-0 whitespace-nowrap"
                >
                  <span>Go</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <ol className="space-y-1.5 pt-1">
                {COORG_JOURNEY_STOPS.map((stop) => {
                  const isSelected = stop.id === activeStop.id;
                  const isPassed = stop.order <= activeStop.order;
                  return (
                    <li key={stop.id} className="relative flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedId(stop.id)}
                        aria-label={`Select destination ${stop.order}: ${stop.name}`}
                        aria-pressed={isSelected}
                        className={`relative z-10 w-6 h-6 rounded-full border font-mono text-[10px] font-bold flex items-center justify-center shrink-0 cursor-pointer ${
                          isSelected || isPassed
                            ? 'bg-[#1f4a33] border-[#1f4a33] text-[#fbf8f1]'
                            : 'bg-[#fbf8f1] border-[#bfa989] text-[#4b3828]'
                        }`}
                      >
                        {stop.number}
                      </button>

                      <div
                        className={`flex-1 min-w-0 rounded-lg border px-2.5 py-1.5 flex items-center justify-between gap-2 transition-colors ${
                          isSelected
                            ? 'bg-[#f2e9d8] border-[#1f4a33]'
                            : 'bg-[#fbf8f1] border-[#e5dac6]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              scrollToTarget(stop.id);
                            } else {
                              setSelectedId(stop.id);
                            }
                          }}
                          className="min-h-[40px] flex-1 min-w-0 text-left py-1 cursor-pointer"
                        >
                          <span className="block text-[13.5px] font-display font-semibold text-[#231810] leading-snug">
                            {stop.name}
                          </span>
                          <span className="block text-[11px] text-[#67513d]">
                            {stop.regionLabel} · {stop.distanceTag}
                          </span>
                          {stop.timingFee && (
                            <span className="block text-[11px] font-medium text-[#1f4a33] tabular-nums">
                              {stop.timingFee}
                            </span>
                          )}
                        </button>

                        {isSelected && (
                          <a
                            href={`#${stop.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToTarget(stop.id);
                            }}
                            className="min-h-[38px] px-2.5 py-1.5 rounded-md bg-[#1f4a33] text-[#fbf8f1] text-[10px] font-sub font-semibold tracking-[0.1em] uppercase inline-flex items-center gap-1 shrink-0 whitespace-nowrap"
                          >
                            <span>View</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {/* Mobile Compact Stepper + Expand Toggle */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#e5dac6]">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous destination"
                className="min-h-[44px] min-w-[44px] rounded-lg border border-[#d6c6ac] bg-[#f6f0e4] text-[#3a2b1f] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next destination"
                className="min-h-[44px] min-w-[44px] rounded-lg border border-[#d6c6ac] bg-[#f6f0e4] text-[#3a2b1f] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileListOpen((prev) => !prev)}
              aria-expanded={mobileListOpen}
              className="min-h-[44px] px-3 py-2 rounded-lg border border-[#cdbda2] bg-[#f6f0e4] text-xs font-medium text-[#2c2017] inline-flex items-center gap-1.5 cursor-pointer"
              id="btn-atlas-mobile-expand"
            >
              <span>{mobileListOpen ? 'Collapse route list' : 'Expand all 10 stops'}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#1f4a33] transition-transform duration-200 ${
                  mobileListOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Semantic Search-Engine Crawlable Route Index */}
      <div className="sr-only">
        <h3>East to West Coorg Route Index</h3>
        <ul>
          {COORG_JOURNEY_STOPS.map((stop) => (
            <li key={stop.id}>
              <a href={`#${stop.id}`}>
                {stop.number}. {stop.name} ({stop.regionLabel}, {stop.distanceTag} from Kushalnagar)
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Navigation Sheet ("All 10 Stops") */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="atlas-drawer-heading"
            className="fixed inset-0 z-50 bg-[#14100c]/80 sm:bg-[#14100c]/65 sm:backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { y: 20, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg max-h-[84svh] bg-[#fbf8f1] border border-[#cdbda2] rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#f3ebdc] border-b border-[#dfd2bc]">
                <div>
                  <span className="text-[10px] font-sub font-semibold tracking-[0.2em] uppercase text-[#1f4a33] block">
                    Route Navigation
                  </span>
                  <h3
                    id="atlas-drawer-heading"
                    className="text-lg font-display font-semibold text-[#231810]"
                  >
                    10 Coorg Destinations
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close destination navigation"
                  className="w-11 h-11 rounded-full bg-[#fbf8f1] border border-[#d6c6ac] text-[#2c2017] hover:text-[#1f4a33] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 space-y-2">
                {COORG_JOURNEY_STOPS.map((stop) => {
                  const isCurrent = activeStop.id === stop.id;
                  return (
                    <a
                      key={stop.id}
                      href={`#${stop.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectAndJump(stop.id);
                      }}
                      className={`min-h-[52px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                        isCurrent
                          ? 'bg-[#1f4a33] border-[#1f4a33] text-[#fbf8f1]'
                          : 'bg-[#fbf8f1] border-[#e0d3be] hover:border-[#1f4a33] text-[#231810]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                            isCurrent ? 'text-[#f4deab]' : 'text-[#1f4a33]'
                          }`}
                        >
                          {stop.number}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold leading-snug">
                            {stop.name}
                          </span>
                          <span
                            className={`block text-xs ${
                              isCurrent ? 'text-[#e8dcb9]' : 'text-[#67513d]'
                            }`}
                          >
                            {stop.regionLabel} · {stop.distanceTag}
                          </span>
                          {stop.timingFee && (
                            <span
                              className={`block text-[11px] font-medium tabular-nums mt-0.5 ${
                                isCurrent ? 'text-[#f4deab]' : 'text-[#1f4a33]'
                              }`}
                            >
                              {stop.timingFee}
                            </span>
                          )}
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 ${
                          isCurrent ? 'text-[#f4deab]' : 'text-[#1f4a33]'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="px-4 py-3 bg-[#f3ebdc] border-t border-[#dfd2bc]">
                <a
                  href="#complete-coorg-travel-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget('complete-coorg-travel-guide');
                  }}
                  className="min-h-[44px] w-full px-4 py-2 rounded-lg border border-[#c8b699] bg-[#fbf8f1] hover:border-[#1f4a33] text-xs font-sub font-semibold tracking-[0.12em] uppercase text-[#1f4a33] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Jump to Complete Travel Guide</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

export default CoorgJourneyMap;
