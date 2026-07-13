import React, { useEffect, useRef, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { person } from '../data/content.js';

const FRAME_COUNT = 100;
const frameUrl = (i) => `/frames/frame-${String(i).padStart(3, '0')}.jpg`;

export default function Hero({ onHeroProgress }) {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const imagesRef = useRef([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // Preload the image sequence, reporting progress upward for the preloader.
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const imgs = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = frameUrl(i);
      img.onload = img.onerror = () => {
        if (cancelled) return;
        loaded += 1;
        setLoadedCount(loaded);
        onHeroProgress && onHeroProgress(loaded / FRAME_COUNT);
      };
      imgs.push(img);
    }
    imagesRef.current = imgs;
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Draw the current frame based on scroll position within the pinned section.
  useEffect(() => {
    function onScroll() {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0;
      setScrollProgress(progress);
      if (progress > 0.92) setRevealed(true);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const frameIdx = Math.min(FRAME_COUNT - 1, Math.floor(scrollProgress * (FRAME_COUNT - 1)));
    const img = imagesRef.current[frameIdx];
    if (img && img.complete && img.naturalWidth) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // cover-fit
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = w / h;
      let dw, dh, dx, dy;
      if (imgRatio > boxRatio) {
        dh = h;
        dw = h * imgRatio;
        dx = (w - dw) / 2;
        dy = 0;
      } else {
        dw = w;
        dh = w / imgRatio;
        dx = 0;
        dy = (h - dh) / 2;
      }
      ctx.globalAlpha = 0.55;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
    }
  }, [scrollProgress, loadedCount]);

  const loadProgress = loadedCount / FRAME_COUNT;

  return (
    <section ref={sectionRef} className="relative" style={{ height: '280vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />

        <div
          className="relative z-10 max-w-4xl text-center px-margin-mobile transition-all duration-700"
          style={{
            opacity: revealed ? 1 : 1,
            transform: `translateY(${revealed ? 0 : (1 - scrollProgress) * 20}px)`,
          }}
        >
          <div className="font-label-caps text-label-caps text-secondary mb-md tracking-[0.2em] uppercase">
            / ENGINEER_PROFILE.JSON
          </div>
          <h1 className="font-display-lg text-[42px] sm:text-display-lg text-primary mb-sm leading-tight">
            <span className="block">{person.firstName}</span>
            <span className="block">{person.middleName}</span>
            <span className="block text-on-surface">{person.lastName}</span>
          </h1>
          <p className="font-headline-md text-headline-md text-secondary mb-sm">{person.tagline}</p>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto mb-lg">
            {person.summary}
          </p>
          <div className="flex flex-wrap justify-center gap-md">
            <Link
              to="/projects"
              className="bg-primary text-on-primary font-label-caps text-label-caps px-lg py-sm rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all"
            >
              View Work
            </Link>
            <Link
              to="/contact"
              className="border border-outline-variant text-on-surface font-label-caps text-label-caps px-lg py-sm rounded-xl hover:bg-surface-variant transition-colors"
            >
              Get In Touch
            </Link>
          </div>
          {loadProgress < 1 && (
            <div className="mt-lg font-label-caps text-[10px] text-outline">
              LOADING SEQUENCE {Math.round(loadProgress * 100)}%
            </div>
          )}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-xs opacity-50">
          <span className="font-label-caps text-[10px]">SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
}
