import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarClock,
  Car,
  ChevronDown,
  Clock,
  ExternalLink,
  Hourglass,
  MapPin,
  Maximize2,
  Navigation,
  ParkingSquare,
  Ticket,
} from 'lucide-react';
import type { BlogAttraction } from '../types';
import { getResponsiveImageSpec } from '../../lib/responsiveImages';

export interface GuideDestinationEntry {
  attraction: BlogAttraction;
  regionLabel: string;
}

interface CoorgDestinationShowcaseProps {
  intro?: string[];
  destinations: GuideDestinationEntry[];
  sources?: { label: string; url: string }[];
  onOpenPhoto: (src: string) => void;
}

function getOpeningHoursLines(details: BlogAttraction['details']): string[] {
  if (details.visitingHours) {
    return details.specialAttraction
      ? [details.visitingHours, `${details.specialAttraction.label}: ${details.specialAttraction.time}`]
      : [details.visitingHours];
  }
  if (details.sessions && details.sessions.length > 0) {
    return details.sessions.map((s) => `${s.label.replace(/\s*session/i, '')}: ${s.time}`);
  }
  return ['Confirm locally before visiting'];
}

function getEntryFeeLines(details: BlogAttraction['details']): string[] {
  if (details.entryFee) return [details.entryFee];
  if (details.entryFees && details.entryFees.length > 0) {
    return details.entryFees.map((f) => `${f.label}: ${f.value}`);
  }
  return ['Confirm locally on-site'];
}

