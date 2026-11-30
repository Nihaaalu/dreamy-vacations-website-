import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import { SCENE_PALETTES, type CoorgSceneId } from './sceneThemes';
import CoorgDioramaArt from './CoorgDioramaArt';

export interface SceneFactSnippet {
  location?: string;
  distance?: string;
}

interface SceneTransitionBandProps {
  scene: CoorgSceneId;
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  sceneNumber?: string;
  headingAs?: 'h2' | 'h3';
  /** Minimal geographical location and optional approximate distance from Kushalnagar */
  facts?: SceneFactSnippet;
  /** Full-screen 100vw × 100svh sticky scroll-driven destination scene */
  fullScreen?: boolean;
  /** Continuous back-to-back destination scene sequence (no parchment gap between scenes) */
  seamless?: boolean;
  /** Prioritize loading the first destination scene image eagerly */
  priority?: boolean;
}

/**
 * Full-screen (`100vw × 100svh`) cinematic illustrated destination scene.
 *
 * Strictly minimal visual overlay so the hand-painted Coorg artwork and subtle
 * living environmental animations remain the hero:
 * - Destination number (`01`–`10`)
 * - Destination title
 * - One short descriptive sentence
 * - Small geographical location label & optional approximate distance from Kushalnagar
 */
export default function SceneTransitionBand({
  scene,
  eyebrow,
  heading,
  subtitle,
  sceneNumber,
  headingAs = 'h2',
  facts,
  fullScreen = false,
  seamless = false,
  priority = false,
}: SceneTransitionBandProps) {
  const prefersReducedMotion = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement>(null);
  const palette = SCENE_PALETTES[scene];
  const cam = palette.motion;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: fullScreen ? ['start start', 'end end'] : ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 28,
    restDelta: 0.001,
  });

  // Per-destination scroll-progress-driven camera pan, vertical tilt, dolly zoom & parting foliage
  const backX = useTransform(smoothProgress, [0, 1], cam.panX);
  const backY = useTransform(smoothProgress, [0, 1], cam.panY);
  const zoomScale = useTransform(smoothProgress, [0, 1], cam.scale);
  const foliageSpread = useTransform(smoothProgress, [0.04, 0.9], [0, cam.foliageSpread]);
  const frontY = useTransform(smoothProgress, [0, 1], [14, -18]);

  // Multi-beat scroll choreography: immediately legible on anchor jump, intensifies through mid-scroll, dissolves cleanly into next scene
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

  if (fullScreen) {
    const animateOverlays = !prefersReducedMotion;
    const runwayHeightClass = prefersReducedMotion
      ? 'min-h-[96svh]'
      : seamless
        ? 'min-h-[142svh] md:min-h-[185svh]'
        : 'min-h-[130svh] md:min-h-[168svh]';

    return (
      <div ref={runwayRef} className={`relative w-full ${runwayHeightClass}`}>
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between bg-[#efe5d2]">
          {/* Edge-to-Edge Hand-Painted Botanical Artwork + Per-Destination Camera & Living Canvas */}
          <CoorgDioramaArt
            scene={scene}
            backX={prefersReducedMotion ? undefined : backX}
            backY={prefersReducedMotion ? undefined : backY}
            zoomScale={prefersReducedMotion ? undefined : zoomScale}
            foliageSpread={prefersReducedMotion ? undefined : foliageSpread}
            frontY={prefersReducedMotion ? undefined : frontY}
            atmosphereProgress={prefersReducedMotion ? undefined : smoothProgress}
            priority={priority}
          />

          {/* Soft Feathered Sky Blend Behind Destination Typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[7] pointer-events-none"
            style={{ background: skyVeilGradient }}
          />

          {/* Subtle Top Seam Blend (Seamless Cinema Edge vs Parchment Edge) */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-16 z-[8] pointer-events-none"
            style={{
              background: seamless
                ? 'linear-gradient(180deg, rgba(16,28,21,0.28) 0%, rgba(16,28,21,0) 100%)'
                : 'linear-gradient(180deg, rgba(246,240,228,0.65) 0%, rgba(246,240,228,0) 100%)',
            }}
          />

          {/* Smooth Cinematic Exit Veil Into Next Destination */}
          {animateOverlays && seamless && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: exitVeilOpacity }}
              className="absolute inset-0 z-[15] bg-[#101c14] pointer-events-none"
            />
          )}

          {/* Upper Sky Minimal Typography: Number, Title & One Short Descriptive Sentence */}
          <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-10 pt-20 sm:pt-28">
            <div className={`max-w-2xl flex flex-col space-y-1.5 sm:space-y-2.5 ${skyAlign}`}>
              <motion.div
                style={animateOverlays ? { opacity: eyebrowOpacity } : undefined}
                className="inline-flex items-center gap-2 text-[11px] font-sub font-semibold tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#1c452f]"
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
                  className="text-[28px] sm:text-5xl lg:text-[56px] font-display font-bold text-[#1e140c] tracking-tight leading-[1.06]"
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
                  className="text-[14px] sm:text-base md:text-lg font-display italic font-medium text-[#2c1f14] max-w-xl leading-snug"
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

          {/* Bottom Atmospheric Scrim + Minimal Location & Distance Label (Clears Floating Buttons) */}
          <div className="relative z-20 w-full">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-44 sm:h-40 pointer-events-none"
              style={{
                background:
                  'linear-gradient(0deg, rgba(14,25,18,0.82) 0%, rgba(14,25,18,0.36) 54%, rgba(14,25,18,0) 100%)',
              }}
            />

            <motion.div
              style={animateOverlays ? { opacity: factsOpacity, y: factsY } : undefined}
              className="relative z-10 max-w-6xl mx-auto px-4 sm:px-10 pb-24 sm:pb-9 sm:pr-56"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[#fbf7ee]">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-sub tracking-[0.12em] uppercase text-[#edd39b]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{facts?.location || palette.locationTag}</span>
                </span>

                {facts?.distance && (
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-[#f4ede0] tabular-nums">
                    <Navigation className="w-3.5 h-3.5 text-[#edd39b] shrink-0" aria-hidden="true" />
                    <span>{facts.distance}</span>
                  </span>
                )}
              </div>
            </motion.div>

            {/* Subtle Scene Scroll-Progress Hairline Along Bottom Edge */}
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

  // Full-Bleed Atmospheric Chapter Divider (used for non-flagship guides across the blog)
  return (
    <div
      ref={runwayRef}
      className="relative w-full min-h-[70svh] md:min-h-[82svh] overflow-hidden flex flex-col justify-between bg-[#efe5d2]"
    >
      <CoorgDioramaArt
        scene={scene}
        backY={prefersReducedMotion ? undefined : backY}
        zoomScale={prefersReducedMotion ? undefined : zoomScale}
        foliageSpread={prefersReducedMotion ? undefined : foliageSpread}
        frontY={prefersReducedMotion ? undefined : frontY}
        priority={priority}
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
