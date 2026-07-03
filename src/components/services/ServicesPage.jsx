import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  FaCode, FaMobile, FaServer, FaCloud, 
  FaShieldAlt, FaRocket, FaDatabase, 
  FaRobot, FaPaintBrush, FaChartLine 
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import './ServicesPage.css';

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeService, setActiveService] = useState(null);

  // Dynamic services data with API simulation
  useEffect(() => {
    const fetchServices = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const data = [
          {
            id: 1,
            icon: <FaCode />,
            title: 'Web Development',
            description: 'Custom web applications with modern technologies like React, Next.js, and Node.js',
            features: ['React/Next.js', 'Node.js/Express', 'REST/GraphQL APIs', 'Performance Optimization'],
            price: '$2,500+',
            color: '#6c63ff'
          },
          {
            id: 2,
            icon: <FaMobile />,
            title: 'Mobile Development',
            description: 'Native and cross-platform mobile applications for iOS and Android platforms',
            features: ['React Native', 'Flutter', 'iOS/Android', 'App Store Deployment'],
            price: '$3,000+',
            color: '#ff6584'
          },
          {
            id: 3,
            icon: <FaServer />,
            title: 'Backend Development',
            description: 'Scalable server-side solutions with robust APIs and microservices architecture',
            features: ['Microservices', 'API Design', 'Database Management', 'Authentication'],
            price: '$2,000+',
            color: '#00b894'
          },
          {
            id: 4,
            icon: <FaCloud />,
            title: 'Cloud Solutions',
            description: 'Cloud-native applications with AWS, Azure, and Google Cloud Platform',
            features: ['AWS/Azure/GCP', 'DevOps', 'Containerization', 'CI/CD Pipelines'],
            price: '$3,500+',
            color: '#0984e3'
          },
          {
            id: 5,
            icon: <FaShieldAlt />,
            title: 'Cyber Security',
            description: 'Comprehensive security solutions to protect your applications and data',
            features: ['Security Audits', 'Penetration Testing', 'Encryption', 'Compliance'],
            price: '$2,000+',
            color: '#e17055'
          },
          {
            id: 6,
            icon: <FaRocket />,
            title: 'DevOps Services',
            description: 'Continuous integration and deployment pipelines for faster delivery',
            features: ['CI/CD', 'Infrastructure as Code', 'Monitoring', 'Logging'],
            price: '$2,500+',
            color: '#fdcb6e'
          },
          {
            id: 7,
            icon: <FaDatabase />,
            title: 'Database Management',
            description: 'Efficient database design, optimization, and management services',
            features: ['SQL/NoSQL', 'Database Design', 'Optimization', 'Migration'],
            price: '$1,500+',
            color: '#6c5ce7'
          },
          {
            id: 8,
            icon: <FaRobot />,
            title: 'AI Integration',
            description: 'Artificial intelligence and machine learning solutions for your business',
            features: ['ML Models', 'NLP', 'Chatbots', 'Predictive Analytics'],
            price: '$4,000+',
            color: '#fd79a8'
          },
          {
            id: 9,
            icon: <FaPaintBrush />,
            title: 'UI/UX Design',
            description: 'Beautiful and intuitive user interfaces with exceptional user experience',
            features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
            price: '$1,800+',
            color: '#a29bfe'
          },
          {
            id: 10,
            icon: <FaChartLine />,
            title: 'Digital Marketing',
            description: 'Data-driven marketing strategies to grow your online presence',
            features: ['SEO/SEM', 'Social Media', 'Content Marketing', 'Analytics'],
            price: '$1,500+',
            color: '#55efc4'
          }
        ];

        setServices(data);
        setActiveService(data[0]);
        toast.success('Services loaded successfully!');
      } catch (error) {
        toast.error('Failed to load services');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  if (loading) {
    return (
      <section className="services-section">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading services...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>Our Services - TaskManager</title>
        <meta name="description" content="Explore our comprehensive range of services including web development, mobile apps, cloud solutions, and more" />
      </Helmet>

      <section className="services-section">
        <div className="container">
          <motion.div 
            className="services-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">Our Services</h1>
            <p className="page-subtitle">Comprehensive solutions tailored to your business needs</p>
          </motion.div>

          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                className={`service-item ${activeService?.id === service.id ? 'active' : ''}`}
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setActiveService(service)}
                style={{ borderColor: service.color }}
              >
                <div className="service-icon-wrapper" style={{ background: `${service.color}15` }}>
                  <div className="service-icon" style={{ color: service.color }}>
                    {service.icon}
                  </div>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                
                <div className="service-features">
                  {service.features.map((feature, idx) => (
                    <span key={idx} className="feature-tag" style={{ borderColor: service.color }}>
                      {feature}
                    </span>
                  ))}
                </div>
                
                <div className="service-footer">
                  <span className="service-price" style={{ color: service.color }}>
                    Starting from {service.price}
                  </span>
                  <button 
                    className="btn service-btn"
                    style={{ background: service.color }}
                    onClick={() => toast.info(`Request for ${service.title} service`)}
                  >
                    Get Quote
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div 
            className="services-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2>Need a Custom Solution?</h2>
            <p>We offer tailored services to meet your specific requirements</p>
            <button className="btn" onClick={() => window.location.href = '/contact'}>
              Contact Us Today
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;