import React, { useState } from 'react';
import './Skills.css';

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = [
        { id: 'All', icon: '🌟', label: 'All Skills' },
        { id: 'Languages', icon: '💻', label: 'Languages' },
        { id: 'Backend', icon: '⚙️', label: 'Backend & Messaging' },
        { id: 'Databases', icon: '🗄️', label: 'Data & Cloud' },
        { id: 'Frontend', icon: '🎨', label: 'Frontend' },
        { id: 'Tools', icon: '🛠️', label: 'DevOps & Testing' },
    ];

    const allSkills = [
        { name: 'Java (17 / 21)', category: 'Languages', icon: '☕' },
        { name: 'TypeScript', category: 'Languages', icon: 'TS' },
        { name: 'JavaScript', category: 'Languages', icon: 'JS' },
        { name: 'SQL', category: 'Languages', icon: '📊' },
        { name: 'Python', category: 'Languages', icon: '🐍' },
        { name: 'C++', category: 'Languages', icon: 'C++' },

        { name: 'Spring Boot 3', category: 'Backend', icon: '🍃' },
        { name: 'Apache Kafka', category: 'Backend', icon: '📡' },
        { name: 'WebSockets', category: 'Backend', icon: '🔌' },
        { name: 'Spring Cloud Gateway', category: 'Backend', icon: '🚪' },
        { name: 'REST APIs', category: 'Backend', icon: '🔗' },
        { name: 'JPA / Hibernate', category: 'Backend', icon: '🧩' },
        { name: 'Flyway', category: 'Backend', icon: '🛫' },
        { name: 'Node.js / Express', category: 'Backend', icon: '🟢' },

        { name: 'PostgreSQL', category: 'Databases', icon: '🐘' },
        { name: 'Redis', category: 'Databases', icon: '⚡' },
        { name: 'ClickHouse', category: 'Databases', icon: '📈' },
        { name: 'AWS S3', category: 'Databases', icon: '☁️' },
        { name: 'MySQL', category: 'Databases', icon: '🐬' },
        { name: 'MongoDB', category: 'Databases', icon: '🌿' },
        { name: 'SQLite', category: 'Databases', icon: '💾' },

        { name: 'Next.js', category: 'Frontend', icon: '▲' },
        { name: 'React', category: 'Frontend', icon: '⚛️' },
        { name: 'Tailwind CSS', category: 'Frontend', icon: '💨' },
        { name: 'HTML5 / CSS3', category: 'Frontend', icon: '🌐' },

        { name: 'Docker', category: 'Tools', icon: '🐳' },
        { name: 'JUnit / Mockito', category: 'Tools', icon: '🧪' },
        { name: 'Prometheus / Grafana', category: 'Tools', icon: '📉' },
        { name: 'Git & GitHub', category: 'Tools', icon: '🐙' },
    ];

    const filteredSkills =
        activeCategory === 'All'
            ? allSkills
            : allSkills.filter((skill) => skill.category === activeCategory);

    return (
        <section id="skills" className="skills-section section">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>

                <div className="skills-layout">
                    <div className="skills-sidebar glass-card">
                        <h3 className="sidebar-title">Categories</h3>
                        <ul className="category-list">
                            {categories.map((cat) => (
                                <li key={cat.id}>
                                    <button
                                        className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(cat.id)}
                                    >
                                        <span className="cat-icon">{cat.icon}</span>
                                        <span className="cat-label">{cat.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="skills-content">
                        <div className="skills-grid">
                            {filteredSkills.map((skill, index) => (
                                <div key={index} className="skill-card glass-card">
                                    <div className="skill-icon">{skill.icon}</div>
                                    <h4 className="skill-name">{skill.name}</h4>
                                    <div className="skill-category-tag">{skill.category}</div>
                                </div>
                            ))}
                        </div>

                        <p
                            style={{
                                marginTop: '1.5rem',
                                fontSize: '0.9rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.6,
                            }}
                        >
                            <strong>Also used in production:</strong> Spring Security, Spring Retry, Resilience4j, Caffeine, Quartz, JSch (SFTP), OpenTelemetry / Micrometer, HashiCorp Vault, TanStack Query, React Flow, AG Grid, Metabase.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
