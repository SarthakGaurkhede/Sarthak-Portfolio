import React, { useEffect, useState } from 'react';

export default function Preloader({ progress, done }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setHidden(true), 500);
      return () => clearTimeout(t);
    }
  }, [done]);

  if (hidden) return null;

  return (
    <div
      className={
        'fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-md transition-opacity duration-500 ' +
        (done ? 'opacity-0 pointer-events-none' : 'opacity-100')
      }
    >
      <div className="font-headline-md text-headline-md text-primary tracking-tighter">
        Sarthak<span className="text-secondary">.</span>
      </div>
      <div className="w-56 h-1 bg-surface-variant rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.round(progress * 100))}%` }}
        />
      </div>
      <div className="font-label-caps text-label-caps text-on-surface-variant">
        LOADING {Math.min(100, Math.round(progress * 100))}%
      </div>
    </div>
  );
}
