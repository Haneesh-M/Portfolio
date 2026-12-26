import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';

const Navbar = ({ onOpenCmd, activeSection }) => {
  const { theme, toggleTheme } = useTheme();

  const links = [
    { label: 'Overview', href: '#overview' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Stack', href: '#stack' },
    { label: 'Education', href: '#credentials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="top-nav-wrap">
      <div className="top-nav">
        <a href="#overview" className="nav-brand">
          <img src={PROFILE.avatar} alt={PROFILE.name} className="nav-avatar" />
          <span>{PROFILE.name}</span>
        </a>

        <nav className="nav-links-row" aria-label="Primary navigation">
          {links.map((item) => {
            const id = item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link-pill ${activeSection === id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions-row">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenCmd}
            aria-label="Open command menu"
          >
            <span>Quick jump</span>
            <span className="kbd-badge">⌘K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn"
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid btn-sm"
          >
            Resume ↗
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
