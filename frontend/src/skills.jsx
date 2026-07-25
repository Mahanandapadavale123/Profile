import React from "react";
import { color, motion } from "framer-motion";
import "./style/skills.css";

const skillsData = [
  { name: "HTML", icon: "/images/html.webp", color: "rgba(227, 79, 38, 0.4)" },
  { name: "CSS", icon: "/images/css.webp", color: "rgba(21, 114, 182, 0.4)" },
  { name: "JavaScript", icon: "/images/Js.png", color: "rgba(247, 223, 30, 0.4)" },
  { name: "React", icon: "/images/react.png", color: "rgba(97, 218, 251, 0.4)" },
  { name: "Node.js", icon: "/images/node.webp", color: "rgba(51, 153, 51, 0.4)" },
  { name: "MongoDB", icon: "/images/mongo.webp", color: "rgba(71, 162, 72, 0.4)" },
  { name: "Java", icon: "/images/java.webp", color: "rgba(244, 67, 54, 0.4)" },
  { name: "Express-JS", icon: "/images/Express-JS.png", color: "rgba(128, 128, 128, 0.4)" },
  { name: "GitHub", icon: "/images/github.webp", color: "rgba(121, 40, 202, 0.4)" },
  {name: "PHP", icon:"/images/php.png" , color:"rgba(244, 67, 54, 0.4)"}
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 14 }
  }
};

function Skills() {
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true, margin: "-100px" }}
      className="skills-section"
      id="skills"
    >
      <div className="container">
        <div className="section-divider">
          <span className="dot"></span>
          <h2 className="section-title">Skills</h2>
          <span className="dot"></span>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -6,
                scale: 1.04,
                transition: { duration: 0.2 } 
              }}
              className="skill-card"
              style={{ "--brand-glow": skill.color }}
            >
              <div className="skill-icon-wrapper">
                <img src={skill.icon} alt={skill.name} className="skill-icon" />
              </div>
              <span className="skill-name">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Skills;
