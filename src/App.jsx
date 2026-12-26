import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';
import HeroBento from './sections/HeroBento';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';
import StackAndCredentials from './sections/StackAndCredentials';
import ContactSection from './sections/ContactSection';

function App() {
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="page-shell">
      <div className="bg-grid-layer" aria-hidden="true" />
      <div className="bg-aura" aria-hidden="true" />

      <Navbar onOpenCmd={() => setCmdOpen(true)} />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

      <main>
        <HeroBento onOpenCmd={() => setCmdOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <StackAndCredentials />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
