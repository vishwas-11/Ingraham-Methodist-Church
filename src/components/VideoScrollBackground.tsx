"use client";

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FRAME_COUNT = 230;
const getFrameSrc = (index: number) =>
  `/new-hero/ezgif-frame-${index.toString().padStart(3, '0')}.webp`;

export default function VideoScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const checkMotion = () => setPrefersReducedMotion(motionQuery.matches);

    checkViewport();
    checkMotion();

    window.addEventListener('resize', checkViewport);
    motionQuery.addEventListener('change', checkMotion);
    return () => {
      window.removeEventListener('resize', checkViewport);
      motionQuery.removeEventListener('change', checkMotion);
    };
  }, []);

  useEffect(() => {
    if (isMobile || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    let cancelled = false;
    const images: (HTMLImageElement | undefined)[] = new Array(FRAME_COUNT);
    const scrollObj = { frame: 0 };
    let lastDrawnIndex = -1;

    const drawFrame = (force = false) => {
      const targetIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(scrollObj.frame)));

      let resolvedIndex = targetIndex;
      let img = images[targetIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        img = undefined;
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prevIdx = targetIndex - offset;
          const prev = prevIdx >= 0 ? images[prevIdx] : undefined;
          if (prev?.complete && prev.naturalWidth > 0) {
            img = prev;
            resolvedIndex = prevIdx;
            break;
          }
          const nextIdx = targetIndex + offset;
          const next = nextIdx < FRAME_COUNT ? images[nextIdx] : undefined;
          if (next?.complete && next.naturalWidth > 0) {
            img = next;
            resolvedIndex = nextIdx;
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;
      if (!force && resolvedIndex === lastDrawnIndex) return;
      lastDrawnIndex = resolvedIndex;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih);
      const x = cw / 2 - (iw / 2) * scale;
      const y = ch / 2 - (ih / 2) * scale;

      // Full-bleed cover draw without clearRect avoids 1-frame flash between frames
      context.drawImage(img, x, y, iw * scale, ih * scale);
    };

    const loadFrame = (indexOneBased: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        const img = new Image();
        img.decoding = 'async';
        img.onload = async () => {
          try {
            if (typeof img.decode === 'function') {
              await img.decode();
            }
          } catch {
            // Ignore decode errors and fall back to standard drawImage
          }
          if (cancelled) return resolve();
          images[indexOneBased - 1] = img;

          const activeTarget = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(scrollObj.frame)));
          if (indexOneBased === 1 || Math.abs(indexOneBased - 1 - activeTarget) <= 2) {
            drawFrame(true);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameSrc(indexOneBased);
      });

    // Sequential batched preloading so top-of-page frames are 100% ready first
    const preloadSequentially = async () => {
      await loadFrame(1);
      if (cancelled) return;

      const batchSize = 8;
      for (let start = 2; start <= FRAME_COUNT; start += batchSize) {
        if (cancelled) return;
        const batch: Promise<void>[] = [];
        for (let i = start; i < start + batchSize && i <= FRAME_COUNT; i++) {
          batch.push(loadFrame(i));
        }
        await Promise.all(batch);
      }
    };

    preloadSequentially();

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      drawFrame(true);
      ScrollTrigger.refresh();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Refresh ScrollTrigger when dynamic sections (e.g., Footer) change total scroll height
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    const bodyObserver = new ResizeObserver(() => {
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 120);
    });
    bodyObserver.observe(document.body);

    const tl = gsap.to(scrollObj, {
      frame: FRAME_COUNT - 1,
      ease: "none",
      scrollTrigger: {
        start: 0,
        end: "max",
        scrub: 0.35,
        invalidateOnRefresh: true,
      },
      onUpdate: () => drawFrame(false),
    });

    return () => {
      cancelled = true;
      if (refreshTimer) clearTimeout(refreshTimer);
      bodyObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    };
  }, [isMobile, prefersReducedMotion]);

  if (isMobile || prefersReducedMotion) {
    return (
      <div className="fixed top-0 left-0 w-screen h-[100dvh] -z-10 pointer-events-none bg-black">
        <img
          src="/ingraham_logo_5.webp"
          alt="Ingraham Logo Background"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[70%_center] brightness-[0.65]"
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-screen h-[100dvh] -z-10 pointer-events-none"
    />
  );
}
