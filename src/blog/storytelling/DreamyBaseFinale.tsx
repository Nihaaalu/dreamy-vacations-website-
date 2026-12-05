import { memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Maximize2, Image as ImageIcon } from 'lucide-react';
import type { BlogPost } from '../types';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';

export interface FinaleGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  label: string;
}

export const DREAMY_FINALE_PHOTOS: FinaleGalleryPhoto[] = [
  {
    src: '/images/rooms/df1/df1.jpeg',
    alt: 'Spacious family accommodation room at Dreamy Vacations near Kushalnagar in Coorg',
    caption: 'Spacious family accommodation at Dreamy Vacations in Chikkathur Village near Kushalnagar.',
    label: 'Dreamy Vacations · Family Room',
  },
  {
    src: '/images/resort/dreamy-vacations-cottage-porch.webp',
    alt: 'Dreamy Vacations resort property and swimming pool surroundings in Eastern Coorg',
    caption: 'Peaceful village grounds and poolside space for families and groups in Eastern Coorg.',
    label: 'Dreamy Vacations · Property & Pool',
  },
  {
    src: '/images/resort/dreamy-vacations-evening-dining.webp',
    alt: 'Outdoor leisure courtyard and green setting at Dreamy Vacations near Kushalnagar',
    caption: 'Relaxed open-air setting in Chikkathur Village, minutes from Kushalnagar’s major sights.',
    label: 'Dreamy Vacations · Courtyard',
  },
];

interface DreamyBaseFinaleProps {
  stayRecommendation?: BlogPost['stayRecommendation'];
  onOpenPhoto: (src: string) => void;
  /** Flagship placement with dedicated Coorg accommodation heading and Book Your Stay primary CTA */
  flagshipRecommendation?: boolean;
}

/**
 * Unified Dreamy Vacations accommodation showcase used across all blog articles.
 * - Uses only genuine Dreamy Vacations resort photographs from /public/images/rooms and /public/images/gallery.
 * - Zero AI-generated illustrations, zero parallax listeners, lightweight mobile layout.
 * - Matches the Coorg natural green (#1A3C2B) and warm cream (#F7F5EE / #FCFBF7) editorial system.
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
    ? 'Choosing one comfortable base makes a multi-day Coorg itinerary far smoother than changing hotels mid-trip. Set in quiet Chikkathur Village near Kushalnagar, Dreamy Vacations places families, couples, and travel groups minutes away from Eastern Coorg’s headline stops—Namdroling Monastery (Golden Temple), Cauvery Nisargadhama, Dubare Elephant Camp, Harangi Dam, and Chiklihole Reservoir—while keeping Madikeri’s waterfalls and viewpoints an easy ~30 km day drive west along NH 275.'
    : stayRecommendation?.text ||
      'Set in quiet Chikkathur Village near Kushalnagar, Dreamy Vacations offers a practical Eastern Coorg base—just a short drive from Namdroling Monastery (Golden Temple), Cauvery Nisargadhama, Dubare Elephant Camp, Harangi Dam, and Chiklihole Reservoir, with a straightforward route west along NH 275 when you head out to explore Madikeri.';

  return (
    <section
      id="dreamy-vacations-accommodation"
      aria-labelledby="dreamy-base-finale-heading"
      className="scroll-mt-20 w-full bg-[#F7F5EE] py-8 sm:py-12 md:py-14 border-t border-[#D3DDD0]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="rounded-2xl border border-[#C8D4C5] bg-[#FCFBF7] overflow-hidden">
          {/* Calm Forest-Green Resort Header */}
          <div className="bg-[#1A3C2B] px-5 py-7 sm:px-10 sm:py-10 space-y-2.5">
            <p className="text-xs font-medium tracking-[0.06em] text-[#C7D6C4]">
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
            <p className="text-[15.5px] sm:text-[17px] text-[#353E38] leading-[1.78] max-w-[68ch]">
              {description}
            </p>

            {/* Genuine Dreamy Vacations Resort Photographs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {DREAMY_FINALE_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => onOpenPhoto(photo.src)}
                  aria-label={`View full photograph: ${photo.label}`}
                  className="group relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden border border-[#D3DDD0] bg-[#E8EEE6] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3C2B]"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#122219]/82 via-transparent to-transparent" />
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 border-y border-[#DCE4D9] py-5 text-sm text-[#353E38]">
              <div className="space-y-1">
                <span className="text-xs font-medium text-[#2E4A36] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Location</span>
                </span>
                <p className="leading-relaxed text-[#1D231F]">
                  Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.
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
              {flagshipRecommendation ? (
                <>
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
                </>
              ) : (
                <a
                  href={whatsappEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-lg bg-[#1A3C2B] hover:bg-[#132E21] text-[#FAF8F3] text-sm font-medium transition-colors"
                  id="btn-finale-enquire"
                >
                  <span>Enquire About Availability</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              )}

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

export default DreamyBaseFinale;
