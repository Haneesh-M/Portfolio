import React from 'react';
import { PROFILE } from '../data/portfolioData';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <p>© 2026 {PROFILE.name}. Built with React &amp; Vite.</p>
      <div className="footer-links">
        <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${PROFILE.email}`}>Email</a>
        <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
