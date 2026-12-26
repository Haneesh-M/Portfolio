import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const METRICS = [
  { num: '700+', cap: 'Production Commits' },
  { num: '08', cap: 'Microservices' },
  { num: '100+', cap: 'Unit Test Files' },
  { num: '49+', cap: 'DB Migrations' },
  { num: '7.7', cap: 'B.Tech CSE CGPA' },
];

const SwissHero = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="editorial-hero">
      <div className="swiss-container">
        <h1 className="hero-display">
          Software Engineer crafting <span className="serif">resilient</span> distributed systems.
        </h1>

        <div className="hero-split">
          <div className="portrait-frame">
            <img src={PROFILE.avatar} alt={PROFILE.name} className="portrait-img" />
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.98rem' }}>{PROFILE.name}</div>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                {PROFILE.subrole}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.45rem', fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              </div>
            </div>
          </div>

          <div>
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