function getDirectionsUrl(attraction: BlogAttraction): string {
  const query =
    attraction.details.mapsQuery ||
    `${attraction.name}, ${attraction.details.location}, Coorg, Karnataka`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

/**
 * Clean photographic showcase of the 10 Coorg destinations.
 * - Renders the editorial introduction followed immediately by a compact,
 *   responsive 5-column comparison table (Attraction, Region, Distance from
 *   Kushalnagar, Visit Duration, Entry Fee).
 * - Displays complete visitor details (hours, fees, distance, duration,
 *   parking/accessibility, transport, seasonal restrictions) on all 10 cards.
 */
const CoorgDestinationShowcase = memo(function CoorgDestinationShowcase({
  intro,
  destinations,
  sources,
  onOpenPhoto,
}: CoorgDestinationShowcaseProps) {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full bg-[#F7F5EE] py-7 sm:py-10 md:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">
        {/* Introduction + Compact 5-Column Comparison Table Directly Below Intro */}
        <section aria-labelledby="coorg-places-comparison-heading" className="space-y-6 sm:space-y-8">
          {intro && intro.length > 0 && (
            <div className="max-w-[74ch] space-y-4 text-[15.5px] sm:text-[17px] text-[#353E38] leading-[1.78]">
              {intro.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          )}

          <div id="coorg-places-comparison-table" className="scroll-mt-24 space-y-3 sm:space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2E4A36]">
                At-a-Glance Directory
              </p>
              <h2
                id="coorg-places-comparison-heading"
                className="text-2xl sm:text-3xl font-display font-semibold text-[#1D231F] tracking-tight leading-snug"
              >
                10 Best Places in Coorg: Quick Comparison Table
              </h2>
              <p className="text-xs sm:text-sm text-[#4A554E] max-w-3xl leading-relaxed">
                Scan region, approximate road distance from Kushalnagar, suggested visit duration, and approximate entry fees (all timings and fees can change seasonally—confirm locally before visiting).
              </p>
            </div>

            {/* Desktop Compact Table */}
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#D3DDD0] bg-[#FCFBF7]">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[#EEF2EC] border-b border-[#D3DDD0] text-[#1D231F]">
                    <th scope="col" className="py-3 px-4 font-semibold">
                      Attraction
                    </th>
                    <th scope="col" className="py-3 px-3.5 font-semibold">
                      Region
                    </th>
                    <th scope="col" className="py-3 px-3.5 font-semibold">
                      Approximate distance from Kushalnagar
                    </th>
                    <th scope="col" className="py-3 px-3.5 font-semibold">
                      Suggested visit duration
                    </th>
                    <th scope="col" className="py-3 px-3.5 font-semibold">
                      Entry fee (approx. — confirm locally)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3EAE1] text-[#353E38]">
                  {destinations.map(({ attraction, regionLabel }, idx) => (
                    <tr key={`row-${attraction.id}`} className="hover:bg-[#F4F7F2]/80 transition-colors">
                      <td className="py-3 px-4 font-medium text-[#1D231F]">
                        <a
                          href={`#${attraction.id}`}
                          className="text-[#1A3C2B] hover:underline underline-offset-4 inline-flex items-baseline gap-1.5"
                        >
                          <span className="font-mono text-xs text-[#5A655D] tabular-nums">
                            {String(attraction.number ?? idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{attraction.name}</span>
                        </a>
                      </td>
                      <td className="py-3 px-3.5 text-[#353E38]">
                        {attraction.details.region || regionLabel}
                      </td>
                      <td className="py-3 px-3.5 tabular-nums">{attraction.details.distance}</td>
                      <td className="py-3 px-3.5 tabular-nums">{attraction.details.duration}</td>
                      <td className="py-3 px-3.5 tabular-nums">
                        {attraction.details.tableEntryFee ||
                          attraction.details.entryFee ||
                          'Confirm locally on-site'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Responsive Compact Cards */}
            <div className="md:hidden space-y-2.5">
              {destinations.map(({ attraction, regionLabel }, idx) => (
                <div
                  key={`mob-row-${attraction.id}`}
                  className="rounded-xl border border-[#D3DDD0] bg-[#FCFBF7] p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-[#E3EAE1] pb-2">
                    <a
                      href={`#${attraction.id}`}
                      className="text-sm font-display font-semibold text-[#1A3C2B] leading-snug hover:underline"
                    >
                      <span className="font-mono text-xs text-[#5A655D] mr-1.5 tabular-nums">
                        {String(attraction.number ?? idx + 1).padStart(2, '0')}.
                      </span>
                      {attraction.name}
                    </a>
                    <span className="text-[11px] font-medium text-[#2E4A36] shrink-0 text-right">
                      {attraction.details.region || regionLabel}
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
                    <div>
                      <dt className="text-[11px] font-medium text-[#5A655D]">From Kushalnagar</dt>
                      <dd className="text-[#1D231F] tabular-nums leading-snug">
                        {attraction.details.distance}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium text-[#5A655D]">Suggested duration</dt>
                      <dd className="text-[#1D231F] tabular-nums leading-snug">
                        {attraction.details.duration}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[11px] font-medium text-[#5A655D]">
                        Entry fee (approx. — confirm locally)
                      </dt>
                      <dd className="text-[#1D231F] tabular-nums leading-snug">
                        {attraction.details.tableEntryFee ||
                          attraction.details.entryFee ||
                          'Confirm locally on-site'}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            {sources && sources.length > 0 && (
              <div className="rounded-xl bg-[#FCFBF7] border border-[#D3DDD0] px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                <span className="font-semibold text-[#2E4A36]">Reference Sources:</span>
                {sources.map((src) => (
                  <a
                    key={src.url + src.label}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1A3C2B] hover:underline underline-offset-4"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                ))}
                <span className="text-[#5A655D] text-[11.5px]">
                  (Timings and entry fees can change seasonally—confirm locally before visiting.)
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Top 10 Attractions Section */}
        <section aria-labelledby="coorg-visual-journey-heading" className="space-y-5 sm:space-y-8">
          <div className="space-y-1.5 sm:space-y-2 border-b border-[#D3DDD0] pb-4 sm:pb-5">
            <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#2E4A36]">
              East to West · 10 Essential Stops
            </p>
            <h2
              id="coorg-visual-journey-heading"
              className="text-2xl sm:text-3xl font-display font-semibold text-[#1D231F] tracking-tight leading-snug"
              style={{ textWrap: 'balance' }}
            >
              Top 10 Places to Visit in Coorg
            </h2>
            <p className="text-sm sm:text-base text-[#4A554E] max-w-2xl leading-relaxed">
              Arranged in practical geographical order—starting with Eastern Coorg around Kushalnagar (01–05) before heading west into Madikeri and the Brahmagiri highlands (06–10).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-7">
            {destinations.map(({ attraction, regionLabel }, idx) => {
              const numLabel = attraction.number
                ? String(attraction.number).padStart(2, '0')
                : String(idx + 1).padStart(2, '0');
              const openingHours = getOpeningHoursLines(attraction.details);
              const entryFees = getEntryFeeLines(attraction.details);
              const directionsUrl = getDirectionsUrl(attraction);
              const imgSpec = attraction.image?.src
                ? getResponsiveImageSpec(attraction.image.src, {
                    sizes: '(max-width: 767px) 94vw, 480px',
                    minWidth: 480,
                    maxWidth: 960,
                    fallbackWidth: 800,
                    fallbackHeight: 500,
                  })
                : undefined;
              const isDeepForestPlate = idx % 2 === 0;
              const isExpanded = Boolean(expandedCards[attraction.id]);

              return (
                <article
                  key={attraction.id}
                  id={attraction.id}
                  className="scroll-mt-20 md:scroll-mt-24 rounded-2xl border border-[#D3DDD0] bg-[#FCFBF7] overflow-hidden flex flex-col"
                >
                  {/* Top Media: Consistent 16:9 on mobile, 16:10 on desktop */}
                  {attraction.image?.src && imgSpec ? (
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(attraction.image!.src)}
                      aria-label={`View full photograph of ${attraction.name}`}
                      className="group relative block aspect-[16/9] md:aspect-[16/10] w-full bg-[#E8EEE6] border-b border-[#D8E2D6] overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1A3C2B]"
                    >
                      <picture className="block w-full h-full">
                        {imgSpec.webpSrcSet && (
                          <source
                            type="image/webp"
                            srcSet={imgSpec.webpSrcSet}
                            sizes={imgSpec.sizes}
                          />
                        )}
                        <img
                          src={imgSpec.fallbackSrc}
                          alt={attraction.image.alt}
                          width={imgSpec.width}
                          height={imgSpec.height}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${
                            attraction.image.src === '/images/places/omkar.png'
                              ? 'object-[50%_24%]'
                              : attraction.image.src === '/images/places/tala.png'
                                ? 'object-[50%_32%]'
                                : ''
                          }`}
                        />
                      </picture>
                      <span className="absolute bottom-2.5 right-2.5 md:bottom-3 md:right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#162B20]/85 text-[11px] font-medium text-[#FAF8F3] transition-colors group-hover:bg-[#1A3C2B]">
                        <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>View Photo</span>
                      </span>
                    </button>
                  ) : (
                    <div
                      className={`aspect-[16/9] md:aspect-[16/10] w-full border-b border-[#D8E2D6] p-4 sm:p-6 md:p-7 flex flex-col justify-between ${
                        isDeepForestPlate ? 'bg-[#1A3C2B]' : 'bg-[#2B4333]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs text-[#C7D6C4]">
                        <span className="font-mono font-semibold tabular-nums">Stop {numLabel}</span>
                        <span className="truncate ml-2">{regionLabel}</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-[#C7D6C4]">
                          {attraction.sceneSubtitle || attraction.details.location}
                        </p>
                        <p className="text-lg sm:text-xl md:text-2xl font-display font-medium text-[#FAF8F3] leading-snug">
                          {attraction.name}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col gap-3.5 md:gap-4">
                    {/* Destination Name + Concise Description + Expandable Story */}
                    <div className="space-y-1.5 md:space-y-2">
                      <p className="text-[11px] md:text-xs font-medium text-[#2E4A36]">
                        <span className="font-mono font-semibold tabular-nums">{numLabel}</span>
                        <span className="mx-1.5 text-[#9AA997]" aria-hidden="true">·</span>
                        <span>{attraction.details.region || attraction.sceneSubtitle || regionLabel}</span>
                      </p>

                      <h3 className="text-[20px] leading-[1.24] md:text-[22px] md:leading-snug font-display font-semibold text-[#1D231F]">
                        {attraction.name}
                      </h3>

                      <p className="text-[13.5px] leading-[1.58] md:text-[14.5px] md:leading-[1.68] text-[#353E38]">
                        {attraction.tagline}
                      </p>

                      {isExpanded && (
                        <div className="space-y-2 pt-1.5 text-[13.5px] leading-[1.62] md:text-[14px] md:leading-[1.68] text-[#353E38]">
                          <p>{attraction.summary}</p>
                          {attraction.tip && (
                            <p className="rounded-lg bg-[#EEF2EC]/80 border border-[#D8E2D6] px-3 py-2 text-xs sm:text-[13px] text-[#28342C]">
                              <strong className="text-[#1D231F]">Visitor tip:</strong> {attraction.tip}
                            </p>
                          )}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleExpanded(attraction.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 py-1 text-xs md:text-[13px] font-semibold text-[#1A3C2B] hover:text-[#122A1E] cursor-pointer focus:outline-none focus-visible:underline"
                      >
                        <span>{isExpanded ? 'Hide Overview & Tip' : 'Read Overview & Tip'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Complete Visitor Information Panel */}
                    <dl className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-x-3.5 gap-y-2.5 rounded-xl bg-[#EEF2EC]/75 border border-[#D8E2D6] p-3.5 text-[12px] md:text-[12.5px]">
                      <div className="space-y-0.5 min-w-0">
                        <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Opening Hours</span>
                        </dt>
                        <dd className="text-[#1D231F] leading-snug tabular-nums space-y-0.5">
                          {openingHours.map((line, i) => (
                            <span key={i} className="block">
                              {line}
                            </span>
                          ))}
                        </dd>
                      </div>

                      <div className="space-y-0.5 min-w-0">
                        <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                          <Ticket className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Entry Fee</span>
                        </dt>
                        <dd className="text-[#1D231F] leading-snug tabular-nums space-y-0.5">
                          {entryFees.map((line, i) => (
                            <span key={i} className="block">
                              {line}
                            </span>
                          ))}
                        </dd>
                      </div>

                      <div className="space-y-0.5 min-w-0">
                        <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                          <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Distance from Kushalnagar</span>
                        </dt>
                        <dd className="text-[#1D231F] leading-snug tabular-nums">
                          {attraction.details.distance}
                          {attraction.details.distanceMadikeri
                            ? ` (${attraction.details.distanceMadikeri})`
                            : ''}
                        </dd>
                      </div>

                      <div className="space-y-0.5 min-w-0">
                        <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                          <Hourglass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Recommended Duration</span>
                        </dt>
                        <dd className="text-[#1D231F] leading-snug tabular-nums">
                          {attraction.details.duration}
                        </dd>
                      </div>

                      {attraction.details.parkingAccessibility && (
                        <div className="sm:col-span-2 space-y-0.5 min-w-0 border-t border-[#D8E2D6] pt-2">
                          <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                            <ParkingSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Parking &amp; Accessibility</span>
                          </dt>
                          <dd className="text-[#353E38] leading-relaxed">
                            {attraction.details.parkingAccessibility}
                          </dd>
                        </div>
                      )}

                      {attraction.details.transportRequirements && (
                        <div className="sm:col-span-2 space-y-0.5 min-w-0 border-t border-[#D8E2D6] pt-2">
                          <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                            <Car className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Transport Requirements</span>
                          </dt>
                          <dd className="text-[#353E38] leading-relaxed">
                            {attraction.details.transportRequirements}
                          </dd>
                        </div>
                      )}

                      {attraction.details.seasonalRestrictions && (
                        <div className="sm:col-span-2 space-y-0.5 min-w-0 border-t border-[#D8E2D6] pt-2">
                          <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                            <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Seasonal Notes &amp; Restrictions</span>
                          </dt>
                          <dd className="text-[#353E38] leading-relaxed">
                            {attraction.details.seasonalRestrictions}
                          </dd>
                        </div>
                      )}

                      <div className="sm:col-span-2 space-y-0.5 min-w-0 border-t border-[#D8E2D6] pt-2">
                        <dt className="inline-flex items-center gap-1.5 font-semibold text-[#2E4A36]">
                          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Location</span>
                        </dt>
                        <dd className="text-[#353E38] leading-snug">{attraction.details.location}</dd>
                      </div>
                    </dl>

                    {/* Compact Action Row: Dedicated Detailed Guide Link + Directions */}
                    <div className="pt-2.5 border-t border-[#E3EAE1] flex flex-wrap items-center justify-between gap-2.5">
                      {attraction.guideLink ? (
                        <Link
                          to={attraction.guideLink.to}
                          className="min-h-[38px] md:min-h-[40px] inline-flex items-center gap-1.5 text-xs md:text-[13px] font-semibold text-[#1A3C2B] hover:text-[#122A1E] underline decoration-[#1A3C2B]/40 underline-offset-4 hover:decoration-[#1A3C2B] transition-colors"
                        >
                          <span>{attraction.guideLink.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </Link>
                      ) : (
                        <span />
                      )}
                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Get Google Maps directions to ${attraction.name}`}
                        className="min-h-[38px] md:min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C5D2C2] bg-[#EEF2EC] hover:bg-[#E2EAE0] text-xs font-medium text-[#1A3C2B] transition-colors whitespace-nowrap"
                      >
                        <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
});

export default CoorgDestinationShowcase;
