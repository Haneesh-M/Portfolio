import React from 'react';
import { PROFILE } from '../data/portfolioData';

const Masthead = () => {
  return (
    <header className="masthead">
      <div className="swiss-container masthead-inner">
        <a href="#top" className="masthead-brand">
          <span className="signal-dot" />
          <span>{PROFILE.name}</span>
        </a>
        <div>
          {PROFILE.role} · {PROFILE.company} · {PROFILE.location}
        </div>
      </div>
    </header>
  );
};

export default Masthead;
