import { Link, useLocation } from 'react-router-dom';
import { Compass, Home, BedDouble, BookOpen, Map, Phone } from 'lucide-react';
import { RESORT_CONTACT_INFO } from '../sitePagesContent';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';

const HELPFUL_LINKS = [
  {
    to: '/',
    title: 'Homepage',
    description: 'Return to Dreamy Vacations in Kushalnagar, Coorg.',
    icon: Home,
  },
  {
    to: '/rooms',
    title: 'Rooms & Stays',
    description: 'Explore couple rooms, family rooms, and group stays.',
    icon: BedDouble,
  },
  {
    to: '/blog',
    title: 'Coorg Travel Guides',
    description: 'Read local sightseeing routes, timings, and itineraries.',
    icon: BookOpen,
  },
  {
    to: '/trip-planner',
    title: 'Coorg Trip Planner',
    description: 'Build a custom day-by-day Coorg itinerary and PDF.',
    icon: Map,
  },
] as const;

export default function NotFound() {
  const { pathname } = useLocation();
  const whatsappUrl = getWhatsAppEnquiryUrl('/contact');

  return (
    <div
      className="min-h-[80vh] w-full bg-[#0d0d0d] text-white font-sans pt-28 pb-20 px-6 flex items-center justify-center"
      id="not-found-root"
    >
      <div className="max-w-3xl w-full mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono uppercase tracking-[0.22em] text-[#e2d7c5]">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Error 404</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-light text-white tracking-tight">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-white/65 max-w-xl mx-auto leading-relaxed font-light">
            The page you requested (<span className="font-mono text-white/85 break-all">{pathname}</span>) does not exist or may have moved. Use the links below to continue exploring Dreamy Vacations in Kushalnagar, Coorg.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/"
            className="px-7 py-3 bg-[#6b5b4b] hover:bg-[#85725f] text-white text-xs font-semibold uppercase tracking-[0.16em] rounded-full transition-colors"
            id="btn-404-home"
          >
            Back to Homepage
          </Link>
          <Link
            to="/rooms"
            className="px-7 py-3 bg-white/5 hover:bg-white/10 border border-white/15 text-[#e2d7c5] text-xs font-semibold uppercase tracking-[0.16em] rounded-full transition-colors"
            id="btn-404-rooms"
          >
            Explore Rooms
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3 bg-white/5 hover:bg-white/10 border border-white/15 text-white/85 text-xs font-semibold uppercase tracking-[0.16em] rounded-full transition-colors"
            id="btn-404-contact"
          >
            Contact Us
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-left">
          {HELPFUL_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group bg-[#121212] border border-white/10 hover:border-[#e2d7c5]/40 rounded-2xl p-5 transition-colors flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#e2d7c5]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h2 className="text-base font-display text-white group-hover:text-[#e2d7c5] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/55">
          <span>Need immediate assistance?</span>
          <a
            href={RESORT_CONTACT_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-[#e2d7c5] hover:underline font-mono"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{RESORT_CONTACT_INFO.phoneDisplay}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#e2d7c5] hover:underline"
          >
            WhatsApp Support &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
