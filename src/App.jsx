import React from 'react';
import Masthead from './components/Masthead';
import FloatingDock from './components/FloatingDock';
import SwissHero from './sections/SwissHero';
import WorkIndex from './sections/WorkIndex';
import SwissExperience from './sections/SwissExperience';
import SwissStackCredentials from './sections/SwissStackCredentials';
import SwissContact from './sections/SwissContact';

function App() {
  return (
    <div>
      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="ambient-orb" aria-hidden="true" />
      <Masthead />
      <main>
        <SwissHero />
        <WorkIndex />
        <SwissExperience />
        <SwissStackCredentials />
        <SwissContact />
      </main>
      <FloatingDock />
    </div>
  );
}

export default App;
