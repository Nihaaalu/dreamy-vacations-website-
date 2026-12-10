import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import { HOME_PAGE_CONTENT, RESORT_CONTACT_INFO } from '../sitePagesContent';

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2.1.5-.1.7l-.4.5c-.1.1-.2.3-.1.5.3.7.9 1.4 1.6 1.8.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.7-.1l1.3.6c.3.1.4.3.4.6v.5c0 .4-.3.8-.8.9-.6.1-1.7.1-3-.6-1.5-.8-2.7-2-3.4-3.4-.7-1.2-.7-2.2-.6-2.8z" />
    </svg>
  );
}

interface HeroAnimationProps {
  onBookNow?: () => void;
}

export default function HeroAnimation({}: HeroAnimationProps) {
  const { pathname } = useLocation();
  const whatsappBookingUrl = getWhatsAppEnquiryUrl(pathname);

  return (
    <div 
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center text-center font-sans select-none bg-[#0d0d0d]" 
      id="hero-animation-container"
    >
      {/* THE CINEMATIC VIDEO BACKGROUND */}
      <video
        src="/video/dramy.mp4"
        autoPlay
        muted
        playsInline
        loop
        preload="metadata"
        poster="/images/rooms/df1/df1.jpeg"
        aria-label="Cinematic video tour of Dreamy Vacations resort grounds, pool, and accommodations in Kushalnagar, Coorg"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{
          objectPosition: 'center',
          filter: 'none',
        }}
        id="hero-bg-video"
      >
        <p className="sr-only">
          Cinematic video showcasing Dreamy Vacations resort grounds, outdoor swimming pool, and peaceful natural surroundings in Kushalnagar, Coorg.
        </p>
      </video>

      {/* CINEMATIC OVERLAY */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        id="hero-cinematic-overlay"
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 40%, rgba(0,0,0,0.48) 100%)'
        }}
      />

      {/* SUBTLE VIGNETTE OVERLAY */}
      <div 
        className="absolute inset-0 z-12 pointer-events-none"
        id="hero-vignette-overlay"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.02) 0%, rgba(0,0,0,0.22) 100%)'
        }}
      />

      {/* MINI LOGO (Fades in at 0.3s) - Minimalist wordmark at top center */}
      <div className="absolute top-8 left-0 right-0 z-20 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.5,
            ease: 'easeOut'
          }}
          className="text-[10px] tracking-[6px] font-sub font-semibold text-white uppercase opacity-90 select-none"
          id="hero-mini-wordmark"
        >
          {HOME_PAGE_CONTENT.hero.miniWordmark}
        </motion.div>
      </div>

      {/* MAIN HERO CONTENT (Vertically centered, shifted slightly lower for premium composition) */}
      <div className="relative z-20 px-6 sm:px-12 max-w-4xl flex flex-col items-center justify-center h-full pt-[8vh]">
        
        {/* MAIN HEADING (Fades in at 0.6s) */}
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.5,
            ease: 'easeOut'
          }}
          className="text-[34px] sm:text-[44px] md:text-[60px] font-display font-medium text-white tracking-tight leading-[1.15] mb-0 text-center select-none"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.35)' }}
          id="hero-title"
        >
          <span className="block">{HOME_PAGE_CONTENT.hero.titleLine1}</span>
          <span className="block text-sm sm:text-lg md:text-xl font-sub font-normal text-[#e2d7c5] mt-2 tracking-wide uppercase">
            {HOME_PAGE_CONTENT.hero.titleLine2}
          </span>
        </motion.h1>

        {/* TAGLINE (Fades in at 0.9s) */}
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.9,
            duration: 0.5,
            ease: 'easeOut'
          }}
          className="text-[11px] sm:text-[12px] font-sub font-medium text-[#e2d7c5] uppercase text-center block leading-none select-none"
          style={{ letterSpacing: '0.25em', opacity: 0.75, marginTop: '12px', marginBottom: '32px' }}
          id="hero-tagline"
        >
          {HOME_PAGE_CONTENT.hero.tagline}
        </motion.span>

        {/* DESCRIPTION (Fades in at 1.2s) */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.2,
            duration: 0.5,
            ease: 'easeOut'
          }}
          className="text-[15px] text-white/80 w-full max-w-[340px] sm:max-w-md leading-[1.65] font-sans font-light text-center select-none"
          style={{ marginTop: '12px' }}
          id="hero-description"
        >
          {HOME_PAGE_CONTENT.hero.description}
        </motion.p>

        {/* HERO BOOKING BUTTONS (Fade in at 1.4s) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.4,
            duration: 0.5,
            ease: 'easeOut'
          }}
          className="mt-8 sm:mt-12 w-full max-w-[260px] sm:max-w-none flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
          id="hero-book-now-container"
        >
          <a
            href={whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book now via WhatsApp with Dreamy Vacations"
            className="w-full sm:w-auto min-w-[184px] h-[46px] px-7 bg-[#6b5b4b] hover:bg-[#85725f] text-white border border-[#e2d7c5]/20 font-sub font-semibold rounded-full text-[11px] tracking-[0.18em] uppercase transition-all duration-300 ease-out shadow-md flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2d7c5]"
            id="hero-book-now-btn"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>BOOK NOW</span>
          </a>

          <a
            href={RESORT_CONTACT_INFO.phoneHref}
            aria-label={`Call Dreamy Vacations at ${RESORT_CONTACT_INFO.phoneDisplay}`}
            className="w-full sm:w-auto min-w-[184px] h-[46px] px-7 bg-[#6b5b4b] hover:bg-[#85725f] text-white border border-[#e2d7c5]/20 font-sub font-semibold rounded-full text-[11px] tracking-[0.18em] uppercase transition-all duration-300 ease-out shadow-md flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2d7c5]"
            id="hero-call-now-btn"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>CALL NOW</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
