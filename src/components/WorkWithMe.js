import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPERTISE_AREAS, PROCESS_STEPS, FAQS } from '../data/portfolioData';

// Areas of expertise + how I work. Content stays visible by default
// (opacity starts at 1); motion only eases position, and is disabled
// entirely when the visitor prefers reduced motion.
const EASE = [0.22, 1, 0.36, 1];

function WorkWithMe() {
  const reduceMotion = useReducedMotion();
  const rise = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 1, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.7, delay, ease: EASE },
        };
  const hover = reduceMotion ? {} : { whileHover: { y: -6, scale: 1.015 } };

  return (
    <section id="work-with-me" className="section-block section-alt-surface expertise-section">
      <div className="section-inner">
        <motion.div className="section-header-editorial" {...rise()}>
          <div>
            <span className="section-index">05 // WHAT I BUILD</span>
            <h2 className="section-title">
              Areas of <span className="text-gradient">expertise</span>
            </h2>
          </div>
          <p className="section-editorial-copy">
            Full-stack products across web, mobile and the APIs behind them —
            designed, built and shipped end to end.
          </p>
        </motion.div>

        <div className="offers-grid">
          {EXPERTISE_AREAS.map((area, index) => (
            <motion.div
              key={area.id}
              className="offer-card expertise-card"
              {...rise(index * 0.12)}
              {...hover}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <h4>{area.title}</h4>
              <p>{area.description}</p>
              <span className="offer-price">{area.highlight}</span>
            </motion.div>
          ))}
        </div>
        <motion.p className="offers-note" {...rise(0.15)}>
          Curious about the systems behind these?{' '}
          <a href="#contactme">Say hello</a>
        </motion.p>

        <div className="process-strip">
          <motion.h3 className="offers-heading" {...rise()}>
            How I Work
          </motion.h3>
          <div className="process-grid">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                className="process-card"
                {...rise(index * 0.1)}
                {...hover}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <span className="process-num">{step.num}</span>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="faq-strip">
          <motion.h3 className="offers-heading" {...rise()}>
            Common Questions
          </motion.h3>
          <div className="faq-list">
            {FAQS.map((faq, index) => (
              <motion.details key={faq.q} className="faq-item" {...rise(index * 0.08)}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkWithMe;
