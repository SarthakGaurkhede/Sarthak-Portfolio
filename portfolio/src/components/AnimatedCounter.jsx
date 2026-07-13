import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ value, suffix = '', duration = 1400, isText = false }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(isText ? value : 0);
  const started = useRef(false);

  useEffect(() => {
    if (isText) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const target = Number(value);
            const start = performance.now();
            function tick(now) {
              const t = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - t, 3);
              setDisplay(Math.round(target * eased));
              if (t < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, duration, isText]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
