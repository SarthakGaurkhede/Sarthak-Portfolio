import React, { useEffect, useState } from 'react';
import { RouterProvider } from './lib/router.jsx';
import ShaderBackground from './components/ShaderBackground.jsx';
import TopNav from './components/TopNav.jsx';
import SideNav from './components/SideNav.jsx';
import Footer from './components/Footer.jsx';
import Preloader from './components/Preloader.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import BackToTop from './components/BackToTop.jsx';
import GrainOverlay from './components/GrainOverlay.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Experience from './pages/Experience.jsx';
import Education from './pages/Education.jsx';
import Skills from './pages/Skills.jsx';
import Projects from './pages/Projects.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Blog from './pages/Blog.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const routes = [
  { path: '/', Component: Home },
  { path: '/about', Component: About },
  { path: '/experience', Component: Experience },
  { path: '/education', Component: Education },
  { path: '/skills', Component: Skills },
  { path: '/projects', Component: Projects },
  { path: '/dashboard', Component: Dashboard },
  { path: '/blog', Component: Blog },
  { path: '/contact', Component: Contact },
  { path: '/404', Component: NotFound },
];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [heroProgress, setHeroProgress] = useState(0);
  const [firstFrameDone, setFirstFrameDone] = useState(false);
  const [visitedBefore] = useState(() => {
    try {
      return sessionStorage.getItem('visited') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('visited', '1');
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const preloaderDone = visitedBefore || (firstFrameDone && heroProgress >= 1);

  return (
    <RouterProvider routes={routes}>
      {(match) => {
        const Page = match.Component;
        const isHome = match.path === '/';
        return (
          <>
            {!visitedBefore && <Preloader progress={heroProgress} done={preloaderDone} />}
            <ShaderBackground onFirstFrame={() => setFirstFrameDone(true)} />
            <GrainOverlay />
            <TopNav theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
            <SideNav />
            <CommandPalette />
            <BackToTop />
            <main className="relative z-10 pt-16">
              {isHome ? <Page onHeroProgress={setHeroProgress} /> : <Page />}
            </main>
            <Footer />
          </>
        );
      }}
    </RouterProvider>
  );
}
