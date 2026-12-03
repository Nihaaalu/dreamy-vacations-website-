import { memo, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin, Phone, Maximize2, Image as ImageIcon } from 'lucide-react';
import CoorgDioramaArt from './CoorgDioramaArt';
import type { BlogPost } from '../types';
import { useIsMobile, useSceneViewport } from './useViewportPerf';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';

export interface FinaleGalleryPhoto {
  src: string;
  mobileWebp?: string;
  alt: string;
  caption: string;
  label: string;
}

export const DREAMY_FINALE_PHOTOS: FinaleGalleryPhoto[] = [
  {
    src: '/images/rooms/df1/df1.jpeg',
    mobileWebp: '/images/blog-scenes/finale-df1-480.webp',
    alt: 'Spacious family accommodation room at Dreamy Vacations near Kushalnagar in Coorg',
    caption: 'Spacious family accommodation at Dreamy Vacations in Chikkathur Village near Kushalnagar.',
    label: 'Dreamy Vacations · Family Room',
  },
  {
    src: '/images/gallery/unnamed (1).webp',
    mobileWebp: '/images/blog-scenes/finale-pool-480.webp',
    alt: 'Dreamy Vacations resort property and swimming pool surroundings in Eastern Coorg',
    caption: 'Peaceful village grounds and poolside space for families and groups in Eastern Coorg.',
    label: 'Dreamy Vacations · Property & Pool',
  },
  {
    src: '/images/gallery/unnamed (3).webp',
    mobileWebp: '/images/blog-scenes/finale-courtyard-480.webp',
    alt: 'Outdoor leisure courtyard and green setting at Dreamy Vacations near Kushalnagar',
    caption: 'Relaxed open-air setting in Chikkathur Village, minutes from Kushalnagar’s major sights.',
    label: 'Dreamy Vacations · Courtyard',
  },
];

interface DreamyBaseFinaleProps {
  stayRecommendation?: BlogPost['stayRecommendation'];
  onOpenPhoto: (src: string) => void;
  /** Flagship placement directly after Scene 10 with Book Your Stay primary CTA */
  flagshipRecommendation?: boolean;
}

/**
 * Dreamy Vacations accommodation showcase combining a full-bleed painted
 * Kushalnagar resort scene with verified real property photographs, honest
 * Eastern Coorg context, room category links, and direct booking / enquiry CTA.
 */
