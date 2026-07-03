import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Hero from './Hero';
import Services from './Services';
import Counters from './Counters';
import Portfolio from './Portfolio';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import './Home.css';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>TaskManager - Best Task Management Solution</title>
        <meta name="description" content="Efficient task management with modern features. Manage your projects, tasks, and team collaboration seamlessly." />
        <meta name="keywords" content="task management, project management, productivity, team collaboration" />
      </Helmet>

      <motion.div 
        className="home-page"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <Services />
        <Counters />
        <Portfolio />
        <Testimonials />
        <FAQ />
      </motion.div>
    </>
  );
};

export default Home;