import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
import './Home.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">🚀 #1 Task Management</span>
            <h1 className="hero-title">
              Manage Your Tasks
              <span className="gradient-text"> Effortlessly</span>
            </h1>
            <p className="hero-description">
              Boost your productivity with our modern task management solution. 
              Collaborate with your team, track progress, and achieve more together.
            </p>
            <div className="hero-buttons">
              <Link to="/tasks" className="btn">
                Get Started <FaArrowRight />
              </Link>
              <button className="btn btn-secondary">
                <FaPlay /> Watch Demo
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-illustration">
            {/* <div className="floating-card card-1">
              <span>📊</span>
              <p>Tasks Done: 85%</p>
            </div>
            <div className="floating-card card-2">
              <span>👥</span>
              <p>Team: 12 Members</p>
            </div>
            <div className="floating-card card-3">
              <span>🏆</span>
              <p>Projects: 50+</p>
            </div> */}
            <img 
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=500&fit=crop" 
              alt="Task Management Illustration"
              className="hero-img"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;