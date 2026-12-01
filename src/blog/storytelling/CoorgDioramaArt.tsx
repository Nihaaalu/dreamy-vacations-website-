import { memo, type CSSProperties } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { SCENE_PALETTES, type CoorgSceneId } from './sceneThemes';
import LivingSceneCanvas from './LivingSceneCanvas';

interface CoorgDioramaArtProps {
  scene: CoorgSceneId;
  /** Scroll-driven horizontal camera pan for the painted landscape plane */
  backX?: MotionValue<number>;
  /** Scroll-driven subtle vertical drift for the painted landscape plane */
  backY?: MotionValue<number>;
  /** Scroll-driven subtle camera zoom into the landscape */
  zoomScale?: MotionValue<number>;
  /** Scroll-driven outward horizontal parting of foreground foliage */
  foliageSpread?: MotionValue<number>;
  /** Scroll-driven subtle upward drift of foreground foliage */
  frontY?: MotionValue<number>;
  /** Scroll progress (0..1) driving per-destination atmospheric mist/sun/cloud choreography */
  atmosphereProgress?: MotionValue<number>;
  /** Compact mode for BlogList header or Finale banner */
  compact?: boolean;
  /** Hero images load eagerly with high fetchPriority for fast LCP */
  isHero?: boolean;
  /** Prioritize first scene image when needed */
  priority?: boolean;
  /** Pause offscreen CSS & canvas animations when scene is outside viewport */
  isActive?: boolean;
  /** Defer decoding far offscreen high-resolution images until near viewport */
  shouldLoad?: boolean;
  /** Simplified light rendering path on <768px mobile devices */
  isMobile?: boolean;
  /** Subtle viewport entrance state on mobile */
  hasEntered?: boolean;
}

/**
 * Full-bleed hand-painted botanical gouache Coorg landscape layered with:
 * 1. Per-destination responsive mobile/desktop composition + viewport-gated motion
 * 2. Real HTML5 2D Canvas water currents, waterfalls, sunbeams, mist & pollen (active viewport only)
 * 3. Scroll-progress-driven destination atmosphere on desktop
 * 4. Organic foreground coffee-leaf & crimson-berry corner vignettes (kept clear of mobile title zones)
 */
