import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FaUsers, FaProjectDiagram, FaAward, FaGlobe } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dynamic team data
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setTeamMembers([
        {
          id: 1,
          name: 'John Doe',
          role: 'CEO & Founder',
          bio: 'Visionary leader with 15+ years of experience',
          image: 'https://i.pravatar.cc/150?img=1',
          social: { linkedin: '#', twitter: '#', github: '#' }
        },
        {
          id: 2,
          name: 'Jane Smith',
          role: 'CTO',
          bio: 'Tech expert passionate about innovation',
          image: 'https://i.pravatar.cc/150?img=2',
          social: { linkedin: '#', twitter: '#', github: '#' }
        },
        {
          id: 3,
          name: 'Mike Johnson',
          role: 'Lead Developer',
          bio: 'Full-stack developer with 8 years of experience',
          image: 'https://i.pravatar.cc/150?img=3',
          social: { linkedin: '#', twitter: '#', github: '#' }
        },
        {
          id: 4,
          name: 'Sarah Williams',
          role: 'UX Designer',
          bio: 'Creative designer focused on user experience',
          image: 'https://i.pravatar.cc/150?img=4',
          social: { linkedin: '#', twitter: '#', github: '#' }
        }
      ]);

      setStats([
        { icon: <FaUsers />, number: '150+', label: 'Happy Clients' },
        { icon: <FaProjectDiagram />, number: '300+', label: 'Projects Done' },
        { icon: <FaAward />, number: '25+', label: 'Awards Won' },
        { icon: <FaGlobe />, number: '50+', label: 'Countries' }
      ]);

      setLoading(false);
    }, 1000);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <>
      <Helmet>
        <title>About Us - TaskManager</title>
        <meta name="description" content="Learn about TaskManager - our mission, vision, and the team behind the product" />
      </Helmet>

      <section className="about-section">
        <div className="container">
          <motion.div 
            className="about-hero"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">About Us</h1>
            <p className="page-subtitle">Empowering teams to achieve more together</p>
          </motion.div>

          {/* Mission & Vision */}
          <div className="about-grid">
            <motion.div 
              className="about-card"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
            >
              <div className="card-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>To simplify task management and make collaboration seamless for teams of all sizes. We believe in creating tools that are powerful yet intuitive.</p>
            </motion.div>

            <motion.div 
              className="about-card"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.1 }}
            >
              <div className="card-icon">👁️</div>
              <h2>Our Vision</h2>
              <p>To become the world's most loved task management platform, enabling millions of teams to work smarter, not harder.</p>
            </motion.div>

            <motion.div 
              className="about-card"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.2 }}
            >
              <div className="card-icon">💎</div>
              <h2>Our Values</h2>
              <ul className="values-list">
                <li>💡 Innovation - Always improving</li>
                <li>🤝 Collaboration - Teamwork matters</li>
                <li>🎯 Excellence - Quality first</li>
                <li>🌱 Growth - Never stop learning</li>
              </ul>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div 
            className="about-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Team Section */}
          <motion.div 
            className="team-section"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">The passionate people behind TaskManager</p>

            {loading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Loading team members...</p>
              </div>
            ) : (
              <div className="team-grid">
                {teamMembers.map((member, index) => (
                  <motion.div 
                    key={member.id}
                    className="team-card"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="team-image">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <h3>{member.name}</h3>
                    <p className="team-role">{member.role}</p>
                    <p className="team-bio">{member.bio}</p>
                    <div className="team-social">
                      <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer">🔗</a>
                      <a href={member.social.twitter} target="_blank" rel="noopener noreferrer">🐦</a>
                      <a href={member.social.github} target="_blank" rel="noopener noreferrer">💻</a>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* CTA Section */}
          <motion.div 
            className="about-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2>Ready to transform your workflow?</h2>
            <p>Join thousands of teams already using TaskManager</p>
            <a href="/tasks" className="btn">Get Started Free</a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;