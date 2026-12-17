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
    const context = canvas.getContext('2d');
    if (!context) return;

    let cancelled = false;
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    const scrollObj = { frame: 0 };

    const render = () => {
      const targetIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(scrollObj.frame)));
      // Fall back to nearest already-loaded frame if target frame is still downloading
      let img = images[targetIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prev = images[targetIndex - offset];
          if (prev?.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = images[targetIndex + offset];
          if (next?.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih);
      const x = cw / 2 - (iw / 2) * scale;
      const y = ch / 2 - (ih / 2) * scale;

      context.clearRect(0, 0, cw, ch);
      context.drawImage(img, x, y, iw * scale, ih * scale);
    };

    const loadFrame = (indexOneBased: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (indexOneBased === 1) render();
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameSrc(indexOneBased);
        images[indexOneBased - 1] = img;
      });

    // Progressive preload: frame 1 immediately, then keyframe stride (every 6th), then remaining in small batches
    const preloadProgressively = async () => {
      await loadFrame(1);
      if (cancelled) return;

      const keyframes: number[] = [];
      const rest: number[] = [];
      for (let i = 2; i <= FRAME_COUNT; i++) {
        if (i % 6 === 0) keyframes.push(i);
        else rest.push(i);
      }

      const loadInBatches = async (indices: number[], batchSize: number) => {
        for (let i = 0; i < indices.length; i += batchSize) {
          if (cancelled) return;
          await Promise.all(indices.slice(i, i + batchSize).map(loadFrame));
        }
      };

      await loadInBatches(keyframes, 6);
      await loadInBatches(rest, 8);
    };

    preloadProgressively();

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      render();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const tl = gsap.to(scrollObj, {
      frame: FRAME_COUNT - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        start: 0,
        end: "max",
        scrub: 0.5,
      },
      onUpdate: render,
    });

    return () => {
      cancelled = true;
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
