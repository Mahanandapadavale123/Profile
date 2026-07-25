import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./style/projects.css";

const projectsData = [
  {
    title: "Airbnb Clone",
    description: "A full-featured travel listing marketplace allowing users to list, search, and book accommodations with secure user review systems.",
    image: "/images/Airbnb.webp",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "CSS"],
    link: "https://github.com/Mahanandapadavale123/majorproject",
    isGithub: true
  },
  {
    title: "Zoom/Video Call Clone",
    description: "A real-time live video conferencing platform featuring instant room joining, video/audio controls, and real-time chat overlays.",
    image: "/images/videocall.webp",
    tech: ["WebRTC", "Socket.io", "React.js", "Node.js", "Express"],
    link: "https://github.com/Mahanandapadavale123/mycall",
    isGithub: true
  },
  {
    title: "AI Interview Simulator",
    description: "An AI-powered mock interview tool that conducts role-based technical reviews and delivers instant grading and improvements.",
    image: "/images/ai-interview.webp",
    tech: ["Gemini API", "React.js", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/Mahanandapadavale123/Ai-mockinterview-project",
    isGithub: true
  },
  {
    title: "Interactive Game",
    description: "A fully responsive browser-based game built with creative UI styling, collision detection physics, and global high-score states.",
    image: "/images/Game.jpg",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    link: "https://game-six-nu-83.vercel.app/",
    isGithub: false
  },
    {
    title: "Filprosensors",
    description: "A responsive website for a sensor company, showcasing products, services, and contact information with a modern design.",
    image: "/images/flipro.png",
    tech: ["PHP", "JavaScript", "HTML", "CSS"],
    link: "https://filprosensors.com/",
    isGithub: false
  },
  {
    title: "Narayana Eye Care",
    description: "A responsive website for an eye care clinic, providing information about services, doctors, and appointment booking.",
    image: "/images/narayana.png",
    tech: ["PHP", "JavaScript", "HTML", "CSS"],
    link: "https://narayanaeyecare.com/",
    isGithub: false
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

function Projects() {
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, margin: "-100px" }}
      className="projects-section"
      id="project"
    >
      <div className="container">
        <div className="section-divider">
          <span className="dot"></span>
          <h2 className="section-title">Projects</h2>
          <span className="dot"></span>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="project-card"
            >
              <div className="project-img-wrapper">
                <img src={project.image} alt={project.title} className="project-img" />
                <div className="project-overlay">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="project-overlay-link"
                    aria-label={`View ${project.title}`}
                  >
                    {project.isGithub ? <FaGithub /> : <FaExternalLinkAlt />}
                  </a>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tech-badges">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="tech-badge">{t}</span>
                  ))}
                </div>
                
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="project-action-link"
                >
                  <span>Explore Project</span>
                  {project.isGithub ? <FaGithub className="btn-icon" /> : <FaExternalLinkAlt className="btn-icon" />}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Projects;
