import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiRedux,
  SiReactquery,
  SiTailwindcss,
  SiMui,
  SiBootstrap,
  SiSass,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiGraphql,
  SiPrisma,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiRedis,
  SiDocker,
  SiGit,
  SiPostman,
  SiNetlify,
  SiApple,
  SiAndroid,
  SiGooglemaps,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { TbApi } from 'react-icons/tb';
import SpotlightCard from './SpotlightCard';
import { SKILL_GROUPS } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  reactnative: { Icon: SiReact, color: '#61dafb' },
  apple: { Icon: SiApple, color: '#e2e8f0' },
  android: { Icon: SiAndroid, color: '#3ddc84' },
  maps: { Icon: SiGooglemaps, color: '#fbbc04' },
  react: { Icon: SiReact, color: '#61dafb' },
  nextjs: { Icon: SiNextdotjs, color: '#ffffff' },
  typescript: { Icon: SiTypescript, color: '#3178c6' },
  javascript: { Icon: SiJavascript, color: '#f7df1e' },
  redux: { Icon: SiRedux, color: '#764abc' },
  reactquery: { Icon: SiReactquery, color: '#ff4154' },
  tailwind: { Icon: SiTailwindcss, color: '#38bdf8' },
  mui: { Icon: SiMui, color: '#007fff' },
  bootstrap: { Icon: SiBootstrap, color: '#7952b3' },
  sass: { Icon: SiSass, color: '#cc6699' },
  nodejs: { Icon: SiNodedotjs, color: '#5fa04e' },
  express: { Icon: SiExpress, color: '#e2e8f0' },
  nestjs: { Icon: SiNestjs, color: '#e0234e' },
  rest: { Icon: TbApi, color: '#0efbd8' },
  graphql: { Icon: SiGraphql, color: '#e10098' },
  prisma: { Icon: SiPrisma, color: '#cbd5e1' },
  mongodb: { Icon: SiMongodb, color: '#47a248' },
  postgresql: { Icon: SiPostgresql, color: '#4169e1' },
  firebase: { Icon: SiFirebase, color: '#ffca28' },
  redis: { Icon: SiRedis, color: '#dc382d' },
  aws: { Icon: FaAws, color: '#ff9900' },
  docker: { Icon: SiDocker, color: '#2496ed' },
  git: { Icon: SiGit, color: '#f05032' },
  postman: { Icon: SiPostman, color: '#ff6c37' },
  netlify: { Icon: SiNetlify, color: '#00c7b7' },
};

const TABS = [
  { id: 'All', label: 'All Stack' },
  ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.label })),
];

function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const visibleGroups =
    activeTab === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeTab);

  return (
    <section id="Skill" className="section-block">
      <div className="section-inner">
        <motion.div
          className="section-header-editorial"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-index">04 // TECHNICAL STACK</span>
            <h2 className="section-title">
              Tools &amp; <span className="text-gradient">Technologies</span>
            </h2>
          </div>
          <p className="section-editorial-copy">
            Battle-tested across React Native mobile releases, Next.js storefronts, NestJS + GraphQL + Prisma backends, and AWS/Docker cloud workflows.
          </p>
        </motion.div>

        <div className="filter-tabs-row" style={{ justifyContent: 'flex-start' }} role="tablist" aria-label="Skill categories">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tab-pill-btn ${active ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {active && (
                  <motion.span
                    layoutId="skillsTabPill"
                    className="tab-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="tab-pill-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 38 }}
          >
            {visibleGroups.map((group) => (
              <div key={group.id}>
                <div className="skills-group-banner">
                  <h3 className="skills-group-title">{group.label}</h3>
                  <span className="skills-group-tagline">{group.tagline}</span>
                </div>

                <div className="skills-grid-modern">
                  {group.items.map((skill, idx) => {
                    const iconMeta = SKILL_ICON_MAP[skill.iconKey] || { Icon: TbApi, color: '#0efbd8' };
                    const IconComp = iconMeta.Icon;

                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: Math.min(idx * 0.02, 0.2) }}
                      >
                        <SpotlightCard className="skill-card-modern">
                          <div className="skill-icon-wrap" style={{ color: iconMeta.color }} aria-hidden="true">
                            <IconComp />
                          </div>
                          <div className="skill-meta">
                            <div className="skill-name" title={skill.name}>
                              {skill.name}
                            </div>
                            <div className="skill-level">{skill.level}</div>
                          </div>
                        </SpotlightCard>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Skills;
