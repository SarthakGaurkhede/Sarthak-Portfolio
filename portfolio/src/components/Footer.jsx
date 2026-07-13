import React from 'react';
import { Link } from '../lib/router.jsx';
import { CONFIG } from '../data/content.js';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

const SOCIALS = [
  { icon: 'code', key: 'GitHub' },
  { icon: 'link', key: 'LinkedIn' },
  { icon: 'terminal', key: 'LeetCode' },
  { icon: 'emoji_events', key: 'HackerRank' },
  { icon: 'restaurant', key: 'CodeChef' },
  { icon: 'menu_book', key: 'GeeksforGeeks' },
];

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/20 w-full mt-xl relative z-10">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-lg flex flex-col md:flex-row justify-between items-center gap-md">
        <div className="font-headline-md text-headline-md text-primary">
          Sarthak<span className="text-secondary">.</span>
        </div>
        <div className="flex gap-md flex-wrap justify-center">
          {QUICK_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-body-md text-body-md text-on-surface-variant hover:text-secondary hover:underline decoration-secondary transition-opacity duration-200"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex gap-xs">
          {SOCIALS.map((s) => (
            <a
              key={s.key}
              href={CONFIG.codingProfileUrls[s.key] || '#'}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:bg-surface-bright/50 transition-colors"
              title={s.key}
            >
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">{s.icon}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="text-center pb-md font-body-md text-body-md text-on-surface-variant opacity-60">
        © {new Date().getFullYear()} Sarthak Khushal Gaurkhede. Built from notebook to product.
      </div>
    </footer>
  );
}
