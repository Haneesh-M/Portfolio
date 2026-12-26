import React, { useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';

const DOMAIN_FILTERS = ['All', 'Real-Time & Kafka', 'Integrations & Cloud', 'Analytics & Testing'];

const ExperienceSection = () => {
  const [domainFilter, setDomainFilter] = useState('All');

  const credresolve = EXPERIENCES[0];
  const smartinternz = EXPERIENCES[1];

  const filteredHighlights =
    domainFilter === 'All'
      ? credresolve.highlights
      : credresolve.highlights.filter((item) => item.domain === domainFilter);

  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-kicker">01 // Experience &amp; Production Systems</div>
        <h2 className="section-heading">Engineering Impact</h2>
        <p className="section-lead">
          Shipping multi-tenant backend services, real-time messaging, and full-stack workflows in production.
        </p>

        <div className="exp-grid">
          {/* Credresolve Flagship Card */}
          <article className="bento-card exp-card">
            <div className="exp-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '1.28rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                    {credresolve.company}
                  </h3>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      background: 'var(--green-soft)',
                      color: 'var(--green)',
                    }}
                  >
                    {credresolve.badge}
                  </span>
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 500, color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {credresolve.role}
                </div>
              </div>

              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                <div>{credresolve.duration}</div>
                <div>{credresolve.location}</div>
              </div>
            </div>

            <p style={{ marginTop: '0.9rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {credresolve.summary}
            </p>

            {/* Production Request / Event Architecture Strip */}
            <div className="arch-strip" aria-label="Production architecture overview">
              <div className="arch-node">
                <div className="arch-node-step">01 Client</div>
                <div className="arch-node-title">Next.js + TypeScript</div>
                <div className="arch-node-sub">Live Chat &amp; Bulk Dashboards</div>
              </div>
              <div className="arch-node">
                <div className="arch-node-step">02 Gateway</div>
                <div className="arch-node-title">Spring Cloud Gateway</div>
                <div className="arch-node-sub">WebFlux · JWT WS Upgrade</div>
              </div>
              <div className="arch-node">
                <div className="arch-node-step">03 Services</div>
                <div className="arch-node-title">8 Spring Boot 3 Services</div>
                <div className="arch-node-sub">Kafka · Strategy/Factory APIs</div>
              </div>
              <div className="arch-node">
                <div className="arch-node-step">04 Data &amp; Ops</div>
                <div className="arch-node-title">Postgres · Redis · ClickHouse</div>
                <div className="arch-node-sub">AWS S3 · Prometheus/Grafana</div>
              </div>
            </div>

            {/* Domain Filter Bar */}
            <div className="filter-bar" style={{ marginTop: '1.1rem' }}>
              {DOMAIN_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`filter-pill ${domainFilter === filter ? 'active' : ''}`}
                  onClick={() => setDomainFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="exp-highlights-grid">
              {filteredHighlights.map((item) => (
                <div key={item.title} className="exp-highlight-item">
                  <div className="exp-domain-tag">{item.domain}</div>
                  <div className="exp-highlight-title">{item.title}</div>
                  <p className="exp-highlight-detail">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="pill-row" style={{ marginTop: '1.25rem' }}>
              {credresolve.tech.map((t) => (
                <span key={t} className="tech-chip">{t}</span>
              ))}
            </div>
          </article>

          {/* SmartInternz Card */}
          <article className="bento-card exp-card">
            <div className="exp-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                {smartinternz.logo && (
                  <img
                    src={smartinternz.logo}
                    alt={smartinternz.company}
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      objectFit: 'contain',
                      background: '#fff',
                      padding: '4px',
                      border: '1px solid var(--border)',
                    }}
                  />
                )}
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{smartinternz.company}</h3>
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {smartinternz.role}
                  </div>
                </div>
              </div>

              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                <div>{smartinternz.duration}</div>
                <div>{smartinternz.location}</div>
              </div>
            </div>

            <div className="exp-highlights-grid">
              {smartinternz.highlights.map((item) => (
                <div key={item.title} className="exp-highlight-item">
                  <div className="exp-domain-tag">{item.domain}</div>
                  <div className="exp-highlight-title">{item.title}</div>
                  <p className="exp-highlight-detail">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="pill-row" style={{ marginTop: '1.1rem' }}>
              {smartinternz.tech.map((t) => (
                <span key={t} className="tech-chip">{t}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
