import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';
import HeroBento from './sections/HeroBento';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import StoryTimeline from './sections/StoryTimeline';
import StackAndCredentials from './sections/StackAndCredentials';
import ContactSection from './sections/ContactSection';

const SECTION_IDS = ['overview', 'projects', 'experience', 'story', 'stack', 'credentials', 'contact'];

function App() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');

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

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const card = e.target.closest('.bento-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="page-shell" onMouseMove={handleMouseMove}>
      <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div className="bg-grid-layer" aria-hidden="true" />
      <div className="bg-aura" aria-hidden="true" />

      <Navbar onOpenCmd={() => setCmdOpen(true)} activeSection={activeSection} />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

      <main>
        <HeroBento onOpenCmd={() => setCmdOpen(true)} />
        <ProjectsSection />
        <ExperienceSection />
        <StoryTimeline />
        <StackAndCredentials />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
