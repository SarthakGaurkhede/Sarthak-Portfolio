import React, { useEffect, useMemo, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { dashboardActivity, codingProfiles, CONFIG } from '../data/content.js';

const STACK_PROFICIENCY = [
  { name: 'Python', level: 92 },
  { name: 'TensorFlow/Keras', level: 85 },
  { name: 'SQL', level: 80 },
  { name: 'React/Node.js', level: 75 },
];

const ACCURACY_RINGS = [
  { name: 'Ocular CNN', value: 86, color: '#adc6ff' },
  { name: 'Oral VGG16', value: 76, color: '#4edea3' },
  { name: 'Speech NLP', value: 87, color: '#d0bcff' },
];

// Deterministic seeded pattern so the placeholder heatmap doesn't reshuffle on every render.
function seededHeatmap(n) {
  let seed = 42;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: n }, () => rand());
}

function AccuracyRing({ name, value, color }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="flex flex-col items-center gap-xs">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="transparent" stroke="rgba(66,71,84,0.4)" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="transparent"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={c}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.34,1.56,0.64,1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-headline-md text-headline-md text-on-surface">
          {value}%
        </div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant text-center">{name}</span>
    </div>
  );
}

export default function Dashboard() {
  const heat = useMemo(() => seededHeatmap(364), []);
  const [ghData, setGhData] = useState(null);
  const [ghError, setGhError] = useState(false);
  const [ghLoading, setGhLoading] = useState(false);
  const username = CONFIG.githubUsername;

  useEffect(() => {
    if (!username) return;
    setGhLoading(true);
    fetch(`https://api.github.com/users/${username}`)
      .then((r) => {
        if (!r.ok) throw new Error('GitHub API error');
        return r.json();
      })
      .then((data) => setGhData(data))
      .catch(() => setGhError(true))
      .finally(() => setGhLoading(false));
  }, [username]);

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      <Reveal className="mb-xl">
        <div className="flex items-center gap-xs mb-xs">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="font-label-caps text-label-caps text-secondary uppercase">Live Data Stream</span>
        </div>
        <h1 className="font-display-lg text-[40px] md:text-display-lg text-primary tracking-tighter">
          Developer Hub
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-sm">
          Coding activity, stack proficiency, and shipped-model accuracy in one place.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md items-start">
        {/* Build Activity heatmap */}
        <Reveal className="lg:col-span-12 glass-panel rounded-xl p-lg">
          <div className="flex justify-between items-center mb-md flex-wrap gap-sm">
            <h2 className="font-headline-md text-headline-md text-on-surface">Build Activity</h2>
            <span className="font-label-caps text-[10px] text-outline border border-outline-variant/30 rounded px-2 py-1">
              PLACEHOLDER — awaiting live GitHub API integration
            </span>
          </div>
          <div className="overflow-x-auto">
            <div className="grid grid-rows-7 grid-flow-col gap-1 min-w-[600px] h-28">
              {heat.map((intensity, i) => {
                let cls = 'bg-surface-variant/30';
                if (intensity > 0.85) cls = 'bg-primary';
                else if (intensity > 0.65) cls = 'bg-primary/60';
                else if (intensity > 0.4) cls = 'bg-primary/20';
                return <div key={i} className={`${cls} rounded-sm w-full h-full`} />;
              })}
            </div>
          </div>
        </Reveal>

        {/* Core Stack Proficiency */}
        <Reveal delay={80} className="lg:col-span-6 glass-panel rounded-xl p-lg h-full">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-md">Core Stack Proficiency</h2>
          <div className="space-y-md">
            {STACK_PROFICIENCY.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between mb-xs">
                  <span className="font-label-caps text-label-caps text-on-surface">{s.name}</span>
                  <span className="font-code-sm text-code-sm text-secondary">{s.level}%</span>
                </div>
                <div className="skill-progress-bg">
                  <div className="skill-progress-fill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Model Accuracy Rings */}
        <Reveal delay={140} className="lg:col-span-6 glass-panel rounded-xl p-lg h-full">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-md">
            Model Accuracy Across Shipped Projects
          </h2>
          <div className="flex justify-around flex-wrap gap-md">
            {ACCURACY_RINGS.map((ring) => (
              <AccuracyRing key={ring.name} {...ring} />
            ))}
          </div>
        </Reveal>

        {/* Recent Activity */}
        <Reveal delay={200} className="lg:col-span-6 glass-panel rounded-xl p-lg h-full">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-md">Recent Activity</h2>
          <div className="space-y-sm">
            {dashboardActivity.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-sm p-sm bg-surface-container-lowest/30 rounded-lg border-l-2 border-primary"
              >
                <div className="text-xs font-code-sm text-outline shrink-0 w-16">{item.date}</div>
                <div className="text-sm font-body-md text-on-surface-variant">{item.text}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* GitHub Stats */}
        <Reveal delay={260} className="lg:col-span-6 glass-panel rounded-xl p-lg h-full">
          <div className="flex items-center gap-sm mb-md">
            <span className="material-symbols-outlined text-primary text-2xl">code</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">GitHub Stats</h2>
          </div>
          {!username ? (
            <div className="text-on-surface-variant font-body-md text-body-md">
              <p className="mb-sm">
                No GitHub username configured yet. Set <code className="font-code-sm text-secondary">CONFIG.githubUsername</code> in{' '}
                <code className="font-code-sm text-secondary">src/data/content.js</code> to pull live stats.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm">
                {['Repos', 'Followers', 'Following', 'Gists'].map((label) => (
                  <div key={label} className="text-center">
                    <div className="font-headline-lg text-headline-lg text-outline">—</div>
                    <div className="font-label-caps text-label-caps text-on-surface-variant">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : ghError ? (
            <div className="text-error font-body-md text-body-md">
              Couldn't reach the GitHub API for @{username}. Showing a fallback message instead of breaking.
            </div>
          ) : ghLoading || !ghData ? (
            <div className="text-on-surface-variant font-body-md text-body-md">Loading live stats…</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm">
              <div className="text-center">
                <div className="font-headline-lg text-headline-lg text-primary">{ghData.public_repos}</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant">Repos</div>
              </div>
              <div className="text-center">
                <div className="font-headline-lg text-headline-lg text-secondary">{ghData.followers}</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant">Followers</div>
              </div>
              <div className="text-center">
                <div className="font-headline-lg text-headline-lg text-tertiary">{ghData.following}</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant">Following</div>
              </div>
              <div className="text-center">
                <div className="font-headline-lg text-headline-lg text-on-surface">{ghData.public_gists}</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant">Gists</div>
              </div>
            </div>
          )}
        </Reveal>

        {/* Coding Profiles */}
        <Reveal delay={320} className="lg:col-span-12 glass-panel rounded-xl p-lg">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-md">Coding Profiles</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-md">
            {codingProfiles.map((profile) => {
              const configured = Boolean(CONFIG.codingProfileUrls[profile.name]);
              const href = configured ? CONFIG.codingProfileUrls[profile.name] : profile.url;
              return (
                <a
                  key={profile.name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-md rounded-xl bg-surface-container-high/60 border border-outline-variant/10 hover:border-primary/40 transition-colors flex flex-col items-center gap-sm text-center"
                >
                  <span className="material-symbols-outlined text-primary text-2xl">{profile.icon}</span>
                  <span className="font-label-caps text-label-caps text-on-surface">{profile.name}</span>
                  <span className="font-code-sm text-code-sm text-on-surface-variant">
                    {configured ? 'view profile →' : 'add profile →'}
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
