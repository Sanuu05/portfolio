import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineCode, HiOutlinePlay, HiOutlineClipboardCopy, HiOutlineCheck } from 'react-icons/hi';

// Token types: kw (purple), fn (yellow), typ (teal), str (peach), prop (sky), punc (slate), cmt (green)
const TOKEN_COLORS = {
  kw: '#c792ea',
  fn: '#ffd580',
  typ: '#4ec9b0',
  str: '#ff9b71',
  prop: '#9cdcfe',
  punc: '#cbd5e1',
  cmt: '#6a9955',
};

const CODE_TABS = [
  {
    id: 'vantara',
    filename: 'vantara.tsx',
    lang: 'React Native · TS',
    lines: [
      [['cmt', '// Reliance Vantara — Clinical & Asset Workflow']],
      [['kw', 'import'], ['punc', ' { '], ['fn', 'syncCareProtocol'], ['punc', ' } '], ['kw', 'from'], ['str', " '@/features/care'"], ['punc', ';']],
      [],
      [['kw', 'interface'], ['punc', ' '], ['typ', 'CareRecord'], ['punc', ' {']],
      [['punc', '  '], ['prop', 'enclosureId'], ['punc', ': '], ['typ', 'string'], ['punc', ';']],
      [['punc', '  '], ['prop', 'priority'], ['punc', ': '], ['str', "'routine'"], ['punc', ' | '], ['str', "'clinical'"], ['punc', ';']],
      [['punc', '  '], ['prop', 'offlineSynced'], ['punc', ': '], ['typ', 'boolean'], ['punc', ';']],
      [['punc', '}']],
      [],
      [['kw', 'export const'], ['punc', ' '], ['fn', 'dispatchCareUpdate'], ['punc', ' = ('], ['prop', 'rec'], ['punc', ': '], ['typ', 'CareRecord'], ['punc', ') => {']],
      [['cmt', '  // 3,000-acre rescue center field sync']],
      [['punc', '  '], ['kw', 'return'], ['punc', ' '], ['fn', 'syncCareProtocol'], ['punc', '({ ...'], ['prop', 'rec'], ['punc', ', '], ['prop', 'ts'], ['punc', ': '], ['typ', 'Date'], ['punc', '.'], ['fn', 'now'], ['punc', '() });']],
      [['punc', '};']],
    ],
  },
  {
    id: 'saas',
    filename: 'saas.resolver.ts',
    lang: 'NestJS · GraphQL',
    lines: [
      [['cmt', '// Trellisys / Antz — Enterprise SaaS Module']],
      [['kw', 'import'], ['punc', ' { '], ['typ', 'Query'], ['punc', ', '], ['typ', 'Args'], ['punc', ', '], ['typ', 'Resolver'], ['punc', ' } '], ['kw', 'from'], ['str', " '@nestjs/graphql'"], ['punc', ';']],
      [['kw', 'import'], ['punc', ' { '], ['typ', 'PrismaService'], ['punc', ' } '], ['kw', 'from'], ['str', " '@/prisma/service'"], ['punc', ';']],
      [],
      [['fn', '@Resolver'], ['punc', '(() => '], ['typ', 'WorkspaceMetric'], ['punc', ')']],
      [['kw', 'export class'], ['punc', ' '], ['typ', 'AnalyticsResolver'], ['punc', ' {']],
      [['punc', '  '], ['kw', 'constructor'], ['punc', '('], ['kw', 'private'], ['punc', ' '], ['prop', 'prisma'], ['punc', ': '], ['typ', 'PrismaService'], ['punc', ') {}']],
      [],
      [['punc', '  '], ['fn', '@Query'], ['punc', '(() => ['], ['typ', 'WorkspaceMetric'], ['punc', '])']],
      [['punc', '  '], ['kw', 'async'], ['punc', ' '], ['fn', 'metrics'], ['punc', '('], ['fn', '@Args'], ['punc', '('], ['str', "'orgId'"], ['punc', ') '], ['prop', 'orgId'], ['punc', ': '], ['typ', 'string'], ['punc', ') {']],
      [['punc', '    '], ['kw', 'return'], ['punc', ' '], ['kw', 'this'], ['punc', '.'], ['prop', 'prisma'], ['punc', '.'], ['prop', 'metric'], ['punc', '.'], ['fn', 'findMany'], ['punc', '({']],
      [['punc', '      '], ['prop', 'where'], ['punc', ': { '], ['prop', 'orgId'], ['punc', ', '], ['prop', 'active'], ['punc', ': '], ['kw', 'true'], ['punc', ' },']],
      [['punc', '      '], ['prop', 'orderBy'], ['punc', ': { '], ['prop', 'updatedAt'], ['punc', ': '], ['str', "'desc'"], ['punc', ' },']],
      [['punc', '    });']],
      [['punc', '  }']],
      [['punc', '}']],
    ],
  },
  {
    id: 'vaultflow',
    filename: 'vaultflow/inventory.ts',
    lang: 'VaultFlow · Node · MongoDB',
    lines: [
      [['cmt', '// VaultFlow — multi-tenant inventory, RBAC + audit trail']],
      [['kw', 'import'], ['punc', ' { '], ['typ', 'Router'], ['punc', ' } '], ['kw', 'from'], ['str', " 'express'"], ['punc', ';']],
      [['kw', 'import'], ['punc', ' { '], ['typ', 'OrderModel'], ['punc', ' } '], ['kw', 'from'], ['str', " '../models/order'"], ['punc', ';']],
      [],
      [['kw', 'export const'], ['punc', ' '], ['prop', 'orderRouter'], ['punc', ' = '], ['fn', 'Router'], ['punc', '();']],
      [],
      [['prop', 'orderRouter'], ['punc', '.'], ['fn', 'get'], ['punc', '('], ['str', "'/:id/track'"], ['punc', ', '], ['kw', 'async'], ['punc', ' ('], ['prop', 'req'], ['punc', ', '], ['prop', 'res'], ['punc', ') => {']],
      [['punc', '  '], ['kw', 'const'], ['punc', ' '], ['prop', 'order'], ['punc', ' = '], ['kw', 'await'], ['punc', ' '], ['typ', 'OrderModel'], ['punc', '.'], ['fn', 'findById'], ['punc', '('], ['prop', 'req'], ['punc', '.'], ['prop', 'params'], ['punc', '.'], ['prop', 'id'], ['punc', ')']],
      [['punc', '    .'], ['fn', 'select'], ['punc', '('], ['str', "'status stock warehouse auditLog'"], ['punc', ')']],
      [['punc', '    .'], ['fn', 'lean'], ['punc', '();']],
      [],
      [['cmt', '  // requireRole(\'warehouse-admin\') · every change audit-logged']],
      [['punc', '  '], ['kw', 'if'], ['punc', ' (!'], ['prop', 'order'], ['punc', ') '], ['kw', 'return'], ['punc', ' '], ['prop', 'res'], ['punc', '.'], ['fn', 'status'], ['punc', '(404).'], ['fn', 'json'], ['punc', '({ '], ['prop', 'ok'], ['punc', ': '], ['kw', 'false'], ['punc', ' });']],
      [['punc', '  '], ['kw', 'return'], ['punc', ' '], ['prop', 'res'], ['punc', '.'], ['fn', 'json'], ['punc', '({ '], ['prop', 'ok'], ['punc', ': '], ['kw', 'true'], ['punc', ', '], ['prop', 'data'], ['punc', ': '], ['prop', 'order'], ['punc', ' });']],
      [['punc', '});']],
    ],
  },
];

