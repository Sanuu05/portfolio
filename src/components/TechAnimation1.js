import React from 'react';
import { motion } from 'framer-motion';

const BARS = [
  { x: 48, h: 28, c: 'rgba(243,102,55,0.75)' },
  { x: 66, h: 20, c: 'rgba(243,102,55,0.45)' },
  { x: 84, h: 38, c: 'rgba(243,102,55,0.85)' },
  { x: 102, h: 24, c: 'rgba(243,102,55,0.55)' },
  { x: 120, h: 44, c: 'rgba(243,102,55,0.92)' },
  { x: 138, h: 18, c: 'rgba(14,251,216,0.5)' },
  { x: 156, h: 36, c: 'rgba(14,251,216,0.75)' },
  { x: 174, h: 48, c: 'rgba(14,251,216,0.92)' },
  { x: 192, h: 22, c: 'rgba(14,251,216,0.5)' },
  { x: 210, h: 40, c: 'rgba(168,85,247,0.75)' },
  { x: 228, h: 30, c: 'rgba(168,85,247,0.55)' },
  { x: 246, h: 52, c: 'rgba(168,85,247,0.92)' },
  { x: 264, h: 20, c: 'rgba(243,102,55,0.45)' },
  { x: 282, h: 44, c: 'rgba(243,102,55,0.82)' },
  { x: 300, h: 32, c: 'rgba(14,251,216,0.65)' },
  { x: 318, h: 56, c: 'rgba(243,102,55,1.0)' },
  { x: 336, h: 26, c: 'rgba(14,251,216,0.55)' },
  { x: 354, h: 46, c: 'rgba(168,85,247,0.85)' },
];

const TechAnimation1 = () => (
  <div className="ab-illu-wrapper">
    <svg viewBox="0 0 460 340" className="ab-illu-svg" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Developer engineering metrics and recent git highlights">
      <defs>
        <linearGradient id="ab1-card" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#162038" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <filter id="ab1-shadow">
          <feDropShadow dx="0" dy="10" stdDeviation="16" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>

      <rect x="24" y="18" width="412" height="304" rx="16" fill="url(#ab1-card)" filter="url(#ab1-shadow)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="24" y="18" width="412" height="42" rx="16" fill="#121a2f" />
      <rect x="24" y="42" width="412" height="18" fill="#121a2f" />
      <circle cx="48" cy="39" r="5.5" fill="#ff5f57" />
      <circle cx="66" cy="39" r="5.5" fill="#febc2e" />
      <circle cx="84" cy="39" r="5.5" fill="#28c840" />
      <text x="230" y="43" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.45)" fontFamily="JetBrains Mono, monospace">
        engineering-impact.sh
      </text>

      {/* Stat Cards */}
      <rect x="44" y="76" width="116" height="66" rx="10" fill="rgba(243,102,55,0.09)" stroke="rgba(243,102,55,0.28)" strokeWidth="1" />
      <text x="102" y="103" textAnchor="middle" fontSize="20" fontWeight="700" fill="#F36637" fontFamily="JetBrains Mono, monospace">3+</text>
      <text x="102" y="121" textAnchor="middle" fontSize="9.5" fill="rgba(255,255,255,0.65)" fontFamily="Inter, sans-serif">Years Experience</text>

      <rect x="172" y="76" width="116" height="66" rx="10" fill="rgba(14,251,216,0.08)" stroke="rgba(14,251,216,0.25)" strokeWidth="1" />
      <text x="230" y="103" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">iOS/Web</text>
      <text x="230" y="121" textAnchor="middle" fontSize="9.5" fill="rgba(255,255,255,0.65)" fontFamily="Inter, sans-serif">Store &amp; SaaS</text>

      <rect x="300" y="76" width="116" height="66" rx="10" fill="rgba(168,85,247,0.08)" stroke="rgba(168,85,247,0.25)" strokeWidth="1" />
      <text x="358" y="103" textAnchor="middle" fontSize="20" fontWeight="700" fill="#c084fc" fontFamily="JetBrains Mono, monospace">3,000ac</text>
      <text x="358" y="121" textAnchor="middle" fontSize="9.5" fill="rgba(255,255,255,0.65)" fontFamily="Inter, sans-serif">Vantara Scale</text>

      <text x="46" y="166" fontSize="10" fill="rgba(255,255,255,0.4)" fontFamily="JetBrains Mono, monospace">
        delivery velocity
      </text>

      {/* Viewport-triggered animated bars */}
      {BARS.map((b, i) => (
        <motion.rect
          key={b.x}
          x={b.x}
          width="13"
          rx="3"
          fill={b.c}
          initial={{ height: 0, y: 224 }}
          whileInView={{ height: b.h, y: 224 - b.h }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      <line x1="46" y1="224" x2="414" y2="224" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

      {/* Git Log */}
      <rect x="44" y="238" width="372" height="68" rx="8" fill="#0b1120" stroke="rgba(255,255,255,0.06)" />
      <text x="58" y="256" fontSize="9.5" fill="#0EFBD8" fontFamily="JetBrains Mono, monospace">
        $ git log --oneline -n 3
      </text>
      <text x="58" y="272" fontSize="9" fill="rgba(255,255,255,0.75)" fontFamily="JetBrains Mono, monospace">
        7c4e91a feat(saas): ship NestJS + GraphQL + Prisma module
      </text>
      <text x="58" y="286" fontSize="9" fill="rgba(255,255,255,0.58)" fontFamily="JetBrains Mono, monospace">
        a3f21c8 feat(vantara): clinical &amp; asset mobile workflows
      </text>
      <text x="58" y="300" fontSize="9" fill="rgba(255,255,255,0.45)" fontFamily="JetBrains Mono, monospace">
        9bd4e1a perf(mobile): bundle splitting &amp; startup profiling
      </text>
    </svg>
  </div>
);

export default TechAnimation1;
