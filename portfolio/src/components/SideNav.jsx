import React from 'react';
import { CONFIG } from '../data/content.js';

const ICONS = [
  { icon: 'code', label: 'GitHub', key: 'GitHub' },
  { icon: 'link', label: 'LinkedIn', key: 'LinkedIn' },
  { icon: 'terminal', label: 'LeetCode', key: 'LeetCode' },
  { icon: 'emoji_events', label: 'HackerRank', key: 'HackerRank' },
  { icon: 'restaurant', label: 'CodeChef', key: 'CodeChef' },
  { icon: 'menu_book', label: 'GeeksforGeeks', key: 'GeeksforGeeks' },
];

export default function SideNav() {
  return (
    <aside className="hidden lg:flex flex-col gap-md items-center bg-surface-container/50 backdrop-blur-md fixed left-4 top-1/2 -translate-y-1/2 rounded-full py-4 px-xs border border-outline-variant/20 shadow-lg z-40">
      {ICONS.map((item) => {
        const url = CONFIG.codingProfileUrls[item.key];
        return (
          <a
            key={item.key}
            href={url || '#'}
            target="_blank"
            rel="noreferrer"
            title={item.label}
            className="group relative flex items-center justify-center w-10 h-10 hover:bg-surface-bright rounded-full transition-all duration-300 hover:translate-x-1"
          >
            <span className="material-symbols-outlined text-on-surface-variant opacity-60 group-hover:opacity-100">
              {item.icon}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
