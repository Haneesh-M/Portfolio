import React from 'react';
import taskLedgerImg from '../images/Split Ledger.png';
import expenseSharingImg from '../images/Expense Sharing.png';
import socialMediaImg from '../images/Social-App.png';
import floraDistImg from '../images/Flora Distribution.png';
import droneImg from '../images/Drone.png';
import helmetdetImg from '../images/helmet detection.jpg';
import arvrImg from '../images/ARVR.png';
import hotelMngmtImg from '../images/Hotel management.png';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'Task Ledger',
            category: 'Full-Stack · Java / Spring Boot',
            description:
                'Architected a full-stack productivity and task-linked expense platform with React 18, TypeScript, and Spring Boot 3.x following a Controller–Service–Repository layout across 5+ REST API modules. Features JWT auth with BCrypt hashing, DTO validation, password reset, and Dockerized backend packaging.',
            achievement: 'Modular Spring Boot 3.x + PostgreSQL + Docker',
            techStack: ['React 18', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'JWT', 'Docker'],
            image: taskLedgerImg,
            github: 'https://github.com/Haneesh-M/Task-Ledger',
            demo: 'https://task-ledger485.vercel.app/login',
            demoLabel: 'Live Demo',
            alignment: 'left',
        },
        {
            id: 2,
            title: 'Expense Sharing Application',
            category: 'Full-Stack · Algorithms & ACID',
            description:
                'Built a React, Node.js, Express.js, and SQLite application supporting 3 split strategies across 6+ REST endpoints. Enforced integer arithmetic inside ACID transactions and implemented a graph-based debt simplification algorithm to eliminate rounding drift and minimize settlement transfers.',
            achievement: 'Zero rounding drift · Graph debt simplification',
            techStack: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'Algorithms'],
            image: expenseSharingImg,
            github: 'https://github.com/Haneesh-M/Expense-Sharing-Application',
            demo: 'https://expense-sharing-application-two.vercel.app/',
            demoLabel: 'Live Demo',
            alignment: 'right',
        },
        {
            id: 3,
            title: 'Social Media App',
            category: 'Full-Stack · Real-Time Systems',
            description:
                'Developed on the MERN stack during the SmartInternz internship with JWT-secured APIs, Multer and GridFS media storage, dynamic posts and stories, and bidirectional Socket.io real-time messaging.',
            achievement: 'Real-time Socket.io chat & GridFS media pipeline',
            techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
            image: socialMediaImg,
            github: 'https://github.com/Haneesh-M/Social-Media-App',
            demo: 'https://drive.google.com/file/d/1NAJUWKlISWn1HISJHt1iStsJ0IJCkwZ7/view?usp=drive_link',
            demoLabel: 'Demo Video',
            alignment: 'left',
        },
        {
            id: 4,
            title: 'Flora Distribution System',
            category: 'Database Engineering · SQL Tuning',
            description:
                'Modeled a 3NF normalized MySQL schema with foreign-key constraints and composite indexes for 1,000+ Himalayan plant species records, paired with PHP CRUD workflows and refactored JOINs and aggregations.',
            achievement: '1,000+ records · ~40% faster queries',
            techStack: ['MySQL', '3NF Schema', 'SQL Optimization', 'PHP'],
            image: floraDistImg,
            github: 'https://github.com/Haneesh-M/Flora-Distribition',
            demo: null,
            alignment: 'right',
        },
        {
            id: 5,
            title: 'Drone Pathfinding Simulation',
            category: 'Algorithms · 3D Pathfinding',
            description:
                "Python-based autonomous drone simulator leveraging graph representations and Dijkstra's algorithm for real-time shortest-path navigation in 3D environments with spatial obstacle avoidance.",
            achievement: 'Real-time 3D Dijkstra pathfinding',
            techStack: ['Python', "Dijkstra's", 'Graph Algorithms', '3D Visualization'],
            image: droneImg,
            github: 'https://github.com/Haneesh-M/Drone-Simulation',
            demo: null,
            alignment: 'left',
        },
        {
            id: 6,
            title: 'Helmet Detection for Workplace Safety',
            category: 'Machine Learning · Computer Vision',
            description:
                'Built a two-stage object detection pipeline trained on a 5,000-image dataset to identify safety helmets and improve workplace safety monitoring using color segmentation, edge detection, and classification.',
            achievement: '5,000+ images trained',
            techStack: ['Python', 'OpenCV', 'Machine Learning', 'Streamlit'],
            image: helmetdetImg,
            github: 'https://github.com/Haneesh-M',
            demo: null,
            alignment: 'right',
        },
        {
            id: 7,
            title: 'AR/VR Bowling Game',
            category: 'Interactive 3D · Unity & C#',
            description:
                'Developed an immersive AR/VR bowling game using Unity and C#, featuring physics-based ball and pin interactions, realistic lane setup, and intuitive VR controls.',
            achievement: 'Realistic 3D physics simulation',
            techStack: ['Unity', 'C#', 'VR', 'Physics Simulation'],
            image: arvrImg,
            github: 'https://github.com/Haneesh-M',
            demo: 'https://www.youtube.com/shorts/Rg_eR9xKZS4',
            demoLabel: 'Demo Video',
            alignment: 'left',
        },
        {
            id: 8,
            title: 'Hotel Management System',
            category: 'Frontend Engineering · UI/UX',
            description:
                'Developed a responsive Hotel Management System frontend ensuring a smooth booking flow and customer detail management across screen sizes.',
            achievement: 'Responsive booking & customer workflows',
            techStack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design'],
            image: hotelMngmtImg,
            github: 'https://github.com/Haneesh-M/Hotel-Management-System',
            demo: null,
            alignment: 'right',
        },
    ];

    return (
        <section id="projects" className="projects-section section">
            <div className="container" style={{ maxWidth: '1200px' }}>
                <h2 className="section-title">Featured Projects</h2>

                <div className="projects-list">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className={`project-row ${project.alignment === 'right' ? 'image-right' : 'image-left'}`}
                        >
                            <div className="project-image-side">
                                <div className="project-img-wrapper">
                                    <img src={project.image} alt={project.title} className="project-img" />
                                </div>
                            </div>

                            <div className="project-details-side glass-card">
                                <div className="project-details-content">
                                    <div className="project-header">
                                        <h3 className="project-title">{project.title}</h3>
                                        <span className="project-category">{project.category}</span>
                                    </div>

                                    <div className="project-achievement">
                                        <span>🏆 {project.achievement}</span>
                                    </div>

                                    <p className="project-description">{project.description}</p>

                                    <div className="project-tech-stack">
                                        {project.techStack.map((tech, i) => (
                                            <span key={i} className="tech-pill">{tech}</span>
                                        ))}
                                    </div>

                                    <div className="project-actions">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                                            GitHub
                                        </a>
                                        {project.demo && (
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-outline">
                                                {project.demoLabel || 'Live Demo'}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
