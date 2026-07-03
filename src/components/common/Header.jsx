import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaHome, FaInfo, FaServicestack, FaPortrait, FaEnvelope, FaCode, FaTasks } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home', icon: <FaHome /> },
    { to: '/about', label: 'About', icon: <FaInfo /> },
    { to: '/services', label: 'Services', icon: <FaServicestack /> },
    { to: '/portfolio', label: 'Portfolio', icon: <FaPortrait /> },
    { to: '/contact', label: 'Contact', icon: <FaEnvelope /> },
    { to: '/api', label: 'API', icon: <FaCode /> },
    { to: '/tasks', label: 'Tasks', icon: <FaTasks /> },
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <motion.div 
          className="logo"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/">
            <span className="logo-icon">🚀</span>
            <span className="logo-text">Task<span>Manager</span></span>
          </Link>
        </motion.div>

        <button 
          className={`mobile-toggle ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`nav-links ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link, index) => (
            <motion.div
              key={link.to}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link 
                to={link.to}
                className={location.pathname === link.to ? 'active' : ''}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;