import React from 'react';
import { motion } from 'framer-motion';
import { TiCode } from 'react-icons/ti';
import { MdDevices, MdShoppingCart } from 'react-icons/md';
import { BsLightningChargeFill } from 'react-icons/bs';
import SpotlightCard from './SpotlightCard';
import { SERVICES, OFFERS, PROCESS_STEPS, FAQS } from '../data/portfolioData';

const ICON_MAP = {
  saas: <TiCode />,
  mobile: <MdDevices />,
  apis: <BsLightningChargeFill />,
  commerce: <MdShoppingCart />,
};

function Service() {
  return (
    <section id="service" className="section-block section-alt-surface">
      <div className="section-inner">
        <motion.div
          className="section-header-editorial"
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-index">01 // CAPABILITIES</span>
            <h2 className="section-title">
              Full-Stack &amp; Mobile <span className="text-gradient">Engineering</span>
            </h2>
          </div>
          <p className="section-editorial-copy">
            Shipping clean, measurable production software — whether it’s an enterprise multi-tenant SaaS dashboard or an App Store mobile release.
          </p>
        </motion.div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 1, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <SpotlightCard className="service-card-modern">
                <div className="service-card-top">
                  <div className="service-icon-box" aria-hidden="true">
                    {ICON_MAP[service.id]}
                  </div>
                  <span className="service-num">{service.num}</span>
                </div>
                <h3 className="service-card-heading">{service.title}</h3>
                <p className="service-card-copy">{service.description}</p>
                <div className="tag-row">
                  {service.highlights.map((tag) => (
                    <span key={tag} className="tag-pill-orange">
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="offers-strip">
          <h3 className="offers-heading">Work With Me</h3>
          <p className="offers-intro">
            One developer, end to end — web, mobile and the APIs behind them. Pick a starting
            point, or bring your own idea.
          </p>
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
        </div>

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

export default Service;
