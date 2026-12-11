import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  HelpCircle,
  MapPin,
  CheckCircle2,
  Compass,
  Navigation,
  MessageSquare,
} from 'lucide-react';
import { ACCOMMODATION_CATEGORIES, handleRoomImageError } from '../data';
import { coupleRoomImages, familyRoomImages } from 'virtual:public-room-images';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import { ROOMS_PAGE_CONTENT, RESORT_CONTACT_INFO } from '../sitePagesContent';

interface RoomsOverviewThumb {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
}

const ROOMS_OVERVIEW_THUMBNAILS: Record<'couples' | 'families' | 'group-booking', RoomsOverviewThumb> = {
  couples: {
    src: coupleRoomImages[0]?.cardSrc ?? coupleRoomImages[0]?.src ?? '',
    srcSet: coupleRoomImages[0]?.cardSrcSet,
    width: coupleRoomImages[0]?.width ?? 480,
    height: coupleRoomImages[0]?.height ?? 360,
  },
  families: {
    src: familyRoomImages[0]?.cardSrc ?? familyRoomImages[0]?.src ?? '',
    srcSet: familyRoomImages[0]?.cardSrcSet,
    width: familyRoomImages[0]?.width ?? 480,
    height: familyRoomImages[0]?.height ?? 360,
  },
  'group-booking': {
    src: familyRoomImages[0]?.cardSrc ?? familyRoomImages[0]?.src ?? '',
    srcSet: familyRoomImages[0]?.cardSrcSet,
    width: familyRoomImages[0]?.width ?? 480,
    height: familyRoomImages[0]?.height ?? 360,
  },
};

const GOOGLE_MAPS_URL = RESORT_CONTACT_INFO.googleMapsUrl;
const VERIFIED_FACILITIES = ROOMS_PAGE_CONTENT.whyKushalnagar.verifiedFacilities;
const KUSHALNAGAR_DISTANCES = ROOMS_PAGE_CONTENT.landmarks.distances;
const PLANNING_GUIDES = ROOMS_PAGE_CONTENT.planning.guides;

interface RoomsProps {
  onOpenBooking?: (roomName: string) => void;
}

