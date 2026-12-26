import React from 'react';
import { PROFILE } from '../data/portfolioData';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          &copy; {year} {PROFILE.name} · {PROFILE.subrole}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <a href="#overview">Top ↑</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
