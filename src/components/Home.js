import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AiOutlineWhatsApp, AiFillLinkedin, AiFillGithub } from 'react-icons/ai';
import { SiTelegram } from 'react-icons/si';
import { HiOutlineDownload } from 'react-icons/hi';
import { FiArrowRight, FiCommand } from 'react-icons/fi';
import HeroAnimation from './HeroAnimation';
import { AnimatedCounter, TiltFrame, MagneticAction } from './MotionPrimitives';
import { PROFILE } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 1, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const MARQUEE_ITEMS = [
  'React Native',
  'Next.js',
  'TypeScript',
  'NestJS',
  'GraphQL',
  'Prisma',
  'Node.js',
  'PostgreSQL',
  'MongoDB Atlas',
  'Redis',
  'React Query',
  'AWS & Docker',
  'iOS & Android Stores',
  'Google Maps SDK',
];

function useBengaluruTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

function Home({ onOpenCommandPalette }) {
  const istTime = useBengaluruTime();

  return (
    <section id="homee" className="hero-section">
      <div className="hero-aurora" aria-hidden="true" />

      <div className="hero-grid">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="hero-status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>
              Software Engineer @ <strong>Trellisys.Net</strong> · Bengaluru{' '}
              {istTime ? `(${istTime})` : ''}
            </span>
          </motion.div>

          <motion.span variants={itemVariants} className="hero-greeting">
            shantanusaha.in · Bengaluru, India
          </motion.span>

          <motion.h1 variants={itemVariants} className="hero-heading">
            {PROFILE.name}
            <span className="hero-heading-role text-gradient">
              Full-Stack &amp; React Native Developer
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-bio">
            I build <strong>SaaS platforms, dashboards and mobile apps</strong> — with deep
            experience in <strong>warehouse &amp; inventory systems</strong>. From{' '}
            <strong>Reliance Vantara</strong> workflows to App Store releases with{' '}
            <strong>40% faster startup</strong>, using Next.js, NestJS and React Native.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-focus-row" aria-label="Areas of work">
            {['SaaS Platforms', 'Mobile Apps', 'E-commerce', 'Warehouse Systems'].map((area) => (
              <span key={area} className="hero-focus-chip">{area}</span>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="hero-cta-group">
            <MagneticAction>
              <a href="#contactme" className="btn-primary-gradient">
                <span>Let&apos;s Build Together</span>
                <FiArrowRight />
              </a>
            </MagneticAction>
            <a
              href={PROFILE.resumePath}
              download="Shantanu_Saha_Resume.pdf"
              className="btn-secondary-glass"
            >
              <HiOutlineDownload />
              <span>Resume</span>
            </a>
            <button
              type="button"
              className="btn-cmdk-ghost"
              onClick={onOpenCommandPalette}
              title="Open Quick Command Palette (Cmd+K)"
            >
              <FiCommand />
              <span>K</span>
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-metrics">
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} className="hero-metric-item">
                <span className={`hero-metric-val ${stat.accent === 'orange' ? 'highlight-orange' : ''}`}>
                  {typeof stat.num === 'number' ? (
                    <AnimatedCounter target={stat.num} suffix={stat.suffix} />
                  ) : (
                    stat.text
                  )}
                </span>
                <span className="hero-metric-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="hero-social-row">
            <span className="hero-social-label">CONNECT //</span>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill gh"
              aria-label="GitHub"
            >
              <AiFillGithub />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill li"
              aria-label="LinkedIn"
            >
              <AiFillLinkedin />
            </a>
            <a
              href={PROFILE.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill wa"
              aria-label="WhatsApp"
            >
              <AiOutlineWhatsApp />
            </a>
            <a
              href={PROFILE.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill tg"
              aria-label="Telegram"
            >
              <SiTelegram />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <TiltFrame maxTilt={4.5}>
            <HeroAnimation />
          </TiltFrame>
        </motion.div>
      </div>

      {/* Smooth Infinite Tech Marquee */}
      <div className="tech-marquee-wrap" aria-label="Core technologies">
        <div className="tech-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="tech-marquee-pill">
              <span className="tech-marquee-dot" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
