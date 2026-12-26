import React, { useEffect, useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';

const SCENARIOS = {
  ws: {
    label: 'Simulate WebSocket Chat',
    steps: [
      { node: 0, log: '[00ms] Next.js Client -> WSS handshake with JWT subprotocol' },
      { node: 1, log: '[08ms] Spring Cloud Gateway -> JWT validated & tenant routed' },
      { node: 2, log: '[19ms] Chat Service -> Factory/Strategy resolved WhatsApp + 24h window' },
      { node: 3, log: '[31ms] PostgreSQL + Redis -> Cursor persisted & live session synced' },
    ],
  },
  kafka: {
    label: 'Simulate Kafka Bulk CSV',
    steps: [
      { node: 0, log: '[00ms] Next.js Dashboard -> Streaming CSV template batch' },
      { node: 1, log: '[14ms] Gateway -> Routed to Ingestion API' },
      { node: 2, log: '[42ms] Apache Kafka -> Partitioned events consumed via JdbcTemplate batch' },
      { node: 3, log: '[88ms] Postgres + ClickHouse + S3 -> Committed & MV refreshed' },
    ],
  },
};

const NODES = [
  { step: '01 Client', title: 'Next.js + TS', detail: 'Two-way live chat UI, cursor pagination, and CSV error export.' },
  { step: '02 Gateway', title: 'Spring Cloud Gateway', detail: 'WebFlux reactive routing with JWT WebSocket upgrade auth.' },
  { step: '03 Services', title: '8 Spring Boot 3 Services', detail: 'Java 21 microservices, Kafka pipelines, 10+ CPaaS/AI voice providers.' },
  { step: '04 Storage', title: 'Postgres · Redis · ClickHouse', detail: '49+ Flyway migrations, ClickHouse MVs, Redis sessions, AWS S3.' },
];

const SwissExperience = () => {
  const [selectedNode, setSelectedNode] = useState(2);
  const [activeStep, setActiveStep] = useState(-1);
  const [runningKey, setRunningKey] = useState(null);
  const [logs, setLogs] = useState(['Select a node or run a live pipeline trace ->']);

  useEffect(() => {
    if (!runningKey) return;
    const sc = SCENARIOS[runningKey];
    setActiveStep(0);
    setSelectedNode(0);
    setLogs([sc.steps[0].log]);

    const timers = sc.steps.slice(1).map((item, idx) =>
      setTimeout(() => {
        setActiveStep(idx + 1);
        setSelectedNode(item.node);
        setLogs((prev) => [...prev, item.log]);
      }, (idx + 1) * 500)
    );

    const end = setTimeout(() => setActiveStep(-1), sc.steps.length * 500 + 350);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(end);
    };
  }, [runningKey]);

  return (
    <section id="experience" className="swiss-section">
      <div className="swiss-container">
        <div className="section-grid">
          <div className="sticky-col">
            <div className="index-label">02 / Experience</div>
            <h2 className="section-title-lg">
              Production <span className="serif">Engineering</span>
            </h2>
            <p style={{ marginTop: '0.85rem', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              Multi-tenant CPaaS, cloud dialer, and full-stack web systems shipped in production.
            </p>
          </div>

          <div>
            {EXPERIENCES.map((exp, idx) => (
              <div key={exp.id} className="exp-block">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.45rem', fontWeight: 600 }}>{exp.company}</h3>
                    <div style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)' }}>{exp.role}</div>
                  </div>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {exp.duration} · {exp.location}
                  </div>
                </div>

                <p style={{ marginTop: '0.85rem', fontSize: '0.94rem', color: 'var(--ink-secondary)' }}>
                  {exp.summary}
                </p>

                {idx === 0 && (
                  <div className="sim-box">
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.65rem' }}>
                      <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 600 }}>
                        PRODUCTION ARCHITECTURE TRACE
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {Object.entries(SCENARIOS).map(([k, sc]) => (
                          <button
                            key={k}
                            type="button"
                            className="btn-wire btn-sm"
                            onClick={() => {
                              setRunningKey(null);
                              setTimeout(() => setRunningKey(k), 10);
                            }}
                          >
                            ▶ {sc.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="sim-nodes">
                      {NODES.map((n, nIdx) => (
                        <button
                          key={n.step}
                          type="button"
                          onClick={() => setSelectedNode(nIdx)}
                          className={`sim-node ${selectedNode === nIdx ? 'selected' : ''} ${activeStep === nIdx ? 'running' : ''}`}
                        >
                          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--signal)' }}>{n.step}</div>
                          <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '0.15rem' }}>{n.title}</div>
                        </button>
                      ))}
                    </div>

                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginBottom: '0.75rem' }}>
                      <strong style={{ color: 'var(--ink)' }}>{NODES[selectedNode].title}:</strong> {NODES[selectedNode].detail}
                    </div>

                    <div className="sim-terminal">
                      {logs.map((l, i) => (
                        <div key={i}>{l}</div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bullet-grid">
                  {exp.highlights.map((h) => (
                    <div key={h.title} className="bullet-card">
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--signal)' }}>{h.domain}</div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem', marginTop: '0.25rem' }}>{h.title}</div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '0.35rem' }}>{h.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="chip-list" style={{ marginTop: '1.1rem' }}>
                  {exp.tech.map((t) => (
                    <span key={t} className="swiss-chip">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SwissExperience;
