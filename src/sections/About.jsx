import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section section">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-content">
                    <div className="about-image-wrapper">
                        <div className="about-image glass-card">
                            <div className="image-placeholder" style={{ flexDirection: 'column', gap: '1rem' }}>
                                <span style={{ fontSize: '1.75rem', color: 'var(--text-primary)' }}>
                                    Code. Build. Scale.
                                </span>
                                <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)', maxWidth: '280px' }}>
                                    Java 21 · Spring Boot 3 · Kafka · PostgreSQL · Redis · Next.js
                                </span>
                            </div>
                        </div>
                        <div className="about-experience glass-card">
                            <h3>Software Engineer</h3>
                            <p>Credresolve · Gurugram</p>
                            <p className="text-accent">B.Tech CSE &apos;26 · Amrita</p>
                        </div>
                    </div>

                    <div className="about-text">
                        <h3 className="about-subtitle">Engineering Focus</h3>
                        <p className="about-description">
                            I am a Computer Science graduate (B.Tech, Amrita School of Engineering, 2026) focused on designing dependable backend systems and end-to-end web software. My work centers on clean API contracts, fault-tolerant asynchronous processing, relational &amp; analytical data modeling, and thorough automated testing.
                        </p>
                        <p className="about-description" style={{ marginTop: '1rem' }}>
                            At Credresolve, I work across 8 microservices (Java 21 / Spring Boot 3 &amp; Next.js / TypeScript) powering a multi-tenant CPaaS, cloud dialer, and CRM platform—shipping 700+ non-merge commits, real-time WebSocket chat, Kafka bulk pipelines, ClickHouse analytics, AWS S3 workflows, and 100+ unit test files.
                        </p>

                        <h3 className="about-subtitle mt-2">Core Strengths</h3>
                        <ul className="strength-list">
                            <li>
                                <span className="strength-icon">⚡</span>
                                <span>Event-driven Kafka &amp; real-time WebSocket systems</span>
                            </li>
                            <li>
                                <span className="strength-icon">🧱</span>
                                <span>Clean microservices &amp; multi-tenant API design</span>
                            </li>
                            <li>
                                <span className="strength-icon">🗄️</span>
                                <span>PostgreSQL, Redis &amp; ClickHouse data modeling</span>
                            </li>
                            <li>
                                <span className="strength-icon">🧪</span>
                                <span>Automated testing &amp; production observability</span>
                            </li>
                        </ul>

                        <div className="about-cta">
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary">
                                Download Resume
                            </a>
                            <a href="#contact" className="btn-outline">Contact Me</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
