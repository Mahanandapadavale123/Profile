import React, { useContext, useState, useEffect } from "react";
import { Link as ScrollLink } from 'react-scroll';
import { ThemeContext } from "./CreateTheme";
import './style/Header.css';

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navLinks = [
    { to: "mainy", label: "Home" },
    { to: "aboutMey", label: "About" },
    { to: "skills", label: "Skills" },
    { to: "project", label: "Projects" },
    { to: "contact", label: "Contact" },
  ];

  return (
    <header className={`header-container ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="logo-section">
          <ScrollLink to="mainy" smooth={true} duration={600} offset={-80}>
            <h2 className="logo-text">Portfolio</h2>
          </ScrollLink>
        </div>

        <nav className="nav-section">
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <ScrollLink
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={600}
                  className="nav-item"
                  activeClass="active"
                  onClick={closeMenu}
                >
                  {link.label}
                </ScrollLink>
              </li>
            ))}
          </ul>

          <div className="header-actions">
            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              {theme === "light" ? "🌙" : "🌞"}
            </button>

            <button 
              className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle Menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
