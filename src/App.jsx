import React, { useEffect, useState } from 'react';
import {
  PROFILE,
  ABOUT_PARAGRAPHS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  ARCHIVE_PROJECTS,
  SKILL_ROWS,
  EXPOSURE_NOTE,
  EDUCATION,
  CERTIFICATIONS,
} from './data/portfolioData';
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  FileIcon,
  ExternalIcon,
  SunIcon,
  MoonIcon,
  MenuIcon,
  CloseIcon,
} from './components/Icons';

const SECTIONS = [
  { id: 'about', num: '01', label: 'About' },
  { id: 'experience', num: '02', label: 'Experience' },
  { id: 'projects', num: '03', label: 'Projects' },
  { id: 'stack', num: '04', label: 'Stack' },
  { id: 'education', num: '05', label: 'Education' },
];

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('haneesh-theme') || 'dark';
    }
    return 'dark';
  });
  const [active, setActive] = useState('about');
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('haneesh-theme', theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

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
    <div className="page-shell">
      {/* Mobile sticky bar */}
      <header className="mobile-topbar">
        <a href="#top" className="mobile-brand" onClick={() => setMenuOpen(false)}>
          {PROFILE.name}
        </a>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setMenuOpen(false)}>
              {s.num} — {s.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Resume (PDF) ↗
          </a>
        </nav>
      )}

      <div id="top" className="layout">
        {/* Sticky Left Rail */}
        <aside className="rail">
          <div>
            <div className="rail-profile">
              <img src={PROFILE.avatar} alt={PROFILE.name} className="rail-avatar" />
              <div className="rail-kicker">{PROFILE.subrole}</div>
            </div>

            <h1 className="rail-name">{PROFILE.name}</h1>
            <p className="rail-role">{PROFILE.role}</p>
            <p className="rail-sub">{PROFILE.headline}</p>

            <div className="rail-actions">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FileIcon size={14} />
                Resume
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn btn-ghost"
              >
                <MailIcon size={14} />
                Email
              </a>
            </div>

            <nav className="rail-nav" aria-label="Section navigation">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={active === s.id ? 'active' : ''}
                >
                  <span className="rail-nav-line" aria-hidden="true" />
                  <span className="rail-nav-num">{s.num}</span>
                  <span>{s.label}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="rail-footer">
            <div className="social-row">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-btn"
                aria-label="Email"
                title="Email"
              >
                <MailIcon size={16} />
              </a>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
            </button>
          </div>
        </aside>

        {/* Right Editorial Column */}
        <main className="content">
          {/* 01 About */}
          <section id="about">
            <div className="section-label">
              <span>01</span> About
            </div>
            <div className="about-copy">
              {ABOUT_PARAGRAPHS.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>

          {/* 02 Experience */}
          <section id="experience">
            <div className="section-label">
              <span>02</span> Experience
            </div>
            <div className="exp-stack">
              {EXPERIENCES.map((exp) => (
                <article key={exp.company} className="exp-item">
                  <div className="exp-header">
                    <h2 className="exp-company">{exp.company}</h2>
                    <span className="exp-date">{exp.duration}</span>
                  </div>
                  <div className="exp-role-line">
                    {exp.role} · {exp.location}
                  </div>
                  <ul className="exp-bullets">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {exp.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03 Projects */}
          <section id="projects">
            <div className="section-label">
              <span>03</span> Selected Projects
            </div>
            <div className="project-stack">
              {FEATURED_PROJECTS.map((project) => (
                <article key={project.index} className="project-card">
                  <div className="project-media">
                    {project.image ? (
                      <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    ) : (
                      <div className="schematic">
                        <div className="schematic-inner">
                          <div className="schematic-head">{project.schematic.title}</div>
                          <div className="schematic-grid">
                            {project.schematic.nodes.map((node) => (
                              <div key={node.k} className="schematic-node">
                                <div className="schematic-k">{node.k}</div>
                                <div className="schematic-v">{node.v}</div>
                              </div>
                            ))}
                          </div>
                          <div className="schematic-note">{project.schematic.note}</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="project-body">
                    <div className="project-top">
                      <h3 className="project-title">
                        <span className="project-index">{project.index}</span>
                        {project.title}
                      </h3>
                      <span className="project-cat">{project.category}</span>
                    </div>

                    <div className="project-details">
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

                    <div className="project-footer">
                      <div className="tag-list" style={{ marginTop: 0 }}>
                        {project.tech.map((t) => (
                          <span key={t} className="tag tag-neutral">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-sm"
                        >
                          <GithubIcon size={13} />
                          Code
                        </a>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                          >
                            <ExternalIcon size={12} />
                            {project.demoLabel}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="archive-bar">
              <span>Archive:</span>
              {ARCHIVE_PROJECTS.map((item) => (
                <a key={item.title} href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.title} ({item.stack})
                </a>
              ))}
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                All repositories →
              </a>
            </div>
          </section>

          {/* 04 Stack */}
          <section id="stack">
            <div className="section-label">
              <span>04</span> Core Stack
            </div>
            <div className="skill-table">
              {SKILL_ROWS.map((row) => (
                <div key={row.label} className="skill-row">
                  <div className="skill-key">{row.label}</div>
                  <div className="tag-list" style={{ marginTop: 0 }}>
                    {row.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="skill-note">{EXPOSURE_NOTE}</p>
          </section>

          {/* 05 Education & Certifications */}
          <section id="education">
            <div className="section-label">
              <span>05</span> Education &amp; Certifications
            </div>
            <div className="edu-card">
              <div className="exp-header">
                <h3 className="exp-company">{EDUCATION.school}</h3>
                <span className="exp-date">{EDUCATION.duration}</span>
              </div>
              <div className="exp-role-line">{EDUCATION.degree}</div>
              <div className="edu-meta">
                {EDUCATION.location} · {EDUCATION.cgpa}
              </div>
              <p className="edu-coursework">{EDUCATION.coursework}</p>
            </div>

            <div className="cert-list">
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} className="cert-row">
                  <div>
                    <strong>{c.title}</strong>
                    <span className="cert-issuer">{c.issuer}</span>
                  </div>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                  >
                    Certificate ↗
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section id="contact">
            <div className="contact-box">
              <h3>Let’s build something reliable.</h3>
              <p>
                Interested in backend engineering, distributed systems, or full-stack software
                opportunities. Email or LinkedIn is the fastest way to reach me.
              </p>
              <div className="rail-actions">
                <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                  <MailIcon size={14} />
                  {PROFILE.email}
                </a>
                <button type="button" className="btn btn-ghost" onClick={handleCopyEmail}>
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <LinkedinIcon size={14} />
                  LinkedIn
                </a>
              </div>
            </div>
          </section>

          <footer className="site-footer">
            <span>© 2026 {PROFILE.name}</span>
            <span>React · Vite · Editorial SDE Portfolio</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
