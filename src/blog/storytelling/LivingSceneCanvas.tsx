import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import type { ScenePalette } from './sceneThemes';

interface LivingSceneCanvasProps {
  palette: ScenePalette;
  /** Compact cards use lighter particle density for instant scroll smoothness */
  compact?: boolean;
  /** Mobile viewports cap DPR at 1, reduce particle density, and run at ~30fps */
  isMobile?: boolean;
  /** Keep mobile destination artwork free of sun/mist screen washes so colours stay rich and sharp */
  preserveImageVibrancy?: boolean;
}

interface PollenMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  alpha: number;
}

interface WaterfallStreak {
  zoneIdx: number;
  rx: number;
  ry: number;
  speed: number;
  len: number;
  width: number;
  alpha: number;
}

interface RiverRipple {
  zoneIdx: number;
  rx: number;
  ry: number;
  speed: number;
  len: number;
  phase: number;
  alpha: number;
}

interface MistPuff {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  alpha: number;
  phase: number;
}

/**
 * Real HTML5 2D Canvas natural environmental animation layered over each
 * hand-painted botanical Coorg scene:
 * - Calibrated falling waterfall & spillway water streaks + foaming plunge mist
 * - Flowing river currents & shimmering Kalyani / courtyard pool reflections
 * - Soft natural diagonal sunlight rays
 * - Drifting watercolor valley mist & high-altitude cloud sea
 * - Gentle Tibetan prayer-flag breeze shimmer (Namdroling Monastery)
 * - Subtle sunlit forest pollen motes
 *
 * Performance:
 * - Completely halts requestAnimationFrame when off-screen via IntersectionObserver
 *   and when the browser tab is hidden (0% CPU/GPU usage for off-screen scenes).
 * - Caps DPR at 1.5 and disables motion cleanly under prefers-reduced-motion.
 */
