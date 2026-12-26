import React, { useState } from 'react';
import { IMPACT_METRICS, PROFILE, TERMINAL_TABS } from '../data/portfolioData';

const HeroBento = ({ onOpenCmd }) => {
  const [activeTabId, setActiveTabId] = useState('profile');
  const [copied, setCopied] = useState(false);

  const activeTab = TERMINAL_TABS.find((t) => t.id === activeTabId) || TERMINAL_TABS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="overview" className="hero-section">
      <div className="container">
        <div className="hero-bento-grid">
          <div className="bento-card hero-main-card">
            <div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {PROFILE.role} · {PROFILE.company} · {PROFILE.location}
              </div>

              <h1 className="hero-title-xl">
                {PROFILE.name}
                <span className="hero-title-gradient">
                  Building <span className="serif-accent" style={{ fontSize: '1.12em' }}>fault-tolerant</span> backend &amp; full-stack systems.
                </span>
              </h1>

              <p className="hero-desc" style={{ marginTop: '1.05rem' }}>
                {PROFILE.headline}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
              <div className="hero-cta-row">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid"
                >
                  Download Résumé ↗
                </a>
                <a href="#projects" className="btn-ghost">
                  Selected Case Studies ↓
                </a>
                <button type="button" onClick={handleCopyEmail} className="btn-ghost">
                  {copied ? '✓ Email Copied' : 'Email me'}
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                  GitHub ↗
                </a>
                <span>·</span>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                  LinkedIn ↗
                </a>
                <span>·</span>
                <button type="button" onClick={onOpenCmd} style={{ color: 'var(--accent)', fontWeight: 500 }}>
                  Press ⌘K for quick commands
                </button>
              </div>
            </div>
          </div>

          <div className="terminal-card">
            <div className="terminal-header">
              <div className="window-dots" aria-hidden="true">
                <span className="window-dot" style={{ background: '#ef4444' }} />
                <span className="window-dot" style={{ background: '#f59e0b' }} />
                <span className="window-dot" style={{ background: '#10b981' }} />
              </div>

              <div className="terminal-tabs" role="tablist" aria-label="Engineer metadata tabs">
                {TERMINAL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTabId === tab.id}
                    className={`terminal-tab ${activeTabId === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTabId(tab.id)}
                  >
                    {tab.filename}
                  </button>
                ))}
              </div>
            </div>

            <div className="terminal-body">
              <div style={{ color: '#71717a', marginBottom: '0.6rem', fontSize: '0.74rem' }}>
                $ cat ./{activeTab.filename}
              </div>
              {activeTab.lines.map((line, i) => (
                <div key={i} className="term-line">
                  <span className="term-key">{line.key}</span>
                  <span className="term-val">{line.value}</span>
                </div>
              ))}
              <div style={{ marginTop: '0.9rem', color: '#34d399', fontSize: '0.75rem' }}>
                ✓ Verified production metrics · Credresolve &amp; Personal Systems
              </div>
            </div>
          </div>
        </div>

        <div className="metrics-bento-row">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="bento-card metric-tile">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-detail">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroBento;
