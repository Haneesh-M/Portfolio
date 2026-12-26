import React from 'react';
import { CERTIFICATIONS, EDUCATION_LIST, EXPOSURE_NOTE, SKILL_DOMAINS } from '../data/portfolioData';

const StackAndCredentials = () => {
  return (
    <>
      <section id="stack" className="section-block">
        <div className="container">
          <div className="section-kicker">03 // Technical Stack</div>
          <h2 className="section-heading">Core Technologies</h2>
          <p className="section-lead">
            Production-tested across backend microservices, event streaming, data modeling, and modern React/Next.js UIs.
          </p>

          <div className="stack-grid">
            {SKILL_DOMAINS.map((domain) => (
              <div key={domain.title} className="bento-card stack-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{domain.title}</h3>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>{domain.tag}</span>
                </div>
                <div className="pill-row">
                  {domain.items.map((item) => (
                    <span key={item} className="tech-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bento-card" style={{ marginTop: '1rem', padding: '1rem 1.35rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>Production Exposure:</strong>{' '}
            {EXPOSURE_NOTE.replace('Also used in production: ', '')}
          </div>
        </div>
      </section>

      <section id="credentials" className="section-block" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="section-kicker">04 // Background &amp; Credentials</div>
          <h2 className="section-heading">Education &amp; Certifications</h2>

          <div className="credentials-grid">
            {/* Education Bento Card */}
            <div className="bento-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Education</h3>
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.school}
                  style={{
                    padding: '0.95rem 1rem',
                    borderRadius: '12px',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{edu.school}</div>
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>{edu.grade}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {edu.degree}
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                    {edu.duration} · {edu.location}
                  </div>
                  {edu.coursework && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                      {edu.coursework}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Certifications Bento Card */}
            <div className="bento-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Verified Certifications</h3>
              {CERTIFICATIONS.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '0.85rem 1rem',
                    borderRadius: '12px',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    transition: 'border-color 0.15s ease',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{cert.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{cert.issuer}</div>
                  </div>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>
                    Verify ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StackAndCredentials;
