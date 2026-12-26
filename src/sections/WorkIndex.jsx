import React, { useState } from 'react';
import { FEATURED_PROJECTS, MORE_PROJECTS } from '../data/portfolioData';

const ALL_WORK = [
  ...FEATURED_PROJECTS,
  ...MORE_PROJECTS.map((item, idx) => ({
    ...item,
    index: `0${FEATURED_PROJECTS.length + idx + 1}`,
    tagline: item.metric,
  })),
];

const CATEGORIES = ['All', 'Backend & Full-Stack', 'Databases & Algorithms', 'ML & 3D'];

const WorkIndex = () => {
  const [filter, setFilter] = useState('All');
  const [activeId, setActiveId] = useState(ALL_WORK[0].id);

  const filtered = filter === 'All' ? ALL_WORK : ALL_WORK.filter((p) => p.category === filter);
  const active = filtered.find((p) => p.id === activeId) || filtered[0];

  const previewUrl = (active.demoUrl || active.codeUrl).replace(/^https?:\/\//, '');

  return (
    <section id="work" className="swiss-section">
      <div className="swiss-container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
          <div>
            <div className="index-label">01 / Selected Work</div>
            <h2 className="section-title-lg">
              Interactive <span className="serif">Project</span> Showcase
            </h2>
          </div>

          <div className="chip-list">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={filter === cat ? 'btn-ink btn-sm' : 'btn-wire btn-sm'}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="work-layout">
          <div className="project-index-list">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => setActiveId(project.id)}
                onFocus={() => setActiveId(project.id)}
                onClick={() => setActiveId(project.id)}
                className={`project-index-row ${active.id === project.id ? 'active' : ''}`}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
                  <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                    {project.index}
                  </span>
                  <span className="row-title">{project.title}</span>
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                  {project.category}
                </span>
              </button>
            ))}
          </div>

          <article className="preview-stage" aria-live="polite">
            <div className="browser-chrome">
              <div className="chrome-dots" aria-hidden="true">
                <span className="chrome-dot" style={{ background: '#ef4444' }} />
                <span className="chrome-dot" style={{ background: '#f59e0b' }} />
                <span className="chrome-dot" style={{ background: '#10b981' }} />
              </div>
              <div className="chrome-url">{previewUrl}</div>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--signal)' }}>LIVE</span>
            </div>

            <div className="preview-media" key={active.id}>
              <img src={active.image} alt={active.title} />
            </div>

            <div className="preview-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--signal)' }}>
                    {active.index} · {active.category}
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '0.2rem' }}>{active.title}</h3>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <a href={active.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-wire btn-sm">
                    GitHub ↗
                  </a>
                  {active.demoUrl && (
                    <a href={active.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
                      {active.demoLabel || 'Live Demo'} ↗
                    </a>
                  )}
                </div>
              </div>

              {active.problem ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  <p><strong style={{ color: 'var(--ink)' }}>Problem:</strong> {active.problem}</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Process:</strong> {active.engineering}</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Outcome:</strong> {active.outcome}</p>
                </div>
              ) : (
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{active.description}</p>
              )}

              <div className="chip-list">
                {active.tech.map((t) => (
                  <span key={t} className="swiss-chip">{t}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default WorkIndex;
