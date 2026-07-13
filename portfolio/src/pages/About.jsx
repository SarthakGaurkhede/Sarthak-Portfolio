import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { person, about, testimonials } from '../data/content.js';

export default function About() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      {/* Intro */}
      <section className="flex flex-col lg:flex-row items-center gap-xl mb-xl">
        <Reveal className="relative w-full lg:w-[380px] aspect-square shrink-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl opacity-30 animate-pulse-subtle" />
          <div className="glass-panel w-full h-full rounded-full p-2 overflow-hidden relative border-2 border-primary/30">
            <img
              src={person.photo}
              alt={person.fullName}
              className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 glass-panel p-md rounded-xl border border-secondary/50">
            <div className="font-label-caps text-label-caps text-secondary">STATUS</div>
            <div className="font-headline-md text-headline-md text-on-surface">{about.statusBadge}</div>
          </div>
        </Reveal>

        <Reveal delay={150} className="flex-1">
          <div className="font-label-caps text-label-caps text-secondary mb-xs">/ ABOUT.JSON</div>
          <h1 className="font-display-lg text-[40px] md:text-display-lg mb-md text-primary">{person.fullName}</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-md">
            Currently pursuing a <span className="text-on-surface font-semibold">{about.studies}</span>.{' '}
            {about.focusStatement}
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md">{about.internshipsSummary}</p>
          <div className="flex flex-wrap gap-xs">
            {about.chips.map((chip) => (
              <span
                key={chip}
                className="px-sm py-1 bg-primary/10 text-primary border border-primary/20 rounded-full font-code-sm text-code-sm"
              >
                {chip}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-xl">
        <Reveal className="glass-panel p-lg rounded-2xl">
          <div className="flex items-center gap-sm mb-md">
            <span className="material-symbols-outlined text-primary">interests</span>
            <h3 className="font-headline-md text-headline-md">Core Interests</h3>
          </div>
          <div className="flex flex-wrap gap-xs">
            {about.coreInterests.map((item) => (
              <span
                key={item}
                className="px-sm py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full font-code-sm text-code-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="glass-panel p-lg rounded-2xl">
          <div className="flex items-center gap-sm mb-md">
            <span className="material-symbols-outlined text-tertiary">auto_awesome</span>
            <h3 className="font-headline-md text-headline-md">Currently Exploring</h3>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-sm">
            Not yet on the résumé — actively being learned:
          </p>
          <div className="flex flex-wrap gap-xs">
            {about.currentlyExploring.map((item) => (
              <span
                key={item}
                className="px-sm py-1 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded-full font-code-sm text-code-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Testimonials */}
      <section>
        <Reveal className="mb-lg">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Testimonials</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-xs">
            Open slots — no quotes have been fabricated. Real feedback from supervisors, professors, or
            collaborators will replace these placeholders.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100} className="glass-card rounded-xl p-lg flex flex-col">
              <span className="material-symbols-outlined text-outline text-3xl mb-md">format_quote</span>
              <p className="font-body-md text-body-md text-on-surface-variant italic flex-grow">{t.quote}</p>
              <div className="mt-md pt-md border-t border-outline-variant/20 font-label-caps text-label-caps text-outline">
                {t.name} · {t.role} · {t.company}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
