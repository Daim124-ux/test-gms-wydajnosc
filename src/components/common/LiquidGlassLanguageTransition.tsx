'use client';

import React, { createContext, useContext, useCallback } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import './LiquidGlassLanguageTransition.css';

// Global active transition guard
let isGlobalTransitionActive = false;

/**
 * Natural fluid dynamics easing (smooth cosine ease-in-out).
 * Provides continuous, silky-smooth liquid gravity acceleration and deceleration without robotic jerks.
 */
function naturalLiquidFlowEase(t: number): number {
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

/**
 * Generates an organic fluid wave across the viewport width.
 * Simulates viscous fluid cascading down a surface with surface tension and center gravity sag.
 */
function generateFluidPaths(W: number, H: number, progress: number, time: number) {
  // progress goes from 0 to 1
  // Total travel spans from -120px (above viewport) to H + 140px (below viewport)
  const totalTravel = H + 260;
  const currentY = progress * totalTravel - 120;

  const numPoints = 16;
  const bottomPoints: { x: number; y: number }[] = [];
  const topPoints: { x: number; y: number }[] = [];

  const ribbonHeight = 68; // natural thickness of the optical liquid wave front

  for (let i = 0; i <= numPoints; i++) {
    const x = (i / numPoints) * W;
    const nx = x / W; // normalized 0 to 1

    // Viscous fluid waves (natural undulating liquid lobes):
    const w1 = Math.sin(nx * Math.PI * 2.6 + time * 1.6) * 20;
    const w2 = Math.sin(nx * Math.PI * 4.8 - time * 2.2) * 10;
    const w3 = Math.cos(nx * Math.PI * 7.2 + time * 2.8) * 5;

    // Fluid gravity sag (center flows naturally forward under fluid mass):
    const sag = Math.sin(nx * Math.PI) * 22;

    const yBottom = currentY + w1 + w2 + w3 + sag;
    const yTop = yBottom - (ribbonHeight + Math.sin(nx * Math.PI * 3.2 + time * 1.4) * 6);

    bottomPoints.push({ x, y: yBottom });
    topPoints.push({ x, y: yTop });
  }

  // Smooth Catmull-Rom cubic bezier builder
  const buildBezier = (pts: { x: number; y: number }[]) => {
    let path = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)} `;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? 0 : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += `C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} `;
    }
    return path;
  };

  const bottomCurve = buildBezier(bottomPoints);
  const topCurve = buildBezier(topPoints.slice().reverse());

  // 1. Snapshot Clip Path: covers from the wavy fluid line down to the bottom of the viewport
  const snapshotClipD = `${bottomCurve} L ${W},${H + 80} L 0,${H + 80} Z`;

  // 2. Liquid Meniscus Ribbon: closed fluid band right along the wave front
  const meniscusClipD = `${bottomCurve} L ${topPoints[topPoints.length - 1].x.toFixed(1)},${topPoints[topPoints.length - 1].y.toFixed(1)} ${topCurve} Z`;

  // 3. Stroke contour for the meniscus surface tension
  const strokeD = bottomCurve;

  return { snapshotClipD, meniscusClipD, strokeD };
}

export function runLiquidGlassLanguageSweep({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  if (isGlobalTransitionActive || typeof window === 'undefined') return;
  isGlobalTransitionActive = true;

  const sourceRoot = document.getElementById('site-root') || document.body;
  const scrollY = window.scrollY;
  const W = window.innerWidth;
  const H = window.innerHeight;

  // 1. Deep clone the current rendered DOM state
  const clone = sourceRoot.cloneNode(true) as HTMLElement;
  clone.id = 'site-root-snapshot-clone';
  clone.style.transform = `translateY(-${scrollY}px)`;
  clone.style.width = '100%';
  clone.style.pointerEvents = 'none';
  clone.style.userSelect = 'none';

  // Remove any open language dropdowns from snapshot so clone is clean
  const openMenus = clone.querySelectorAll('.language-switcher__menu');
  openMenus.forEach((m) => m.remove());

  // Copy canvas states if any exist
  const origCanvases = sourceRoot.querySelectorAll('canvas');
  const cloneCanvases = clone.querySelectorAll('canvas');
  origCanvases.forEach((orig, i) => {
    const dest = cloneCanvases[i];
    if (dest) {
      dest.width = orig.width;
      dest.height = orig.height;
      const ctx = dest.getContext('2d');
      if (ctx) ctx.drawImage(orig, 0, 0);
    }
  });

  // Initial wave paths at progress 0
  const initialPaths = generateFluidPaths(W, H, 0, 0);

  // 2. Build the natural liquid glass transition overlay
  const overlay = document.createElement('div');
  overlay.className = 'liquid-trans-root';

  overlay.innerHTML = `
    <!-- SVG Definitions for Liquid Dispersion and Organic Clip Paths (full viewport coordinate space) -->
    <svg class="liquid-transition-svg-defs" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none;">
      <defs>
        <filter id="lg-trans-dist" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.007 0.02" numOctaves="3" seed="85" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2.2" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="40" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id="liquid-spill-clip" clipPathUnits="userSpaceOnUse">
          <path id="liquid-spill-clip-path" d="${initialPaths.snapshotClipD}" />
        </clipPath>
        <clipPath id="liquid-meniscus-clip" clipPathUnits="userSpaceOnUse">
          <path id="liquid-meniscus-clip-path" d="${initialPaths.meniscusClipD}" />
        </clipPath>
      </defs>
    </svg>

    <!-- 1. Old Content Snapshot Viewport (Clipped by Organic Fluid Wave) -->
    <div class="liquid-trans-snapshot-viewport">
      <div class="liquid-trans-snapshot-content"></div>
    </div>

    <!-- 2. Pure Optical Refraction Meniscus (Transparent Liquid Lens) -->
    <div class="liquid-wave-refraction"></div>

    <!-- 3. Organic Meniscus Surface Tension Highlight (No Text, No White Box) -->
    <svg class="liquid-trans-svg-overlay" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <!-- Soft organic depth shadow underneath liquid wave -->
      <path id="meniscus-shadow-line" d="${initialPaths.strokeD}" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="3" transform="translate(0, 1.5)" />
      <!-- Delicate natural water specular edge highlight -->
      <path id="meniscus-highlight-line" d="${initialPaths.strokeD}" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="1.8" />
      <!-- Subtle liquid glint -->
      <path id="meniscus-glint-line" d="${initialPaths.strokeD}" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="0.8" />
    </svg>
  `;

  const snapshotContent = overlay.querySelector('.liquid-trans-snapshot-content') as HTMLDivElement;
  if (snapshotContent) {
    snapshotContent.appendChild(clone);
  }

  const spillClipPath = overlay.querySelector('#liquid-spill-clip-path') as SVGPathElement;
  const meniscusClipPath = overlay.querySelector('#liquid-meniscus-clip-path') as SVGPathElement;
  const shadowLine = overlay.querySelector('#meniscus-shadow-line') as SVGPathElement;
  const highlightLine = overlay.querySelector('#meniscus-highlight-line') as SVGPathElement;
  const glintLine = overlay.querySelector('#meniscus-glint-line') as SVGPathElement;

  // Append overlay directly to document.body
  document.body.appendChild(overlay);

  // 3. Trigger client navigation for underlying live page
  onNavigate();

  // 4. Smooth fluid gravity animation loop
  const duration = 1400; // ms - silky, natural pour speed
  const startTime = performance.now();
  let animationFrameId: number;

  const step = (now: number) => {
    const elapsed = now - startTime;
    const rawProgress = Math.min(1, elapsed / duration);
    const easedProgress = naturalLiquidFlowEase(rawProgress);
    const time = elapsed / 1000;

    const { snapshotClipD, meniscusClipD, strokeD } = generateFluidPaths(W, H, easedProgress, time);

    if (spillClipPath) spillClipPath.setAttribute('d', snapshotClipD);
    if (meniscusClipPath) meniscusClipPath.setAttribute('d', meniscusClipD);
    if (shadowLine) shadowLine.setAttribute('d', strokeD);
    if (highlightLine) highlightLine.setAttribute('d', strokeD);
    if (glintLine) glintLine.setAttribute('d', strokeD);

    // Maintain stable scroll position across route changes and layout re-renders
    if (window.scrollY !== scrollY) {
      window.scrollTo({ top: scrollY, behavior: 'instant' });
    }

    if (rawProgress < 1) {
      animationFrameId = requestAnimationFrame(step);
    } else {
      // Fluid sweep completely off screen: gentle fadeout cleanup
      overlay.classList.add('is-fading-out');
      setTimeout(() => {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
        isGlobalTransitionActive = false;
      }, 300);
    }
  };

  animationFrameId = requestAnimationFrame(step);
}

interface TransitionContextType {
  isTransitioning: boolean;
  triggerLanguageTransition: (targetLocale: string) => void;
}

const LanguageTransitionContext = createContext<TransitionContextType>({
  isTransitioning: false,
  triggerLanguageTransition: () => {},
});

export const useLanguageTransition = () => useContext(LanguageTransitionContext);

export function LanguageTransitionProvider({ children }: { children: React.ReactNode }) {
  const currentLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const triggerLanguageTransition = useCallback((nextLocale: string) => {
    if (nextLocale === currentLocale || isGlobalTransitionActive) return;

    const currentScrollY = window.scrollY;

    runLiquidGlassLanguageSweep({
      onNavigate: () => {
        router.replace(pathname, { locale: nextLocale, scroll: false });
        // Immediately restore scroll position if browser attempted to reset to top
        requestAnimationFrame(() => {
          if (window.scrollY !== currentScrollY) {
            window.scrollTo({ top: currentScrollY, behavior: 'instant' });
          }
        });
      },
    });
  }, [currentLocale, pathname, router]);

  return (
    <LanguageTransitionContext.Provider value={{ isTransitioning: isGlobalTransitionActive, triggerLanguageTransition }}>
      {children}
    </LanguageTransitionContext.Provider>
  );
}
