import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import StickyHeader from './components/common/StickyHeader';
import Home from './components/home/Home';
import About from './components/about/About';
import ServicesPage from './components/services/ServicesPage';
import PortfolioPage from './components/portfolio/PortfolioPage';
import Contact from './components/contact/Contact';
import ApiIntegration from './components/api/ApiIntegration';
import TaskManager from './components/task-manager/TaskManager';

// Context
import { TaskProvider } from './context/TaskContext';

function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }, []);

  return (
    <HelmetProvider>
      <TaskProvider>
        <div className="App">
          <StickyHeader />
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/api" element={<ApiIntegration />} />
              <Route path="/tasks" element={<TaskManager />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer 
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      </TaskProvider>
    </HelmetProvider>
  );
}

export default App;