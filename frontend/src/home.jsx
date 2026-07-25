import React, { useState, useEffect } from 'react';
import me2 from "./img/me2.jpg"; // Correct path inside src
import "./style/home.css"; // Correct path inside src
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub } from "react-icons/fa";

// Custom typewriter component for cross-browser, smooth animations
const Typewriter = ({ words, typingSpeed = 100, deletingSpeed = 50, delay = 2000 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    }

    if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, delay]);

  return (
    <span className="typewriter">
      {currentText}
      <span className="cursor-blink">|</span>
    </span>
  );
};

function Main() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.2
          }
        }
      }}
      className="container main-hero-section" id="mainy"
    >
      <div className="main_left">
        <motion.h3 
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 }
          }}
          className="it_is_me"
        >
          Hey there! It's me
        </motion.h3>
        <motion.h2 
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 }
          }}
          className="names"
        >
          Mahananda Padavale
        </motion.h2>
        <motion.p 
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 }
          }}
          className="i_am_a"
        >
          I am a <Typewriter words={["Full Stack Developer", "MERN Stack Specialist", "API Developer", "UI/UX Builder"]} />
        </motion.p>
        
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
          className="socials-container"
        >
          <div className="socials-links">
            <a 
              href="https://www.linkedin.com/in/mahananda-padavale-a87a9b251/?trk=opento_sprofile_details" 
              target="_blank" 
              rel="noreferrer"
              className="social-btn linkedin-btn"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="https://github.com/Mahanandapadavale123" 
              target="_blank" 
              rel="noreferrer"
              className="social-btn github-btn"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>
          <a 
            href="https://drive.google.com/file/d/17WRODmquLS_yuTjCR2peEQMLdzXB4lhW/view?usp=sharing" 
            target="_blank" 
            className="resume-button" 
            rel="noreferrer"
          >
            <span>Resume</span>
          </a>
        </motion.div>
      </div>

      <motion.div 
        variants={{
          hidden: { opacity: 0, scale: 0.8 },
          visible: { opacity: 1, scale: 1 }
        }}
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          y: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          },
          duration: 0.8
        }}
        className="main_right"
      >
        <div className="img-glow-wrapper">
          <img src={me2} alt="Mahananda Padavale" className="main_img" />
          <div className="avatar-backdrop"></div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Main;
