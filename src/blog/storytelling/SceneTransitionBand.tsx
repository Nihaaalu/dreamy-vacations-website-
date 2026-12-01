import { memo, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { Clock, MapPin, Navigation, Ticket } from 'lucide-react';
import { SCENE_PALETTES, type CoorgSceneId } from './sceneThemes';
import CoorgDioramaArt from './CoorgDioramaArt';
import { useIsMobile, useSceneViewport } from './useViewportPerf';

export interface SceneFactSnippet {
  location?: string;
  distance?: string;
  timingFee?: string;
  openingHours?: string[];
  entryFee?: string[];
  directionsUrl?: string;
  directionsLabel?: string;
}

interface SceneTransitionBandProps {
  scene: CoorgSceneId;
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  sceneNumber?: string;
  headingAs?: 'h2' | 'h3';
  /** Geographical location, distance from Kushalnagar, timings & entry fees */
  facts?: SceneFactSnippet;
  /** Full-screen 100vw × 100svh cinematic destination scene */
  fullScreen?: boolean;
  /** Continuous back-to-back destination scene sequence */
  seamless?: boolean;
  /** Prioritize loading the first destination scene image eagerly */
  priority?: boolean;
}

/**
 * Lightweight Mobile (`<768px`) full-screen destination scene:
 * - Zero JS scroll listeners / useScroll / useSpring overhead for silky-smooth touch scrolling.
 * - Soft top parchment wash + clamp() dark espresso typography clearing fixed navbar cleanly.
 * - Compact, high-contrast solid-translucent bottom panel for Location, Distance, Timings & Entry Fees
 *   safely above the floating Call Now / Book Now / Back-to-Top buttons.
 */
function MobileFullScreenScene({
  scene,
  eyebrow,
  heading,
  subtitle,
  sceneNumber,
  headingAs = 'h2',
  facts,
  seamless = false,
  priority = false,
}: SceneTransitionBandProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const { isActive, shouldLoad, hasEntered } = useSceneViewport(stageRef, priority);
  const palette = SCENE_PALETTES[scene];
  const HeadingTag = headingAs;

  const enterTextClass =
    prefersReducedMotion || hasEntered
      ? 'opacity-100 translate-y-0'
      : 'opacity-90 translate-y-1.5';

  return (
    <div
      ref={stageRef}
      className="relative w-full h-[100svh] min-h-[560px] max-h-[920px] overflow-hidden flex flex-col justify-between bg-[#efe5d2]"
    >
      {/* Responsive 640w/800w WebP Artwork + Active-Only Canvas */}
      <CoorgDioramaArt
        scene={scene}
        priority={priority}
        isActive={isActive}
        shouldLoad={shouldLoad}
        isMobile
        hasEntered={hasEntered}
      />

      {/* Subtle Atmospheric Top Gradient Strictly Behind Header Text (Keeps Artwork Crisp & Vibrant) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[33%] min-h-[175px] max-h-[225px] z-[7] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(250,244,232,0.88) 0%, rgba(250,244,232,0.68) 45%, rgba(250,244,232,0.2) 74%, rgba(250,244,232,0) 100%)',
        }}
      />

      {/* Upper Sky Minimal Typography: Clears Fixed 72px Mobile Navbar */}
      <div
        className={`relative z-20 w-full px-4 pt-[84px] transition-[opacity,transform] duration-500 ease-out ${enterTextClass}`}
      >
        <div className="max-w-lg mx-auto text-center flex flex-col items-center space-y-1.5">
          <div
            className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[10.5px] font-sub font-bold tracking-[0.15em] uppercase text-[#153d27] leading-snug"
            style={{ textShadow: '0 1px 10px rgba(250, 244, 232, 0.92)' }}
          >
            {sceneNumber && (
              <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#153d27] tabular-nums">
                {sceneNumber}
              </span>
            )}
            {sceneNumber && (
              <span className="w-3.5 h-px bg-[#153d27]/55 shrink-0" aria-hidden="true" />
            )}
            <span>{eyebrow || palette.eyebrow}</span>
          </div>

          <HeadingTag
            className="text-[clamp(1.375rem,5.4vw,1.875rem)] font-display font-bold text-[#140d07] tracking-[-0.015em] leading-[1.1]"
            style={{
              textWrap: 'balance',
              textShadow: '0 1px 14px rgba(250, 244, 232, 0.94)',
            }}
          >
            {heading}
          </HeadingTag>

          {subtitle && (
            <p
              className="text-[clamp(0.84rem,3.3vw,0.95rem)] font-display italic font-medium text-[#20160d] leading-[1.4] max-w-[38ch]"
              style={{ textShadow: '0 1px 12px rgba(250, 244, 232, 0.94)' }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Compact Solid-Translucent Information Panel + Get Directions CTA */}
      <div
        className={`relative z-20 w-full px-3.5 transition-[opacity,transform] duration-500 ease-out ${enterTextClass}`}
        style={{ paddingBottom: 'calc(4.4rem + env(safe-area-inset-bottom))' }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 -z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgba(10,18,13,0.48) 0%, rgba(10,18,13,0) 100%)',
          }}
        />

        <div className="max-w-md mx-auto rounded-xl bg-[#111913]/[0.92] border border-[#e7cfa0]/28 px-3.5 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.24)]">
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-left">
            <div className="min-w-0">
              <dt className="inline-flex items-center gap-1 text-[10px] font-sub font-semibold tracking-[0.12em] uppercase text-[#edd39b]">
                <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Location</span>
              </dt>
              <dd className="text-[11.5px] text-[#fbf8f1] font-medium leading-[1.35] break-words mt-0.5">
                {facts?.location || palette.locationTag}
              </dd>
            </div>

            <div className="min-w-0">
              <dt className="inline-flex items-center gap-1 text-[10px] font-sub font-semibold tracking-[0.12em] uppercase text-[#edd39b]">
                <Navigation className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Distance</span>
              </dt>
              <dd className="text-[11.5px] text-[#fbf8f1] font-medium leading-[1.35] tabular-nums break-words mt-0.5">
                {facts?.distance || 'Coorg, Karnataka'}
              </dd>
            </div>

            {facts?.openingHours && facts.openingHours.length > 0 && (
              <div className="min-w-0">
                <dt className="inline-flex items-center gap-1 text-[10px] font-sub font-semibold tracking-[0.12em] uppercase text-[#edd39b]">
                  <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Opening Hours</span>
                </dt>
                <dd className="text-[11.5px] text-[#fbf8f1] font-medium leading-[1.35] tabular-nums break-words mt-0.5 space-y-0.5">
                  {facts.openingHours.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            )}

            {facts?.entryFee && facts.entryFee.length > 0 && (
              <div className="min-w-0">
                <dt className="inline-flex items-center gap-1 text-[10px] font-sub font-semibold tracking-[0.12em] uppercase text-[#edd39b]">
                  <Ticket className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Entry Fee</span>
                </dt>
                <dd className="text-[11.5px] text-[#fbf8f1] font-medium leading-[1.35] tabular-nums break-words mt-0.5 space-y-0.5">
                  {facts.entryFee.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          {facts?.directionsUrl && (
            <div className="mt-2 pt-2 border-t border-[#e7cfa0]/18">
              <a
                href={facts.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get Google Maps directions to ${facts.directionsLabel || heading}`}
                className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#e7cfa0]/14 hover:bg-[#e7cfa0]/24 active:bg-[#e7cfa0]/28 text-[#f5e1b4] text-[11px] font-sub font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#edd39b] shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop (`>=768px`) full-screen sticky scroll-driven destination scene.
 * Preserves existing desktop layout, sky gradients, parallax camera, and typography unchanged.
 */
function DesktopFullScreenScene({
  scene,
  eyebrow,
  heading,
  subtitle,
  sceneNumber,
  headingAs = 'h2',
  facts,
  seamless = false,
  priority = false,
}: SceneTransitionBandProps) {
  const prefersReducedMotion = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement>(null);
  const { isActive, shouldLoad } = useSceneViewport(runwayRef, priority);
  const palette = SCENE_PALETTES[scene];
  const cam = palette.motion;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 28,
    restDelta: 0.001,
  });

  const backX = useTransform(smoothProgress, [0, 1], cam.panX);
  const backY = useTransform(smoothProgress, [0, 1], cam.panY);
  const zoomScale = useTransform(smoothProgress, [0, 1], cam.scale);
  const foliageSpread = useTransform(smoothProgress, [0.04, 0.9], [0, cam.foliageSpread]);
  const frontY = useTransform(smoothProgress, [0, 1], [14, -18]);

  const eyebrowOpacity = useTransform(smoothProgress, [0, 0.12, 0.82, 1], [0.9, 1, 1, 0.45]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.14, 0.82, 1], [0.94, 1, 1, 0.48]);
  const titleY = useTransform(smoothProgress, [0, 0.22, 0.84, 1], [12, 0, 0, -10]);
  const descOpacity = useTransform(smoothProgress, [0, 0.2, 0.82, 1], [0.86, 1, 1, 0.42]);
  const descY = useTransform(smoothProgress, [0, 0.26, 0.84, 1], [16, 0, 0, -8]);
  const factsOpacity = useTransform(smoothProgress, [0, 0.22, 0.84, 1], [0.88, 1, 1, 0.45]);
  const factsY = useTransform(smoothProgress, [0, 0.24], [8, 0]);
  const exitVeilOpacity = useTransform(smoothProgress, [0.78, 0.96, 1], [0, 0.22, 0.34]);

  const HeadingTag = headingAs;

  const skyAlign =
    palette.titleAlign === 'right'
      ? 'md:ml-auto md:mr-4 md:text-right md:items-end'
      : palette.titleAlign === 'left'
        ? 'md:mr-auto md:ml-4 md:text-left md:items-start'
        : 'mx-auto text-center items-center';

  const skyVeilGradient =
    palette.titleAlign === 'right'
      ? 'radial-gradient(ellipse 56% 34% at 68% 23%, rgba(251,246,234,0.78) 0%, rgba(251,246,234,0.34) 54%, rgba(251,246,234,0) 86%)'
      : palette.titleAlign === 'left'
        ? 'radial-gradient(ellipse 56% 34% at 34% 23%, rgba(251,246,234,0.78) 0%, rgba(251,246,234,0.34) 54%, rgba(251,246,234,0) 86%)'
        : 'radial-gradient(ellipse 68% 34% at 50% 22%, rgba(251,246,234,0.8) 0%, rgba(251,246,234,0.32) 52%, rgba(251,246,234,0) 84%)';

  const animateOverlays = !prefersReducedMotion;
  const runwayHeightClass = prefersReducedMotion
    ? 'min-h-[96svh]'
    : seamless
      ? 'min-h-[185svh]'
      : 'min-h-[168svh]';

  return (
    <div ref={runwayRef} className={`relative w-full ${runwayHeightClass}`}>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between bg-[#efe5d2]">
        <CoorgDioramaArt
          scene={scene}
          backX={prefersReducedMotion ? undefined : backX}
          backY={prefersReducedMotion ? undefined : backY}
          zoomScale={prefersReducedMotion ? undefined : zoomScale}
          foliageSpread={prefersReducedMotion ? undefined : foliageSpread}
          frontY={prefersReducedMotion ? undefined : frontY}
          atmosphereProgress={prefersReducedMotion ? undefined : smoothProgress}
          priority={priority}
          isActive={isActive}
          shouldLoad={shouldLoad}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[7] pointer-events-none"
          style={{ background: skyVeilGradient }}
        />

        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-16 z-[8] pointer-events-none"
          style={{
            background: seamless
              ? 'linear-gradient(180deg, rgba(16,28,21,0.28) 0%, rgba(16,28,21,0) 100%)'
              : 'linear-gradient(180deg, rgba(246,240,228,0.65) 0%, rgba(246,240,228,0) 100%)',
          }}
        />

        {animateOverlays && seamless && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: exitVeilOpacity }}
            className="absolute inset-0 z-[15] bg-[#101c14] pointer-events-none"
          />
        )}

        <div className="relative z-20 max-w-6xl w-full mx-auto px-10 pt-28">
          <div className={`max-w-2xl flex flex-col space-y-2.5 ${skyAlign}`}>
            <motion.div
              style={animateOverlays ? { opacity: eyebrowOpacity } : undefined}
              className="inline-flex items-center gap-2 text-[11px] font-sub font-semibold tracking-[0.24em] uppercase text-[#1c452f]"
            >
              {sceneNumber && (
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#1f4a33] tabular-nums">
                  {sceneNumber}
                </span>
              )}
              {sceneNumber && (
                <span className="w-4 h-px bg-[#1f4a33]/55" aria-hidden="true" />
              )}
              <span
                style={{
                  textShadow: '0 1px 12px rgba(251, 246, 234, 0.96)',
                }}
              >
                {eyebrow || palette.eyebrow}
              </span>
            </motion.div>

            <motion.div
              style={animateOverlays ? { opacity: titleOpacity, y: titleY } : undefined}
            >
              <HeadingTag
                className="text-5xl lg:text-[56px] font-display font-bold text-[#1e140c] tracking-tight leading-[1.06]"
                style={{
                  textWrap: 'balance',
                  textShadow:
                    '0 1px 20px rgba(251, 246, 234, 0.96), 0 0 38px rgba(251, 246, 234, 0.74)',
                }}
              >
                {heading}
              </HeadingTag>
            </motion.div>

            {subtitle && (
              <motion.p
                style={animateOverlays ? { opacity: descOpacity, y: descY } : undefined}
                className="text-base md:text-lg font-display italic font-medium text-[#2c1f14] max-w-xl leading-snug"
              >
                <span
                  style={{
                    textShadow:
                      '0 1px 16px rgba(251, 246, 234, 0.98), 0 0 28px rgba(251, 246, 234, 0.78)',
                  }}
                >
                  {subtitle}
                </span>
              </motion.p>
            )}
          </div>
        </div>

        <div className="relative z-20 w-full">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
            style={{
              background:
                'linear-gradient(0deg, rgba(14,25,18,0.82) 0%, rgba(14,25,18,0.36) 54%, rgba(14,25,18,0) 100%)',
            }}
          />

          <motion.div
            style={animateOverlays ? { opacity: factsOpacity, y: factsY } : undefined}
            className="relative z-10 max-w-6xl mx-auto px-10 pb-9 pr-56"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[#fbf7ee]">
              <span className="inline-flex items-center gap-1.5 text-xs font-sub tracking-[0.12em] uppercase text-[#edd39b]">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{facts?.location || palette.locationTag}</span>
              </span>

              {facts?.distance && (
                <span className="inline-flex items-center gap-1.5 text-[13px] text-[#f4ede0] tabular-nums">
                  <Navigation className="w-3.5 h-3.5 text-[#edd39b] shrink-0" aria-hidden="true" />
                  <span>{facts.distance}</span>
                </span>
              )}

              {facts?.timingFee && (
                <span className="inline-flex items-center gap-1.5 text-[13px] text-[#f4ede0] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#edd39b] shrink-0" aria-hidden="true" />
                  <span>{facts.timingFee}</span>
                </span>
              )}
            </div>
          </motion.div>

          {animateOverlays && seamless && (
            <div
              aria-hidden="true"
              className="absolute bottom-0 inset-x-0 h-[2px] bg-white/15 overflow-hidden pointer-events-none"
            >
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#e6c785]/85"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Full-Bleed Atmospheric Chapter Divider (used for non-flagship guides across the blog)
 */
function ChapterTransitionBand({
  scene,
  eyebrow,
  heading,
  subtitle,
  sceneNumber,
  headingAs = 'h2',
  priority = false,
}: SceneTransitionBandProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const runwayRef = useRef<HTMLDivElement>(null);
  const { isActive, shouldLoad } = useSceneViewport(runwayRef, priority);
  const palette = SCENE_PALETTES[scene];
  const cam = palette.motion;
  const HeadingTag = headingAs;

  const skyAlign =
    palette.titleAlign === 'right'
      ? 'md:ml-auto md:mr-4 md:text-right md:items-end'
      : palette.titleAlign === 'left'
        ? 'md:mr-auto md:ml-4 md:text-left md:items-start'
        : 'mx-auto text-center items-center';

  const skyVeilGradient =
    palette.titleAlign === 'right'
      ? 'radial-gradient(ellipse 56% 34% at 68% 23%, rgba(251,246,234,0.78) 0%, rgba(251,246,234,0.34) 54%, rgba(251,246,234,0) 86%)'
      : palette.titleAlign === 'left'
        ? 'radial-gradient(ellipse 56% 34% at 34% 23%, rgba(251,246,234,0.78) 0%, rgba(251,246,234,0.34) 54%, rgba(251,246,234,0) 86%)'
        : 'radial-gradient(ellipse 68% 34% at 50% 22%, rgba(251,246,234,0.8) 0%, rgba(251,246,234,0.32) 52%, rgba(251,246,234,0) 84%)';

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 28,
    restDelta: 0.001,
  });
  const backY = useTransform(smoothProgress, [0, 1], cam.panY);
  const zoomScale = useTransform(smoothProgress, [0, 1], cam.scale);
  const foliageSpread = useTransform(smoothProgress, [0.04, 0.9], [0, cam.foliageSpread]);
  const frontY = useTransform(smoothProgress, [0, 1], [14, -18]);

  const useDesktopScroll = !isMobile && !prefersReducedMotion;

  return (
    <div
      ref={runwayRef}
      className="relative w-full min-h-[70svh] md:min-h-[82svh] overflow-hidden flex flex-col justify-between bg-[#efe5d2]"
    >
      <CoorgDioramaArt
        scene={scene}
        backY={useDesktopScroll ? backY : undefined}
        zoomScale={useDesktopScroll ? zoomScale : undefined}
        foliageSpread={useDesktopScroll ? foliageSpread : undefined}
        frontY={useDesktopScroll ? frontY : undefined}
        priority={priority}
        isActive={isActive}
        shouldLoad={shouldLoad}
        isMobile={isMobile}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[7] pointer-events-none"
        style={{ background: skyVeilGradient }}
      />

      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-20 z-[8] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(246,240,228,0.85) 0%, rgba(246,240,228,0) 100%)',
        }}
      />

      <div className="relative z-20 max-w-6xl w-full mx-auto px-6 sm:px-10 pt-16 sm:pt-20">
        <div className={`max-w-2xl flex flex-col space-y-2.5 ${skyAlign}`}>
          <span className="text-[11px] font-sub font-semibold tracking-[0.24em] uppercase text-[#1c452f]">
            {sceneNumber ? `${sceneNumber} · ` : ''}
            {eyebrow || palette.eyebrow}
          </span>
          <HeadingTag
            className="text-3xl sm:text-4xl lg:text-[48px] font-display font-bold text-[#1e140c] tracking-tight leading-[1.08]"
            style={{
              textWrap: 'balance',
              textShadow: '0 1px 18px rgba(251, 246, 234, 0.94)',
            }}
          >
            {heading}
          </HeadingTag>
          {subtitle && (
            <p
              className="text-sm sm:text-base font-display italic text-[#2c1f14] max-w-xl"
              style={{
                textShadow: '0 1px 14px rgba(251, 246, 234, 0.95)',
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 z-[8] pointer-events-none"
        style={{
          background:
            'linear-gradient(0deg, rgba(246,240,228,1) 0%, rgba(246,240,228,0.6) 55%, rgba(246,240,228,0) 100%)',
        }}
      />
    </div>
  );
}

const SceneTransitionBand = memo(function SceneTransitionBand(props: SceneTransitionBandProps) {
  const isMobile = useIsMobile();

  if (props.fullScreen) {
    return isMobile ? (
      <MobileFullScreenScene {...props} />
    ) : (
      <DesktopFullScreenScene {...props} />
    );
  }

  return <ChapterTransitionBand {...props} />;
});

export default SceneTransitionBand;
