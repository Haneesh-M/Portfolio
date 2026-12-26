import React, { useEffect, useState } from 'react';

const SCENARIOS = {
  websocket: {
    label: 'Simulate WebSocket Chat',
    badge: 'Real-Time · <35ms',
    steps: [
      { node: 0, log: '[00ms] Next.js Client -> Initiating WSS handshake with JWT subprotocol' },
      { node: 1, log: '[08ms] Spring Cloud Gateway (WebFlux) -> Validated JWT & tenant route' },
      { node: 2, log: '[19ms] Chat Service -> Factory/Strategy resolved WhatsApp provider + 24h window' },
      { node: 3, log: '[31ms] PostgreSQL + Redis -> Cursor-paginated persist & live session updated' },
    ],
  },
  kafka: {
    label: 'Simulate Kafka Bulk CSV',
    badge: 'Async · High-Throughput',
    steps: [
      { node: 0, log: '[00ms] Next.js Dashboard -> Streaming CSV template batch upload' },
      { node: 1, log: '[14ms] API Gateway -> Rate-limited & routed to Template Ingestion Service' },
      { node: 2, log: '[42ms] Apache Kafka -> Partitioned events consumed by JdbcTemplate batch worker' },
      { node: 3, log: '[88ms] Postgres + ClickHouse + S3 -> Batch committed, MV refreshed & error CSV ready' },
    ],
  },
};

const NODES = [
  {
    step: '01 Client',
    title: 'Next.js + TypeScript',
    sub: 'Live Chat & Bulk Dashboards',
    detail: 'Real-time two-way WhatsApp chat UI, cursor-paginated history, TanStack Query, and CSV error export.',
  },
  {
    step: '02 Gateway',
    title: 'Spring Cloud Gateway',
    sub: 'WebFlux · JWT WS Upgrade',
    detail: 'Reactive routing with secured WebSocket upgrade auth (JWT subprotocol + query fallback) and tenant isolation.',
  },
  {
    step: '03 Services',
    title: '8 Spring Boot 3 Services',
    sub: 'Kafka · Strategy/Factory APIs',
    detail: 'Java 21 microservices, 10+ CPaaS/AI voice providers, config-driven webhook framework, and JSch SFTP.',
  },
  {
    step: '04 Data & Ops',
    title: 'Postgres · Redis · ClickHouse',
    sub: 'AWS S3 · Prometheus/Grafana',
    detail: '49+ Flyway migrations, ClickHouse Materialized Views, Redis session tracking, and S3 presigned URLs.',
  },
];

const SystemSimulator = () => {
  const [selectedNode, setSelectedNode] = useState(2);
  const [activeScenario, setActiveScenario] = useState(null);
  const [activeStep, setActiveStep] = useState(-1);
  const [logs, setLogs] = useState([
    'Click a node to inspect its architecture, or run a live request simulation →',
  ]);

  useEffect(() => {
    if (!activeScenario) return;
    const scenario = SCENARIOS[activeScenario];
    setActiveStep(0);
    setSelectedNode(0);
    setLogs([scenario.steps[0].log]);

    const timers = scenario.steps.slice(1).map((item, idx) =>
      setTimeout(() => {
        setActiveStep(idx + 1);
        setSelectedNode(item.node);
        setLogs((prev) => [...prev, item.log]);
      }, (idx + 1) * 550)
    );

    const endTimer = setTimeout(() => {
      setActiveStep(-1);
    }, scenario.steps.length * 550 + 400);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(endTimer);
    };
  }, [activeScenario]);

  const inspected = NODES[selectedNode];

  return (
    <div className="sim-container">
      <div className="sim-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="pulse-dot" />
          <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            INTERACTIVE PRODUCTION PIPELINE
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {Object.entries(SCENARIOS).map(([key, sc]) => (
            <button
              key={key}
              type="button"
              className={`filter-pill ${activeScenario === key && activeStep !== -1 ? 'active' : ''}`}
              onClick={() => {
                setActiveScenario(null);
                setTimeout(() => setActiveScenario(key), 10);
              }}
            >
              ▶ {sc.label}
            </button>
          ))}
        </div>
      </div>

      <div className="arch-strip" style={{ margin: '0.85rem 0' }}>
        {NODES.map((node, idx) => {
          const isRunning = activeStep === idx;
          const isSelected = selectedNode === idx;
          return (
            <button
              key={node.step}
              type="button"
              onClick={() => setSelectedNode(idx)}
              className={`arch-node arch-node-btn ${isSelected ? 'selected' : ''} ${isRunning ? 'running' : ''}`}
            >
              <div className="arch-node-step">{node.step}</div>
              <div className="arch-node-title">{node.title}</div>
              <div className="arch-node-sub">{node.sub}</div>
            </button>
          );
        })}
      </div>

      <div className="sim-inspector-grid">
        <div className="sim-detail-box">
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
            Layer Inspector · {inspected.step}
          </div>
          <div style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '0.2rem' }}>{inspected.title}</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
            {inspected.detail}
          </p>
        </div>

        <div className="sim-log-box mono">
          {logs.map((line, i) => (
            <div key={i} className="sim-log-line">
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SystemSimulator;
