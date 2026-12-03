import { memo, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  List,
  MapPin,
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
  },
];

interface CoorgJourneyMapProps {
  activeSectionId: string;
}

/**
 * Minimal, lightweight East-to-West Coorg Route Index.
 * - Clean Coorg natural green, sage, warm cream, and charcoal styling.
 * - Zero decorative SVG hill illustrations or heavy motion libraries.
 * - Preserves all 10 destination jump controls and semantic route index.
 */
const CoorgJourneyMap = memo(function CoorgJourneyMap({ activeSectionId }: CoorgJourneyMapProps) {
  const [selectedId, setSelectedId] = useState<string>(COORG_JOURNEY_STOPS[0].id);
  const [mobileListOpen, setMobileListOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const matched = COORG_JOURNEY_STOPS.find((stop) => stop.id === activeSectionId);
    if (matched) {
      setSelectedId(matched.id);
    }
  }, [activeSectionId]);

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
  const easternStops = COORG_JOURNEY_STOPS.slice(0, 5);
  const westernStops = COORG_JOURNEY_STOPS.slice(5);

  const scrollToTarget = (targetId: string) => {
    setDrawerOpen(false);
    setMobileListOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  return (
    <section
      id="coorg-route-atlas"
      aria-labelledby="coorg-journey-map-heading"
      className="scroll-mt-20 w-full bg-[#EEF2EC] border-y border-[#D3DDD0]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-4">
        {/* Compact Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.04em] text-[#2E4A36]">
              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Coorg Route Index · Kushalnagar to Madikeri</span>
            </p>
            <h2
              id="coorg-journey-map-heading"
              className="text-xl sm:text-2xl font-display font-semibold text-[#1D231F] tracking-tight leading-tight"
            >
              East to West Across Coorg
            </h2>
            <p className="text-xs sm:text-sm text-[#4A554E] leading-snug">
              Explore 10 destinations across Coorg, starting from Kushalnagar.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              aria-live="polite"
              className="text-xs font-mono font-semibold text-[#1A3C2B] tabular-nums"
            >
              {activeStop.number} / {COORG_JOURNEY_STOPS.length}
            </span>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#C4D0C0] bg-[#FCFBF7] hover:border-[#1A3C2B] hover:text-[#1A3C2B] text-xs font-medium text-[#1D231F] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              id="btn-atlas-explore-all"
            >
              <List className="w-3.5 h-3.5 text-[#1A3C2B] shrink-0" aria-hidden="true" />
              <span>All 10 Stops</span>
            </button>
          </div>
        </div>

        {/* DESKTOP (md+): Clean Two-Region Route Rail */}
        <div className="hidden md:block space-y-3">
          <div className="rounded-xl bg-[#FCFBF7] border border-[#D3DDD0] p-4 space-y-3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Eastern Coorg 01-05 */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#2E4A36]">
                  Eastern Coorg · Kushalnagar (01–05)
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {easternStops.map((stop) => {
                    const isSelected = activeStop.id === stop.id;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => setSelectedId(stop.id)}
                        onDoubleClick={() => handleSelectAndJump(stop.id)}
                        aria-pressed={isSelected}
                        className={`px-2 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#FAF8F3]'
                            : 'bg-[#F7F5EE] border-[#D8E2D6] hover:border-[#1A3C2B] text-[#1D231F]'
                        }`}
                      >
                        <span
                          className={`block font-mono text-[11px] font-semibold tabular-nums ${
                            isSelected ? 'text-[#C7D6C4]' : 'text-[#2E4A36]'
                          }`}
                        >
                          {stop.number}
                        </span>
                        <span className="block text-xs font-medium truncate mt-0.5">
                          {stop.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Madikeri & Western Hills 06-10 */}
              <div className="space-y-2 lg:border-l lg:border-[#E3EAE1] lg:pl-4">
                <p className="text-xs font-medium text-[#3B523C]">
                  Madikeri &amp; Western Hills (06–10)
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {westernStops.map((stop) => {
                    const isSelected = activeStop.id === stop.id;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => setSelectedId(stop.id)}
                        onDoubleClick={() => handleSelectAndJump(stop.id)}
                        aria-pressed={isSelected}
                        className={`px-2 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#2E4A36] border-[#2E4A36] text-[#FAF8F3]'
                            : 'bg-[#F7F5EE] border-[#D8E2D6] hover:border-[#2E4A36] text-[#1D231F]'
                        }`}
                      >
                        <span
                          className={`block font-mono text-[11px] font-semibold tabular-nums ${
                            isSelected ? 'text-[#C7D6C4]' : 'text-[#3B523C]'
                          }`}
                        >
                          {stop.number}
                        </span>
                        <span className="block text-xs font-medium truncate mt-0.5">
                          {stop.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Single-Line Active Destination Control Bar */}
          <div className="flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl bg-[#FCFBF7] border border-[#D3DDD0]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0 text-sm">
              <span className="font-mono text-xs font-bold text-[#1A3C2B] tabular-nums shrink-0">
                {activeStop.number}
              </span>
              <span className="font-display font-semibold text-[#1D231F] text-base leading-snug">
                {activeStop.name}
              </span>
              <span className="text-xs text-[#5A655D] shrink-0 hidden lg:inline">
                · {activeStop.regionLabel} · {activeStop.distanceTag}
              </span>
              {activeStop.timingFee && (
                <span className="text-xs font-medium text-[#2E4A36] shrink-0 hidden xl:inline tabular-nums">
                  · {activeStop.timingFee}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous destination"
                className="w-9 h-9 rounded-lg border border-[#C4D0C0] bg-[#F7F5EE] hover:border-[#1A3C2B] text-[#1D231F] hover:text-[#1A3C2B] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next destination"
                className="w-9 h-9 rounded-lg border border-[#C4D0C0] bg-[#F7F5EE] hover:border-[#1A3C2B] text-[#1D231F] hover:text-[#1A3C2B] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={`#${activeStop.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(activeStop.id);
                }}
                className="min-h-[36px] px-4 py-1.5 rounded-lg bg-[#1A3C2B] hover:bg-[#132E21] text-[#FAF8F3] text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                id="btn-atlas-desktop-jump"
              >
                <span>Jump to Stop</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* MOBILE (<768px): Compact Collapsible Route Timeline */}
        <div className="md:hidden rounded-xl bg-[#FCFBF7] border border-[#D3DDD0] p-3.5 space-y-3">
          <div className="relative pl-1">
            <div
              aria-hidden="true"
              className="absolute left-[15px] top-4 bottom-4 w-px bg-[#C4D0C0]"
            />

            <div className="relative flex items-center gap-2.5 pb-2">
              <span className="relative z-10 w-6 h-6 rounded-full bg-[#1A3C2B] flex items-center justify-center shrink-0">
                <MapPin className="w-3 h-3 text-[#FAF8F3]" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-[#2E4A36]">
                Kushalnagar Start
              </span>
            </div>

            {!mobileListOpen ? (
              <div className="relative flex items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="relative z-10 w-6 h-6 rounded-full bg-[#1A3C2B] text-[#FAF8F3] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {activeStop.number}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-sm font-display font-semibold text-[#1D231F] leading-snug">
                      {activeStop.name}
                    </span>
                    <span className="block text-xs text-[#5A655D]">
                      {activeStop.regionLabel} · {activeStop.distanceTag}
                    </span>
                    {activeStop.timingFee && (
                      <span className="block text-[11px] font-medium text-[#2E4A36] tabular-nums">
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
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#1A3C2B] text-[#FAF8F3] text-xs font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap"
                >
                  <span>View</span>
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
                            ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#FAF8F3]'
                            : 'bg-[#FCFBF7] border-[#B4C2B0] text-[#353E38]'
                        }`}
                      >
                        {stop.number}
                      </button>

                      <div
                        className={`flex-1 min-w-0 rounded-lg border px-2.5 py-1.5 flex items-center justify-between gap-2 transition-colors ${
                          isSelected
                            ? 'bg-[#EEF2EC] border-[#1A3C2B]'
                            : 'bg-[#FCFBF7] border-[#DCE4D9]'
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
                          <span className="block text-[13.5px] font-display font-semibold text-[#1D231F] leading-snug">
                            {stop.name}
                          </span>
                          <span className="block text-[11px] text-[#5A655D]">
                            {stop.regionLabel} · {stop.distanceTag}
                          </span>
                          {stop.timingFee && (
                            <span className="block text-[11px] font-medium text-[#2E4A36] tabular-nums">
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
                            className="min-h-[38px] px-2.5 py-1.5 rounded-md bg-[#1A3C2B] text-[#FAF8F3] text-xs font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap"
                          >
                            <span>Go</span>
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

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E3EAE1]">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous destination"
                className="min-h-[44px] min-w-[44px] rounded-lg border border-[#C4D0C0] bg-[#F7F5EE] text-[#1D231F] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next destination"
                className="min-h-[44px] min-w-[44px] rounded-lg border border-[#C4D0C0] bg-[#F7F5EE] text-[#1D231F] inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileListOpen((prev) => !prev)}
              aria-expanded={mobileListOpen}
              className="min-h-[44px] px-3 py-2 rounded-lg border border-[#C4D0C0] bg-[#F7F5EE] text-xs font-medium text-[#1D231F] inline-flex items-center gap-1.5 cursor-pointer"
              id="btn-atlas-mobile-expand"
            >
              <span>{mobileListOpen ? 'Collapse route list' : 'Expand all 10 stops'}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#1A3C2B] transition-transform duration-200 ${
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
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="atlas-drawer-heading"
          className="fixed inset-0 z-50 bg-[#121D16]/75 flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg max-h-[84svh] bg-[#FCFBF7] border border-[#C4D0C0] rounded-t-2xl sm:rounded-2xl shadow-xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#EEF2EC] border-b border-[#D3DDD0]">
              <div>
                <p className="text-xs font-medium text-[#2E4A36]">Route Navigation</p>
                <h3
                  id="atlas-drawer-heading"
                  className="text-lg font-display font-semibold text-[#1D231F]"
                >
                  10 Coorg Destinations
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close destination navigation"
                className="w-11 h-11 rounded-lg bg-[#FCFBF7] border border-[#C4D0C0] text-[#1D231F] hover:text-[#1A3C2B] flex items-center justify-center cursor-pointer"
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
                        ? 'bg-[#1A3C2B] border-[#1A3C2B] text-[#FAF8F3]'
                        : 'bg-[#FCFBF7] border-[#DCE4D9] hover:border-[#1A3C2B] text-[#1D231F]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                          isCurrent ? 'text-[#C7D6C4]' : 'text-[#1A3C2B]'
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
                            isCurrent ? 'text-[#D6E2D3]' : 'text-[#5A655D]'
                          }`}
                        >
                          {stop.regionLabel} · {stop.distanceTag}
                        </span>
                        {stop.timingFee && (
                          <span
                            className={`block text-[11px] font-medium tabular-nums mt-0.5 ${
                              isCurrent ? 'text-[#C7D6C4]' : 'text-[#2E4A36]'
                            }`}
                          >
                            {stop.timingFee}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${
                        isCurrent ? 'text-[#C7D6C4]' : 'text-[#1A3C2B]'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div className="px-4 py-3 bg-[#EEF2EC] border-t border-[#D3DDD0]">
              <a
                href="#complete-coorg-travel-guide"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('complete-coorg-travel-guide');
                }}
                className="min-h-[44px] w-full px-4 py-2 rounded-lg border border-[#C4D0C0] bg-[#FCFBF7] hover:border-[#1A3C2B] text-xs font-medium text-[#1A3C2B] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Jump to Complete Travel Guide</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});

export default CoorgJourneyMap;
