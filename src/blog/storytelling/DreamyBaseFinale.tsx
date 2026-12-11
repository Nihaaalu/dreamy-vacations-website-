import { memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Maximize2, Image as ImageIcon, Compass, Globe } from 'lucide-react';
import type { BlogPost } from '../types';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import { renderInlineLinksReact } from '../inlineLinks';
import { getResponsiveImageSpec } from '../../lib/responsiveImages';

export interface FinaleGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  label: string;
}

export const DREAMY_FINALE_PHOTOS: FinaleGalleryPhoto[] = [
  {
    src: '/images/rooms/df1/df1.jpeg',
    alt: 'Guest room interior with dark wood bed, crisp white linens with burgundy runner, wooden wardrobe, vanity mirror, and recessed wood ceiling at Dreamy Vacations near Kushalnagar',
    caption: 'Spacious family accommodation at Dreamy Vacations in Chikkathur Village near Kushalnagar.',
    label: 'Dreamy Vacations · Family Room',
  },
  {
    src: '/images/Act/swim.jpeg',
    alt: 'Illuminated outdoor swimming pool with cascading waterfall spout, patterned stone deck, tropical palms, and covered red-roofed pavilion at Dreamy Vacations in Kushalnagar',
    caption: 'Outdoor swimming pool with cascading water spout and illuminated deck in Eastern Coorg.',
    label: 'Dreamy Vacations · Swimming Pool',
  },
  {
    src: '/images/gallery/unnamed%20(1).webp',
    alt: 'Blue cottage entrance veranda with two wooden chairs, round side table, and blooming pink bougainvillea at Dreamy Vacations near Kushalnagar',
    caption: 'Private cottage veranda with wooden seating in quiet Chikkathur Village, minutes from Kushalnagar’s major sights.',
    label: 'Dreamy Vacations · Cottage Porch',
  },
];

const KUSHALNAGAR_ATTRACTION_DISTANCES = [
  { name: 'Cauvery Nisargadhama', distance: '~4 km' },
  { name: 'Golden Temple (Bylakuppe)', distance: '~6 km' },
  { name: 'Harangi Dam & Tree Park', distance: '~9 km' },
  { name: 'Dubare Elephant Camp', distance: '~14 km' },
  { name: 'Chiklihole Reservoir', distance: '~15 km' },
  { name: 'Madikeri Town', distance: '~31 km' },
];

interface DreamyBaseFinaleProps {
  stayRecommendation?: BlogPost['stayRecommendation'];
  onOpenPhoto: (src: string) => void;
  /** Flagship placement with dedicated Coorg accommodation heading and Book Your Stay primary CTA */
  flagshipRecommendation?: boolean;
}

/**
 * Unified Dreamy Vacations accommodation & conversion card used across all blog articles.
 * - Uses genuine Dreamy Vacations resort photographs from /public/images/rooms, /public/images/Act, and /public/images/gallery.
 * - Styled in Dreamy Vacations' signature black (#111111), warm beige (#e2d7c5), and brown (#6b5b4b) brand identity.
 */
