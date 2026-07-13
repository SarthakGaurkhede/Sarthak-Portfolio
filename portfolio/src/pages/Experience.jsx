import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { experience } from '../data/content.js';

export default function Experience() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      <Reveal className="mb-xl">
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-display-lg text-primary mb-xs">
          Technical Experience
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          A chronicle of internships and hands-on work, from data analysis to full-stack development and machine
          learning research.
        </p>
      </Reveal>

      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-1/2" />
        <div className="space-y-xl">
          {experience.map((job, i) => {
            const leftSide = i % 2 === 0;
            return (
              <Reveal
                key={job.title + job.date}
                delay={i * 100}
                className="relative flex flex-col md:flex-row items-start md:items-center gap-md pl-12 md:pl-0"
              >
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-secondary shadow-[0_0_12px_rgba(78,222,163,0.8)] z-10" />

                <div
                  className={
                    'md:w-1/2 ' +
                    (leftSide ? 'md:pr-xl md:text-right md:order-1' : 'md:pl-xl md:order-2')
                  }
                >
                  <span className="font-label-caps text-label-caps text-secondary mb-xs block">{job.date}</span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">{job.title}</h2>
                  <h3 className="font-body-lg text-body-lg text-primary font-semibold">
                    {job.org} <span className="text-on-surface-variant font-normal">— {job.location}</span>
                  </h3>
                </div>

                <div className={'md:w-1/2 ' + (leftSide ? 'md:pl-xl md:order-2' : 'md:pr-xl md:order-1')}>
                  <div className="glass-card p-md rounded-xl">
                    <ul className="space-y-sm text-on-surface-variant">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-sm">
                          <span className="material-symbols-outlined text-secondary text-[18px] mt-1">
                            check_circle
                          </span>
                          <span className="font-body-md text-body-md">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
