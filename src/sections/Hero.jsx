import React, { useEffect, useState } from 'react';
import profilePic from '../images/Navbar-Haneesh.jpg';
import './Hero.css';

const Hero = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(120);

    const titles = [
        'Software Engineer',
        'Backend & Full-Stack Developer',
        'Distributed Systems Builder',
    ];

    useEffect(() => {
        const ticker = setInterval(() => {
            const i = loopNum % titles.length;
            const fullText = titles[i];
            const updatedText = isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1);

            setText(updatedText);

            if (isDeleting) {
                setTypingSpeed(45);
            }

            if (!isDeleting && updatedText === fullText) {
                setIsDeleting(true);
                setTypingSpeed(2000);
            } else if (isDeleting && updatedText === '') {
                setIsDeleting(false);
                setLoopNum((prev) => prev + 1);
                setTypingSpeed(110);
            }
        }, typingSpeed);

        return () => clearInterval(ticker);
    }, [text, isDeleting, loopNum, typingSpeed]);

    return (
        <section id="home" className="hero">
            <div className="particles-layer"></div>
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="profile-img-container">
                        <img src={profilePic} alt="Markapudi Haneesh" />
                    </div>

                    <h1 className="hero-name">Markapudi Haneesh</h1>
                    <h2 className="hero-title">
                        <span className="typing-text">{text}</span>
                        <span className="cursor">|</span>
                    </h2>

                    <p className="hero-tagline">
                        I build reliable backend microservices, event-driven Kafka pipelines, real-time WebSocket systems, and clean React/Next.js interfaces—primarily with Java 21, Spring Boot 3, PostgreSQL, and Redis.
                    </p>

                    <div className="hero-cta">
                        <a href="#projects" className="btn-primary">View Projects</a>
                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline">
                            Resume (PDF)
                        </a>
                    </div>
                </div>

                <div className="scroll-indicator">
                    <div className="mouse">
                        <div className="wheel"></div>
                    </div>
                    <div className="arrow-down"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
