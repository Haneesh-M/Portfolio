import React, { useEffect } from 'react';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="cmd-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <div className="project-modal-media">
          <img src={project.image} alt={project.title} className="project-thumb" />
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                {project.index ? `${project.index} · ` : ''}{project.category}
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: '0.2rem' }}>{project.title}</h3>
              {project.tagline && (
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{project.tagline}</div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
                GitHub ↗
              </a>
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-solid btn-sm">
                  {project.demoLabel || 'Live Demo'} ↗
                </a>
              )}
            </div>
          </div>

          {project.problem ? (
            <div className="project-spec-list" style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>
              <p><strong>Problem:</strong> {project.problem}</p>
              <p><strong>Engineering:</strong> {project.engineering}</p>
              <p><strong>Outcome:</strong> {project.outcome}</p>
            </div>
          ) : (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {project.description}
            </p>
          )}

          <div className="pill-row">
            {project.tech.map((t) => (
              <span key={t} className="tech-chip">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
