import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { blogPosts } from '../data/content.js';

export default function Blog() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      <Reveal className="mb-lg">
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-display-lg text-primary mb-xs">Blog</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Notes-in-progress on the projects above — a placeholder outline for future long-form writing.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        {blogPosts.map((post, i) => (
          <Reveal key={post.title} delay={i * 100} className="glass-card rounded-xl p-lg flex flex-col h-full">
            <span className="inline-block self-start bg-secondary/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded text-[10px] font-label-caps mb-sm">
              {post.tag}
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">{post.title}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">{post.summary}</p>
            <div className="mt-md pt-md border-t border-outline-variant/10 font-label-caps text-label-caps text-outline">
              DRAFT — awaiting expansion into a full post
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
