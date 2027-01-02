import React from 'react';
import { motion } from 'framer-motion';
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { FiArrowRight } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import HeroAnimation from './HeroAnimation';
import { TiltFrame } from './MotionPrimitives';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};
const itemVariants = {
  hidden: { opacity: 1, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const STATS = [
  { value: '3+', label: 'Years professional experience' },
  { value: 'iOS + Android', label: 'Apps shipped to stores' },
  { value: 'SaaS + Mobile', label: 'Enterprise platforms in production' },
];

function Home() {
  return (
    <section id="homee" className="hero-section hero-a hero-hybrid">
      <div className="hero-a-inner hero-hybrid-grid">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="hero-a-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>Full-Stack &amp; React Native Developer · Bengaluru</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-a-heading">
            I build software
            <br />
            businesses <span>run on.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-a-sub">
            Enterprise SaaS, warehouse systems and mobile apps — designed, built and
            shipped to production.
          </motion.p>

          <motion.p variants={itemVariants} className="hero-a-proof">
            Currently building enterprise SaaS · iOS &amp; Android apps shipped to stores
          </motion.p>

          <motion.div variants={itemVariants} className="hero-a-cta">
            <a href="#portfolio" className="btn-primary-gradient">
              <span>View My Projects</span>
              <FiArrowRight />
            </a>
            <a href="#contactme" className="btn-secondary-glass">
              <span>Contact Me</span>
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-glass"
            >
              <AiFillLinkedin />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-glass"
            >
              <AiFillGithub />
              <span>GitHub</span>
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-a-stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="hero-a-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-hybrid-visual"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <TiltFrame maxTilt={1.8}>
            <HeroAnimation />
          </TiltFrame>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
