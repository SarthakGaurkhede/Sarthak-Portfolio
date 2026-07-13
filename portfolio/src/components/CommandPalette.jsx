import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useRouter } from '../lib/router.jsx';

const PAGES = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/about', label: 'About', icon: 'person' },
  { to: '/experience', label: 'Experience', icon: 'work' },
  { to: '/education', label: 'Education & Achievements', icon: 'school' },
  { to: '/skills', label: 'Skills', icon: 'bolt' },
  { to: '/projects', label: 'Projects', icon: 'deployed_code' },
  { to: '/dashboard', label: 'Developer Dashboard', icon: 'dashboard' },
  { to: '/blog', label: 'Blog', icon: 'article' },
  { to: '/contact', label: 'Contact', icon: 'mail' },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const { navigate } = useRouter();

  const results = useMemo(() => {
    if (!query.trim()) return PAGES;
    const q = query.toLowerCase();
    return PAGES.filter((p) => p.label.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const go = (to) => {
    navigate(to);
    setOpen(false);
  };

  const onKeyNav = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      if (results[activeIndex]) go(results[activeIndex].to);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="glass-panel w-full max-w-lg rounded-xl overflow-hidden border border-primary/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-sm px-md py-sm border-b border-outline-variant/20">
          <span className="material-symbols-outlined text-on-surface-variant">search</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onKeyNav}
            placeholder="Jump to a page…"
            className="bg-transparent flex-1 outline-none text-on-surface font-body-md text-body-md placeholder:text-outline"
          />
          <span className="font-label-caps text-[10px] text-outline border border-outline-variant/40 rounded px-1.5 py-0.5">
            ESC
          </span>
        </div>
        <div className="max-h-72 overflow-y-auto py-xs">
          {results.length === 0 && (
            <div className="px-md py-sm text-on-surface-variant font-body-md text-sm">No pages match that search.</div>
          )}
          {results.map((p, i) => (
            <button
              key={p.to}
              onClick={() => go(p.to)}
              onMouseEnter={() => setActiveIndex(i)}
              className={
                'w-full flex items-center gap-sm px-md py-2 text-left transition-colors ' +
                (i === activeIndex ? 'bg-primary/10 text-primary' : 'text-on-surface-variant')
              }
            >
              <span className="material-symbols-outlined text-[18px]">{p.icon}</span>
              <span className="font-body-md text-body-md">{p.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
