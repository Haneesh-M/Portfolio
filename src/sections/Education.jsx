import React, { useEffect, useRef } from 'react';
import './Education.css';

const EducationItem = ({ index, institution, degree, date, grade, location, coursework }) => {
    const itemRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            },
            { threshold: 0.2 }
        );

        if (itemRef.current) {
            observer.observe(itemRef.current);
        }
        return () => observer.disconnect();
    }, []);

    const isLeft = index % 2 === 0;

    return (
        <div className={`timeline-wrapper ${isLeft ? 'left' : 'right'}`} ref={itemRef}>
            <div className="timeline-marker"></div>
            <div className="timeline-content glass-card">
                <div className="edu-header">
                    <h3 className="institution">{institution}</h3>
                    <span className="edu-date">{date}</span>
                </div>
                <h4 className="degree">{degree}</h4>
                {coursework && (
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                        {coursework}
                    </p>
                )}
                <div className="edu-footer">
                    <span className="location">📍 {location}</span>
                    <span className="grade-badge">{grade}</span>
                </div>
            </div>
        </div>
    );
};

const Education = () => {
    const educationData = [
        {
            institution: 'Amrita School of Engineering, Coimbatore',
            degree: 'B.Tech — Computer Science and Engineering',
            date: '2022 — 2026',
            grade: 'CGPA: 7.7',
            location: 'Ettimadai, Tamil Nadu',
            coursework: 'DSA · Operating Systems · Computer Networks · OOP · DBMS · Computer Architecture',
        },
        {
            institution: 'Sri Chaitanya Junior College',
            degree: 'MPC — Higher Secondary Education',
            date: '2020 — 2022',
            grade: '96.5%',
            location: 'Gudavalli, Andhra Pradesh',
        },
        {
            institution: 'Viswabharathi High School',
            degree: 'Secondary Education',
            date: '2019 — 2020',
            grade: '98.8%',
            location: 'Gudivada, Andhra Pradesh',
        },
    ];

    return (
        <section id="education" className="education-section section">
            <div className="container">
                <h2 className="section-title">Education</h2>

                <div className="timeline-container">
                    <div className="timeline-line"></div>
                    {educationData.map((edu, index) => (
                        <EducationItem key={index} index={index} {...edu} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
