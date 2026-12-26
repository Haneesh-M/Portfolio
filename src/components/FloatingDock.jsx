import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';

const FloatingDock = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="floating-dock-wrap" aria-label="Floating navigation dock">
      <div className="floating-dock">
        <a href="#top" className="dock-item">Overview</a>
        <a href="#work" className="dock-item">Work</a>
        <a href="#experience" className="dock-item">Experience</a>
        <a href="#stack" className="dock-item">Stack</a>
        <a href="#contact" className="dock-item">Contact</a>
        <span className="dock-sep" aria-hidden="true" />
        <button
          type="button"
          onClick={toggleTheme}
          className="dock-item"
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-item accent"
        >
          Résumé ↗
        </a>
      </div>
    </nav>
  );
};

export default FloatingDock;
