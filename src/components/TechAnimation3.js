import React from 'react';
import { motion } from 'framer-motion';

const LAYERS = [
  {
    y: 54,
    label: 'CLIENT LAYER',
    title: 'React Native · Next.js · React · TypeScript',
    sub: 'iOS & Android Stores · React Query · Redux · Tailwind',
    color: '#F36637',
    bg: 'rgba(243, 102, 55, 0.09)',
    border: 'rgba(243, 102, 55, 0.35)',
  },
  {
    y: 136,
    label: 'API & SERVICES',
    title: 'Node.js · Express · NestJS · GraphQL · REST',
    sub: 'SOLID Architecture · Prisma ORM · Google Maps SDK',
    color: '#0EFBD8',
    bg: 'rgba(14, 251, 216, 0.08)',
    border: 'rgba(14, 251, 216, 0.32)',
  },
  {
    y: 218,
    label: 'DATA & INFRASTRUCTURE',
    title: 'PostgreSQL · MongoDB Atlas · Redis · Firebase',
    sub: 'AWS Cloud · Docker · Git/GitHub · Netlify',
    color: '#c084fc',
    bg: 'rgba(168, 85, 247, 0.09)',
    border: 'rgba(168, 85, 247, 0.32)',
  },
];

const TechAnimation3 = () => (
  <div className="ab-illu-wrapper">
    <svg viewBox="0 0 460 320" className="ab-illu-svg" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full-Stack System Architecture Diagram">
      <defs>
        <linearGradient id="arch-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#162038" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      <rect x="14" y="10" width="432" height="298" rx="16" fill="url(#arch-bg)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <text x="230" y="36" textAnchor="middle" fontSize="10.5" fill="rgba(255,255,255,0.5)" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        END-TO-END STACK ARCHITECTURE
      </text>

      {LAYERS.map((layer, index) => (
        <motion.g
          key={layer.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: index * 0.12 }}
        >
          <rect x="34" y={layer.y} width="392" height="62" rx="12" fill={layer.bg} stroke={layer.border} strokeWidth="1.2" />
          <text x="50" y={layer.y + 18} fontSize="8.5" fontWeight="700" fill={layer.color} fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
            {layer.label}
          </text>
          <text x="50" y={layer.y + 36} fontSize="12" fontWeight="700" fill="#f8fafc" fontFamily="Space Grotesk, sans-serif">
            {layer.title}
          </text>
          <text x="50" y={layer.y + 52} fontSize="9.5" fill="rgba(203,213,225,0.72)" fontFamily="Inter, sans-serif">
            {layer.sub}
          </text>

          {index < LAYERS.length - 1 && (
            <>
              <line
                x1="230"
                y1={layer.y + 62}
                x2="230"
                y2={layer.y + 82}
                stroke="rgba(14,251,216,0.45)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx="230" cy={layer.y + 66} r="3" fill="#0EFBD8">
                <animate
                  attributeName="cy"
                  values={`${layer.y + 63};${layer.y + 81}`}
                  dur="1.4s"
                  repeatCount="indefinite"
                  begin={`${index * 0.5}s`}
                />
                <animate
                  attributeName="opacity"
                  values="0;1;0"
                  dur="1.4s"
                  repeatCount="indefinite"
                  begin={`${index * 0.5}s`}
                />
              </circle>
            </>
          )}
        </motion.g>
      ))}
    </svg>
  </div>
);

export default TechAnimation3;