const VANTARA_RECORDS = [
  { id: 'ENC-104', title: 'Clinical Check · Elephant Care Unit', type: 'clinical', status: 'Synced' },
  { id: 'ENC-218', title: 'Enclosure Asset Inspection · Zone B', type: 'routine', status: 'Queued' },
  { id: 'ENC-309', title: 'Nutrition Protocol · Rehabilitation', type: 'clinical', status: 'Synced' },
];

const SAAS_RANGES = {
  '7D': { path: 'M8 78 L58 62 L108 68 L158 46 L208 50 L258 28 L308 18', throughput: 'GraphQL', p95: 'Prisma' },
  '30D': { path: 'M8 82 L58 70 L108 54 L158 58 L208 38 L258 32 L308 14', throughput: 'NestJS', p95: 'PostgreSQL' },
  '90D': { path: 'M8 84 L58 74 L108 66 L158 44 L208 42 L258 24 L308 10', throughput: 'Enterprise SaaS', p95: 'Production' },
};

const ORDER_STEPS = ['Placed', 'Packed', 'Dispatched', 'Delivered'];

function LivePreviewPane({ tabId }) {
  const [careFilter, setCareFilter] = useState('all');
  const [offlineSynced, setOfflineSynced] = useState(true);
  const [range, setRange] = useState('30D');
  const [orderStep, setOrderStep] = useState(2);

  if (tabId === 'vantara') {
    const rows =
      careFilter === 'all'
        ? VANTARA_RECORDS
        : VANTARA_RECORDS.filter((r) => r.type === careFilter);

    return (
      <div className="ide-preview-pane">
        <div className="ide-preview-top">
          <div>
            <span className="ide-preview-kicker">MOBILE FIELD PREVIEW · 3,000 ACRES</span>
            <div className="ide-preview-title">Vantara Care Queue</div>
          </div>
          <button
            type="button"
            className={`ide-sync-pill ${offlineSynced ? 'ok' : 'warn'}`}
            onClick={() => setOfflineSynced((s) => !s)}
          >
            {offlineSynced ? '● Offline Synced' : '◐ Queued (1)'}
          </button>
        </div>

        <div className="ide-mini-filters">
          {['all', 'clinical', 'routine'].map((f) => (
            <button
              key={f}
              type="button"
              className={`ide-mini-btn ${careFilter === f ? 'active' : ''}`}
              onClick={() => setCareFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="ide-preview-list">
          {rows.map((rec) => (
            <div key={rec.id} className="ide-preview-row">
              <div>
                <div className="ide-row-id">{rec.id}</div>
                <div className="ide-row-title">{rec.title}</div>
              </div>
              <span className={`ide-row-badge ${rec.type}`}>
                {offlineSynced ? 'Synced' : rec.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tabId === 'saas') {
    const data = SAAS_RANGES[range];
    return (
      <div className="ide-preview-pane">
        <div className="ide-preview-top">
          <div>
            <span className="ide-preview-kicker">GRAPHQL + PRISMA WORKSPACE</span>
            <div className="ide-preview-title">Enterprise SaaS Workspace</div>
          </div>
          <div className="ide-mini-filters" style={{ marginBottom: 0 }}>
            {Object.keys(SAAS_RANGES).map((r) => (
              <button
                key={r}
                type="button"
                className={`ide-mini-btn ${range === r ? 'active' : ''}`}
                onClick={() => setRange(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="ide-kpi-row">
          <div className="ide-kpi">
            <span>API</span>
            <strong>{data.throughput}</strong>
          </div>
          <div className="ide-kpi">
            <span>Data layer</span>
            <strong style={{ color: 'var(--accent-cyan)' }}>{data.p95}</strong>
          </div>
        </div>

        <div className="ide-spark-box">
          <svg viewBox="0 0 316 96" width="100%" height="96" fill="none">
            <motion.path
              key={range}
              d={data.path}
              stroke="var(--accent-cyan)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55 }}
            />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="ide-preview-pane">
      <div className="ide-preview-top">
        <div>
          <span className="ide-preview-kicker">VAULTFLOW · WAREHOUSE INVENTORY</span>
          <div className="ide-preview-title">VaultFlow Inventory</div>
        </div>
        <span className="ide-sync-pill ok">Tap any stage</span>
      </div>

      <div className="ide-stepper">
        {ORDER_STEPS.map((label, idx) => {
          const done = idx <= orderStep;
          return (
            <button
              key={label}
              type="button"
              className={`ide-step-btn ${done ? 'done' : ''}`}
              onClick={() => setOrderStep(idx)}
            >
              <span className="ide-step-dot">{idx + 1}</span>
              <span className="ide-step-label">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="ide-preview-row" style={{ marginTop: 14 }}>
        <div>
          <div className="ide-row-id">CURRENT STATUS</div>
          <div className="ide-row-title">{ORDER_STEPS[orderStep]} · RBAC roles · Audit trail</div>
        </div>
        <span className="ide-row-badge clinical">
          {orderStep === 3 ? 'Completed' : 'Live'}
        </span>
      </div>
    </div>
  );
}

function HeroAnimation() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [mode, setMode] = useState('code');
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (paused || mode === 'preview') return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CODE_TABS.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [paused, mode]);

  const currentTab = CODE_TABS[activeIndex];

  const handleSelectTab = (idx) => {
    setActiveIndex(idx);
    setPaused(true);
  };

  const handleCopyCode = async () => {
    const raw = currentTab.lines
      .map((tokens) => tokens.map(([, text]) => text).join(''))
      .join('\n');
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div
      className="ide-shell"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="ide-glow" aria-hidden="true" />
      <div className="ide-window">
        <div className="ide-titlebar">
          <div className="ide-dots" aria-hidden="true">
            <span className="ide-dot red" />
            <span className="ide-dot yellow" />
            <span className="ide-dot green" />
          </div>

          <div className="ide-tabs" role="tablist" aria-label="Featured code previews">
            {CODE_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                className={`ide-tab ${activeIndex === idx ? 'active' : ''}`}
                onClick={() => handleSelectTab(idx)}
              >
                {tab.filename}
              </button>
            ))}
          </div>

          <div className="ide-mode-controls">
            <div className="ide-mode-switch" role="group" aria-label="View mode">
              <button
                type="button"
                className={`ide-mode-btn ${mode === 'code' ? 'active' : ''}`}
                onClick={() => setMode('code')}
                title="View code"
              >
                <HiOutlineCode />
                <span>Code</span>
              </button>
              <button
                type="button"
                className={`ide-mode-btn ${mode === 'preview' ? 'active' : ''}`}
                onClick={() => setMode('preview')}
                title="Interactive Live UI Preview"
              >
                <HiOutlinePlay />
                <span>Live UI</span>
              </button>
            </div>

            <button
              type="button"
              className="ide-copy-btn"
              onClick={handleCopyCode}
              aria-label="Copy snippet"
              title="Copy snippet"
            >
              {copied ? <HiOutlineCheck /> : <HiOutlineClipboardCopy />}
            </button>
          </div>
        </div>

        <div className="ide-body">
          <aside className="ide-sidebar" aria-label="Explorer">
            <div className="ide-sidebar-label">WORKSPACE</div>
            {CODE_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                className={`ide-tree-item ${activeIndex === idx ? 'active' : ''}`}
                onClick={() => handleSelectTab(idx)}
              >
                <span aria-hidden="true">{activeIndex === idx ? '▸' : '•'}</span>
                <span>{tab.filename}</span>
              </button>
            ))}
          </aside>

          {mode === 'preview' ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`preview-${currentTab.id}`}
                style={{ flex: 1, display: 'flex' }}
                initial={{ opacity: 1, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <LivePreviewPane tabId={currentTab.id} />
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="ide-editor">
              <div className="ide-gutter" aria-hidden="true">
                {currentTab.lines.map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  className="ide-code"
                  initial={{ opacity: 1, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  {currentTab.lines.map((tokens, i) => (
                    <motion.div
                      key={`${currentTab.id}-${i}`}
                      className="ide-line"
                      initial={{ opacity: 1, x: -3 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.16, delay: i * 0.012 }}
                    >
                      {tokens.length === 0 ? (
                        '\u00a0'
                      ) : (
                        tokens.map(([kind, text], tIdx) => (
                          <span key={tIdx} style={{ color: TOKEN_COLORS[kind] || TOKEN_COLORS.punc }}>
                            {text}
                          </span>
                        ))
                      )}
                      {i === currentTab.lines.length - 1 && (
                        <span className="ide-cursor" aria-hidden="true" />
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>

        <div className="ide-statusbar">
          <div className="ide-status-group">
            <span>⎇ main</span>
            <span>{mode === 'preview' ? '● Interactive Preview' : '✓ 0 errors'}</span>
          </div>
          <div className="ide-status-group">
            <span>{currentTab.lang}</span>
            <span>Ln {currentTab.lines.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroAnimation;
