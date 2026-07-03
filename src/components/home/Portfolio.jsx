import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop',
    description: 'Full-featured online store with payment integration'
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    category: 'Mobile Development',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop',
    description: 'Secure banking application for iOS and Android'
  },
  {
    id: 3,
    title: 'Cloud Migration',
    category: 'Cloud Solutions',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop',
    description: 'Enterprise cloud infrastructure migration'
  }
];

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="container">
        <h2 className="section-title">Our Portfolio</h2>
        <p className="section-subtitle">Check out some of our recent projects</p>
        
        <div className="grid-3">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className="portfolio-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="portfolio-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="portfolio-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/400x250/6c63ff/ffffff?text=Project';
                  }}
                />
                <div className="portfolio-overlay">
                  <span className="category-badge">{project.category}</span>
                </div>
              </div>
              <div className="card-body">
                <h3>{project.title}</h3>
                <p style={{ color: '#888', fontSize: '0.95rem' }}>{project.description}</p>
                <Link to="/portfolio" className="btn" style={{ marginTop: '15px', padding: '10px 25px' }}>
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;