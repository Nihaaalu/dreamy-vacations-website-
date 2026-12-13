import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import SEOManager from './components/SEOManager';
import FloatingContactButtons from './components/FloatingContactButtons';
import BlogPromoPopup from './components/BlogPromoPopup';
import { getWhatsAppEnquiryUrl } from './lib/whatsapp';

// Eagerly loaded for instant initial render
import Home from './pages/Home';

// Lazy loaded secondary pages to optimize initial bundle size & mobile performance
const Rooms = lazy(() => import('./pages/Rooms'));
const RoomCategoryDetail = lazy(() => import('./pages/RoomCategoryDetail'));
const RoomDetail = lazy(() => import('./pages/RoomDetail'));
const GroupBooking = lazy(() => import('./pages/GroupBooking'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Booking = lazy(() => import('./pages/Booking'));
const BlogList = lazy(() => import('./pages/BlogList'));
const BlogPostDetail = lazy(() => import('./pages/BlogPostDetail'));
const TripPlanner = lazy(() => import('./pages/TripPlanner'));
const SharedTrip = lazy(() => import('./pages/SharedTrip'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const NotFound = lazy(() => import('./pages/NotFound'));

// ScrollToTop helper on route updates (complies with smooth Apple style transitions)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppContent() {
  const { pathname } = useLocation();
  const whatsappSupportUrl = getWhatsAppEnquiryUrl(pathname);

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] selection:bg-[#6b5b4b] selection:text-white text-white">
      {/* ACCESSIBLE SKIP TO CONTENT */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#e2d7c5] focus:text-[#0d0d0d] focus:font-semibold focus:rounded-md focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN ROUTER BODY */}
      <main id="main-content" className="flex-grow">
        <Suspense fallback={<div className="min-h-screen bg-[#0d0d0d]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/couples" element={<RoomCategoryDetail category="couples" />} />
            <Route path="/rooms/families" element={<RoomCategoryDetail category="families" />} />
            <Route path="/rooms/group-booking" element={<RoomCategoryDetail category="group-booking" />} />
            <Route path="/rooms/:id" element={<RoomDetail />} />
            <Route path="/group-booking" element={<GroupBooking />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/travel-guide" element={<Navigate to="/blog" replace />} />
            <Route
              path="/travel-guide/coorg-trip-plan-2-days"
              element={<BlogPostDetail travelGuideSlug="coorg-trip-plan-2-days" />}
            />
            <Route
              path="/travel-guide/coorg-trip-plan-3-days"
              element={<BlogPostDetail travelGuideSlug="coorg-trip-plan-3-days" />}
            />
            <Route
              path="/travel-guide/best-place-to-stay-in-coorg"
              element={<BlogPostDetail travelGuideSlug="best-place-to-stay-in-coorg" />}
            />
            <Route
              path="/travel-guide/resorts-near-kushalnagar"
              element={<Navigate to="/travel-guide/best-place-to-stay-in-coorg" replace />}
            />
            <Route path="/travel-guide/*" element={<NotFound />} />
            <Route path="/blog" element={<BlogList />} />
            <Route
              path="/blog/coorg-trip-plan-2-days"
              element={<Navigate to="/travel-guide/coorg-trip-plan-2-days" replace />}
            />
            <Route
              path="/blog/2-day-coorg-itinerary"
              element={<Navigate to="/travel-guide/coorg-trip-plan-2-days" replace />}
            />
            <Route
              path="/blog/coorg-weekend-trip"
              element={<Navigate to="/travel-guide/coorg-trip-plan-2-days" replace />}
            />
            <Route
              path="/blog/coorg-trip-plan-3-days"
              element={<Navigate to="/travel-guide/coorg-trip-plan-3-days" replace />}
            />
            <Route
              path="/blog/where-to-stay-in-coorg"
              element={<Navigate to="/travel-guide/best-place-to-stay-in-coorg" replace />}
            />
            <Route
              path="/blog/best-place-to-stay-in-coorg"
              element={<Navigate to="/travel-guide/best-place-to-stay-in-coorg" replace />}
            />
            <Route
              path="/blog/best-hotels-in-kushalnagar"
              element={<Navigate to="/travel-guide/best-place-to-stay-in-coorg" replace />}
            />
            <Route
              path="/blog/best-resorts-in-kushalnagar"
              element={<Navigate to="/travel-guide/best-place-to-stay-in-coorg" replace />}
            />
            <Route
              path="/blog/coorg-luxury-stay"
              element={<Navigate to="/travel-guide/best-place-to-stay-in-coorg" replace />}
            />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />
            <Route path="/trip-planner" element={<TripPlanner />} />
            <Route path="/trip/:id" element={<SharedTrip />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            
            {/* Branded 404 fallback for unknown routes */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0b0b0b] text-white/70 font-sans border-t border-white/5" id="main-footer">
        
        {/* Main 4-Column Section */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10">
          
          {/* Column 1: About & Legal (span 4) */}
          <div className="md:col-span-4 space-y-5" id="footer-col-about">
            <h3 className="font-display font-medium text-[11px] tracking-[0.22em] text-[#e2d7c5] uppercase">
              Dreamy Vacations
            </h3>
            <p className="text-[13px] text-white/60 leading-[1.7] font-light">
              Dreamy Vacations offers premium family and group accommodation in Kushalnagar, Coorg. With spacious rooms, outdoor swimming pool, high-tech rain dance, and cozy campfire setups.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-light text-white/40 pt-1">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span>•</span>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
          
          {/* Column 2: Resort (span 2) */}
          <div className="md:col-span-2 space-y-5" id="footer-col-resort">
            <h3 className="font-display font-medium text-[11px] tracking-[0.22em] text-[#e2d7c5] uppercase">
              Resort
            </h3>
            <ul className="space-y-3 text-xs font-light text-white/60">
              <li><Link to="/rooms" className="hover:text-white transition-colors">All Rooms</Link></li>
              <li><Link to="/rooms/families" className="hover:text-white transition-colors">Family Rooms</Link></li>
              <li><Link to="/rooms/couples" className="hover:text-white transition-colors">Couple Rooms</Link></li>
              <li><Link to="/rooms/group-booking" className="hover:text-white transition-colors">Group Stays</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Travel Guides & Planners (span 3) */}
          <div className="md:col-span-3 space-y-5" id="footer-col-travel">
            <h3 className="font-display font-medium text-[11px] tracking-[0.22em] text-[#e2d7c5] uppercase">
              Travel &amp; Planning
            </h3>
            <ul className="space-y-3 text-xs font-light text-white/60">
              <li><Link to="/blog" className="hover:text-white transition-colors">Travel Guides</Link></li>
              <li><Link to="/trip-planner" className="hover:text-white font-semibold text-[#e2d7c5] transition-colors">Trip Planner</Link></li>
              <li><Link to="/blog/places-to-visit-in-coorg" className="hover:text-white transition-colors">Best Places to Visit in Coorg</Link></li>
              <li><Link to="/travel-guide/coorg-trip-plan-2-days" className="hover:text-white transition-colors">2-Day Coorg Trip Plan</Link></li>
              <li><Link to="/blog/best-time-to-visit-coorg" className="hover:text-white transition-colors">Best Time to Visit Coorg</Link></li>
              <li><Link to="/travel-guide/best-place-to-stay-in-coorg" className="hover:text-white transition-colors">Where to Stay in Coorg</Link></li>
              <li><Link to="/blog/bylakuppe-tibetan-settlement-guide" className="hover:text-white transition-colors">Bylakuppe &amp; Golden Temple</Link></li>
              <li><Link to="/blog/kushalnagar-tourist-places" className="hover:text-white transition-colors">Kushalnagar Attractions</Link></li>
            </ul>
          </div>

          {/* Column 4: Location & Contact (span 3) */}
          <div className="md:col-span-3 space-y-5" id="footer-col-contact">
            <h3 className="font-display font-medium text-[11px] tracking-[0.22em] text-[#e2d7c5] uppercase">
              Reach Us
            </h3>
            <ul className="space-y-3 text-xs font-light text-white/60">
              <li>
                <a href="tel:+919902960484" className="font-mono hover:text-white transition-colors block">
                  +91 99029 60484
                </a>
              </li>
              <li>
                <a href={whatsappSupportUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#e2d7c5] transition-colors font-semibold block">
                  WhatsApp Support
                </a>
              </li>
              <li className="leading-relaxed text-white/50 pt-1">
                Harangi Reservoir Road, Chikkathur Village, Kushalnagar, Karnataka 571232, India.
              </li>
              <li>
                <a 
                  href="https://maps.app.goo.gl/4BtwEt1ggcWm6x5v9" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#e2d7c5] hover:underline block font-light"
                >
                  Open in Google Maps &rarr;
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Credit bar */}
        <div className="bg-[#080808] py-8 border-t border-white/5">
          <div className="footer-copyright px-6 text-center text-[10px] md:text-[11px] text-white/30 leading-[1.6] max-w-4xl mx-auto space-y-1">
            <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
              <span className="whitespace-nowrap">&copy; {new Date().getFullYear()} Dreamy Vacations.</span>
              <span className="whitespace-nowrap">All Rights Reserved.</span>
            </p>
            <p className="text-white/20 font-light text-[9px] md:text-[10px]">
              Crafted for authentic family stay experiences in Coorg.
            </p>
          </div>
        </div>

      </footer>

      {/* FLOATING CALL & WHATSAPP BUTTONS (All routes except Homepage) */}
      <FloatingContactButtons />

      {/* BLOG-ARTICLE PROMOTIONAL POPUP (Shown once per browsing session on blog article pages) */}
      <BlogPromoPopup />

    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <SEOManager />
      <AppContent />
    </Router>
  );
}
