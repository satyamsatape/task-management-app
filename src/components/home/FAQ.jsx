import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqs = [
  {
    question: 'What is TaskManager?',
    answer: 'TaskManager is a comprehensive task management platform designed to help teams and individuals organize their work efficiently, track progress, and collaborate seamlessly.'
  },
  {
    question: 'How do I get started?',
    answer: 'Simply create an account, create your first project, and start adding tasks. You can invite team members and collaborate in real-time. No credit card required for the free plan.'
  },
  {
    question: 'Is TaskManager free to use?',
    answer: 'We offer a free plan with basic features for individuals and small teams. Premium plans with advanced features like integrations, analytics, and priority support are available for growing teams.'
  },
  {
    question: 'Can I use TaskManager on mobile?',
    answer: 'Yes! TaskManager has a responsive web interface and dedicated mobile apps for iOS and Android, so you can manage your tasks on the go.'
  }
];

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="faq-item">
      <div className="faq-question" onClick={onToggle}>
        <span>{question}</span>
        <span className={`faq-icon ${isOpen ? 'open' : ''}`}>
          {isOpen ? <FaMinus /> : <FaPlus />}
        </span>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="faq-answer active"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p>{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Got questions? We\'ve got answers</p>
        
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;