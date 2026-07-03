import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FaSearch, FaFilter, FaGithub, FaExternalLinkAlt, FaImage } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './PortfolioPage.css';

const PortfolioPage = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  // Dynamic project data with real images from unsplash
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const data = [
          {
            id: 1,
            title: 'E-Commerce Platform',
            category: 'Web Development',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
            description: 'Full-featured e-commerce platform with payment integration, inventory management, and real-time analytics.',
            technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            features: ['Payment Gateway', 'Inventory Management', 'Analytics Dashboard', 'Mobile Responsive'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'TechCorp',
            year: '2024'
          },
          {
            id: 2,
            title: 'Mobile Banking App',
            category: 'Mobile Development',
            image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
            description: 'Secure mobile banking application with biometric authentication, transaction tracking, and QR payments.',
            technologies: ['React Native', 'Firebase', 'Stripe'],
            features: ['Biometric Auth', 'QR Payments', 'Transaction History', 'Push Notifications'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'FinTech Inc',
            year: '2024'
          },
          {
            id: 3,
            title: 'Cloud Migration Project',
            category: 'Cloud Solutions',
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop',
            description: 'Enterprise cloud migration from on-premise to AWS with zero downtime and improved scalability.',
            technologies: ['AWS', 'Terraform', 'Docker', 'Kubernetes'],
            features: ['Zero Downtime', 'Auto Scaling', 'Cost Optimization', 'Security Compliance'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'GlobalTech',
            year: '2023'
          },
          {
            id: 4,
            title: 'AI Healthcare Assistant',
            category: 'AI Integration',
            image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
            description: 'Intelligent healthcare assistant using NLP and machine learning for symptom analysis and recommendations.',
            technologies: ['Python', 'TensorFlow', 'React', 'Flask'],
            features: ['NLP Processing', 'Symptom Analysis', 'Recommendations', 'User Dashboard'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'HealthAI',
            year: '2024'
          },
          {
            id: 5,
            title: 'Cryptocurrency Dashboard',
            category: 'Web Development',
            image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&h=400&fit=crop',
            description: 'Real-time cryptocurrency tracking dashboard with live price updates, portfolio management, and trading signals.',
            technologies: ['React', 'WebSocket', 'Chart.js', 'Express'],
            features: ['Live Prices', 'Portfolio Tracker', 'Trading Signals', 'Historical Data'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'CryptoTrader',
            year: '2024'
          },
          {
            id: 6,
            title: 'DevOps Automation',
            category: 'DevOps',
            image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&h=400&fit=crop',
            description: 'Complete CI/CD pipeline implementation with automated testing, deployment, and monitoring.',
            technologies: ['Jenkins', 'Docker', 'Kubernetes', 'Prometheus'],
            features: ['CI/CD Pipeline', 'Auto Deploy', 'Monitoring', 'Alerting'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'DevOpsPro',
            year: '2023'
          },
          {
            id: 7,
            title: 'UI Design System',
            category: 'UI/UX Design',
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
            description: 'Comprehensive design system with reusable components, typography, and color palettes for enterprise applications.',
            technologies: ['Figma', 'Storybook', 'React', 'SCSS'],
            features: ['Component Library', 'Style Guide', 'Accessibility', 'Responsive'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'DesignCo',
            year: '2024'
          },
          {
            id: 8,
            title: 'Digital Marketing Suite',
            category: 'Digital Marketing',
            image: 'https://images.unsplash.com/photo-1432889821006-c3ae6a4a56ef?w=600&h=400&fit=crop',
            description: 'Complete digital marketing platform with SEO tools, social media management, and analytics.',
            technologies: ['React', 'Node.js', 'MongoDB', 'Analytics'],
            features: ['SEO Tools', 'Social Media', 'Analytics', 'Campaign Management'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'MarketPro',
            year: '2024'
          },
          {
            id: 9,
            title: 'Smart Home Automation',
            category: 'IoT',
            image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&h=400&fit=crop',
            description: 'IoT-based smart home automation system with voice control and mobile app integration.',
            technologies: ['React', 'Node.js', 'MQTT', 'Raspberry Pi'],
            features: ['Voice Control', 'Mobile App', 'Device Management', 'Automation Rules'],
            github: 'https://github.com',
            live: 'https://example.com',
            client: 'SmartHome Inc',
            year: '2024'
          }
        ];

        setProjects(data);
        setFilteredProjects(data);
        const uniqueCategories = ['All', ...new Set(data.map(p => p.category))];
        setCategories(uniqueCategories);
        // Only show success toast once
        toast.success('Portfolio loaded successfully!');
      } catch (error) {
        toast.error('Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Filter and search
  useEffect(() => {
    let result = projects;
    
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    if (searchTerm) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.technologies.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setFilteredProjects(result);
  }, [activeCategory, searchTerm, projects]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  if (loading) {
    return (
      <section className="portfolio-section">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>Our Portfolio - TaskManager</title>
        <meta name="description" content="Explore our portfolio of projects including web development, mobile apps, cloud solutions, and more" />
      </Helmet>

      <section className="portfolio-section">
        <div className="container">
          <motion.div 
            className="portfolio-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">Our Portfolio</h1>
            <p className="page-subtitle">Explore our latest projects and success stories</p>
          </motion.div>

          {/* Filters */}
          <motion.div 
            className="portfolio-controls"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="category-filters">
              <FaFilter className="filter-icon" />
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </motion.div>

          {/* Project Grid */}
          <AnimatePresence>
            {filteredProjects.length === 0 ? (
              <motion.div 
                className="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <span className="empty-icon">🔍</span>
                <h3>No projects found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </motion.div>
            ) : (
              <div className="portfolio-grid">
                {filteredProjects.map((project, index) => (
                  <motion.div 
                    key={project.id}
                    className="portfolio-item"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -10 }}
                    onClick={() => handleProjectClick(project)}
                  >
                    <div className="portfolio-image">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/600x400/6c63ff/ffffff?text=Project+Image';
                        }}
                      />
                      <div className="portfolio-overlay">
                        <span className="project-category">{project.category}</span>
                        <span className="project-year">{project.year}</span>
                      </div>
                    </div>
                    <div className="portfolio-content">
                      <h3>{project.title}</h3>
                      <p>{project.description.substring(0, 80)}...</p>
                      <div className="project-tech">
                        {project.technologies.slice(0, 3).map((tech, idx) => (
                          <span key={idx} className="tech-tag">{tech}</span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="tech-tag">+{project.technologies.length - 3}</span>
                        )}
                      </div>
                      <div className="project-links">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <FaGithub /> Code
                        </a>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <FaExternalLinkAlt /> Live Demo
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Stats */}
          <motion.div 
            className="portfolio-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="stat-item">
              <span className="stat-number">{projects.length}</span>
              <span className="stat-label">Total Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{categories.length - 1}</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{filteredProjects.length}</span>
              <span className="stat-label">Filtered Results</span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;