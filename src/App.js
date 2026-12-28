import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { toast } from 'react-toastify';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Service from './components/Service';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import WorkWithMe from './components/WorkWithMe';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';
import CommandPalette from './components/CommandPalette';
import { PROFILE } from './data/portfolioData';

function App() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [accentTheme, setAccentTheme] = useState('default');

  useEffect(() => {
    if (accentTheme === 'default') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', accentTheme);
    }
  }, [accentTheme]);

  useEffect(() => {
    // Direct anchor loads (/#portfolio, /#contact) must land on visible content
    // after React renders, not on the pre-render scroll position.
    const aliases = { '#contact': 'contactme', '#services': 'service', '#home': 'homee', '#skills': 'Skill' };
    const hash = window.location.hash;
    const targetId = aliases[hash] || hash.replace('#', '');
    if (targetId) {
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast.success(`Copied ${PROFILE.email} to clipboard!`);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#homee" className="skip-to-content">
          Skip to main content
        </a>
        <Navbar onOpenCommandPalette={() => setCmdOpen(true)} />
        <main>
          <Home onOpenCommandPalette={() => setCmdOpen(true)} />
          <Service />
          <About />
          <Portfolio
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <Skills />
          <WorkWithMe />
          <Contact />
        </main>
        <ScrollToTop />
        <CommandPalette
          isOpen={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onSelectProject={setSelectedProject}
          onCopyEmail={handleCopyEmail}
          accentTheme={accentTheme}
          onChangeTheme={setAccentTheme}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
