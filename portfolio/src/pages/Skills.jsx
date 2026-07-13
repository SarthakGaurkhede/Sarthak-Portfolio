import React, { useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { skills, currentlyLearning } from '../data/content.js';

function SkillBar({ name, level, delay }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setWidth(level), delay);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref}>
      <div className="flex justify-between mb-xs">
        <span className="font-label-caps text-label-caps text-on-surface">{name}</span>
        <span className="font-code-sm text-code-sm text-secondary">{level}%</span>
      </div>
      <div className="skill-progress-bg">
        <div className="skill-progress-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      <Reveal className="mb-xl">
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-display-lg text-primary mb-xs">
          Technical Skills
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          A map of what I've built with, grouped by discipline.
        </p>
      </Reveal>

      <div className="space-y-md">
        {Object.entries(skills).map(([category, items], catIdx) => (
          <Reveal key={category} delay={catIdx * 100} className="glass-card rounded-xl p-lg">
            <h2 className="font-headline-md text-headline-md text-primary mb-md">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
              {items.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 120} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={300} className="glass-panel rounded-xl p-lg mt-lg">
        <div className="flex items-center gap-sm mb-sm">
          <span className="material-symbols-outlined text-tertiary">auto_awesome</span>
          <h3 className="font-headline-md text-headline-md text-on-surface">Currently Learning</h3>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant mb-md">
          Being actively picked up, not yet on the résumé — kept separate from "shipped" skills above.
        </p>
        <div className="flex flex-wrap gap-xs">
          {currentlyLearning.map((item) => (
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
  );
}
