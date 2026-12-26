import React from 'react';
import './Experience.css';
import smartinternzLogo from '../images/smartinternz.png';

const FallbackLogo = ({ name }) => {
    const initials = name.substring(0, 2).toUpperCase();
    return (
        <div className="company-logo-text">
            {initials}
        </div>
    );
};

const Experience = () => {
    const experiences = [
        {
            id: 1,
            title: 'Software Engineer — Backend & Full Stack',
            company: 'Credresolve',
            location: 'Gurugram, India',
            duration: 'Feb 2026 — Present',
            status: 'current',
            useTextLogo: true,
            responsibilities: [
                'Built real-time two-way WhatsApp live chat end-to-end across Spring Boot, Spring Cloud Gateway (WebFlux), and Next.js using WebSockets with secured upgrade auth (JWT subprotocol + query fallback), cursor pagination, 24-hour care window enforcement, and a multi-vendor Factory/Strategy abstraction.',
                'Engineered an asynchronous Kafka bulk template upload pipeline using CSV streaming and JdbcTemplate batch inserts, alongside a Next.js history dashboard with CSV error export.',
                'Integrated 10+ omnichannel CPaaS, telephony, and AI voice providers across WhatsApp, SMS, RCS, Email, IVR, VoiceBot, and Cloud Dialers with multi-account tenant routing and normalized webhook ingestion.',
                'Refactored client webhook delivery into a config-driven callback framework (Strategy + Factory) with dynamic payload rendering and pluggable auth providers (API Key, Bearer, Dynamic Token, NoAuth), plus a Kafka-driven SFTP transfer pipeline (JSch / PEM key auth) and unified AWS S3 recording uploads with presigned URLs.',
                'Built dialer & agent analytics using ClickHouse Materialized Views (with PostgreSQL staging fallback), Redis-backed live session/beacon logout tracking, automated Kafka call-completion schedulers, and Prometheus/Grafana observability.',
                'Authored 100+ new unit test files (JUnit/Mockito) and 49+ Flyway/SQL migrations across core services, tuning composite indexes and cursor-based pagination.',
            ],
            techStack: ['Java 21', 'Spring Boot 3', 'Kafka', 'WebSockets', 'PostgreSQL', 'Redis', 'AWS S3', 'Next.js'],
            alignment: 'left',
        },
        {
            id: 2,
            title: 'Full Stack Developer Intern',
            company: 'SmartInternz',
            location: 'Remote',
            duration: 'May — Jul 2025',
            status: 'completed',
            logo: smartinternzLogo,
            useTextLogo: false,
            responsibilities: [
                'Built a full-stack social media platform with profiles, media uploads, stories, and a dynamic feed using React.js, Node.js, Express.js, and MongoDB.',
                'Implemented JWT authentication, real-time messaging with Socket.io, and media storage via Multer and GridFS.',
            ],
            techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
            alignment: 'right',
        },
    ];

    return (
        <section id="experience" className="experience-section section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title gradient-text">Experience</h2>
                    <p className="section-subtitle">Professional Engineering Journey</p>
                    <div className="title-underline"></div>
                </div>

                <div className="experience-timeline">
                    {experiences.map((exp, index) => (
                        <div
                            key={exp.id}
                            className={`experience-card ${exp.alignment} glass-card`}
                            style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                        >
                            <div className="timeline-connector"></div>
                            <div className="timeline-dot"></div>

                            <div className="company-logo">
                                {exp.useTextLogo ? (
                                    <FallbackLogo name={exp.company} />
                                ) : (
                                    <img src={exp.logo} alt={`${exp.company} logo`} />
                                )}
                            </div>

                            <div className={`status-badge ${exp.status}`}>
                                {exp.status}
                            </div>

                            <h3 className="job-title">{exp.title}</h3>
                            <h4 className="company-name">{exp.company}</h4>

                            <div className="job-meta">
                                <span>🗓️ {exp.duration}</span>
                                <span>•</span>
                                <span>📍 {exp.location}</span>
                            </div>

                            <ul className="responsibilities">
                                {exp.responsibilities.map((task, i) => (
                                    <li key={i}>{task}</li>
                                ))}
                            </ul>

                            <div className="tech-tags">
                                {exp.techStack.map((tech, i) => (
                                    <span key={i} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
