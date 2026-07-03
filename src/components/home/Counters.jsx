import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Counter = ({ target, label, suffix = '+' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);

    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <motion.div 
      className="counter-item"
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div className="counter-number">{count}{suffix}</div>
      <div className="counter-label">{label}</div>
    </motion.div>
  );
};

const Counters = () => {
  const counters = [
    { target: 150, label: 'Projects Completed' },
    { target: 98, label: 'Happy Clients', suffix: '%' },
    { target: 24, label: 'Team Members' },
    { target: 12, label: 'Awards Won' }
  ];

  return (
    <section className="counters-section">
      <div className="container">
        <h2 className="section-title">Our Achievements</h2>
        <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>
          Numbers that speak for themselves
        </p>
        <div className="counter-container">
          {counters.map((counter, index) => (
            <Counter 
              key={index} 
              target={counter.target} 
              label={counter.label}
              suffix={counter.suffix || '+'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Counters;