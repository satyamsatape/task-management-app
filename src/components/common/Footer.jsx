import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>TaskManager</h3>
            <p>Efficient task management solution for modern teams.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="#" aria-label="GitHub"><FaGithub /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <Link to="/services">Web Development</Link>
            <Link to="/services">Mobile Apps</Link>
            <Link to="/services">Cloud Solutions</Link>
            <Link to="/services">UI/UX Design</Link>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📞 +1 (555) 123-4567</p>
            <p>✉️ info@taskmanager.com</p>
            <p>📍 123 Tech Street, CA</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 TaskManager. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;