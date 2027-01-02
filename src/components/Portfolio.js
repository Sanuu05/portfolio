import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsFillArrowUpRightCircleFill, BsGithub } from 'react-icons/bs';
import { HiOutlineX, HiOutlineDocumentText, HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';
import SpotlightCard from './SpotlightCard';
import { PROJECTS } from '../data/portfolioData';

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'enterprise', label: 'Enterprise & SaaS' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'web', label: 'Web' },
];


function VaultFlowVideo({ poster, className }) {
  const [src, setSrc] = useState(null);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);
  const wantPlayRef = useRef(false); // true only while hovering (desktop) or toggled on (touch)

  // Load the (data-URI) video on mount, not on first hover: with
  // preload="none" + a src set after hover, the browser never fetched it
  // (readyState stayed 0, canplay never fired, frame stayed static).
  useEffect(() => {
    let alive = true;
    import('../data/vaultflowVideo')
      .then((m) => { if (alive) setSrc(m.default); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const tryPlay = () => {
    const v = videoRef.current;
    if (!v || !wantPlayRef.current) return;
    v.muted = true; // React's muted prop does not reliably set the DOM property
    const p = v.play();
    if (p && p.catch) p.catch(() => { /* retried on canplay */ });
  };

  const start = () => {
    wantPlayRef.current = true;
    const v = videoRef.current;
    if (v && v.readyState === 0) v.load();
    tryPlay();
  };
  const stop = () => {
    wantPlayRef.current = false;
    const v = videoRef.current;
    if (v) { v.pause(); try { v.currentTime = 0; } catch (e) { /* not loaded yet */ } }
    setPlaying(false);
  };
  const handleClick = (e) => {
    // Desktop is hover-only; click toggles only on touch / no-hover devices.
    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    e.stopPropagation();
    if (wantPlayRef.current) stop(); else start();
  };
  return (
    <div
      className="vaultflow-hover"
      onMouseEnter={start}
      onMouseLeave={stop}
      onClick={handleClick}
      role="button"
      aria-label={playing ? 'Pause VaultFlow demo video' : 'Play VaultFlow demo video'}
      title="Hover to play demo"
      style={{ aspectRatio: '16 / 9', width: '100%', height: 'auto', maxHeight: '100%', margin: 'auto' }}
    >
      {/* Poster must fade out while playing: it is position:absolute
          (index.css), so it paints ABOVE the non-positioned <video>
          and hid the playing video completely (currentTime advanced
          underneath a static image). */}
      <img
        src={poster}
        alt="VaultFlow — product screenshot"
        loading="lazy"
        style={{
          objectFit: 'cover',
          opacity: playing ? 0 : 1,
          transition: 'opacity 0.25s ease',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <video
        ref={videoRef}
        className={className}
        src={src || undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={tryPlay}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        style={{
          opacity: playing ? 1 : 0,
          transition: 'opacity 0.25s ease',
          objectFit: 'cover',
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: '100%',
        }}
      />
      {!playing && <span className="vaultflow-play-badge">&#9654; Hover to play</span>}
    </div>
  );
}

function ProjectMockup({ type }) {
  if (type === 'vantara') {
    return (
      <div
        className="mockup-canvas"
        style={{
          background: 'radial-gradient(circle at 80% 20%, rgba(14,251,216,0.18), transparent 60%), #0c1628',
        }}
      >
        <svg viewBox="0 0 320 175" width="100%" height="100%" fill="none" aria-hidden="true">
          <rect x="16" y="14" width="176" height="148" rx="10" fill="#132038" stroke="rgba(14,251,216,0.28)" />
          <text x="28" y="34" fontSize="9" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">VANTARA FIELD CARE</text>
          <rect x="28" y="44" width="152" height="28" rx="6" fill="rgba(14,251,216,0.08)" />
          <text x="36" y="61" fontSize="8.5" fill="#f8fafc" fontFamily="Inter, sans-serif">Clinical Protocol · Zone B</text>
          <rect x="28" y="80" width="72" height="36" rx="6" fill="rgba(243,102,55,0.12)" stroke="rgba(243,102,55,0.3)" />
          <text x="36" y="96" fontSize="8" fill="#ff8a5b" fontFamily="JetBrains Mono, monospace">ASSET</text>
          <text x="36" y="109" fontSize="9" fill="#f8fafc" fontFamily="Inter, sans-serif">3,000 ac</text>
          <rect x="108" y="80" width="72" height="36" rx="6" fill="rgba(255,255,255,0.04)" />
          <text x="116" y="96" fontSize="8" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">SYNC</text>
          <text x="116" y="109" fontSize="9" fill="#f8fafc" fontFamily="Inter, sans-serif">Offline OK</text>
          <rect x="28" y="124" width="152" height="26" rx="6" fill="rgba(255,255,255,0.04)" />
          <text x="36" y="140" fontSize="8" fill="#94a3b8" fontFamily="JetBrains Mono, monospace">iOS &amp; Android · React Native</text>

          <rect x="206" y="24" width="96" height="136" rx="14" fill="#16233d" stroke="rgba(243,102,55,0.35)" />
          <rect x="236" y="31" width="36" height="4" rx="2" fill="#0b1120" />
          <rect x="216" y="44" width="76" height="36" rx="7" fill="rgba(14,251,216,0.12)" />
          <text x="224" y="64" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">Vet Rounds</text>
          <rect x="216" y="88" width="76" height="16" rx="4" fill="rgba(255,255,255,0.07)" />
          <rect x="216" y="110" width="76" height="16" rx="4" fill="rgba(255,255,255,0.05)" />
          <rect x="216" y="132" width="76" height="16" rx="4" fill="rgba(243,102,55,0.22)" />
        </svg>
      </div>
    );
  }

  if (type === 'saas') {
    return (
      <div
        className="mockup-canvas"
        style={{
          background: 'radial-gradient(circle at 20% 20%, rgba(243,102,55,0.2), transparent 60%), #0d1527',
        }}
      >
        <svg viewBox="0 0 320 175" width="100%" height="100%" fill="none" aria-hidden="true">
          <rect x="14" y="14" width="292" height="148" rx="10" fill="#131d34" stroke="rgba(243,102,55,0.3)" />
          <rect x="14" y="14" width="66" height="148" rx="10" fill="#0e1629" />
          <circle cx="30" cy="30" r="4" fill="#ff5f57" />
          <circle cx="42" cy="30" r="4" fill="#febc2e" />
          <circle cx="54" cy="30" r="4" fill="#28c840" />
          <rect x="24" y="48" width="46" height="8" rx="3" fill="rgba(243,102,55,0.45)" />
          <rect x="24" y="64" width="46" height="8" rx="3" fill="rgba(255,255,255,0.1)" />
          <rect x="24" y="80" width="46" height="8" rx="3" fill="rgba(255,255,255,0.1)" />
          <rect x="24" y="96" width="46" height="8" rx="3" fill="rgba(255,255,255,0.1)" />

          <text x="94" y="34" fontSize="9.5" fill="#f8fafc" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
            Enterprise SaaS Workspace
          </text>
          <rect x="94" y="44" width="62" height="36" rx="6" fill="rgba(14,251,216,0.1)" stroke="rgba(14,251,216,0.25)" />
          <rect x="164" y="44" width="62" height="36" rx="6" fill="rgba(243,102,55,0.12)" stroke="rgba(243,102,55,0.28)" />
          <rect x="234" y="44" width="60" height="36" rx="6" fill="rgba(168,85,247,0.12)" stroke="rgba(168,85,247,0.28)" />

          <rect x="94" y="90" width="200" height="58" rx="8" fill="#0b1222" />
          <path d="M106 134 L140 120 L174 126 L210 105 L246 112 L282 96" stroke="#0EFBD8" strokeWidth="2.2" fill="none" />
          <circle cx="210" cy="105" r="3.5" fill="#F36637" />
          <circle cx="282" cy="96" r="3.5" fill="#0EFBD8" />
        </svg>
      </div>
    );
  }

  if (type === 'auth') {
    return (
      <div
        className="mockup-canvas"
        style={{
          background: 'radial-gradient(circle at 20% 15%, rgba(14,251,216,0.18), transparent 60%), #0c1628',
        }}
      >
        <svg viewBox="0 0 320 175" width="100%" height="100%" fill="none" aria-hidden="true">
          <rect x="18" y="16" width="284" height="144" rx="10" fill="#131f37" stroke="rgba(14,251,216,0.28)" />
          <rect x="18" y="16" width="284" height="24" rx="10" fill="#0f172a" />
          <circle cx="34" cy="28" r="4" fill="#ff5f57" />
          <circle cx="46" cy="28" r="4" fill="#febc2e" />
          <circle cx="58" cy="28" r="4" fill="#28c840" />
          <text x="74" y="32" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">AUTH + RBAC · Express + TypeScript</text>
          <text x="32" y="62" fontSize="8.5" fill="#94a3b8" fontFamily="JetBrains Mono, monospace">POST /api/auth/login</text>
          <text x="238" y="62" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">200 OK</text>
          <text x="32" y="82" fontSize="8.5" fill="#94a3b8" fontFamily="JetBrains Mono, monospace">POST /api/auth/refresh · rotate</text>
          <text x="238" y="82" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">200 OK</text>
          <text x="32" y="102" fontSize="8.5" fill="#94a3b8" fontFamily="JetBrains Mono, monospace">GET /api/users · role=user</text>
          <text x="238" y="102" fontSize="8.5" fill="#ff8a5b" fontFamily="JetBrains Mono, monospace">403</text>
          <rect x="32" y="118" width="76" height="24" rx="6" fill="rgba(243,102,55,0.22)" stroke="rgba(243,102,55,0.35)" />
          <text x="52" y="134" fontSize="8.5" fill="#ff8a5b" fontFamily="JetBrains Mono, monospace">admin</text>
          <rect x="116" y="118" width="84" height="24" rx="6" fill="rgba(14,251,216,0.1)" stroke="rgba(14,251,216,0.3)" />
          <text x="132" y="134" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">manager</text>
          <rect x="208" y="118" width="76" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
          <text x="232" y="134" fontSize="8.5" fill="#cbd5e1" fontFamily="JetBrains Mono, monospace">user</text>
        </svg>
      </div>
    );
  }

  if (type === 'queue') {
    return (
      <div
        className="mockup-canvas"
        style={{
          background: 'radial-gradient(circle at 80% 15%, rgba(243,102,55,0.2), transparent 60%), #0c1628',
        }}
      >
        <svg viewBox="0 0 320 175" width="100%" height="100%" fill="none" aria-hidden="true">
          <rect x="18" y="16" width="284" height="144" rx="10" fill="#131f37" stroke="rgba(243,102,55,0.3)" />
          <rect x="18" y="16" width="284" height="24" rx="10" fill="#0f172a" />
          <circle cx="34" cy="28" r="4" fill="#ff5f57" />
          <circle cx="46" cy="28" r="4" fill="#febc2e" />
          <circle cx="58" cy="28" r="4" fill="#28c840" />
          <text x="74" y="32" fontSize="8.5" fill="#ff8a5b" fontFamily="JetBrains Mono, monospace">ORDER QUEUE · BullMQ + Redis</text>
          <text x="32" y="62" fontSize="8.5" fill="#94a3b8" fontFamily="JetBrains Mono, monospace">POST /api/orders</text>
          <text x="238" y="62" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">202</text>
          <text x="32" y="82" fontSize="8.5" fill="#94a3b8" fontFamily="JetBrains Mono, monospace">worker · retry backoff</text>
          <text x="238" y="82" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">done</text>
          <text x="32" y="102" fontSize="8.5" fill="#94a3b8" fontFamily="JetBrains Mono, monospace">GET /api/dlq</text>
          <text x="238" y="102" fontSize="8.5" fill="#ff8a5b" fontFamily="JetBrains Mono, monospace">DLQ</text>
          <rect x="32" y="118" width="76" height="24" rx="6" fill="rgba(243,102,55,0.22)" stroke="rgba(243,102,55,0.35)" />
          <text x="56" y="134" fontSize="8.5" fill="#ff8a5b" fontFamily="JetBrains Mono, monospace">api</text>
          <rect x="116" y="118" width="84" height="24" rx="6" fill="rgba(14,251,216,0.1)" stroke="rgba(14,251,216,0.3)" />
          <text x="140" y="134" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">queue</text>
          <rect x="208" y="118" width="76" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
          <text x="224" y="134" fontSize="8.5" fill="#cbd5e1" fontFamily="JetBrains Mono, monospace">workers</text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="mockup-canvas"
      style={{
        background: 'radial-gradient(circle at 80% 80%, rgba(14,251,216,0.16), transparent 55%), #0d1629',
      }}
    >
      <svg viewBox="0 0 320 175" width="100%" height="100%" fill="none" aria-hidden="true">
        <rect x="18" y="16" width="284" height="144" rx="10" fill="#131f37" stroke="rgba(14,251,216,0.28)" />
        <rect x="18" y="16" width="284" height="24" rx="10" fill="#0f172a" />
        <text x="32" y="32" fontSize="8.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">RxCare · Next.js + React Query</text>
        <rect x="32" y="52" width="154" height="22" rx="6" fill="rgba(255,255,255,0.06)" />
        <text x="42" y="66" fontSize="8" fill="#94a3b8" fontFamily="Inter, sans-serif">Search medicines &amp; Rx...</text>
        <rect x="196" y="52" width="92" height="22" rx="6" fill="rgba(243,102,55,0.25)" />
        <text x="212" y="66" fontSize="8" fill="#ff8a5b" fontFamily="Inter, sans-serif">Upload Rx</text>

        <rect x="32" y="84" width="80" height="62" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
        <rect x="120" y="84" width="80" height="62" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
        <rect x="208" y="84" width="80" height="62" rx="8" fill="rgba(14,251,216,0.08)" stroke="rgba(14,251,216,0.28)" />
        <text x="44" y="114" fontSize="8" fill="#f8fafc" fontFamily="Inter, sans-serif">Fast Cache</text>
        <text x="132" y="114" fontSize="8" fill="#f8fafc" fontFamily="Inter, sans-serif">Rx Verify</text>
        <text x="220" y="114" fontSize="8" fill="#0EFBD8" fontFamily="Inter, sans-serif">Checkout</text>
      </svg>
    </div>
  );
}

function Portfolio({ selectedProject, onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === filter);

  const selectedIndex = selectedProject
    ? PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const stepProject = (dir) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + dir + PROJECTS.length) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx]);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject, onSelectProject]);

  return (
    <section id="portfolio" className="section-block section-alt-surface">
      <div className="section-inner">
        <motion.div
          className="section-header-editorial"
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-index">03 // SELECTED WORK</span>
            <h2 className="section-title">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <p className="section-editorial-copy">
            Enterprise SaaS, production mobile apps and backend services. Click any project to open the engineering case study.
          </p>
        </motion.div>

        <div className="filter-tabs-row" style={{ justifyContent: 'flex-start' }} role="tablist" aria-label="Filter projects">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tab-pill-btn ${active ? 'active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="tab-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="tab-pill-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <motion.div layout className="bento-projects-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isFlagshipBento = filter === 'all' && index < 3;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 1, scale: 0.97, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className={isFlagshipBento ? 'bento-span-wide' : ''}
                >
                  <SpotlightCard
                    className={`project-card-modern ${isFlagshipBento ? 'project-card-flagship' : ''}`}
                  >
                    <div className="project-thumb">
                      <span className="project-thumb-badge">
                        {project.metricBadge || project.category}
                      </span>
                      {project.id === 'vaultflow' ? (
                        <VaultFlowVideo poster={project.image} />
                      ) : project.image ? (
                        <img src={project.image} alt={`${project.title} — product screenshot`} loading="lazy" />
                      ) : (
                        <ProjectMockup type={project.mockupType} />
                      )}
                    </div>

                    <div className="project-body">
                      <span className="project-sub">{project.subtitle}</span>
                      <h3 className="project-heading">{project.title}</h3>
                      <p className="project-desc">{project.summary}</p>

                      {isFlagshipBento && (
                        <ul className="flagship-bullets">
                          {project.impact.slice(0, 2).map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}

                      <div className="project-stack-row">
                        {project.skills.slice(0, isFlagshipBento ? 7 : 5).map((tech) => (
                          <span key={tech} className="stack-chip">
                            {tech}
                          </span>
                        ))}
                        {project.skills.length > (isFlagshipBento ? 7 : 5) && (
                          <span className="stack-chip">
                            +{project.skills.length - (isFlagshipBento ? 7 : 5)}
                          </span>
                        )}
                      </div>

                      <div className="project-footer-bar">
                        <button
                          type="button"
                          className="project-btn-link"
                          onClick={() => onSelectProject(project)}
                        >
                          <HiOutlineDocumentText />
                          <span>Read Case Study</span>
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-btn-link"
                              aria-label={`${project.title} GitHub repository`}
                            >
                              <BsGithub />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-btn-link"
                            >
                              <span>Live</span>
                              <BsFillArrowUpRightCircleFill />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Right-Hand Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.aside
              className="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-topbar">
                <div className="drawer-nav-group">
                  <button
                    type="button"
                    className="drawer-icon-btn"
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                  >
                    <HiOutlineChevronLeft />
                  </button>
                  <span className="drawer-counter">
                    {selectedIndex + 1} / {PROJECTS.length}
                  </span>
                  <button
                    type="button"
                    className="drawer-icon-btn"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                  >
                    <HiOutlineChevronRight />
                  </button>
                </div>

                <button
                  type="button"
                  className="drawer-icon-btn"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close case study"
                >
                  <HiOutlineX />
                </button>
              </div>

              <div className="drawer-visual">
                {selectedProject.id === 'vaultflow' ? (
                  <VaultFlowVideo poster={selectedProject.image} />
                ) : selectedProject.image ? (
                  <img src={selectedProject.image} alt={`${selectedProject.title} — product screenshot`} />
                ) : (
                  <ProjectMockup type={selectedProject.mockupType} />
                )}
              </div>

              <span className="section-eyebrow" style={{ marginBottom: 10 }}>
                {selectedProject.category} · {selectedProject.subtitle}
              </span>
              <h3 id="case-study-title" style={{ fontSize: '1.7rem', marginBottom: 6 }}>
                {selectedProject.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-cyan)', marginBottom: 16 }}>
                {selectedProject.role}
              </p>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.97rem', lineHeight: 1.72 }}>
                {selectedProject.summary}
              </p>

              {selectedProject.problem && (
                <>
                  <h4 style={{ fontSize: '0.95rem', marginTop: 24, color: 'var(--text-primary)' }}>
                    The Problem
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                    {selectedProject.problem}
                  </p>
                </>
              )}

              <h4 style={{ fontSize: '0.95rem', marginTop: 24, color: 'var(--text-primary)' }}>
                My Contribution
              </h4>
              <ul className="modal-impact-list">
                {selectedProject.impact.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {selectedProject.architecture && (
                <>
                  <h4 style={{ fontSize: '0.95rem', marginTop: 24, color: 'var(--text-primary)' }}>
                    Architecture
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                    {selectedProject.architecture}
                  </p>
                </>
              )}

              {selectedProject.challenges && (
                <>
                  <h4 style={{ fontSize: '0.95rem', marginTop: 24, color: 'var(--text-primary)' }}>
                    Technical Challenges
                  </h4>
                  <ul className="modal-impact-list">
                    {selectedProject.challenges.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </>
              )}

              <h4 style={{ fontSize: '0.92rem', marginBottom: 10 }}>Highlights</h4>
              <div className="tag-row" style={{ marginBottom: 20 }}>
                {selectedProject.highlights.map((h) => (
                  <span key={h} className="tag-pill-orange">
                    {h}
                  </span>
                ))}
              </div>

              <h4 style={{ fontSize: '0.92rem', marginBottom: 10 }}>Technology Stack</h4>
              <div className="tag-row" style={{ marginBottom: 28 }}>
                {selectedProject.skills.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {selectedProject.demoNote && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 20 }}>
                  {selectedProject.demoNote}
                </p>
              )}

              {(selectedProject.liveUrl || selectedProject.githubUrl || selectedProject.secondaryGithubUrl) && (
                <div className="hero-cta-group" style={{ marginBottom: 0 }}>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-gradient"
                    >
                      <span>{selectedProject.demoNote ? 'Open App (Login)' : 'Visit Live Site'}</span>
                      <BsFillArrowUpRightCircleFill />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-glass"
                    >
                      <BsGithub />
                      <span>{selectedProject.secondaryGithubUrl ? 'Backend Repo' : 'View Source'}</span>
                    </a>
                  )}
                  {selectedProject.secondaryGithubUrl && (
                    <a
                      href={selectedProject.secondaryGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-glass"
                    >
                      <BsGithub />
                      <span>Client Repo</span>
                    </a>
                  )}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Portfolio;
