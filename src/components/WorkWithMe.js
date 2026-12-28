import React from 'react';
import { motion } from 'framer-motion';
import { OFFERS, PROCESS_STEPS, FAQS } from '../data/portfolioData';

// Freelance offers live below Projects/Skills on purpose: this portfolio is
// also used for job applications, so recruiters see experience and work
// first, and clients find pricing further down the page.
function WorkWithMe() {
  return (
    <section id="work-with-me" className="section-block section-alt-surface">
      <div className="section-inner">
        <motion.div
          className="section-header-editorial"
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-index">05 // WORK WITH ME</span>
            <h2 className="section-title">
              Have a project in <span className="text-gradient">mind?</span>
            </h2>
          </div>
          <p className="section-editorial-copy">
            Alongside my full-time role, I take on a small number of select projects —
            one developer, end to end, across web, mobile and the APIs behind them.
          </p>
        </motion.div>

        <div className="offers-grid">
          {OFFERS.map((offer, index) => (
            <motion.div
              key={offer.id}
              className="offer-card"
              initial={{ opacity: 1, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <h4>{offer.title}</h4>
              <p>{offer.description}</p>
              <span className="offer-price">{offer.startingAt}</span>
            </motion.div>
          ))}
        </div>
        <p className="offers-note">
          Final quote after a short scoping call. Usually replies within one business day.{' '}
          <a href="#contactme">Tell me about your project</a>
        </p>

        <div className="process-strip">
          <h3 className="offers-heading">How We&apos;ll Work Together</h3>
          <div className="process-grid">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                className="process-card"
                initial={{ opacity: 1, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.09 }}
              >
                <span className="process-num">{step.num}</span>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="faq-strip">
          <h3 className="offers-heading">Common Questions</h3>
          <div className="faq-list">
            {FAQS.map((faq) => (
              <details key={faq.q} className="faq-item">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkWithMe;
