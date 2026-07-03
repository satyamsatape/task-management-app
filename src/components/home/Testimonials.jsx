import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'John Doe',
    role: 'CEO, TechCorp',
    text: 'TaskManager has transformed how our team works. The productivity boost is incredible!',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'Project Manager',
    text: 'The best task management tool I have ever used. Simple, powerful, and intuitive.',
    avatar: 'https://i.pravatar.cc/150?img=2',
    rating: 5
  },
  {
    id: 3,
    name: 'Mike Johnson',
    role: 'Freelance Developer',
    text: 'Perfect for managing multiple projects. The mobile app is a game changer!',
    avatar: 'https://i.pravatar.cc/150?img=3',
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-subtitle">Real feedback from real people</p>
        
        <div className="grid-3">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              className="card testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="testimonial-text">"{testimonial.text}"</div>
              <div className="testimonial-author">
                <img src={testimonial.avatar} alt={testimonial.name} />
                <div>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
              <div style={{ color: '#ffd700', marginTop: '10px' }}>
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} style={{ color: i < testimonial.rating ? '#ffd700' : 'rgba(255,255,255,0.3)' }} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;