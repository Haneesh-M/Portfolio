import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const ContactSection = () => {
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
      setStatus('Please fill in your name, email, and message.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('Opening your email client with your message pre-filled.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="section-kicker">05 // Contact</div>
        <h2 className="section-heading">Let&apos;s Build Something Reliable</h2>
        <p className="section-lead">
          Open to Software Engineer (Backend &amp; Full-Stack) roles, system architecture discussions, and engineering collaborations.
        </p>

        <div className="contact-bento-grid">
          <div className="bento-card" style={{ padding: '1.65rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Send a Direct Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="field-input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  className="field-input"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  className="field-input"
                  placeholder="Tell me about the role or project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              {status && (
                <div style={{ fontSize: '0.82rem', color: 'var(--accent)', marginBottom: '0.85rem' }}>
                  {status}
                </div>
              )}

              <button type="submit" className="btn-solid" style={{ width: '100%' }}>
                Send via Email Client ↗
              </button>
            </form>
          </div>

          <div className="bento-card" style={{ padding: '1.65rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div className="status-pill" style={{ marginBottom: '1rem' }}>
                <span className="pulse-dot" />
                <span>Available for SDE Opportunities</span>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Direct Channels</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                Prefer a quick email or checking my code directly? Use any of the links below.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.25rem' }}>
                <div style={{ padding: '0.85rem 1rem', borderRadius: '12px', background: 'var(--bg-subtle)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                  <div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>EMAIL</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{PROFILE.email}</div>
                  </div>
                  <button type="button" onClick={handleCopy} className="btn-ghost btn-sm">
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                <div style={{ padding: '0.85rem 1rem', borderRadius: '12px', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                  <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>LOCATION</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-solid btn-sm">
                Resume (PDF) ↗
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
