import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';

const CommandPalette = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const actions = [
    { label: 'Jump to Overview', hint: '#overview', run: () => (window.location.hash = '#overview') },
    { label: 'Jump to Experience (Credresolve & SmartInternz)', hint: '#experience', run: () => (window.location.hash = '#experience') },
    { label: 'Jump to Featured Projects', hint: '#projects', run: () => (window.location.hash = '#projects') },
    { label: 'Jump to Technical Stack', hint: '#stack', run: () => (window.location.hash = '#stack') },
    { label: 'Jump to Education & Certifications', hint: '#credentials', run: () => (window.location.hash = '#credentials') },
    { label: 'Jump to Contact', hint: '#contact', run: () => (window.location.hash = '#contact') },
    {
      label: 'Open Master Resume (PDF)',
      hint: 'PDF ↗',
      run: () => window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      label: copied ? 'Copied Email to Clipboard!' : `Copy Email (${PROFILE.email})`,
      hint: 'Copy',
      keepOpen: true,
      run: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${PROFILE.email}`;
        }
      },
    },
    {
      label: 'Open GitHub Profile',
      hint: 'github.com/Haneesh-M',
      run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      label: 'Open LinkedIn Profile',
      hint: 'LinkedIn ↗',
      run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      hint: 'Theme',
      run: () => toggleTheme(),
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="cmd-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command Palette">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>⌘</span>
          <input
            autoFocus
            type="text"
            className="cmd-input"
            placeholder="Type a command or jump to section..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && filtered[0]) {
                filtered[0].run();
                if (!filtered[0].keepOpen) onClose();
              }
            }}
          />
          <button type="button" className="kbd-badge" onClick={onClose}>
            ESC
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              No matching commands.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                type="button"
                className="cmd-item"
                onClick={() => {
                  item.run();
                  if (!item.keepOpen) onClose();
                }}
              >
                <span>{item.label}</span>
                <span className="kbd-badge">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
