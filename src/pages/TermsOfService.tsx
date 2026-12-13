import { Link } from 'react-router-dom';
import { RESORT_CONTACT_INFO } from '../sitePagesContent';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';

export default function TermsOfService() {
  const whatsappUrl = getWhatsAppEnquiryUrl('/contact');

  return (
    <div className="w-full bg-[#0d0d0d] text-white font-sans pt-28 pb-20 px-6 min-h-screen" id="terms-of-service-root">
      <div className="max-w-3xl mx-auto space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-white/50 flex items-center gap-2">
          <Link to="/" className="hover:text-[#e2d7c5] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#e2d7c5]">Terms of Service</span>
        </nav>

        <header className="space-y-3 border-b border-white/10 pb-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#e2d7c5]">
            Dreamy Vacations &bull; Kushalnagar, Coorg
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm text-white/65 leading-relaxed font-light">
            These Terms of Service outline general guidelines for using the Dreamy Vacations website, Coorg travel guides, trip planner, and direct stay enquiry channels.
          </p>
        </header>

        <div className="space-y-8 text-sm text-white/75 leading-relaxed font-light">
          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">1. Stay Enquiries &amp; Confirmation</h2>
            <p>
              Submitting a room enquiry through this website, WhatsApp, or phone requests availability information and does not constitute an automatic booking confirmation. Reservations, room tariffs, extra-guest arrangements, and cancellation terms are confirmed directly with you by our Kushalnagar desk before any payment is made.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">2. Check-In, Check-Out &amp; Property Guidelines</h2>
            <p>
              Standard property timings are check-in from <strong className="text-white font-medium">{RESORT_CONTACT_INFO.checkIn}</strong> and check-out by <strong className="text-white font-medium">{RESORT_CONTACT_INFO.checkOut}</strong>, subject to availability for early check-in or late check-out requests. Valid government-issued photo identification is required at check-in as per local hospitality regulations.
            </p>
            <p>
              Outdoor amenities such as campfire setups are subject to local weather conditions and seasonal safety guidelines. Guests are requested to maintain a respectful, family-friendly environment across shared lawns, pool areas, and indoor game zones.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">3. Travel Guides &amp; Sightseeing Information</h2>
            <p>
              Our Coorg travel guides and Trip Planner provide practical local estimates for road distances, driving times, visiting hours, and attraction entry fees across Kushalnagar, Bylakuppe, and Madikeri. Because local timings, seasonal access, and forest or temple fees can change without notice, travellers should verify current conditions locally prior to visiting.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">4. Intellectual Property</h2>
            <p>
              Photographs, text, itinerary layouts, and branding published on this website belong to Dreamy Vacations or are used with permission. Personal non-commercial use—such as downloading a Trip Planner PDF for your own holiday—is welcomed; commercial reproduction without written consent is not permitted.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">5. Contact Information</h2>
            <div className="bg-[#121212] border border-white/10 rounded-xl p-5 space-y-2 text-xs sm:text-sm">
              <p className="text-white font-medium">{RESORT_CONTACT_INFO.propertyName}</p>
              <p className="text-white/65">{RESORT_CONTACT_INFO.address}</p>
              <p>
                Phone:{' '}
                <a href={RESORT_CONTACT_INFO.phoneHref} className="text-[#e2d7c5] hover:underline font-mono">
                  {RESORT_CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#e2d7c5] hover:underline">
                  Message Dreamy Vacations Desk
                </a>
              </p>
            </div>
          </section>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4 text-xs">
          <Link to="/privacy" className="text-[#e2d7c5] hover:underline">Read Privacy Policy &rarr;</Link>
          <Link to="/booking" className="text-white/70 hover:text-white transition-colors">Stay Enquiry</Link>
          <Link to="/rooms" className="text-white/70 hover:text-white transition-colors">Explore Rooms</Link>
        </div>
      </div>
    </div>
  );
}
