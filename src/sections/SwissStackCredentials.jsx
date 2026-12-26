import React from 'react';
import { CERTIFICATIONS, EDUCATION_LIST, EXPOSURE_NOTE, SKILL_DOMAINS } from '../data/portfolioData';

const SwissStackCredentials = () => {
  return (
    <section id="stack" className="swiss-section">
      <div className="swiss-container">
        <div className="section-grid">
          <div className="sticky-col">
            <div className="index-label">03 / Stack &amp; Education</div>
            <h2 className="section-title-lg">
              Technical <span className="serif">Foundations</span>
            </h2>
            <p style={{ marginTop: '0.85rem', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              Core languages, distributed messaging, data stores, and academic credentials.
            </p>
          </div>

          <div>
            <div className="stack-table">
              {SKILL_DOMAINS.map((d) => (
                <div key={d.title} className="stack-row">
                  <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--ink-muted)' }}>
                    {d.tag} · {d.title}
                  </div>
                  <div className="chip-list">
                    {d.items.map((item) => (
                      <span key={item} className="swiss-chip">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
              <div className="stack-row">
                <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--ink-muted)' }}>
                  05 · Production Exposure
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {EXPOSURE_NOTE.replace('Also used in production: ', '')}
                </div>
              </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <div className="index-label">Education</div>
              <div className="stack-table">
                {EDUCATION_LIST.map((edu) => (
                  <div key={edu.school} className="stack-row">
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      {edu.duration} · {edu.grade}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.98rem' }}>{edu.school}</div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                        {edu.degree} — {edu.location}
                      </div>
                      {edu.coursework && (
                        <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: '0.35rem' }}>
                          {edu.coursework}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <div className="index-label">Verified Certifications</div>
              <div className="stack-table">
                {CERTIFICATIONS.map((c) => (
                  <div key={c.title} className="stack-row">
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      {c.issuer}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontWeight: 500 }}>{c.title}</span>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono"
                        style={{ fontSize: '0.74rem', color: 'var(--signal)' }}
                      >
                        Verify ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SwissStackCredentials;
