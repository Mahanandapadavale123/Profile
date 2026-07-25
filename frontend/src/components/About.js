import React from 'react';
import "../style/About.css";
import { motion } from 'framer-motion';

const About = () => {
  const codeSnippet = `{
  "name": "Mahananda Padavale",
  "role": "Full Stack Developer",
  "location": "India",
  "experience": "1+ Year",
  "focus": "Scalable MERN Apps",
  "current_firm": "DigitalNock India",
  "skills": ["React", "Node", "Express", "Mongo", "PHP"]
}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      viewport={{ once: true }}
      className='about_me' 
      id="aboutMey"
    >
      <div className="container">
        <div className="section-divider">
          <span className="dot"></span>
          <h2 className="section-title">About Me</h2>
          <span className="dot"></span>
        </div>

        <div className="about-layout">
          {/* Left Column: Visual Code Mockup Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
            className="about-left-visual"
          >
            <div className="code-editor-card">
              <div className="editor-header">
                <div className="editor-dots">
                  <span className="editor-dot red"></span>
                  <span className="editor-dot yellow"></span>
                  <span className="editor-dot green"></span>
                </div>
                <div className="editor-tab">developer.json</div>
              </div>
              <div className="editor-body">
                <pre>
                  <code>
                    <span className="code-key">const</span> <span className="code-variable">developer</span> = <span className="code-value">{codeSnippet}</span>
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Stats */}
          <div className="about_me_info">
            <p className="about-description">
              I'm <strong className="highlight">Mahananda Padavale</strong>, a Full Stack Developer with 1+ year of hands-on experience building scalable, high-performance web applications using the MERN stack (MongoDB, Express.js, React.js, and Node.js) along with PHP and MySQL.
            </p>
            <p className="about-description">
              I specialize in designing and developing RESTful APIs, implementing secure JWT-based authentication, and creating real-time features using Socket.io and WebRTC. Currently working at DigitalNock India Pvt Ltd, I collaborate on full-stack projects ranging from custom web applications to WordPress development — always with a focus on performance, security, and clean code.
            </p>

            {/* Stats Grid */}
            <div className="stats-grid">
              <div className="stat-item">
                <h4 className="stat-val">1+</h4>
                <p className="stat-lbl">Years Experience</p>
              </div>
              <div className="stat-item">
                <h4 className="stat-val">8+</h4>
                <p className="stat-lbl">Core Tech Stacks</p>
              </div>
              <div className="stat-item">
                <h4 className="stat-val">10+</h4>
                <p className="stat-lbl">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
