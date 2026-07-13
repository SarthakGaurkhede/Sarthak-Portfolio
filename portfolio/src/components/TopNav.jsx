import React, { useState } from 'react';
import { Link, useRouter } from '../lib/router.jsx';
import { CONFIG } from '../data/content.js';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function TopNav({ theme, onToggleTheme }) {
  const { path, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const resumeDisabled = !CONFIG.resumeUrl;

  return (
    <nav className="bg-background/80 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-outline-variant/30 shadow-sm">
      <div className="flex justify-between items-center h-16 px-margin-mobile md:px-gutter max-w-container-max mx-auto">
        <Link to="/" className="font-headline-md text-headline-md font-bold text-primary tracking-tighter shrink-0">
          Sarthak<span className="text-secondary">.</span>
        </Link>

        <div className="hidden lg:flex gap-md items-center">
          {NAV_LINKS.map((link) => {
            const active = path === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={
                  'font-body-md text-body-md pb-1 transition-colors ' +
                  (active ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant hover:text-primary')
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-xs">
          <a
            href={resumeDisabled ? undefined : CONFIG.resumeUrl}
            aria-disabled={resumeDisabled}
            title={resumeDisabled ? 'Résumé link not configured yet' : 'Download résumé'}
            className={
              'hidden md:flex items-center gap-1 font-label-caps text-label-caps px-sm py-xs rounded-lg border transition-colors ' +
              (resumeDisabled
                ? 'border-outline-variant/30 text-outline cursor-not-allowed opacity-50'
                : 'border-outline-variant text-on-surface hover:bg-surface-variant')
            }
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            Resume
          </a>
      
          <button
            onClick={() => navigate('/contact')}
            className="bg-primary text-on-primary font-label-caps text-label-caps px-md py-xs rounded-lg active:scale-95 transition-transform hidden sm:block"
          >
            Contact
          </button>
          <button
            className="lg:hidden material-symbols-outlined text-on-surface p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? 'close' : 'menu'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface-container-lowest/95 backdrop-blur-xl border-t border-outline-variant/20 px-margin-mobile py-md flex flex-col gap-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={
                'font-body-md text-body-md py-2 ' +
                (path === link.to ? 'text-secondary' : 'text-on-surface-variant')
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
