import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AiOutlineWhatsApp, AiFillLinkedin, AiOutlineSend, AiFillGithub } from 'react-icons/ai';
import { SiTelegram } from 'react-icons/si';
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlineCheck, HiOutlineClipboardCopy } from 'react-icons/hi';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import logo from './img/kogo4.png';
import SpotlightCard from './SpotlightCard';
import { PROFILE } from '../data/portfolioData';

const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || '';

const isEmailJsConfigured =
  Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success('Email copied to clipboard!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isEmailJsConfigured) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.mobile || 'N/A'}\n\n${form.message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      toast.info('Opening your email client to send directly to Shantanu.');
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.mobile,
          message: form.message,
          to_name: 'Shantanu',
        },
        EMAILJS_PUBLIC_KEY
      );
      toast.success("Message sent! I'll get back to you shortly.");
      setForm({ name: '', email: '', mobile: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast.error('Could not send right now — please copy my email or reach out on LinkedIn.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contactme" className="section-block section-alt-surface" style={{ paddingBottom: 0 }}>
      <div className="section-inner" style={{ paddingBottom: 88 }}>
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 1, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-index">06 // GET IN TOUCH</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 16 }}>
              Let&apos;s Build Something <span className="text-gradient">Outstanding</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.75 }}>
              Open to impactful Full-Stack &amp; React Native engineering roles, SaaS architecture work, and technical collaborations.
            </p>
            <p className="contact-availability">
              <span className="status-dot" aria-hidden="true" />
              Available for select projects · usually replies within one business day
            </p>

            <div className="contact-direct-cards">
              <div className="contact-info-chip">
                <div className="contact-chip-left">
                  <div className="contact-chip-icon">
                    <HiOutlineMail size={20} />
                  </div>
                  <div>
                    <div className="contact-chip-label">Email</div>
                    <a href={`mailto:${PROFILE.email}`} className="contact-chip-val">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button type="button" className="copy-email-btn" onClick={handleCopyEmail}>
                  {copied ? <HiOutlineCheck /> : <HiOutlineClipboardCopy />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-info-chip">
                <div className="contact-chip-left">
                  <div className="contact-chip-icon">
                    <HiOutlineLocationMarker size={20} />
                  </div>
                  <div>
                    <div className="contact-chip-label">Location</div>
                    <div className="contact-chip-val">{PROFILE.location}</div>
                  </div>
                </div>
                <span className="tag-pill-cyan">IST · UTC+5:30</span>
              </div>
            </div>

            <div className="hero-social-row">
              <span className="hero-social-label">SOCIALS //</span>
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
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill gh"
                aria-label="GitHub"
              >
                <AiFillGithub />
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
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard className="contact-form-card">
              <h3>Send a Message</h3>
              <form onSubmit={handleSubmit} autoComplete="off">
                <div className="field-grid">
                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="field-control"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="field-control"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-phone" className="field-label">
                    Phone (optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className="field-control"
                    placeholder="+91 ..."
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-msg" className="field-label">
                    Project or Opportunity Details
                  </label>
                  <textarea
                    id="contact-msg"
                    className="field-control"
                    placeholder="Tell me about your team, role, or product idea..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary-gradient"
                  style={{ width: '100%' }}
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <AiOutlineSend />
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      <ToastContainer position="bottom-right" theme="dark" />

      <footer className="site-footer">
        <div className="footer-inner">
          <a href="#homee" className="brand-link">
            <img src={logo} alt="Shantanu Saha" className="brand-logo" />
            <span>{PROFILE.name}</span>
          </a>

          <div className="footer-links">
            <a href="#service">Services</a>
            <a href="#about">Experience</a>
            <a href="#portfolio">Projects</a>
            <a href="#Skill">Skills</a>
            <a href={PROFILE.resumePath} download="Shantanu_Saha_Resume.pdf">
              Resume
            </a>
          </div>

          <p className="footer-copy" style={{ margin: 0 }}>
            © {new Date().getFullYear()} {PROFILE.name} ·{' '}
            <a href={PROFILE.website} style={{ color: 'var(--accent-cyan)' }}>
              shantanusaha.in
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
