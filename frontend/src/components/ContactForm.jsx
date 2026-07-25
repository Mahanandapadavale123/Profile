import React, { useState } from "react";
import axios from "axios";
import "./ContactForm.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [responseMessage, setResponseMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResponseMessage("");
    try {
      await axios.post("http://localhost:3033/api/send", formData);
      setResponseMessage("✅ Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setResponseMessage("❌ Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.2, duration: 0.6 }} 
      viewport={{ once: true }}
      className="contact-section"
      id="contact"
    >
      <div className="container">
        <div className="section-divider">
          <span className="dot"></span>
          <h2 className="section-title">Contact Me</h2>
          <span className="dot"></span>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct info cards */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
            className="contact-info-panel"
          >
            <h3 className="contact-info-heading">Let's Connect!</h3>
            <p className="contact-info-subtitle">
              Have an exciting project idea, a role open, or just want to chat about developer technology? Feel free to drop a message!
            </p>

            <div className="info-cards-list">
              <a href="tel:9175226646" className="info-card-item">
                <div className="info-card-icon">
                  <FontAwesomeIcon icon={faPhone} />
                </div>
                <div className="info-card-texts">
                  <span className="info-label">Call Me</span>
                  <span className="info-val">+91 9175226646</span>
                </div>
              </a>

              <a href="mailto:mahanandapadavale252@gmail.com" className="info-card-item">
                <div className="info-card-icon">
                  <FontAwesomeIcon icon={faEnvelope} />
                </div>
                <div className="info-card-texts">
                  <span className="info-label">Email Me</span>
                  <span className="info-val">mahanandapadavale252@gmail.com</span>
                </div>
              </a>

              <div className="info-card-item non-clickable">
                <div className="info-card-icon">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                </div>
                <div className="info-card-texts">
                  <span className="info-label">Location</span>
                  <span className="info-val">Maharashtra, India</span>
                </div>
              </div>
            </div>

            <div className="contact-social-footer">
              <span className="find-me-text">Find me on:</span>
              <div className="socials-mini-row">
                <a href="https://www.linkedin.com/in/mahananda-padavale-a87a9b251/?trk=opento_sprofile_details" target="_blank" rel="noreferrer" className="mini-social-link">
                  <FaLinkedin />
                </a>
                <a href="https://github.com/Mahanandapadavale123" target="_blank" rel="noreferrer" className="mini-social-link">
                  <FaGithub />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Sleek feedback form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
            className="contact-form-panel"
          >
            <div className="form-card">
              <form onSubmit={handleSubmit} className="actual-form">
                <div className="form-row-group">
                  <div className="form-field">
                    <label htmlFor="form-name">Name</label>
                    <input 
                      id="form-name"
                      type="text" 
                      name="name" 
                      placeholder="John Doe"
                      value={formData.name} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="form-email">Email</label>
                    <input 
                      id="form-email"
                      type="email" 
                      name="email" 
                      placeholder="johndoe@example.com"
                      value={formData.email} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="form-message">Message</label>
                  <textarea 
                    id="form-message"
                    name="message" 
                    placeholder="Hello! I would love to collaborate..."
                    value={formData.message} 
                    onChange={handleChange} 
                    required 
                  ></textarea>
                </div>
                <button type="submit" className="form-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
              {responseMessage && (
                <p className={`response-msg-text ${responseMessage.includes("❌") ? "error-msg" : "success-msg"}`}>
                  {responseMessage}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactForm;
