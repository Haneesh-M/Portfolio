import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const SwissContact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('Please complete your name, email, and message.');
      return;
    }
    const subject = encodeURIComponent(`Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email client...');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="swiss-section" style={{ borderBottom: 'none' }}>
      <div className="swiss-container">
        <div className="section-grid">
          <div className="sticky-col">
            <div className="index-label">04 / Contact</div>
            <h2 className="section-title-lg">
              Get in <span className="serif">Touch</span>
            </h2>
            <p style={{ marginTop: '0.85rem', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              Reach out for system architecture discussions, engineering collaborations, or technical inquiries.
            </p>

            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem' }}>
              <div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', display: 'block' }}>EMAIL</span>
                <button type="button" onClick={handleCopy} style={{ fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                  {PROFILE.email} {copied ? '· ✓ Copied' : ''}
                </button>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-wire btn-sm">GitHub ↗</a>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-wire btn-sm">LinkedIn ↗</a>
                <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">Résumé ↗</a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '620px' }}>
            <div>
              <label htmlFor="s-name" className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', display: 'block', marginBottom: '0.35rem' }}>
                NAME
              </label>
              <input
                id="s-name"
                type="text"
                className="swiss-input"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="s-email" className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', display: 'block', marginBottom: '0.35rem' }}>
                EMAIL
              </label>
              <input
                id="s-email"
                type="email"
                className="swiss-input"
                placeholder="you@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="s-msg" className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', display: 'block', marginBottom: '0.35rem' }}>
                MESSAGE
              </label>
              <textarea
                id="s-msg"
                rows="4"
                className="swiss-input"
                placeholder="Write a message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            {status && (
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--signal)' }}>{status}</div>
            )}

            <div>
              <button type="submit" className="btn-ink">
                Send Message ↗
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SwissContact;
