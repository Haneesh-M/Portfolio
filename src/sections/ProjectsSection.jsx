import React, { useState } from 'react';
import { FEATURED_PROJECTS, MORE_PROJECTS } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';

const PROJECT_FILTERS = ['All', 'Backend & Full-Stack', 'Databases & Algorithms', 'ML & 3D'];

const ProjectsSection = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleFeatured =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  const visibleMore =
    filter === 'All'
      ? MORE_PROJECTS
      : MORE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
          <div>
            <div className="section-kicker">01 // Selected Case Studies</div>
            <h2 className="section-heading">
              Featured <span className="serif-accent">Case Studies</span>
            </h2>
            <p className="section-lead">
              Full-stack platforms, ACID-compliant financial ledgers, real-time messaging, and database engineering.
            </p>
          </div>

          <div className="filter-bar">
            {PROJECT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {visibleFeatured.length > 0 && (
          <div className="featured-projects-grid">
            {visibleFeatured.map((project) => (
              <article key={project.id} className="bento-card project-bento-card">
                <div className="project-thumb-wrap" style={{ cursor: 'pointer' }} onClick={() => setSelectedProject(project)}>
                  <img src={project.image} alt={project.title} className="project-thumb" />
                  <span className="project-index-badge">
                    {project.index} · {project.category}
                  </span>
                </div>

                <div className="project-body">
                  <div>
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                      {project.title}
                    </h3>
                    <div style={{ fontSize: '0.84rem', color: 'var(--accent)', fontWeight: 500, marginTop: '0.15rem' }}>
                      {project.tagline}
                    </div>
                  </div>

                  <div className="project-spec-list">
                    <p>
                      <strong>Problem:</strong> {project.problem}
                    </p>
                    <p>
                      <strong>Engineering:</strong> {project.engineering}
                    </p>
                    <p>
                      <strong>Outcome:</strong> {project.outcome}
                    </p>
                  </div>

                  <div className="pill-row" style={{ marginTop: 'auto', paddingTop: '0.25rem' }}>
                    {project.tech.map((t) => (
                      <span key={t} className="tech-chip">{t}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', paddingTop: '0.35rem' }}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="btn-ghost btn-sm"
                    >
                      Deep Dive ⤢
                    </button>
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost btn-sm"
                    >
                      GitHub ↗
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-solid btn-sm"
                      >
                        {project.demoLabel || 'Live Demo'} ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {visibleMore.length > 0 && (
          <>
            <div className="mono" style={{ marginTop: '2.25rem', fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Additional Engineering &amp; R&amp;D Builds
            </div>
            <div className="more-projects-grid">
              {visibleMore.map((item) => (
                <article key={item.id} className="bento-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="project-thumb-wrap" style={{ aspectRatio: '16 / 10' }}>
                    <img src={item.image} alt={item.title} className="project-thumb" />
                  </div>
                  <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', flex: 1 }}>
                    <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent)' }}>
                      {item.metric}
                    </div>
                    <h4 style={{ fontSize: '0.96rem', fontWeight: 700 }}>{item.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1 }}>
                      {item.description}
                    </p>
                    <div className="pill-row">
                      {item.tech.map((t) => (
                        <span key={t} className="tech-chip" style={{ fontSize: '0.68rem' }}>{t}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.25rem' }}>
                      <a href={item.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
                        Code ↗
                      </a>
                      {item.demoUrl && (
                        <a href={item.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-solid btn-sm">
                          Demo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default ProjectsSection;