const FlagshipDreamyBase = memo(function FlagshipDreamyBase({
  onOpenPhoto,
}: Pick<DreamyBaseFinaleProps, 'onOpenPhoto'>) {
  const { pathname } = useLocation();
  const whatsappEnquiryUrl = getWhatsAppEnquiryUrl(pathname);

  const heading = 'Where to Stay in Coorg? Discover Dreamy Vacations, Kushalnagar';
  const description =
    'Choosing one comfortable base makes a multi-day Coorg itinerary far smoother than changing hotels mid-trip. Set in quiet Chikkathur Village near Kushalnagar, Dreamy Vacations places families, couples, and travel groups minutes away from Eastern Coorg’s headline stops—Namdroling Monastery (Golden Temple), Cauvery Nisargadhama, Dubare Elephant Camp, Harangi Dam, and Chiklihole Reservoir—while keeping Madikeri’s waterfalls and viewpoints an easy ~30 km day drive west along NH 275.';

  return (
    <section
      id="dreamy-vacations-accommodation"
      aria-labelledby="dreamy-base-finale-heading"
      className="scroll-mt-20 w-full bg-[#F7F5EE] py-10 sm:py-14 border-t border-[#D3DDD0]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="rounded-2xl border border-[#C8D4C5] bg-[#FCFBF7] overflow-hidden">
          {/* Calm Forest-Green Resort Header (No AI Illustration) */}
          <div className="bg-[#1A3C2B] px-6 py-8 sm:px-10 sm:py-10 space-y-2.5">
            <p className="text-xs font-medium tracking-[0.06em] text-[#C7D6C4]">
              Dreamy Vacations · Kushalnagar, Coorg
            </p>
            <h2
              id="dreamy-base-finale-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-[#FAF8F3] tracking-tight leading-[1.14]"
              style={{ textWrap: 'balance' }}
            >
              {heading}
            </h2>
          </div>

          <div className="p-6 sm:p-10 space-y-7">
            <p className="text-base sm:text-[17px] text-[#353E38] leading-[1.8] max-w-[68ch]">
              {description}
            </p>

            {/* Genuine Dreamy Vacations Resort Photographs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {DREAMY_FINALE_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => onOpenPhoto(photo.src)}
                  aria-label={`View full photograph: ${photo.label}`}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#D3DDD0] bg-[#E8EEE6] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3C2B]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#122219]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#FAF8F3] leading-snug">
                      {photo.label}
                    </span>
                    <Maximize2
                      className="w-3.5 h-3.5 text-[#D3E0D0] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Property Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-y border-[#DCE4D9] py-5 text-sm text-[#353E38]">
              <div className="space-y-1">
                <span className="text-xs font-medium text-[#2E4A36] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Location</span>
                </span>
                <p className="leading-relaxed text-[#1D231F]">
                  Chikkathur Village, near Kushalnagar, Kudumangalore, Kodagu
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-medium text-[#2E4A36] block">
                  Stay Options &amp; On-Site Facilities
                </span>
                <p className="leading-relaxed text-[#1D231F]">
                  Rooms for couples, multi-bed family rooms, group stays, swimming pool, rain
                  dance, indoor games, Wi-Fi &amp; parking.
                </p>
              </div>

              <div className="space-y-1 tabular-nums">
                <span className="text-xs font-medium text-[#2E4A36] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Direct Reservations</span>
                </span>
                <p>
                  <a
                    href="tel:+919902960484"
                    className="font-semibold text-[#1D231F] hover:text-[#1A3C2B] underline underline-offset-4"
                  >
                    +91 99029 60484
                  </a>
                </p>
                <p className="text-xs text-[#5A655D]">Check-in 12:00 PM · Check-out 11:00 AM</p>
              </div>
            </div>

            {/* Direct Booking & Room Category Links */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-lg bg-[#1A3C2B] hover:bg-[#132E21] text-[#FAF8F3] text-sm font-medium transition-colors"
                id="btn-finale-book-stay"
              >
                <span>Book Your Stay</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href={whatsappEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg border border-[#1A3C2B]/35 bg-[#EEF2EC] hover:bg-[#E2EAE0] text-[#1A3C2B] text-sm font-medium transition-colors"
                id="btn-finale-enquire"
              >
                <span>Enquire on WhatsApp</span>
              </a>

              <Link
                to="/rooms"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#C8D4C5] bg-[#F7F5EE] hover:border-[#1A3C2B] text-xs sm:text-sm font-medium text-[#1D231F] hover:text-[#1A3C2B] transition-colors"
              >
                <span>Explore All Rooms</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>

              <Link
                to="/rooms/families"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#C8D4C5] bg-[#F7F5EE] hover:border-[#1A3C2B] text-xs sm:text-sm font-medium text-[#1D231F] hover:text-[#1A3C2B] transition-colors"
              >
                <span>Rooms for Families</span>
              </Link>

              <Link
                to="/rooms/couples"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#C8D4C5] bg-[#F7F5EE] hover:border-[#1A3C2B] text-xs sm:text-sm font-medium text-[#1D231F] hover:text-[#1A3C2B] transition-colors"
              >
                <span>Rooms for Couples</span>
              </Link>

              <Link
                to="/rooms/group-booking"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#C8D4C5] bg-[#F7F5EE] hover:border-[#1A3C2B] text-xs sm:text-sm font-medium text-[#1D231F] hover:text-[#1A3C2B] transition-colors"
              >
                <span>Group Booking</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#D3DDD0] hover:border-[#1A3C2B] text-xs sm:text-sm font-medium text-[#353E38] hover:text-[#1A3C2B] transition-colors"
              >
                <span>Contact &amp; Directions</span>
              </Link>

              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#D3DDD0] hover:border-[#1A3C2B] text-xs sm:text-sm font-medium text-[#353E38] hover:text-[#1A3C2B] transition-colors"
              >
                <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Property Gallery</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

const StandardDreamyBase = memo(function StandardDreamyBase({
  stayRecommendation,
  onOpenPhoto,
}: Pick<DreamyBaseFinaleProps, 'stayRecommendation' | 'onOpenPhoto'>) {
  const { pathname } = useLocation();
  const whatsappEnquiryUrl = getWhatsAppEnquiryUrl(pathname);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const stageRef = useRef<HTMLDivElement>(null);
  const { isActive, shouldLoad } = useSceneViewport(stageRef, false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const backY = useTransform(scrollYProgress, [0, 1], [-14, 16]);
  const frontY = useTransform(scrollYProgress, [0, 1], [10, -16]);
  const zoomScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);
  const foliageSpread = useTransform(scrollYProgress, [0.1, 0.75], [0, 52]);

  const useDesktopScroll = !isMobile && !prefersReducedMotion;
  const flagshipRecommendation = false;

  const heading = stayRecommendation?.heading || 'Stay at Dreamy Vacations in Kushalnagar';

  const description =
    stayRecommendation?.text ||
    'Set in quiet Chikkathur Village near Kushalnagar, Dreamy Vacations offers a practical Eastern Coorg base—just a short drive from Namdroling Monastery (Golden Temple), Cauvery Nisargadhama, Dubare Elephant Camp, Harangi Dam, and Chiklihole Reservoir, with a straightforward route west along NH 275 when you head out to explore Madikeri.';

  return (
    <section
      id="dreamy-vacations-accommodation"
      aria-labelledby="dreamy-base-finale-heading"
      className="scroll-mt-20 w-full bg-[#f6f0e4]"
    >
      {/* Full-Bleed Painted Dreamy Vacations Arrival Scene */}
      <div
        ref={stageRef}
        className="relative min-h-[52svh] sm:min-h-[68svh] w-full overflow-hidden flex flex-col justify-start"
      >
        <CoorgDioramaArt
          scene="dreamy-base"
          backY={useDesktopScroll ? backY : undefined}
          frontY={useDesktopScroll ? frontY : undefined}
          zoomScale={useDesktopScroll ? zoomScale : undefined}
          foliageSpread={useDesktopScroll ? foliageSpread : undefined}
          atmosphereProgress={useDesktopScroll ? scrollYProgress : undefined}
          isActive={isActive}
          shouldLoad={shouldLoad}
          isMobile={isMobile}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[7] pointer-events-none"
          style={{
            background: isMobile
              ? 'linear-gradient(180deg, rgba(250,244,232,0.94) 0%, rgba(250,244,232,0.72) 48%, rgba(250,244,232,0) 82%)'
              : 'radial-gradient(ellipse 68% 40% at 50% 24%, rgba(251,246,234,0.84) 0%, rgba(251,246,234,0.4) 54%, rgba(251,246,234,0) 86%)',
          }}
        />

        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-20 z-[8] pointer-events-none"
          style={{
            background: flagshipRecommendation
              ? 'linear-gradient(180deg, rgba(16,28,20,0.28) 0%, rgba(16,28,20,0) 100%)'
              : 'linear-gradient(180deg, rgba(246,240,228,0.85) 0%, rgba(246,240,228,0) 100%)',
          }}
        />

        <div className="relative z-20 px-4 sm:px-10 pt-14 sm:pt-20 text-center max-w-3xl mx-auto space-y-2">
          <span className="text-[11px] font-sub font-semibold tracking-[0.18em] sm:tracking-[0.24em] uppercase text-[#153d27] sm:text-[#1c452f] block">
            Dreamy Vacations · Kushalnagar, Coorg
          </span>
          <h2
            id="dreamy-base-finale-heading"
            className="text-[clamp(1.375rem,5.2vw,1.875rem)] sm:text-5xl font-display font-bold text-[#140d07] sm:text-[#1e140c] leading-[1.1]"
            style={{
              textWrap: 'balance',
              textShadow: isMobile ? undefined : '0 1px 18px rgba(251, 246, 234, 0.94)',
            }}
          >
            {heading}
          </h2>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-24 z-[8] pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgba(246,240,228,1) 0%, rgba(246,240,228,0.65) 58%, rgba(246,240,228,0) 100%)',
          }}
        />
      </div>

      {/* Property Overview + Real Verified Photography */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 -mt-5 sm:-mt-6 relative z-20">
        <div className="rounded-2xl sm:rounded-[26px] border border-[#cdbda2] bg-[#fbf8f1] p-4 sm:p-8 lg:p-10 shadow-[0_8px_24px_rgba(35,24,16,0.06)] sm:shadow-[0_14px_40px_rgba(35,24,16,0.08)] space-y-5 sm:space-y-7">
          <p className="text-base sm:text-[17px] text-[#443326] font-normal leading-[1.8] max-w-[68ch]">
            {description}
          </p>

          {/* Verified Real Property Photography Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {DREAMY_FINALE_PHOTOS.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => onOpenPhoto(photo.src)}
                aria-label={`View full photograph: ${photo.label}`}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#d6c7ae] bg-[#efe5d4] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4a33]"
              >
                <picture className="block w-full h-full">
                  {photo.mobileWebp && (
                    <source
                      media="(max-width: 767px)"
                      type="image/webp"
                      srcSet={photo.mobileWebp}
                    />
                  )}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover sm:group-hover:scale-105 transition-transform duration-500"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a130d]/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-sans font-medium text-[#fbf7ee] leading-snug">
                    {photo.label}
                  </span>
                  <Maximize2
                    className="w-3.5 h-3.5 text-[#f0d8a8] shrink-0 opacity-85 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Accommodation Categories & Property Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-[#dfd2bc] py-5 text-sm text-[#473427]">
            <div className="space-y-1">
              <span className="text-[11px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Location</span>
              </span>
              <p className="leading-relaxed">
                Chikkathur Village, near Kushalnagar, Kudumangalore, Kodagu
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33] block">
                Stay Options &amp; On-Site Facilities
              </span>
              <p className="leading-relaxed">
                Rooms for couples, multi-bed family rooms, group stays, swimming pool, rain dance, indoor games, Wi-Fi &amp; parking.
              </p>
            </div>

            <div className="space-y-1 tabular-nums">
              <span className="text-[11px] font-sub font-semibold uppercase tracking-[0.16em] text-[#1f4a33] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Direct Reservations</span>
              </span>
              <p>
                <a
                  href="tel:+919902960484"
                  className="font-semibold text-[#231810] hover:text-[#1f4a33] underline underline-offset-4"
                >
                  +91 99029 60484
                </a>
              </p>
              <p className="text-xs text-[#6c5541]">Check-in 12:00 PM · Check-out 11:00 AM</p>
            </div>
          </div>

          {/* Room Categories, Gallery & Direct Booking / Enquiry Actions */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            {flagshipRecommendation ? (
              <>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] px-6 sm:px-7 py-3 rounded-lg bg-[#1f4a33] hover:bg-[#173927] text-[#fbf8f1] text-xs sm:text-sm font-sub font-semibold tracking-[0.14em] uppercase transition-colors shadow-sm"
                  id="btn-finale-book-stay"
                >
                  <span>Book Your Stay</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-lg border border-[#1f4a33]/35 bg-[#eef4ef] hover:bg-[#e2ece4] text-[#173927] text-xs sm:text-sm font-sub font-semibold tracking-[0.12em] uppercase transition-colors"
                  id="btn-finale-enquire"
                >
                  <span>Enquire on WhatsApp</span>
                </a>
              </>
            ) : (
              <a
                href={whatsappEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 sm:px-6 py-3 rounded-lg bg-[#1f4a33] hover:bg-[#173927] text-[#fbf8f1] text-xs sm:text-sm font-sub font-semibold tracking-[0.14em] uppercase transition-colors shadow-sm"
                id="btn-finale-enquire"
              >
                <span>Enquire About Availability</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}

            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#c7b497] bg-[#f4ecdc] hover:border-[#1f4a33] text-xs sm:text-sm font-medium text-[#2c2017] hover:text-[#1f4a33] transition-colors"
            >
              <span>Explore All Rooms</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              to="/rooms/families"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#c7b497] bg-[#f4ecdc] hover:border-[#1f4a33] text-xs sm:text-sm font-medium text-[#2c2017] hover:text-[#1f4a33] transition-colors"
            >
              <span>Rooms for Families</span>
            </Link>

            <Link
              to="/rooms/couples"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#c7b497] bg-[#f4ecdc] hover:border-[#1f4a33] text-xs sm:text-sm font-medium text-[#2c2017] hover:text-[#1f4a33] transition-colors"
            >
              <span>Rooms for Couples</span>
            </Link>

            <Link
              to="/rooms/group-booking"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#c7b497] bg-[#f4ecdc] hover:border-[#1f4a33] text-xs sm:text-sm font-medium text-[#2c2017] hover:text-[#1f4a33] transition-colors"
            >
              <span>Group Booking</span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#d9cab2] hover:border-[#1f4a33] text-xs sm:text-sm font-medium text-[#4f3b2b] hover:text-[#1f4a33] transition-colors"
            >
              <span>Contact &amp; Directions</span>
            </Link>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#d9cab2] hover:border-[#1f4a33] text-xs sm:text-sm font-medium text-[#4f3b2b] hover:text-[#1f4a33] transition-colors"
            >
              <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Property Gallery</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});

const DreamyBaseFinale = memo(function DreamyBaseFinale({
  stayRecommendation,
  onOpenPhoto,
  flagshipRecommendation = false,
}: DreamyBaseFinaleProps) {
  if (flagshipRecommendation) {
    return <FlagshipDreamyBase onOpenPhoto={onOpenPhoto} />;
  }
  return (
    <StandardDreamyBase
      stayRecommendation={stayRecommendation}
      onOpenPhoto={onOpenPhoto}
    />
  );
});

export default DreamyBaseFinale;
