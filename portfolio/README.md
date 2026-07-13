# AI Engineer Portfolio — Sarthak Khushal Gaurkhede

A React 18 + Vite single-page portfolio. A small custom router (History API, no third-party
routing library) swaps pages without a full reload. All real content lives in
`src/data/content.js`, so every page pulls from one source instead of hardcoded text.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173, hot reloads on save
```

## Before deploying

Open `src/data/content.js` and fill in the `CONFIG` object at the bottom:

- `githubUsername` — enables live repo/follower/gist stats on the Dashboard page (public GitHub API).
- `emailjs.serviceId` / `templateId` / `publicKey` — enables direct in-page sending of the
  Contact form. Until set, submitting the form opens the visitor's email client instead,
  pre-filled with their message.
- `resumeUrl` — a direct-download URL for your résumé PDF. Until set, the "Download Resume"
  links in the nav and Contact page are shown disabled/greyed out.
- `codingProfileUrls` — real LeetCode/HackerRank/CodeChef/GeeksforGeeks/GitHub profile URLs.
  Until set, the Dashboard's Coding Profiles cards link to the platform homepages instead.

Also swap the placeholder `Source (add repo link)` links in `src/pages/Projects.jsx`
(`source: null` in the `projects` array in `content.js`) for real repo URLs once you have them,
and add real quotes to `testimonials` in `content.js` when you have them.

## Build & deploy

```bash
npm run build      # outputs static files to dist/
npm run preview    # sanity-check the production build locally
```

Upload the contents of `dist/` to any static host — Vercel, Netlify, GitHub Pages, or your
own server. On Vercel/Netlify, connect the repo and set build command `npm run build`,
output directory `dist`.

## Project structure

```
src/
  lib/router.jsx        custom History-API router (Link, RouterProvider, useRouter)
  data/content.js        all site content + the CONFIG object
  components/            shared chrome: TopNav, SideNav, Footer, Preloader,
                          CommandPalette (Ctrl/Cmd+K), BackToTop, GrainOverlay,
                          ShaderBackground (WebGL neural-network canvas), Hero,
                          Reveal (scroll-in animation), AnimatedCounter
  pages/                  Home, About, Experience, Education, Skills, Projects,
                          Dashboard, Blog, Contact, NotFound
public/frames/            100-frame JPEG sequence for the Home page's scroll-driven hero
public/sarthak-photo.jpg  profile photo used on Home and About
```

## Notes on placeholder sections

Per the site's original spec, a few things are intentionally left as honest placeholders
until configured, rather than showing fake data:

- Dashboard → Build Activity heatmap is an illustrative, seeded pattern (labeled as such).
- Dashboard → GitHub Stats shows dashes until `githubUsername` is set; if the API call fails,
  it shows a fallback message instead of breaking.
- About → Testimonials are three open slots, explicitly marked as not fabricated.
- Projects → Showcase "Source" links are placeholders pending real repo URLs.
- Blog posts are marked as drafts, not finished articles.
