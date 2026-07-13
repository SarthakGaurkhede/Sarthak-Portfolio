import React, { useMemo, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { projects } from '../data/content.js';

const FILTERS = ['All', 'Computer Vision', 'NLP & Voice', 'IoT', 'Full-Stack'];

export default function Projects() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesFilter = filter === 'All' || p.category === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.pitch.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  const showcaseProjects = projects.filter((p) => p.showcase);

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      <Reveal className="mb-lg">
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-display-lg text-primary mb-xs">
          Projects &amp; Experiments
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Deep learning work that made it from a training notebook to something usable — computer vision,
          voice, and NLP.
        </p>
      </Reveal>

      {/* Filters + search */}
      <Reveal delay={80} className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-md mb-lg">
        <div className="flex flex-wrap gap-xs">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={
                'px-4 py-1.5 rounded-full font-label-caps text-label-caps border transition-colors ' +
                (filter === f
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-primary border-outline-variant/30')
              }
            >
              {f}
            </button>
          ))}
        </div>
        <div className="w-full lg:w-72 relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, tech, or description…"
            className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-2 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
          />
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
        </div>
      </Reveal>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-xl text-on-surface-variant font-body-md text-body-md">
          No projects match that search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-xl">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 90} className="glass-card rounded-xl p-lg flex flex-col">
              <div className="flex items-start justify-between mb-sm">
                <span className="font-code-sm text-code-sm text-outline">{p.index}</span>
                <span className="bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded text-[10px] font-label-caps">
                  {p.category}
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-xs">{p.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md flex-grow">{p.pitch}</p>
              <div className="flex items-end justify-between mb-md">
                <div>
                  <div className="font-display-lg text-[32px] text-secondary leading-none">{p.metric}</div>
                  <div className="font-label-caps text-label-caps text-on-surface-variant">{p.metricLabel}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-xs">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="font-code-sm text-code-sm text-on-surface-variant bg-surface-bright/50 px-2 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {/* Showcase */}
      <section>
        <Reveal className="mb-lg">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Showcase</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-xs">A deeper look at two projects.</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          {showcaseProjects.map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className="glass-card rounded-xl p-lg">
              <h3 className="font-headline-md text-headline-md text-primary mb-sm">{p.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">{p.showcase.description}</p>
              <div className="flex gap-md pt-md border-t border-outline-variant/10">
                <a
                  href={`#${p.id}`}
                  className="flex items-center gap-xs font-label-caps text-label-caps text-secondary hover:underline"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_upward</span> View project
                </a>
                <span
                  title="Source repository not linked yet"
                  className="flex items-center gap-xs font-label-caps text-label-caps text-outline cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-[18px]">code</span> Source (add repo link)
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
