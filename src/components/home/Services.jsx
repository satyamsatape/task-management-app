import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaMobile, FaServer, FaCloud, FaShieldAlt, FaRocket } from 'react-icons/fa';

const servicesData = [
  { icon: <FaCode />, title: 'Web Development', desc: 'Custom web applications with modern technologies' },
  { icon: <FaMobile />, title: 'Mobile Apps', desc: 'Native and cross-platform mobile solutions' },
  { icon: <FaServer />, title: 'Backend Services', desc: 'Scalable server-side architecture' },
  { icon: <FaCloud />, title: 'Cloud Solutions', desc: 'Cloud-native applications and services' },
  { icon: <FaShieldAlt />, title: 'Cyber Security', desc: 'Comprehensive security solutions' },
  { icon: <FaRocket />, title: 'DevOps', desc: 'Continuous integration and deployment' }
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">We provide comprehensive solutions tailored to your business needs</p>
        
        <div className="grid-3">
          {servicesData.map((service, index) => (
            <motion.div 
              key={index}
              className="card service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;