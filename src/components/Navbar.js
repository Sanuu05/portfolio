import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { HiOutlineMenuAlt3, HiOutlineX, HiOutlineDownload } from 'react-icons/hi';
import { FiArrowUpRight, FiCommand } from 'react-icons/fi';
import logo from './img/kogo4.png';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'homee', label: 'Home' },
  { id: 'service', label: 'Services' },
  { id: 'about', label: 'Experience' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'Skill', label: 'Skills' },
  { id: 'contactme', label: 'Contact' },
];

function Navbar({ onOpenCommandPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('homee');
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let ticking = false;

    const updateScrollSpy = () => {
      ticking = false;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
      if (!elements.length) return;

      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const anchorLine = scrollY + Math.min(260, window.innerHeight * 0.35);
      let current = elements[0].id;
      for (const el of elements) {
        if (el.offsetTop <= anchorLine) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollSpy);
      }
    };

    updateScrollSpy();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <nav className="navbar-wrap" aria-label="Primary navigation">
        <a
          href="#homee"
          className="brand-link"
          onClick={() => handleNavClick('homee')}
        >
          <img src={logo} alt="Shantanu Saha logo" className="brand-logo" />
          <span>Shantanu</span>
          <span className="brand-tag">.in</span>
        </a>

        <ul className="nav-links-desktop">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-cmdk-btn desktop-only"
            onClick={onOpenCommandPalette}
            aria-label="Open Command Palette"
          >
            <FiCommand />
            <span>K</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download="Shantanu_Saha_Resume.pdf"
            className="nav-resume-btn desktop-only"
          >
            <HiOutlineDownload />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <ul className="mobile-drawer-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`mobile-drawer-link ${activeId === item.id ? 'active' : ''}`}
                      onClick={() => handleNavClick(item.id)}
                    >
                      <span>{item.label}</span>
                      <FiArrowUpRight />
                    </a>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  className="btn-secondary-glass"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCommandPalette();
                  }}
                >
                  <FiCommand />
                  <span>Quick Search &amp; Case Studies</span>
                </button>
                <a
                  href={PROFILE.resumePath}
                  download="Shantanu_Saha_Resume.pdf"
                  className="btn-primary-gradient"
                  style={{ width: '100%' }}
                  onClick={() => setMenuOpen(false)}
                >
                  <HiOutlineDownload />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
