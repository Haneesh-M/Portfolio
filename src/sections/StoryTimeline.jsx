import React, { useState } from 'react';

const CHAPTERS = [
  {
    id: 'foundation',
    step: '01',
    era: '2022 — 2026',
    title: 'Computer Science Foundations',
    place: 'Amrita School of Engineering, Coimbatore',
    headline: 'Started with systems fundamentals, algorithms, and relational modeling.',
    body: 'Built a strong core in Data Structures, Operating Systems, Computer Networks, OOP, and DBMS (7.7 CGPA), applying theory to 3NF SQL optimization (Flora Distribution) and 3D Dijkstra pathfinding.',
    tags: ['DSA', 'OS & Networks', '3NF SQL', 'C++ / Python'],
  },
  {
    id: 'internship',
    step: '02',
    era: 'May — Jul 2025',
    title: 'First Full-Stack Production Ship',
    place: 'SmartInternz · Remote',
    headline: 'Shipped real-time web applications end-to-end on the MERN stack.',
    body: 'Engineered a full-stack social platform with JWT authentication, Multer/GridFS media pipelines, dynamic feeds, and bidirectional Socket.io chat.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Socket.io'],
  },
  {
    id: 'scale',
    step: '03',
    era: 'Feb 2026 — Present',
    title: 'Multi-Tenant Distributed Systems',
    place: 'Credresolve · Gurugram',
    headline: 'Operating across 8 microservices powering CPaaS, cloud dialer, and CRM.',
    body: 'Shipping 700+ non-merge commits, two-way WebSocket live chat across Spring Cloud Gateway, async Kafka CSV pipelines, 10+ CPaaS/AI voice integrations, ClickHouse Materialized Views, and 100+ unit test files.',
    tags: ['Java 21', 'Spring Boot 3', 'Kafka', 'ClickHouse', 'Next.js'],
  },
  {
    id: 'next',
    step: '04',
    era: 'Looking Ahead',
    title: 'High-Throughput Architecture & Craft',
    place: 'Backend & Full-Stack Engineering',
    headline: 'Focused on fault-tolerant distributed systems and developer-grade interfaces.',
    body: 'Continuing to deepen expertise in event-driven architectures, low-latency real-time messaging, analytical storage, and clean product engineering.',
    tags: ['Distributed Systems', 'Event Streaming', 'Observability', 'System Design'],
  },
];

const StoryTimeline = () => {
  const [activeId, setActiveId] = useState('scale');
  const active = CHAPTERS.find((c) => c.id === activeId) || CHAPTERS[0];

  return (
    <section id="story" className="section-block" style={{ paddingTop: '1.5rem' }}>
      <div className="container">
        <div className="section-kicker">03 // Career Story</div>
        <h2 className="section-heading">
          From Fundamentals to <span className="serif-accent">Production Scale</span>
        </h2>
        <p className="section-lead">
          Select any chapter to explore how each stage shaped my engineering approach.
        </p>

        <div className="story-grid">
          <div className="story-nav-col">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveId(ch.id)}
                className={`bento-card story-step-btn ${activeId === ch.id ? 'active' : ''}`}
              >
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>
                  {ch.step} · {ch.era}
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', marginTop: '0.15rem' }}>
                  {ch.title}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{ch.place}</div>
              </button>
            ))}
          </div>

          <div className="bento-card story-detail-card">
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>
              CHAPTER {active.step} · {active.era} · {active.place}
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.5rem', letterSpacing: '-0.02em' }}>
              {active.headline}
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: '0.75rem' }}>
              {active.body}
            </p>
            <div className="pill-row" style={{ marginTop: '1.25rem' }}>
              {active.tags.map((t) => (
                <span key={t} className="tech-chip">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryTimeline;