const DreamyBaseFinale = memo(function DreamyBaseFinale({
  stayRecommendation,
  onOpenPhoto,
  flagshipRecommendation = false,
}: DreamyBaseFinaleProps) {
  const { pathname } = useLocation();
  const whatsappEnquiryUrl = getWhatsAppEnquiryUrl(pathname);

  const heading = flagshipRecommendation
    ? 'Where to Stay in Coorg? Discover Dreamy Vacations, Kushalnagar'
    : stayRecommendation?.heading || 'Stay at Dreamy Vacations in Kushalnagar';

  const description = flagshipRecommendation
    ? 'Choosing one comfortable base makes a multi-day Coorg itinerary far smoother than changing hotels mid-trip. Located along Harangi Reservoir Road in quiet Chikkathur Village near Kushalnagar, Dreamy Vacations places families, couples, and travel groups minutes from Eastern Coorg’s headline stops while keeping Madikeri’s waterfalls and viewpoints an easy ~31 km day drive west along NH 275.'
    : stayRecommendation?.text ||
      'Located along Harangi Reservoir Road in quiet Chikkathur Village near Kushalnagar, Dreamy Vacations offers a practical Eastern Coorg base—minutes from Namdroling Monastery (Golden Temple), Cauvery Nisargadhama, Dubare Elephant Camp, Harangi Dam, and Chiklihole Reservoir, with a straightforward route west along NH 275 toward Madikeri.';

  return (
    <section
      id="dreamy-vacations-accommodation"
      aria-labelledby="dreamy-base-finale-heading"
      className="scroll-mt-20 w-full bg-[#F7F5EE] py-8 sm:py-12 md:py-14 border-t border-[#ddd3c2]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="rounded-2xl border border-[#cfc2ac] bg-[#FCFBF7] overflow-hidden shadow-sm">
          {/* Dreamy Vacations Brand Header (Black, Warm Beige & Brown) */}
          <div className="bg-[#111111] border-b-2 border-[#6b5b4b] px-5 py-7 sm:px-10 sm:py-9 space-y-2.5">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#e2d7c5]">
              Dreamy Vacations · Kushalnagar, Coorg
            </p>
            <h2
              id="dreamy-base-finale-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-[#FAF8F3] tracking-tight leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {heading}
            </h2>
          </div>

          <div className="p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-7">
            <p className="text-[15.5px] sm:text-[17px] text-[#2B2622] leading-[1.78] max-w-[68ch]">
              {renderInlineLinksReact(description)}
            </p>

            {/* Genuine Dreamy Vacations Resort Photographs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {DREAMY_FINALE_PHOTOS.map((photo) => {
                const spec = getResponsiveImageSpec(photo.src, {
                  sizes: '(max-width: 639px) 92vw, 320px',
                  minWidth: 480,
                  maxWidth: 640,
                  fallbackWidth: 640,
                  fallbackHeight: 480,
                });
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => onOpenPhoto(photo.src)}
                    aria-label={`View full photograph: ${photo.label}`}
                    className="group relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden border border-[#d6cab6] bg-[#ece4d7] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6b5b4b]"
                  >
                    <picture className="block w-full h-full">
                      {spec.webpSrcSet && (
                        <source type="image/webp" srcSet={spec.webpSrcSet} sizes={spec.sizes} />
                      )}
                      <img
                        src={spec.fallbackSrc}
                        alt={photo.alt}
                        width={spec.width}
                        height={spec.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/82 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#FAF8F3] leading-snug">
                        {photo.label}
                      </span>
                      <Maximize2
                        className="w-3.5 h-3.5 text-[#e2d7c5] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Official Address, Room Options & Direct Contact */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 border-y border-[#e2d7c5] py-5 text-sm text-[#2B2622]">
              <div className="space-y-1">
                <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#6b5b4b] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Official Address</span>
                </span>
                <p className="leading-relaxed text-[#111111]">
                  Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#6b5b4b] block">
                  Rooms &amp; Facilities
                </span>
                <p className="leading-relaxed text-[#111111]">
                  Couple rooms, multi-bed family rooms (4–6 adults), group stays, swimming pool, rain
                  dance, indoor games, Wi-Fi &amp; gated parking.
                </p>
              </div>

              <div className="space-y-1 tabular-nums">
                <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#6b5b4b] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Phone &amp; WhatsApp</span>
                </span>
                <p>
                  <a
                    href="tel:+919902960484"
                    className="font-semibold text-[#111111] hover:text-[#6b5b4b] underline underline-offset-4"
                  >
                    +91 99029 60484
                  </a>
                </p>
                <p className="text-xs text-[#5d5044]">Check-in 12:00 PM · Check-out 11:00 AM</p>
              </div>
            </div>

            {/* Relevant Attraction Distances */}
            <div className="rounded-xl bg-[#F7F5EE] border border-[#e2d7c5] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xs font-semibold tracking-[0.08em] uppercase text-[#6b5b4b]">
                  Approximate Attraction Distances From Kushalnagar
                </h3>
                <span className="text-[11px] text-[#5d5044]">
                  Road estimates; travel time varies with traffic &amp; weather.
                </span>
              </div>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-2 text-xs sm:text-[13px]">
                {KUSHALNAGAR_ATTRACTION_DISTANCES.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2 border-b border-[#e2d7c5]/80 pb-1.5"
                  >
                    <dt className="text-[#2B2622]">{item.name}</dt>
                    <dd className="font-semibold text-[#111111] tabular-nums shrink-0">
                      {item.distance}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Booking, WhatsApp & Room Category Links */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-lg bg-[#111111] hover:bg-[#2a221c] text-[#e2d7c5] text-sm font-medium transition-colors"
                id={flagshipRecommendation ? 'btn-finale-book-stay' : 'btn-finale-booking-enquiry'}
              >
                <span>{flagshipRecommendation ? 'Book Your Stay' : 'Enquire About Availability'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href={whatsappEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg border border-[#6b5b4b]/45 bg-[#e2d7c5] hover:bg-[#d6c8b1] text-[#111111] text-sm font-semibold transition-colors"
                id="btn-finale-enquire"
              >
                <span>WhatsApp Enquiry</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <Link
                to="/"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] bg-[#F7F5EE] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#111111] hover:text-[#6b5b4b] transition-colors"
              >
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Visit Website</span>
              </Link>

              <Link
                to="/rooms"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] bg-[#F7F5EE] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#111111] hover:text-[#6b5b4b] transition-colors"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>

              <Link
                to="/rooms/families"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] bg-[#F7F5EE] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#111111] hover:text-[#6b5b4b] transition-colors"
              >
                <span>Family Rooms</span>
              </Link>

              <Link
                to="/rooms/couples"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] bg-[#F7F5EE] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#111111] hover:text-[#6b5b4b] transition-colors"
              >
                <span>Couple Rooms</span>
              </Link>

              <Link
                to="/rooms/group-booking"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] bg-[#F7F5EE] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#111111] hover:text-[#6b5b4b] transition-colors"
              >
                <span>Group Booking</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] bg-[#F7F5EE] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#111111] hover:text-[#6b5b4b] transition-colors"
              >
                <span>Contact &amp; Directions</span>
              </Link>

              <Link
                to="/trip-planner"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#3b332c] hover:text-[#111111] transition-colors"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Trip Planner</span>
              </Link>

              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#d6cab6] hover:border-[#6b5b4b] text-xs sm:text-sm font-medium text-[#3b332c] hover:text-[#111111] transition-colors"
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

export default DreamyBaseFinale;