export default function LivingSceneCanvas({
  palette,
  compact = false,
  isMobile = false,
  preserveImageVibrancy = false,
}: LivingSceneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let isRunning = false;
    let isVisible = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const lightweight = compact || isMobile;

    const moteCount = lightweight ? 10 : 28;
    const motes: PollenMote[] = Array.from({ length: moteCount }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: 0.14 + ((i * 41) % 78) / 100,
      vx: 0.0038 + (i % 5) * 0.0016,
      vy: -0.002 - (i % 4) * 0.0009,
      r: 1.1 + (i % 4) * 0.55,
      phase: i * 1.17,
      alpha: 0.2 + (i % 5) * 0.075,
    }));

    const waterfallStreaks: WaterfallStreak[] = [];
    const riverRipples: RiverRipple[] = [];

    palette.waterZones.forEach((zone, zoneIdx) => {
      const intensity = zone.intensity ?? 1;
      if (zone.kind === 'waterfall' || zone.kind === 'spillway') {
        const count = Math.round((lightweight ? 14 : 34) * intensity);
        for (let i = 0; i < count; i++) {
          waterfallStreaks.push({
            zoneIdx,
            rx: (i * 0.6180339) % 1,
            ry: (i * 0.371) % 1,
            speed: (zone.kind === 'waterfall' ? 0.56 : 0.44) + (i % 6) * 0.06,
            len: (zone.kind === 'waterfall' ? 0.16 : 0.24) + (i % 4) * 0.05,
            width: 1.1 + (i % 3) * 0.9,
            alpha: 0.34 + (i % 5) * 0.09,
          });
        }
      } else {
        const count = Math.round((lightweight ? 11 : 26) * intensity);
        for (let i = 0; i < count; i++) {
          riverRipples.push({
            zoneIdx,
            rx: (i * 0.6180339) % 1,
            ry: 0.08 + ((i * 0.413) % 1) * 0.84,
            speed:
              zone.kind === 'river'
                ? 0.09 + (i % 5) * 0.022
                : zone.kind === 'pool'
                  ? 0.024 + (i % 4) * 0.01
                  : 0.04 + (i % 4) * 0.012,
            len: zone.kind === 'pool' ? 0.1 + (i % 4) * 0.035 : 0.12 + (i % 5) * 0.04,
            phase: i * 0.93,
            alpha: 0.28 + (i % 5) * 0.075,
          });
        }
      }
    });

    const mistCount = palette.cloudSea ? (lightweight ? 4 : 11) : lightweight ? 3 : 7;
    const mistPuffs: MistPuff[] = Array.from({ length: mistCount }, (_, i) => ({
      x: (i / mistCount) * 1.35 - 0.18,
      y: palette.mistBandY + ((i % 3) - 1) * (palette.cloudSea ? 0.07 : 0.035),
      rx: (palette.cloudSea ? 0.22 : 0.17) + (i % 3) * 0.06,
      ry: (palette.cloudSea ? 0.08 : 0.048) + (i % 2) * 0.022,
      vx: (palette.cloudSea ? 0.011 : 0.007) + (i % 3) * 0.0025,
      alpha: palette.cloudSea ? 0.28 + (i % 3) * 0.06 : 0.16 + (i % 3) * 0.04,
      phase: i * 1.4,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = isMobile || rect.width < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getCoverTransform = () => {
      const artAspect = 16 / 9;
      const boxAspect = width / Math.max(height, 1);
      const isMobile = width < 768;

      let fx: number;
      let fy: number;
      let scale: number;
      let shiftY = 0;

      if (isMobile) {
        fx = palette.mobileFraming.focalX / 100;
        fy = palette.mobileFraming.focalY / 100;
        scale = preserveImageVibrancy ? 1 : palette.mobileFraming.scale;
        shiftY = preserveImageVibrancy ? 0 : (palette.mobileFraming.shiftY / 100) * height;
      } else {
        const parts = palette.focalPosition.split(/\s+/);
        fx = (parseFloat(parts[0]) || 50) / 100;
        fy = (parseFloat(parts[1]) || 50) / 100;
        scale = 1.09;
      }

      // Compute exact unscaled object-cover rect, then apply CSS center-origin scale + shiftY
      let baseW: number;
      let baseH: number;
      if (boxAspect > artAspect) {
        baseW = width;
        baseH = baseW / artAspect;
      } else {
        baseH = height;
        baseW = baseH * artAspect;
      }
      const baseX = (width - baseW) * fx;
      const baseY = (height - baseH) * fy;

      const drawW = baseW * scale;
      const drawH = baseH * scale;
      const offsetX = width * 0.5 + (baseX - width * 0.5) * scale;
      const offsetY = height * 0.5 + (baseY - height * 0.5) * scale + shiftY;
      return { offsetX, offsetY, drawW, drawH };
    };

    const isWarm = Boolean(palette.warmLight);
    let lastTs = performance.now();
    let elapsed = 0;

    const renderFrame = (ts: number) => {
      if (!isVisible || document.hidden) {
        isRunning = false;
        return;
      }
      rafId = window.requestAnimationFrame(renderFrame);

      if (width < 10 || height < 10) {
        lastTs = ts;
        return;
      }

      // Throttle mobile frames to ~30fps to preserve smooth touch scrolling
      if ((isMobile || width < 768) && ts - lastTs < 30) {
        return;
      }

      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const { offsetX, offsetY, drawW, drawH } = getCoverTransform();
      const mapX = (nx: number) => offsetX + nx * drawW;
      const mapY = (ny: number) => offsetY + ny * drawH;

      // 1. Natural Volumetric Sunlight Glow & Slow Drifting Shafts (skipped when preserveImageVibrancy is enabled)
      if (!preserveImageVibrancy) {
      const sunX = mapX(palette.sunOrigin.x);
      const sunY = mapY(palette.sunOrigin.y);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const sunPulse = 0.88 + Math.sin(elapsed * 0.65) * 0.12;
      const haloGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, drawW * 0.22);
      haloGrad.addColorStop(
        0,
        isWarm
          ? `rgba(255, 224, 156, ${0.28 * sunPulse})`
          : `rgba(255, 244, 206, ${0.24 * sunPulse})`
      );
      haloGrad.addColorStop(
        0.48,
        isWarm
          ? `rgba(248, 200, 120, ${0.12 * sunPulse})`
          : `rgba(255, 238, 192, ${0.09 * sunPulse})`
      );
      haloGrad.addColorStop(1, 'rgba(255, 238, 192, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, drawW * 0.22, 0, Math.PI * 2);
      ctx.fill();

      for (let b = 0; b < 3; b++) {
        const sway = Math.sin(elapsed * 0.24 + b * 1.9) * 0.04;
        const angle = 2.05 + b * 0.24 + sway;
        const beamLen = drawH * 0.82;
        const spread = 0.11 + b * 0.024;
        const beamAlpha = (isWarm ? 0.08 : 0.065) * (0.72 + 0.28 * Math.sin(elapsed * 0.45 + b));

        const grad = ctx.createLinearGradient(
          sunX,
          sunY,
          sunX + Math.cos(angle) * beamLen,
          sunY + Math.sin(angle) * beamLen
        );
        grad.addColorStop(
          0,
          isWarm ? `rgba(255, 232, 174, ${beamAlpha})` : `rgba(255, 246, 218, ${beamAlpha})`
        );
        grad.addColorStop(1, 'rgba(255, 246, 218, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(
          sunX + Math.cos(angle - spread) * beamLen,
          sunY + Math.sin(angle - spread) * beamLen
        );
        ctx.lineTo(
          sunX + Math.cos(angle + spread) * beamLen,
          sunY + Math.sin(angle + spread) * beamLen
        );
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Drifting Valley Mist & High-Altitude Cloud Sea
      ctx.save();
      for (const puff of mistPuffs) {
        puff.x += puff.vx * dt;
        if (puff.x > 1.24) puff.x = -0.24;
        const px = mapX(puff.x);
        const py = mapY(puff.y + Math.sin(elapsed * 0.32 + puff.phase) * 0.007);
        const rx = puff.rx * drawW;
        const ry = puff.ry * drawH;
        const puffAlpha = puff.alpha * (0.82 + 0.18 * Math.sin(elapsed * 0.45 + puff.phase));

        ctx.save();
        ctx.translate(px, py);
        ctx.scale(1, ry / Math.max(rx, 1));
        const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
        g.addColorStop(0, `rgba(252, 249, 241, ${puffAlpha})`);
        g.addColorStop(1, 'rgba(252, 249, 241, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      }

      // 3. Living Waterfall & Spillway Cascades + Rising Plunge Mist
      if (waterfallStreaks.length > 0) {
        ctx.save();
        ctx.lineCap = 'round';
        for (const s of waterfallStreaks) {
          const z = palette.waterZones[s.zoneIdx];
          s.ry = (s.ry + s.speed * dt) % 1;
          const x = mapX(z.x + s.rx * z.w);
          const y1 = mapY(z.y + s.ry * z.h);
          const y2 = mapY(z.y + Math.min(1, s.ry + s.len) * z.h);
          const edgeFade = Math.sin(s.ry * Math.PI);

          const grad = ctx.createLinearGradient(x, y1, x, y2);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.5, `rgba(250, 253, 255, ${s.alpha * edgeFade})`);
          grad.addColorStop(1, 'rgba(220, 244, 248, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = s.width;
          ctx.beginPath();
          ctx.moveTo(x, y1);
          ctx.lineTo(x + Math.sin(elapsed * 2 + s.rx * 8) * 1.4, y2);
          ctx.stroke();
        }

        palette.waterZones.forEach((z, idx) => {
          if (z.kind !== 'waterfall' && z.kind !== 'spillway') return;
          for (let m = 0; m < 4; m++) {
            const cycle = (elapsed * 0.42 + m * 0.25 + idx * 0.13) % 1;
            const mx = mapX(z.x + (0.18 + m * 0.22) * z.w + Math.sin(elapsed + m) * 0.01);
            const my = mapY(z.y + z.h * (0.97 - cycle * 0.18));
            const mr = (0.045 + cycle * 0.045) * drawW * (z.w / 0.16);
            const alpha = Math.sin(cycle * Math.PI) * 0.34;
            const sg = ctx.createRadialGradient(mx, my, 0, mx, my, Math.max(mr, 8));
            sg.addColorStop(0, `rgba(252, 254, 255, ${alpha})`);
            sg.addColorStop(1, 'rgba(252, 254, 255, 0)');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(mx, my, Math.max(mr, 8), 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.restore();
      }

      // 4. Living River Currents, Reservoir Shimmer & Sacred Tank / Pool Caustics
      if (riverRipples.length > 0) {
        ctx.save();
        ctx.lineCap = 'round';
        for (const r of riverRipples) {
          const z = palette.waterZones[r.zoneIdx];
          r.rx = (r.rx + r.speed * dt) % 1;
          const x1 = mapX(z.x + r.rx * z.w);
          const x2 = mapX(z.x + Math.min(1, r.rx + r.len) * z.w);
          const yBase = mapY(z.y + r.ry * z.h);
          const wave = Math.sin(elapsed * 2.1 + r.phase) * (z.kind === 'river' ? 2.3 : 1.0);
          const edgeFade = Math.sin(r.rx * Math.PI);
          const shimmer = 0.65 + 0.35 * Math.sin(elapsed * 2.6 + r.phase * 1.3);

          const grad = ctx.createLinearGradient(x1, yBase, x2, yBase);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(
            0.5,
            isWarm
              ? `rgba(255, 244, 214, ${r.alpha * edgeFade * shimmer})`
              : `rgba(246, 253, 255, ${r.alpha * edgeFade * shimmer})`
          );
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = z.kind === 'river' ? 1.8 : 1.35;
          ctx.beginPath();
          ctx.moveTo(x1, yBase);
          ctx.quadraticCurveTo((x1 + x2) * 0.5, yBase + wave, x2, yBase + wave * 0.35);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. Gentle Temple Prayer-Flag Breeze Ripple & Warm Roof Shimmer (skipped when preserveImageVibrancy is enabled)
      if (palette.hasPrayerFlags && !preserveImageVibrancy) {
        ctx.save();
        const shimmerAlpha = 0.13 + 0.06 * Math.sin(elapsed * 1.6);
        const flagGlow = ctx.createRadialGradient(
          mapX(0.36),
          mapY(0.45),
          10,
          mapX(0.36),
          mapY(0.45),
          drawW * 0.22
        );
        flagGlow.addColorStop(0, `rgba(255, 218, 128, ${shimmerAlpha})`);
        flagGlow.addColorStop(1, 'rgba(255, 218, 128, 0)');
        ctx.fillStyle = flagGlow;
        ctx.beginPath();
        ctx.arc(mapX(0.36), mapY(0.45), drawW * 0.22, 0, Math.PI * 2);
        ctx.fill();

        // Subtle sunlit breeze wave over the prayer-flag lines
        const flagColors = [
          'rgba(46, 108, 178, 0.22)',
          'rgba(248, 245, 236, 0.22)',
          'rgba(196, 58, 42, 0.22)',
          'rgba(44, 130, 78, 0.22)',
          'rgba(228, 178, 52, 0.24)',
        ];
        for (let f = 0; f < 5; f++) {
          const fx = mapX(0.18 + f * 0.055);
          const fy = mapY(0.36 + f * 0.022 + Math.sin(elapsed * 2.2 + f * 0.9) * 0.008);
          const flutter = Math.sin(elapsed * 2.8 + f * 1.1) * 5;
          ctx.fillStyle = flagColors[f];
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(fx + 14, fy + 2 + flutter * 0.3);
          ctx.lineTo(fx + 12 + flutter * 0.4, fy + 16);
          ctx.lineTo(fx - 2 + flutter * 0.3, fy + 14);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 6. Floating Sunlit Forest Pollen Motes
      ctx.save();
      for (const m of motes) {
        m.x += (m.vx + Math.sin(elapsed * 0.7 + m.phase) * 0.002) * dt;
        m.y += (m.vy + Math.cos(elapsed * 0.6 + m.phase) * 0.0015) * dt;
        if (m.x > 1.03) m.x = -0.02;
        if (m.y < 0.08) m.y = 0.92;

        const mx = mapX(m.x);
        const my = mapY(m.y);
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * 1.8 + m.phase);
        ctx.fillStyle = isWarm
          ? `rgba(255, 228, 162, ${m.alpha * twinkle})`
          : `rgba(255, 246, 214, ${m.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const startLoop = () => {
      if (isRunning || !isVisible || document.hidden) return;
      isRunning = true;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (!isRunning) return;
      isRunning = false;
      window.cancelAnimationFrame(rafId);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const nowVisible = Boolean(entries[0]?.isIntersecting);
              isVisible = nowVisible;
              if (nowVisible) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { rootMargin: '120px 0px' }
          )
        : null;

    if (io) {
      io.observe(canvas);
    } else {
      isVisible = true;
      startLoop();
    }

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ro?.disconnect();
      io?.disconnect();
    };
  }, [palette, compact, isMobile, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-[4]"
    />
  );
}
