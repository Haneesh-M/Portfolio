import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const METRICS = [
  { num: '400+', cap: 'Production Commits' },
  { num: '05', cap: 'Microservices' },
  { num: '100+', cap: 'Unit Test Files' },
  { num: '49+', cap: 'DB Migrations' },
  { num: '7.7', cap: 'B.Tech CSE CGPA' },
];

const MARQUEE_STACK = [
  'Java 21',
  'Spring Boot 3',
  'Apache Kafka',
  'WebSockets',
  'Spring Cloud Gateway',
  'PostgreSQL',
  'Redis',
  'ClickHouse',
  'AWS S3',
  'Next.js',
  'TypeScript',
  'Docker',
  'JUnit / Mockito',
  'Prometheus / Grafana',
];

const SwissHero = () => {
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: (-y * 8).toFixed(2), ry: (x * 10).toFixed(2) });
  };

  return (
    <section id="top" className="editorial-hero">
      <div className="swiss-container">
        <div className="hero-top-grid">
          <div>
            <h1 className="hero-display">
              Software Engineer crafting <span className="serif">resilient</span> distributed systems.
            </h1>

            <p className="hero-bio">{PROFILE.headline}</p>

            <div className="cta-strip">
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ink">
                Download Résumé ↗
              </a>
              <a href="#work" className="btn-wire">
                Selected Work ↓
              </a>
              <button type="button" onClick={handleCopy} className="btn-wire">
                {copied ? '✓ Email Copied' : 'Email me'}
              </button>
            </div>
          </div>

          <div className="tilt-card-wrap">
            <div
              className="identity-card"
              onMouseMove={handleTilt}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={PROFILE.avatar} alt={PROFILE.name} className="portrait-img" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{PROFILE.name}</div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--signal)', marginTop: '0.15rem' }}>
                    {PROFILE.role} @ {PROFILE.company}
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                    <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                    <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                  </div>
                </div>
              </div>

              <div className="id-kv-list mono">
                <div className="id-kv-row">
                  <span style={{ color: 'var(--ink-muted)' }}>FOCUS</span>
                  <span>Backend &amp; Full-Stack</span>
                </div>
                <div className="id-kv-row">
                  <span style={{ color: 'var(--ink-muted)' }}>CORE</span>
                  <span>Java 21 · Spring · Kafka</span>
                </div>
                <div className="id-kv-row">
                  <span style={{ color: 'var(--ink-muted)' }}>DEGREE</span>
                  <span>B.Tech CSE · 7.7 CGPA</span>
                </div>
                <div className="id-kv-row">
                  <span style={{ color: 'var(--ink-muted)' }}>BASE</span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Infinite Tech Marquee */}
      <div className="marquee-wrap" aria-label="Core technology stack">
        <div className="marquee-track">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
            <span key={idx} className="marquee-item">
              <span className="marquee-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="swiss-container">
        <div className="metrics-strip">
          {METRICS.map((m) => (
            <div key={m.cap} className="metric-cell">
              <div className="metric-num">{m.num}</div>
              <div className="metric-cap">{m.cap}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SwissHero;
