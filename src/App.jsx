import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import {
  PROFILE,
  HIGHLIGHTS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  SKILL_GROUPS,
  ADDITIONAL_EXPOSURE,
  EDUCATION,
  CERTIFICATIONS,
} from './data/portfolioData';
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  FileIcon,
  ExternalIcon,
} from './components/Icons';

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'light';
    }
    return 'light';
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="app">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        {/* Hero */}
        <section id="home" className="hero">
          <div className="container">
            <div className="hero-badge">
              <span className="hero-dot" aria-hidden="true" />
              {PROFILE.availability}
            </div>

            <h1 className="hero-name">{PROFILE.name}</h1>
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-tagline">{PROFILE.tagline}</p>

            <div className="hero-ctas">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FileIcon size={16} />
                Download Resume
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-secondary">
                <MailIcon size={16} />
                Email
              </a>
            </div>

            <div className="highlights-grid">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="card highlight-card">
                  <div className="highlight-label">{item.label}</div>
                  <div className="highlight-value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">Experience</div>
              <h2 className="section-title">Where I’ve Worked</h2>
            </div>

            <div className="exp-list">
              {EXPERIENCES.map((exp) => (
                <article key={exp.company} className="card exp-card">
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <div className="exp-company">{exp.company}</div>
                    </div>
                    <div className="exp-meta">
                      <span className="exp-status">{exp.status}</span>
                      <div>{exp.duration}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>
                  <p className="exp-summary">{exp.summary}</p>
                  <ul className="exp-bullets">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {exp.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">Selected Work</div>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Four backend and full-stack projects structured around the problem, engineering
                approach, stack, and measurable outcome.
              </p>
            </div>

            <div className="projects-grid">
              {FEATURED_PROJECTS.map((project) => (
                <article key={project.id} className="card project-card">
                  <div className="project-media">
                    {project.image ? (
                      <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    ) : (
                      <div className="diagram-panel">
                        <div className="diagram-title">{project.diagramTitle}</div>
                        <div className="diagram-steps">
                          {project.diagramSteps.map((step) => (
                            <div key={step.label} className="diagram-node">
                              <div className="diagram-node-label">{step.label}</div>
                              <div className="diagram-node-detail">{step.detail}</div>
                            </div>
                          ))}
                        </div>
                        <div className="diagram-note">{project.diagramNote}</div>
                      </div>
                    )}
                  </div>

                  <div className="project-body">
                    <div className="project-meta-row">
                      <span className="project-cat">{project.category}</span>
                      <span className="project-badge">{project.featuredTag}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>

                    <div className="case-study">
                      <p>
                        <strong>Problem:</strong> {project.problem}
                      </p>
                      <p>
                        <strong>What I did:</strong> {project.whatIDid}
                      </p>
                      <p>
                        <strong>Result:</strong> {project.result}
                      </p>
                    </div>

                    <div className="tag-row">
                      {project.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <GithubIcon size={14} />
                        Code
                      </a>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <ExternalIcon size={13} />
                          {project.demoLabel}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="card more-projects">
              <strong>Other repositories:</strong>
              <div className="more-list">
                {MORE_PROJECTS.map((p) => (
                  <span key={p.title} className="more-item">
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.title}
                    </a>{' '}
                    ({p.tech})
                  </span>
                ))}
                <span className="more-item">
                  <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                    All repos on GitHub →
                  </a>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">Technical Skills</div>
              <h2 className="section-title">Core Engineering Stack</h2>
              <p className="section-subtitle">
                Focused on technologies I use regularly and can defend in code and architecture
                interviews.
              </p>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="card skill-group">
                  <h3>{group.title}</h3>
                  <div className="tag-row" style={{ marginTop: 0 }}>
                    {group.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="skills-footnote">{ADDITIONAL_EXPOSURE}</p>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">Background</div>
              <h2 className="section-title">Education &amp; Certifications</h2>
            </div>

            <div className="edu-grid">
              <div className="card edu-card">
                <h3 className="exp-role">{EDUCATION.institution}</h3>
                <div className="exp-company">{EDUCATION.degree}</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-subtle)', marginTop: 6 }}>
                  {EDUCATION.duration} · {EDUCATION.location}
                </p>
                <span className="edu-cgpa">CGPA: {EDUCATION.cgpa}</span>
                <div className="tag-row">
                  {EDUCATION.coursework.map((c) => (
                    <span key={c} className="tag">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card cert-card">
                <h3 className="exp-role">Verified Certifications</h3>
                <ul className="cert-list">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.title} className="cert-item">
                      <div>
                        <div className="cert-name">{cert.title}</div>
                        <div className="cert-issuer">{cert.issuer}</div>
                      </div>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-link"
                      >
                        View →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="card contact-card">
              <div className="contact-copy">
                <h2>Let’s talk about SDE roles</h2>
                <p>
                  Available for Backend, Full-Stack, and SDE-1 opportunities with a 15-day notice
                  period. Email or LinkedIn is the fastest way to reach me.
                </p>
                <div className="contact-meta">
                  {PROFILE.location} ·{' '}
                  <a href={PROFILE.phoneHref} style={{ color: 'var(--accent)' }}>
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="contact-actions">
                <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                  <MailIcon size={16} />
                  Send Email
                </a>
                <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <LinkedinIcon size={16} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
