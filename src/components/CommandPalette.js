import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineSearch,
  HiOutlineDownload,
  HiOutlineClipboardCopy,
  HiOutlineDocumentText,
  HiOutlineArrowRight,
  HiOutlineX,
  HiOutlineColorSwatch,
} from 'react-icons/hi';
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { PROFILE, PROJECTS } from '../data/portfolioData';

function CommandPalette({ isOpen, onClose, onSelectProject, onCopyEmail, accentTheme, onChangeTheme }) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navItems = [
      { id: 'nav-home', group: 'Navigate', label: 'Go to Home', hint: '#homee', run: () => { window.location.hash = '#homee'; } },
      { id: 'nav-service', group: 'Navigate', label: 'Go to Services', hint: '#service', run: () => { window.location.hash = '#service'; } },
      { id: 'nav-about', group: 'Navigate', label: 'Go to Experience & Education', hint: '#about', run: () => { window.location.hash = '#about'; } },
      { id: 'nav-portfolio', group: 'Navigate', label: 'Go to Featured Projects', hint: '#portfolio', run: () => { window.location.hash = '#portfolio'; } },
      { id: 'nav-skills', group: 'Navigate', label: 'Go to Technical Stack', hint: '#Skill', run: () => { window.location.hash = '#Skill'; } },
      { id: 'nav-contact', group: 'Navigate', label: 'Go to Contact', hint: '#contactme', run: () => { window.location.hash = '#contactme'; } },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: `Inspect: ${p.title}`,
      hint: p.category,
      icon: 'case',
      run: () => {
        window.location.hash = '#portfolio';
        onSelectProject(p);
      },
    }));

    const quickItems = [
      {
        id: 'act-copy',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        run: onCopyEmail,
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: 'Shantanu_Saha_Resume.pdf',
        icon: 'download',
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumePath;
          link.download = 'Shantanu_Saha_Resume.pdf';
          link.click();
        },
      },
      {
        id: 'act-gh',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'github.com/Sanuu05',
        icon: 'github',
        run: () => window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-li',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com',
        icon: 'linkedin',
        run: () => window.open(PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'theme-default',
        group: 'Theme',
        label: `Theme: Cyber Cyan × Sunset Orange${accentTheme === 'default' ? ' (Active)' : ''}`,
        hint: 'Palette',
        icon: 'theme',
        run: () => onChangeTheme('default'),
      },
      {
        id: 'theme-emerald',
        group: 'Theme',
        label: `Theme: Emerald × Amber${accentTheme === 'emerald' ? ' (Active)' : ''}`,
        hint: 'Palette',
        icon: 'theme',
        run: () => onChangeTheme('emerald'),
      },
      {
        id: 'theme-violet',
        group: 'Theme',
        label: `Theme: Violet × Sky${accentTheme === 'violet' ? ' (Active)' : ''}`,
        hint: 'Palette',
        icon: 'theme',
        run: () => onChangeTheme('violet'),
      },
    ];

    return [...quickItems, ...projectItems, ...navItems];
  }, [onCopyEmail, onSelectProject, accentTheme, onChangeTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIdx, onClose]);

  const renderIcon = (icon) => {
    if (icon === 'copy') return <HiOutlineClipboardCopy />;
    if (icon === 'download') return <HiOutlineDownload />;
    if (icon === 'case') return <HiOutlineDocumentText />;
    if (icon === 'github') return <AiFillGithub />;
    if (icon === 'linkedin') return <AiFillLinkedin />;
    if (icon === 'theme') return <HiOutlineColorSwatch />;
    return <HiOutlineArrowRight />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cmdk-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            className="cmdk-dialog"
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmdk-input-row">
              <HiOutlineSearch className="cmdk-search-icon" />
              <input
                ref={inputRef}
                type="text"
                className="cmdk-input"
                placeholder="Jump to section, open a case study, copy email..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="cmdk-esc-btn"
                onClick={onClose}
                aria-label="Close command palette"
              >
                <HiOutlineX />
              </button>
            </div>

            <div className="cmdk-list">
              {filtered.length === 0 ? (
                <div className="cmdk-empty">No matching commands for &ldquo;{query}&rdquo;</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmdk-item ${idx === activeIdx ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      item.run();
                      onClose();
                    }}
                  >
                    <span className="cmdk-item-left">
                      <span className="cmdk-item-icon">{renderIcon(item.icon)}</span>
                      <span className="cmdk-item-label">{item.label}</span>
                    </span>
                    <span className="cmdk-item-hint">{item.hint}</span>
                  </button>
                ))
              )}
            </div>

            <div className="cmdk-footer">
              <span>↑↓ Navigate</span>
              <span>↵ Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CommandPalette;
