import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Clock, MapPin, Maximize2, Navigation, Ticket } from 'lucide-react';
import type { BlogAttraction } from '../types';

export interface GuideDestinationEntry {
  attraction: BlogAttraction;
  regionLabel: string;
}

interface CoorgDestinationShowcaseProps {
  destinations: GuideDestinationEntry[];
  onOpenPhoto: (src: string) => void;
}

function getPlacesWebpSrcSet(src: string): string | undefined {
  const match = src.match(/^(\/images\/places\/[^.]+)\.jpeg$/);
  return match ? `${match[1]}-480.webp 480w, ${match[1]}.webp 960w` : undefined;
}

function getOpeningHoursLines(details: BlogAttraction['details']): string[] | undefined {
  if (details.visitingHours) {
    return details.specialAttraction
      ? [details.visitingHours, `${details.specialAttraction.label}: ${details.specialAttraction.time}`]
      : [details.visitingHours];
  }
  if (details.sessions && details.sessions.length > 0) {
    return details.sessions.map((s) => `${s.label.replace(/\s*session/i, '')}: ${s.time}`);
  }
  return undefined;
}

function getEntryFeeLines(details: BlogAttraction['details']): string[] | undefined {
  if (details.entryFee) return [details.entryFee];
  if (details.entryFees && details.entryFees.length > 0) {
    return details.entryFees.map((f) => `${f.label}: ${f.value}`);
  }
  return undefined;
}

