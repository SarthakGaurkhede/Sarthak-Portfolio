import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '../lib/router.jsx';
import Reveal from '../components/Reveal.jsx';
import AnimatedCounter from '../components/AnimatedCounter.jsx';
import Hero from '../components/Hero.jsx';
import { stats, pillars, techOrbit, shipPanels, person } from '../data/content.js';

// Polaroid-style continuous drift: moves left, then left-to-right, forever.
const driftLoop = {
  x: [0, -60, -20, 40, 60, 20, 0],
  y: [0, 8, 12, 4, -8, -12, 0],
  rotate: [-8, -12, -14, -9, -2, -5, -8],
  transition: {
    duration: 14,
    ease: [0.45, 0, 0.55, 1],
    times: [0, 0.16, 0.33, 0.5, 0.66, 0.83, 1],
    repeat: Infinity,
    repeatType: 'loop',
  },
};

export default function Home({ onHeroProgress }) {
  return (
    <>
      <Hero onHeroProgress={onHeroProgress} />

      {/* Stats */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="glass-panel rounded-xl p-lg text-center">
              <span className="material-symbols-outlined text-primary text-3xl mb-sm inline-block">{s.icon}</span>
              <div className="font-display-lg text-[36px] text-on-surface font-bold mb-xs">
                <AnimatedCounter value={s.value} suffix={s.suffix} isText={s.isText} />
              </div>
              <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pillars — What I bring */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
        <Reveal>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-lg">
            What I bring
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg items-start">
          {/* Polaroid photo card — animates in with slideLeft */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 0.22] }}
            className="lg:sticky lg:top-24 flex justify-center lg:justify-start lg:ml-10"
          >
            <motion.div
              animate={driftLoop}
              className="bg-white p-3 pb-6 rounded-md shadow-2xl shadow-black/40 max-w-sm w-full"
            >
              <div className="rounded-sm overflow-hidden aspect-[3/4] bg-surface-variant">
                <img
                  src={person.photo}
                  alt={person.fullName}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>

          <div className="space-y-md">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="glass-card rounded-xl p-lg">
                <div className="flex items-center gap-sm mb-sm">
                  <span className="material-symbols-outlined text-secondary text-2xl">{p.icon}</span>
                  <h3 className="font-headline-md text-headline-md text-on-surface">{p.title}</h3>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">{p.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section
        className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl overflow-hidden"
        id="techstack"
      >
        <Reveal className="text-center mb-lg">
          <span className="font-code-sm text-secondary uppercase tracking-widest">
            Tech Stack
          </span>

          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mt-2">
            What it's built with.
          </h2>
        </Reveal>

        <Reveal>
          <div className="orbit-wrap">
            <div className="orbit-ring r1"></div>
            <div className="orbit-ring r2"></div>
            <div className="orbit-ring r3"></div>

            {/* Center */}
            <div className="orbit-core">
              <span className="material-symbols-outlined text-4xl text-primary">
                psychology
              </span>
            </div>

            <div id="orbit-tags">
              {techOrbit.map((tech, i) => {
                const radius = 150 + (i % 2) * 60;
                const angle = (i / techOrbit.length - 1) * 360;
                const duration = 25 + (i % 11) * 12;
                const direction = i % 2 === 0 ? 'normal' : 'reverse';

                return (
                  <div
                    key={tech}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: 0,
                      height: 0,
                      animation: `spin ${duration}s linear infinite ${direction}`,
                      transform: `translate(-50%,-50%) rotate(${angle}deg)`,
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        left: `${radius}px`,
                      }}
                    >
                      <div
                        className="orbit-tag"
                        style={{
                          animationDuration: `${duration}s`,
                          animationDirection: direction,
                        }}
                      >
                        {tech}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Ship — From notebook to product */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg items-center">
          <Reveal>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-md">
              From notebook to product
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              A model isn't finished until it's deployed. Every project here goes from a training notebook to
              something a real user can open in a browser or run on a device.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-md">
            {shipPanels.map((panel, i) => (
              <Reveal key={panel.label} delay={i * 90} className="glass-card rounded-xl p-md">
                <span className="material-symbols-outlined text-secondary mb-xs block">{panel.icon}</span>
                <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">{panel.label}</div>
                <div className="font-code-sm text-code-sm text-primary">{panel.detail}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Finale */}
      <Reveal as="section" className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl text-center">
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-lg">
          Let's build something worth shipping.
        </h2>
        <div className="flex flex-wrap justify-center gap-md">
          <a
            href={`mailto:${person.email}`}
            className="bg-secondary text-on-secondary-container px-lg py-sm rounded-xl font-label-caps text-label-caps hover:shadow-lg hover:shadow-secondary/20 transition-all"
          >
            Email Me
          </a>
          <Link
            to="/contact"
            className="border border-outline-variant text-on-surface px-lg py-sm rounded-xl font-label-caps text-label-caps hover:bg-surface-variant transition-colors"
          >
            Book a Call
          </Link>
        </div>
      </Reveal>
    </>
  );
}