export default function Rooms({}: RoomsProps) {
  const { pathname } = useLocation();
  const whatsappEnquireUrl = getWhatsAppEnquiryUrl(pathname);

  return (
    <div
      className="w-full bg-[#0d0d0d] text-white font-sans py-24 min-h-screen"
      id="rooms-list-container"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-8">
        {/* HEADER SECTION */}
        <header className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <span className="text-xs font-sub font-semibold tracking-[0.22em] text-[#e2d7c5] uppercase inline-flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#e2d7c5]" /> {ROOMS_PAGE_CONTENT.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-tight">
            {ROOMS_PAGE_CONTENT.h1}
          </h1>
          <p className="text-sm md:text-base text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
            {ROOMS_PAGE_CONTENT.intro}
          </p>
        </header>

        {/* THREE CONCISE CATEGORY CARDS */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-9"
          id="rooms-feed"
        >
          {ACCOMMODATION_CATEGORIES.map((card, index) => {
            const thumb = ROOMS_OVERVIEW_THUMBNAILS[card.id];
            return (
            <motion.article
              key={card.id}
              id={`room-category-card-${card.id}`}
              initial={index === 0 ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex flex-col bg-[#121212] rounded-[24px] overflow-hidden border border-white/10 shadow-lg hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)] hover:border-[#6b5b4b]/50 transition-all duration-300"
            >
              {/* COVER PHOTOGRAPH */}
              <Link
                to={card.route}
                className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 group block flex-shrink-0"
                aria-label={`Explore ${card.title}`}
              >
                <picture>
                  {thumb.srcSet && (
                    <source
                      type="image/webp"
                      srcSet={thumb.srcSet}
                      sizes="(max-width: 767px) 92vw, 380px"
                    />
                  )}
                  <img
                    src={thumb.src}
                    alt={card.coverAlt}
                    width={thumb.width}
                    height={thumb.height}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={handleRoomImageError}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </Link>

              {/* CARD BODY: Title, short intro, EXPLORE ROOMS button */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow gap-6">
                <div className="space-y-3">
                  <h2 className="text-2xl font-display font-light text-white tracking-tight leading-snug">
                    <Link
                      to={card.route}
                      className="hover:text-[#e2d7c5] transition-colors"
                    >
                      {card.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-white/65 font-sans font-light leading-relaxed">
                    {card.roomsPageIntro}
                  </p>
                </div>

                <Link
                  to={card.route}
                  className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 bg-[#6b5b4b] hover:bg-[#85725f] text-white text-[11px] font-sub font-semibold tracking-[0.18em] uppercase rounded-[14px] shadow-md transition-all duration-300 ease-out whitespace-nowrap cursor-pointer"
                  id={`btn-explore-category-${card.id}`}
                >
                  EXPLORE ROOMS <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
            );
          })}
        </div>

        {/* WHY CHOOSE A STAY NEAR KUSHALNAGAR, COORG? */}
        <section
          className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8"
          aria-labelledby="why-kushalnagar-heading"
        >
          <div className="lg:col-span-7 bg-[#121212] border border-white/10 rounded-[24px] p-7 sm:p-9 space-y-5">
            <span className="text-[11px] font-sub font-semibold tracking-[0.2em] text-[#e2d7c5] uppercase inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#e2d7c5]" /> {ROOMS_PAGE_CONTENT.whyKushalnagar.eyebrow}
            </span>
            <h2
              id="why-kushalnagar-heading"
              className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight"
            >
              {ROOMS_PAGE_CONTENT.whyKushalnagar.heading}
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed">
              {ROOMS_PAGE_CONTENT.whyKushalnagar.paragraphs[0]}
            </p>
            <p className="text-sm text-white/65 font-light leading-relaxed">
              {ROOMS_PAGE_CONTENT.whyKushalnagar.paragraphs[1]}
            </p>

            <div className="pt-2 space-y-2.5">
              <h3 className="text-xs font-sub font-semibold tracking-[0.16em] uppercase text-[#e2d7c5]">
                {ROOMS_PAGE_CONTENT.whyKushalnagar.facilitiesHeading}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-white/75 font-light">
                {VERIFIED_FACILITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e2d7c5] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={whatsappEnquireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#6b5b4b] hover:bg-[#85725f] text-white text-[11px] font-sub font-semibold tracking-[0.16em] uppercase rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> Enquire on WhatsApp
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white/85 text-[11px] font-sub font-semibold tracking-[0.16em] uppercase rounded-xl transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#e2d7c5]" /> Google Maps Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#121212] border border-white/10 rounded-[24px] p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[11px] font-sub font-semibold tracking-[0.2em] text-[#e2d7c5] uppercase inline-flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-[#e2d7c5]" /> {ROOMS_PAGE_CONTENT.landmarks.eyebrow}
              </span>
              <h3 className="text-xl font-display font-light text-white">
                {ROOMS_PAGE_CONTENT.landmarks.heading}
              </h3>
              <ul className="divide-y divide-white/5 text-xs sm:text-sm">
                {KUSHALNAGAR_DISTANCES.map((row) => (
                  <li key={row.place} className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-white/75 font-light">{row.place}</span>
                    <span className="text-[#e2d7c5] font-mono text-xs shrink-0">{row.distance}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <h3 className="text-xs font-sub font-semibold tracking-[0.16em] uppercase text-[#e2d7c5]">
                {ROOMS_PAGE_CONTENT.planning.heading}
              </h3>
              <div className="flex flex-wrap gap-2">
                {PLANNING_GUIDES.map((guide) => (
                  <Link
                    key={guide.to}
                    to={guide.to}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-white/80 hover:text-[#e2d7c5] transition-colors"
                  >
                    <span>{guide.label}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM HOUSE ADVISORY CARD */}
        <div className="mt-10 bg-[#121212] border border-white/5 rounded-2xl overflow-hidden p-8 flex gap-4">
          <HelpCircle className="w-6 h-6 text-[#e2d7c5] flex-shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h3 className="text-base font-display font-light text-white">
              {ROOMS_PAGE_CONTENT.advisory.heading}
            </h3>
            <p
              className="text-white/60 font-sans font-light"
              style={{ fontSize: '15px', lineHeight: '1.7', letterSpacing: '0.01em' }}
            >
              {ROOMS_PAGE_CONTENT.advisory.text}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

