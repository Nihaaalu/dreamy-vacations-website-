import { Link } from 'react-router-dom';
import { RESORT_CONTACT_INFO } from '../sitePagesContent';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';

export default function PrivacyPolicy() {
  const whatsappUrl = getWhatsAppEnquiryUrl('/contact');

  return (
    <div className="w-full bg-[#0d0d0d] text-white font-sans pt-28 pb-20 px-6 min-h-screen" id="privacy-policy-root">
      <div className="max-w-3xl mx-auto space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-white/50 flex items-center gap-2">
          <Link to="/" className="hover:text-[#e2d7c5] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#e2d7c5]">Privacy Policy</span>
        </nav>

        <header className="space-y-3 border-b border-white/10 pb-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#e2d7c5]">
            Dreamy Vacations &bull; Kushalnagar, Coorg
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-white/65 leading-relaxed font-light">
            This Privacy Policy explains how Dreamy Vacations handles information shared when you browse our website, generate a Coorg trip itinerary, or contact our Kushalnagar desk regarding room availability.
          </p>
        </header>

        <div className="space-y-8 text-sm text-white/75 leading-relaxed font-light">
          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">1. Information You Share Voluntarily</h2>
            <p>
              Our website does not require account registration or online card payments. When you choose to enquire via WhatsApp, phone, or our stay enquiry form, you voluntarily share details such as your name, preferred check-in and check-out dates, guest count, and room preferences so our team can respond with availability details.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">2. How We Use Your Details</h2>
            <p>
              Enquiry details are used solely to check room availability, answer travel or route questions, coordinate group or family stays, and confirm direct reservations upon your request. We do not sell, rent, or trade guest contact information to third-party marketers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">3. Trip Planner &amp; Browser Storage</h2>
            <p>
              Our interactive Coorg Trip Planner encodes trip dates and group sizes directly into shareable URLs and generates printable PDF itineraries inside your browser. Basic session storage may also be used locally in your browser to remember interface preferences during your visit.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">4. Analytics &amp; Third-Party Services</h2>
            <p>
              We use Google Tag Manager and standard web analytics tools to understand general website traffic and improve our travel guides. When you open external links—such as WhatsApp, Google Maps directions, or phone links—those platforms handle your interaction under their respective privacy policies.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-display text-[#e2d7c5]">5. Contact Our Desk</h2>
            <p>
              For any questions about this Privacy Policy or information you have shared with our property, please reach us directly:
            </p>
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
          <Link to="/terms" className="text-[#e2d7c5] hover:underline">Read Terms of Service &rarr;</Link>
          <Link to="/contact" className="text-white/70 hover:text-white transition-colors">Contact &amp; Directions</Link>
          <Link to="/rooms" className="text-white/70 hover:text-white transition-colors">Explore Rooms</Link>
        </div>
      </div>
    </div>
  );
}