function getDirectionsUrl(attraction: BlogAttraction): string {
  const query =
    attraction.details.mapsQuery ||
    `${attraction.name}, ${attraction.details.location}, Coorg, Karnataka`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

/**
 * Clean photographic showcase of the 10 Coorg destinations.
 * - Uses genuine Coorg photographs from /public/images/places/ where available (01–08).
 * - Uses a calm, natural forest-green / deep-olive editorial surface for stops without
 *   a dedicated project photograph (09–10) rather than artificial illustrations.
 * - Each card expands one concise additional paragraph inline via Read More / Read Less
 *   without scrolling or navigating away.
 */
const CoorgDestinationShowcase = memo(function CoorgDestinationShowcase({
  destinations,
  onOpenPhoto,
}: CoorgDestinationShowcaseProps) {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      aria-labelledby="coorg-visual-journey-heading"
      className="w-full bg-[#F7F5EE] py-7 sm:py-10 md:py-14"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-5 sm:space-y-8">
        <div className="space-y-1.5 sm:space-y-2 border-b border-[#D3DDD0] pb-4 sm:pb-5">
          <p className="text-xs font-medium tracking-[0.06em] text-[#2E4A36]">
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
            Explore Coorg in geographical order—from Kushalnagar’s monasteries, river islands, and
            reservoirs to Madikeri’s waterfalls, viewpoints, and heritage shrines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-7">
          {destinations.map(({ attraction, regionLabel }, idx) => {
            const numLabel = attraction.number
              ? String(attraction.number).padStart(2, '0')
              : String(idx + 1).padStart(2, '0');
            const openingHours = getOpeningHoursLines(attraction.details);
            const entryFees = getEntryFeeLines(attraction.details);
            const directionsUrl = getDirectionsUrl(attraction);
            const webpSrcSet = attraction.image?.src
              ? getPlacesWebpSrcSet(attraction.image.src)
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
                {attraction.image?.src ? (
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(attraction.image!.src)}
                    aria-label={`View full photograph of ${attraction.name}`}
                    className="group relative block aspect-[16/9] md:aspect-[16/10] w-full bg-[#E8EEE6] border-b border-[#D8E2D6] overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1A3C2B]"
                  >
                    <picture className="block w-full h-full">
                      {webpSrcSet && (
                        <source
                          type="image/webp"
                          srcSet={webpSrcSet}
                          sizes="(max-width: 767px) 94vw, 480px"
                        />
                      )}
                      <img
                        src={attraction.image.src}
                        alt={attraction.image.alt}
                        width={800}
                        height={500}
                        loading={idx < 2 ? 'eager' : 'lazy'}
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

                <div className="p-3.5 sm:p-5 md:p-6 flex-1 flex flex-col gap-3 md:gap-4">
                  {/* Important Details: Directly below image on mobile (order-1), below description on desktop (md:order-2) */}
                  <dl className="order-1 md:order-2 md:mt-auto grid grid-cols-2 gap-x-3 gap-y-2 md:gap-x-4 md:gap-y-2.5 rounded-xl md:rounded-none bg-[#EEF2EC] md:bg-transparent border border-[#D8E2D6] md:border-0 md:border-t md:border-[#E3EAE1] px-3 py-2.5 md:px-0 md:py-0 md:pt-4 text-[11.5px] md:text-[13px]">
                    <div className="space-y-0.5 min-w-0">
                      <dt className="inline-flex items-center gap-1 md:gap-1.5 font-medium text-[#2E4A36]">
                        <MapPin className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" aria-hidden="true" />
                        <span>Location</span>
                      </dt>
                      <dd className="text-[#1D231F] leading-snug">{attraction.details.location}</dd>
                    </div>

                    <div className="space-y-0.5 min-w-0">
                      <dt className="inline-flex items-center gap-1 md:gap-1.5 font-medium text-[#2E4A36]">
                        <Navigation className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" aria-hidden="true" />
                        <span>Distance</span>
                      </dt>
                      <dd className="text-[#1D231F] leading-snug tabular-nums">
                        {attraction.details.distance}
                      </dd>
                    </div>

                    {openingHours && openingHours.length > 0 && (
                      <div className="space-y-0.5 min-w-0">
                        <dt className="inline-flex items-center gap-1 md:gap-1.5 font-medium text-[#2E4A36]">
                          <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" aria-hidden="true" />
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
                    )}

                    {entryFees && entryFees.length > 0 && (
                      <div className="space-y-0.5 min-w-0">
                        <dt className="inline-flex items-center gap-1 md:gap-1.5 font-medium text-[#2E4A36]">
                          <Ticket className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" aria-hidden="true" />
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
                    )}
                  </dl>

                  {/* Destination Name + Compact Description + Inline Read More / Read Less */}
                  <div className="order-2 md:order-1 space-y-1.5 md:space-y-2.5">
                    <p className="text-[11px] md:text-xs font-medium text-[#2E4A36]">
                      <span className="font-mono font-semibold tabular-nums">{numLabel}</span>
                      <span className="mx-1.5 text-[#9AA997]" aria-hidden="true">·</span>
                      <span>{attraction.sceneSubtitle || regionLabel}</span>
                    </p>

                    <h3 className="text-[19px] leading-[1.24] md:text-[22px] md:leading-snug font-display font-semibold text-[#1D231F]">
                      {attraction.name}
                    </h3>

                    <p
                      className={`text-[13.5px] leading-[1.52] md:text-[15px] md:leading-[1.68] text-[#353E38] ${
                        isExpanded ? '' : 'line-clamp-2 md:line-clamp-none'
                      }`}
                    >
                      {attraction.tagline}
                    </p>

                    {isExpanded && (
                      <p className="text-[13.5px] leading-[1.6] md:text-[14.5px] md:leading-[1.68] text-[#353E38] pt-1">
                        {attraction.summary}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleExpanded(attraction.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 py-1 text-xs md:text-[13px] font-semibold text-[#1A3C2B] hover:text-[#122A1E] cursor-pointer focus:outline-none focus-visible:underline"
                    >
                      <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Compact Action Row: Dedicated Detailed Guide Link + Directions */}
                  <div className="order-3 pt-2.5 md:pt-3 border-t border-[#E3EAE1] flex flex-wrap items-center justify-between gap-2.5">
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

        {/* 10-Destination Comparison Table: Distances, Suggested Duration, Timings & Entry Fees */}
        <div
          id="coorg-places-comparison-table"
          className="pt-4 sm:pt-6 space-y-3 sm:space-y-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.06em] text-[#2E4A36]">
              Quick Distance &amp; Duration Planner
            </p>
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-[#1D231F] tracking-tight leading-snug">
              Top 10 Coorg Attractions Compared: Distances, Visit Duration &amp; Timings
            </h3>
            <p className="text-xs sm:text-sm text-[#4A554E] max-w-3xl leading-relaxed">
              Compare approximate road distances from Kushalnagar and Madikeri alongside realistic visit durations and verified visiting windows.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D3DDD0] bg-[#FCFBF7]">
            <table className="w-full min-w-[680px] text-left border-collapse text-xs sm:text-[13.5px]">
              <thead>
                <tr className="bg-[#EEF2EC] border-b border-[#D3DDD0] text-[#1D231F]">
                  <th className="py-3 px-3.5 font-semibold">Destination</th>
                  <th className="py-3 px-3.5 font-semibold">From Kushalnagar</th>
                  <th className="py-3 px-3.5 font-semibold">From Madikeri</th>
                  <th className="py-3 px-3.5 font-semibold">Visit Duration</th>
                  <th className="py-3 px-3.5 font-semibold">Timings &amp; Entry Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EAE1] text-[#353E38]">
                {destinations.map(({ attraction }) => (
                  <tr key={`row-${attraction.id}`} className="hover:bg-[#F4F7F2]/80 transition-colors">
                    <td className="py-3 px-3.5 font-medium text-[#1D231F]">
                      {attraction.guideLink ? (
                        <Link
                          to={attraction.guideLink.to}
                          className="text-[#1A3C2B] hover:underline underline-offset-4"
                        >
                          {attraction.name}
                        </Link>
                      ) : (
                        attraction.name
                      )}
                    </td>
                    <td className="py-3 px-3.5 tabular-nums">{attraction.details.distance}</td>
                    <td className="py-3 px-3.5 tabular-nums">
                      {attraction.details.distanceMadikeri || '—'}
                    </td>
                    <td className="py-3 px-3.5">{attraction.details.duration}</td>
                    <td className="py-3 px-3.5 tabular-nums">
                      {attraction.details.quickTimingFee || 'Verify locally'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
});

export default CoorgDestinationShowcase;
