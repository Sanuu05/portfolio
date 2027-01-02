import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineDownload, HiOutlineLocationMarker } from 'react-icons/hi';
import { FiArrowRight } from 'react-icons/fi';
import TechAnimation1 from './TechAnimation1';
import TechAnimation3 from './TechAnimation3';
import SpotlightCard from './SpotlightCard';
import { EXPERIENCE, PROFILE } from '../data/portfolioData';

function About() {
  const [activeId, setActiveId] = useState(EXPERIENCE[0].id);
  const current = EXPERIENCE.find((item) => item.id === activeId) || EXPERIENCE[0];

  return (
    <section id="about" className="section-block">
      <div className="section-inner">
        <motion.div
          className="section-header-editorial"
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-index">01 // EXPERIENCE &amp; EDUCATION</span>
            <h2 className="section-title">
              Career <span className="text-gradient">Trajectory</span>
            </h2>
          </div>
          <p className="section-editorial-copy">
            Real production work first: enterprise SaaS modules at Trellisys.Net / Antz Systems, the Vantara mobile app, and App Store / Play Store releases from Desun Technology — what I built, the stack I used, and the responsibilities I owned.
          </p>
        </motion.div>

        {/* Interactive Split-Pane Experience Switcher */}
        <div className="exp-split-grid">
          <div className="exp-tab-rail" role="tablist" aria-label="Career milestones">
            {EXPERIENCE.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`exp-rail-btn ${active ? 'active' : ''}`}
                  onClick={() => setActiveId(item.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="expActiveBar"
                      className="exp-rail-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <div className="exp-rail-top">
                    <span className="exp-rail-company">{item.shortName}</span>
                    <span className="exp-rail-badge">{item.badge}</span>
                  </div>
                  <div className="exp-rail-role">{item.role}</div>
                  <div className="exp-rail-period">{item.period}</div>
                </button>
              );
            })}

            <div className="exp-rail-cta">
              <a
                href={PROFILE.resumePath}
                download="Shantanu_Saha_Resume.pdf"
                className="btn-primary-gradient"
                style={{ width: '100%' }}
              >
                <HiOutlineDownload />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              style={{ display: 'flex' }}
            >
              <SpotlightCard className="exp-detail-panel" style={{ width: '100%' }}>
                <div className="exp-detail-header">
                  <div>
                    <span className="exp-detail-period">{current.period}</span>
                    <h3 className="exp-detail-role">{current.role}</h3>
                    <div className="exp-detail-company">
                      <span>{current.company}</span>
                      <span className="exp-detail-loc">
                        <HiOutlineLocationMarker />
                        {current.location}
                      </span>
                    </div>
                  </div>

                  <div className="exp-metric-callout">
                    <strong>{current.metric.value}</strong>
                    <span>{current.metric.label}</span>
                  </div>
                </div>

                <p className="exp-detail-summary">{current.summary}</p>

                <ul className="exp-detail-bullets">
                  {current.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="exp-detail-footer">
                  <div className="tag-row">
                    {current.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href="#contactme" className="project-btn-link">
                    <span>Discuss a role</span>
                    <FiArrowRight />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Visual Engineering Impact + Live Data-Flow Architecture */}
        <div className="about-bottom-grid" style={{ marginTop: 32 }}>
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <TechAnimation1 />
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <TechAnimation3 />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
