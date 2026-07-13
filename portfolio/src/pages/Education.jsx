import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { education, certifications, achievements } from '../data/content.js';

export default function Education() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      <Reveal className="mb-xl">
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-display-lg text-on-surface mb-xs">
          Education &amp; <span className="text-primary">Achievements</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Formal training, certifications, and the milestones along the way.
        </p>
      </Reveal>

      {/* Education timeline */}
      <section className="mb-xl">
        <Reveal className="flex items-center gap-xs mb-lg">
          <span className="material-symbols-outlined text-primary">school</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Education</h2>
        </Reveal>
        <div className="relative pl-8 md:pl-12 border-l-2 border-outline-variant/30 ml-4 space-y-md">
          {education.map((ed, i) => (
            <Reveal key={ed.degree} delay={i * 100} className="relative">
              <div className="absolute -left-[41px] md:-left-[49px] top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-[0_0_15px_rgba(173,198,255,0.5)]" />
              <div className="glass-card p-md rounded-xl">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-sm">
                  <div>
                    <h3 className="font-headline-md text-headline-md text-primary mb-1">{ed.degree}</h3>
                    <p className="font-body-lg text-body-lg text-on-surface font-semibold">{ed.institution}</p>
                    <p className="font-code-sm text-code-sm text-secondary mt-2">Grade: {ed.grade}</p>
                  </div>
                  <div className="font-label-caps text-label-caps text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full self-start">
                    {ed.date}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-xl">
        <Reveal className="flex items-center gap-xs mb-lg">
          <span className="material-symbols-outlined text-secondary">verified</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Certifications</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 6) * 60} className="glass-card rounded-xl p-md flex flex-col gap-sm">
              <span className="material-symbols-outlined text-primary text-3xl">{cert.icon}</span>
              <h4 className="font-body-lg text-body-lg font-bold text-on-surface">{cert.title}</h4>
              <span className="font-label-caps text-label-caps text-secondary">{cert.platform}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section>
        <Reveal className="flex items-center gap-xs mb-lg">
          <span className="material-symbols-outlined text-tertiary">trophy</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Achievements</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} className="glass-card p-md rounded-xl flex items-start gap-md">
              <div className="p-3 bg-secondary/10 rounded-lg shrink-0">
                <span className="material-symbols-outlined text-secondary">{a.icon}</span>
              </div>
              <div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-1">{a.title}</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">{a.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