const CoorgDioramaArt = memo(function CoorgDioramaArt({
  scene,
  backX,
  backY,
  zoomScale,
  foliageSpread,
  frontY,
  atmosphereProgress,
  compact = false,
  isHero = false,
  priority = false,
  isActive = true,
  shouldLoad = true,
  isMobile = false,
  hasEntered = true,
}: CoorgDioramaArtProps) {
  const prefersReducedMotion = useReducedMotion();
  const palette = SCENE_PALETTES[scene];
  const fallbackSpread = useMotionValue(0);
  const fallbackProgress = useMotionValue(0.35);
  const activeProgress = atmosphereProgress ?? fallbackProgress;
  const leftSpread = useTransform(foliageSpread ?? fallbackSpread, (v) => -v);

  const shouldEagerLoad = isHero || priority;
  const loadPicture = shouldEagerLoad || shouldLoad || !isMobile;
  const animateDesktopScroll = !isMobile && !prefersReducedMotion;
  const mountCanvas = !prefersReducedMotion && (isHero || compact || isActive);

  // Scroll-driven atmospheric choreography (desktop only; zero overhead on mobile)
  const sunBloomOpacity = useTransform(activeProgress, [0, 0.45, 0.85, 1], [0.18, 0.56, 0.48, 0.25]);
  const sunBloomScale = useTransform(activeProgress, [0, 1], [0.92, 1.18]);
  const mistLiftY = useTransform(activeProgress, [0, 1], [16, -32]);
  const mistLiftOpacity = useTransform(activeProgress, [0, 0.55, 1], [0.56, 0.26, 0.12]);
  const cloudLeftX = useTransform(activeProgress, [0, 1], [0, -64]);
  const cloudRightX = useTransform(activeProgress, [0, 1], [0, 64]);
  const cloudOpacity = useTransform(activeProgress, [0, 0.6, 1], [0.58, 0.28, 0.14]);
  const sprayY = useTransform(activeProgress, [0, 1], [18, -20]);
  const sprayOpacity = useTransform(activeProgress, [0, 0.5, 1], [0.22, 0.52, 0.26]);
  const goldenOpacity = useTransform(activeProgress, [0, 0.55, 1], [0.16, 0.54, 0.34]);

  const artStyleVars = {
    '--art-pos-desktop': palette.focalPosition,
    '--art-pos-mobile': `${palette.mobileFraming.focalX}% ${palette.mobileFraming.focalY}%`,
    '--art-scale-mobile': String(palette.mobileFraming.scale),
    '--art-shift-y-mobile': `${palette.mobileFraming.shiftY}%`,
  } as CSSProperties;

  const atmosphereKind = palette.motion.atmosphere;
  const webpBase = palette.imageSrc.endsWith('.jpg') ? palette.imageSrc.slice(0, -4) : null;

  const pictureElement = loadPicture ? (
    <picture className="block w-full h-full">
      {webpBase && isHero && (
        <source
          media="(max-width: 767px)"
          type="image/webp"
          srcSet={`${webpBase}-640.webp 640w, ${webpBase}-800.webp 800w`}
          sizes="100vw"
        />
      )}
      {webpBase && (
        <source
          type="image/webp"
          srcSet={`${webpBase}-800.webp 800w, ${webpBase}.webp 1600w`}
          sizes={isHero ? '100vw' : '(max-width: 767px) 150vh, 100vw'}
        />
      )}
      <img
        src={palette.imageSrc}
        alt={palette.imageAlt}
        width={1600}
        height={900}
        loading={shouldEagerLoad ? 'eager' : 'lazy'}
        fetchPriority={isHero ? 'high' : 'low'}
        decoding={shouldEagerLoad ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover coorg-scene-art-img${isHero ? '' : ' coorg-dest-art-img'}`}
        style={artStyleVars}
      />
    </picture>
  ) : null;

  return (
    <div
      className={`absolute inset-0 overflow-hidden select-none pointer-events-none ${
        !isActive && !isHero && !compact ? 'coorg-scene-paused' : ''
      }`}
      style={{ backgroundColor: palette.fallbackBg }}
      aria-hidden="true"
    >
      {/* LAYER 1: Hand-Painted Botanical Gouache Artwork */}
      {animateDesktopScroll ? (
        <motion.div
          className={`absolute inset-0 ${isActive ? 'will-change-transform' : ''}`}
          style={{
            x: backX,
            y: backY,
            scale: zoomScale,
          }}
        >
          {pictureElement}
        </motion.div>
      ) : (
        <div
          className={`absolute inset-0 ${
            !isHero && !isMobile && !prefersReducedMotion
              ? `transition-transform duration-700 ease-out ${
                  hasEntered ? 'scale-100' : 'scale-[1.03]'
                }`
              : ''
          }`}
        >
          {pictureElement}
        </div>
      )}

      {/* LAYER 2: Real-Time HTML5 Canvas Living Water, Sunlight Beams, Mist & Pollen (active viewport only) */}
      {mountCanvas && (
        <LivingSceneCanvas
          palette={palette}
          compact={compact}
          isMobile={isMobile}
          preserveImageVibrancy={isMobile && !isHero}
        />
      )}

      {/* LAYER 3: Subtle Natural Atmospheric Light & Depth Vignette (desktop & hero only; keeps mobile destination images clean and vivid) */}
      {(!isMobile || isHero) && (
        <div
          className="absolute inset-0 z-[5]"
          style={{
            background: palette.warmLight
              ? 'radial-gradient(ellipse 76% 58% at 64% 18%, rgba(255, 236, 196, 0.14) 0%, rgba(255, 236, 196, 0) 62%, rgba(24, 32, 24, 0.12) 100%)'
              : 'radial-gradient(ellipse 76% 56% at 50% 18%, rgba(255, 250, 236, 0.12) 0%, rgba(255, 250, 236, 0) 64%, rgba(20, 34, 24, 0.1) 100%)',
          }}
        />
      )}

      {/* LAYER 3B: Per-Destination Scroll-Driven Atmospheric Veil (Desktop Only) */}
      {!compact && animateDesktopScroll && atmosphereProgress && (
        <>
          {atmosphereKind === 'sun-bloom' && (
            <motion.div
              className={`absolute inset-0 z-[5] pointer-events-none ${isActive ? 'will-change-transform' : ''}`}
              style={{
                opacity: sunBloomOpacity,
                scale: sunBloomScale,
                background: `radial-gradient(circle at ${Math.round(palette.sunOrigin.x * 100)}% ${Math.round(palette.sunOrigin.y * 100)}%, rgba(255, 240, 194, 0.44) 0%, rgba(255, 228, 168, 0.16) 36%, rgba(255, 228, 168, 0) 68%)`,
              }}
            />
          )}

          {atmosphereKind === 'mist-lift' && (
            <motion.div
              className={`absolute inset-x-0 top-[36%] h-[42%] z-[5] pointer-events-none ${isActive ? 'will-change-transform' : ''}`}
              style={{
                y: mistLiftY,
                opacity: mistLiftOpacity,
                background:
                  'radial-gradient(ellipse 88% 58% at 50% 52%, rgba(250, 246, 235, 0.54) 0%, rgba(246, 242, 230, 0.24) 48%, rgba(246, 242, 230, 0) 82%)',
              }}
            />
          )}

          {atmosphereKind === 'cloud-part' && (
            <>
              <motion.div
                className={`absolute -left-16 top-[28%] w-[64%] h-[42%] z-[5] pointer-events-none ${isActive ? 'will-change-transform' : ''}`}
                style={{
                  x: cloudLeftX,
                  opacity: cloudOpacity,
                  background:
                    'radial-gradient(ellipse 75% 60% at 32% 52%, rgba(252, 249, 241, 0.64) 0%, rgba(252, 249, 241, 0.22) 56%, rgba(252, 249, 241, 0) 88%)',
                }}
              />
              <motion.div
                className={`absolute -right-16 top-[32%] w-[64%] h-[42%] z-[5] pointer-events-none ${isActive ? 'will-change-transform' : ''}`}
                style={{
                  x: cloudRightX,
                  opacity: cloudOpacity,
                  background:
                    'radial-gradient(ellipse 75% 60% at 68% 52%, rgba(252, 249, 241, 0.62) 0%, rgba(252, 249, 241, 0.22) 56%, rgba(252, 249, 241, 0) 88%)',
                }}
              />
            </>
          )}

          {atmosphereKind === 'water-spray' && (
            <motion.div
              className={`absolute inset-x-0 bottom-[12%] h-[44%] z-[5] pointer-events-none ${isActive ? 'will-change-transform' : ''}`}
              style={{
                y: sprayY,
                opacity: sprayOpacity,
                background:
                  'radial-gradient(ellipse 68% 56% at 58% 66%, rgba(236, 249, 250, 0.48) 0%, rgba(232, 246, 245, 0.18) 48%, rgba(232, 246, 245, 0) 82%)',
              }}
            />
          )}

          {atmosphereKind === 'golden-glow' && (
            <motion.div
              className="absolute inset-0 z-[5] pointer-events-none"
              style={{
                opacity: goldenOpacity,
                background:
                  'linear-gradient(180deg, rgba(252, 214, 146, 0.34) 0%, rgba(246, 198, 128, 0.14) 44%, rgba(246, 198, 128, 0) 76%)',
              }}
            />
          )}
        </>
      )}

      {/* LAYER 4: Swaying Botanical Corner Canopy (kept clear of mobile destination text) */}
      {!compact && (!isMobile || isHero) && (
        <>
          <motion.div
            className={`hidden sm:block absolute -left-8 -top-6 -bottom-6 w-[190px] lg:w-[250px] z-[6] origin-left ${
              isActive && !prefersReducedMotion ? 'will-change-transform' : ''
            }`}
            style={
              animateDesktopScroll
                ? {
                    x: foliageSpread ? leftSpread : 0,
                    y: frontY,
                  }
                : undefined
            }
          >
            <svg
              viewBox="0 0 260 640"
              preserveAspectRatio="xMinYMid slice"
              className="w-full h-full coorg-canopy-sway-left opacity-90 sm:drop-shadow-[4px_8px_16px_rgba(14,26,18,0.34)]"
            >
              <defs>
                <linearGradient id={`lf-l1-${scene}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#142e1f" />
                  <stop offset="55%" stopColor="#234d34" />
                  <stop offset="100%" stopColor="#356644" />
                </linearGradient>
                <linearGradient id={`lf-l2-${scene}`} x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0f2418" />
                  <stop offset="100%" stopColor="#2d5b3d" />
                </linearGradient>
              </defs>
              <path
                d="M-10 38 C46 58 102 88 158 128"
                stroke="#4a2e1d"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M16 42 C48 8 104 6 132 34 C98 54 54 62 16 42 Z"
                fill={`url(#lf-l1-${scene})`}
              />
              <path
                d="M66 68 C108 38 168 42 192 78 C150 96 102 98 66 68 Z"
                fill={`url(#lf-l2-${scene})`}
              />
              <path
                d="M28 76 C70 96 108 136 96 176 C56 156 26 118 28 76 Z"
                fill={`url(#lf-l1-${scene})`}
              />
              <g fill="#b53425" stroke="#5e160e" strokeWidth="0.9">
                <circle cx="74" cy="70" r="6" />
                <circle cx="85" cy="76" r="5.5" />
                <circle cx="67" cy="81" r="5" />
                <circle cx="118" cy="100" r="5.5" />
                <circle cx="128" cy="106" r="4.8" />
              </g>
              <path
                d="M-14 595 C42 548 88 518 148 492"
                stroke="#3d2415"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M12 562 C26 508 66 476 102 486 C94 528 56 566 12 562 Z"
                fill={`url(#lf-l2-${scene})`}
              />
              <path
                d="M54 540 C98 510 152 512 178 542 C136 566 90 568 54 540 Z"
                fill={`url(#lf-l1-${scene})`}
              />
              <path
                d="M-4 620 C44 584 110 578 152 612 C104 636 42 642 -4 620 Z"
                fill="#11271a"
              />
              <g fill="#bf3b29" stroke="#5e160e" strokeWidth="0.8">
                <circle cx="64" cy="532" r="5.5" />
                <circle cx="74" cy="524" r="5" />
                <circle cx="56" cy="542" r="4.8" />
              </g>
            </svg>
          </motion.div>

          <motion.div
            className={`absolute -right-6 -top-6 -bottom-6 w-[132px] sm:w-[190px] lg:w-[250px] z-[6] origin-right ${
              isActive && !prefersReducedMotion ? 'will-change-transform' : ''
            }`}
            style={
              animateDesktopScroll
                ? {
                    x: foliageSpread ?? 0,
                    y: frontY,
                  }
                : undefined
            }
          >
            <svg
              viewBox="0 0 260 640"
              preserveAspectRatio="xMaxYMid slice"
              className="w-full h-full coorg-canopy-sway-right opacity-95 sm:drop-shadow-[-4px_8px_16px_rgba(14,26,18,0.34)]"
            >
              <defs>
                <linearGradient id={`lf-r1-${scene}`} x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#132c1d" />
                  <stop offset="55%" stopColor="#244f35" />
                  <stop offset="100%" stopColor="#3a6b48" />
                </linearGradient>
                <linearGradient id={`lf-r2-${scene}`} x1="1" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#0f2317" />
                  <stop offset="100%" stopColor="#2d5c3d" />
                </linearGradient>
              </defs>
              <path
                d="M270 46 C214 68 158 98 106 138"
                stroke="#4a2e1d"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M244 48 C210 14 156 14 128 42 C164 62 206 68 244 48 Z"
                fill={`url(#lf-r1-${scene})`}
              />
              <path
                d="M196 76 C152 46 94 52 72 88 C114 106 162 106 196 76 Z"
                fill={`url(#lf-r2-${scene})`}
              />
              <g fill="#b53425" stroke="#5e160e" strokeWidth="0.9">
                <circle cx="188" cy="78" r="5.8" />
                <circle cx="176" cy="85" r="5.2" />
                <circle cx="195" cy="90" r="4.8" />
              </g>
              <path
                d="M272 606 C218 552 174 524 114 498"
                stroke="#3d2415"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M248 566 C234 510 194 476 158 490 C166 532 204 570 248 566 Z"
                fill={`url(#lf-r2-${scene})`}
              />
              <path
                d="M210 546 C166 516 112 520 88 550 C130 574 176 574 210 546 Z"
                fill={`url(#lf-r1-${scene})`}
              />
              <path
                d="M268 638 C216 584 148 574 102 612 C148 644 218 652 268 638 Z"
                fill="#11271a"
              />
              <path
                d="M266 594 C236 558 192 558 168 588 C196 614 238 618 266 594 Z"
                fill="#1d442d"
              />
              <g fill="#bf3b29" stroke="#5e160e" strokeWidth="0.8">
                <circle cx="198" cy="538" r="5.5" />
                <circle cx="187" cy="530" r="5" />
                <circle cx="206" cy="548" r="4.8" />
              </g>
            </svg>
          </motion.div>
        </>
      )}

      {compact && (
        <div className="absolute -right-2 -bottom-2 w-24 h-24 z-[6] pointer-events-none">
          <svg viewBox="0 0 120 120" className="w-full h-full opacity-95">
            <path d="M120 120 C76 118 42 98 22 68 C58 64 96 82 120 120 Z" fill="#132d1e" />
            <path d="M120 120 C112 78 92 44 62 24 C60 60 80 96 120 120 Z" fill="#1e442c" />
            <circle cx="88" cy="88" r="4.2" fill="#b53425" />
            <circle cx="96" cy="82" r="3.6" fill="#c94330" />
          </svg>
        </div>
      )}
    </div>
  );
});

export default CoorgDioramaArt;
