import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  FaSync, FaSearch, FaFilter, 
  FaUser, FaComments, FaPhotoVideo, 
  FaCode, FaExternalLinkAlt, FaWifi 
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';
import './ApiIntegration.css';

const ApiIntegration = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [apiType, setApiType] = useState('posts');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const toastShown = useRef(false);

  const apiOptions = [
    { id: 'posts', label: '📝 Posts', endpoint: '/posts' },
    { id: 'users', label: '👤 Users', endpoint: '/users' },
    { id: 'comments', label: '💬 Comments', endpoint: '/comments' },
    { id: 'todos', label: '📋 Todos', endpoint: '/todos' },
    { id: 'photos', label: '📸 Photos', endpoint: '/photos' }
  ];

  const fetchData = async (page = 1, showToast = true) => {
    try {
      setLoading(true);
      setError(null);
      
      const endpoint = apiOptions.find(opt => opt.id === apiType)?.endpoint || '/posts';
      
      // Using JSONPlaceholder API with timeout
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com${endpoint}`,
        {
          params: {
            _page: page,
            _limit: 10
          },
          timeout: 10000 // 10 second timeout
        }
      );
      
      // Get total count from headers
      const totalCount = parseInt(response.headers['x-total-count'] || 100);
      setTotalPages(Math.ceil(totalCount / 10));
      
      setData(response.data);
      setCurrentPage(page);
      
      if (showToast && !toastShown.current) {
        toast.success(`✅ Loaded ${response.data.length} ${apiType} successfully!`);
        toastShown.current = true;
      }
    } catch (err) {
      console.error('API Error Details:', err);
      
      let errorMessage = 'Failed to fetch data. ';
      
      if (err.code === 'ECONNABORTED') {
        errorMessage += 'Request timeout. Please try again.';
      } else if (err.response) {
        // Server responded with error
        errorMessage += `Server error: ${err.response.status}`;
      } else if (err.request) {
        // No response from server
        errorMessage += 'No response from server. Please check your internet connection.';
      } else {
        errorMessage += 'Please try again later.';
      }
      
      setError(errorMessage);
      
      if (showToast) {
        toast.error('❌ Failed to load data');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    toastShown.current = false;
    fetchData(1, true);
  }, [apiType]);

  const handleRefresh = () => {
    toastShown.current = false;
    setError(null);
    fetchData(currentPage, true);
    toast.info('🔄 Refreshing data...');
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      toastShown.current = false;
      fetchData(page, false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderDataItem = (item) => {
    switch (apiType) {
      case 'users':
        return (
          <div className="api-item user-item">
            <div className="user-avatar">
              <img 
                src={`https://i.pravatar.cc/100?img=${item.id}`} 
                alt={item.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/100/6c63ff/ffffff?text=User';
                }}
              />
            </div>
            <div className="user-info">
              <h3>{item.name}</h3>
              <p><strong>Email:</strong> {item.email}</p>
              <p><strong>Phone:</strong> {item.phone}</p>
              <p><strong>Company:</strong> {item.company?.name}</p>
            </div>
          </div>
        );
      
      case 'comments':
        return (
          <div className="api-item comment-item">
            <div className="comment-header">
              <FaUser className="comment-icon" />
              <h3>{item.name}</h3>
            </div>
            <p className="comment-email">{item.email}</p>
            <p className="comment-body">{item.body}</p>
          </div>
        );
      
      case 'todos':
        return (
          <div className={`api-item todo-item ${item.completed ? 'completed' : ''}`}>
            <div className="todo-status">
              <span className={`status-dot ${item.completed ? 'done' : 'pending'}`}></span>
              <h3>{item.title}</h3>
            </div>
            <span className={`todo-badge ${item.completed ? 'done' : 'pending'}`}>
              {item.completed ? '✅ Completed' : '⏳ Pending'}
            </span>
          </div>
        );
      
      case 'photos':
        return (
          <div className="api-item photo-item">
            <img 
              src={item.thumbnailUrl} 
              alt={item.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/150/6c63ff/ffffff?text=Photo';
              }}
            />
            <h3>{item.title}</h3>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              View Full <FaExternalLinkAlt />
            </a>
          </div>
        );
      
      default:
        return (
          <div className="api-item post-item">
            <h3>{item.title}</h3>
            <p className="post-body">{item.body}</p>
            <div className="post-meta">
              <span className="post-id">📌 ID: {item.id}</span>
              <span className="post-user">👤 User: {item.userId}</span>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>API Integration - TaskManager</title>
        <meta name="description" content="Live API data integration with real-time updates and multiple API endpoints" />
      </Helmet>

      <section className="api-section">
        <div className="container">
          <motion.div 
            className="api-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">API Integration</h1>
            <p className="page-subtitle">Live data from JSONPlaceholder API with multiple endpoints</p>
          </motion.div>

          <motion.div 
            className="api-controls"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="api-type-selector">
              {apiOptions.map(option => (
                <button
                  key={option.id}
                  className={`api-type-btn ${apiType === option.id ? 'active' : ''}`}
                  onClick={() => setApiType(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className="api-actions">
              <div className="search-box">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <button className="btn refresh-btn" onClick={handleRefresh}>
                <FaSync /> Refresh
              </button>
            </div>
          </motion.div>

          {error ? (
            <motion.div 
              className="error-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="error-icon">⚠️</div>
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <div className="error-actions">
                <button className="btn" onClick={handleRefresh}>
                  <FaSync /> Try Again
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    // Load mock data if API fails
                    const mockData = [
                      { id: 1, title: 'Mock Post 1', body: 'This is a mock post for demonstration' },
                      { id: 2, title: 'Mock Post 2', body: 'API is currently unavailable, showing mock data' },
                      { id: 3, title: 'Mock Post 3', body: 'Please try again later' }
                    ];
                    setData(mockData);
                    setError(null);
                    toast.info('Showing mock data');
                  }}
                >
                  Show Mock Data
                </button>
              </div>
            </motion.div>
          ) : loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading {apiType}...</p>
            </div>
          ) : (
            <>
              <AnimatePresence>
                <motion.div 
                  className="api-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {data
                    .filter(item => {
                      if (!searchTerm) return true;
                      const str = JSON.stringify(item).toLowerCase();
                      return str.includes(searchTerm.toLowerCase());
                    })
                    .map((item, index) => (
                      <motion.div 
                        key={item.id || index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="api-card"
                      >
                        {renderDataItem(item)}
                      </motion.div>
                    ))}
                </motion.div>
              </AnimatePresence>

              {data.length === 0 && (
                <div className="empty-state">
                  <span className="empty-icon">📭</span>
                  <h3>No data found</h3>
                  <p>Try selecting a different API endpoint</p>
                </div>
              )}

              {totalPages > 1 && data.length > 0 && (
                <motion.div 
                  className="pagination"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <button 
                    className="page-btn"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    ← Previous
                  </button>
                  <span className="page-info">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button 
                    className="page-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    Next →
                  </button>
                </motion.div>
              )}

              {data.length > 0 && (
                <motion.div 
                  className="api-stats"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="stat-item">
                    <span className="stat-number">{data.length}</span>
                    <span className="stat-label">Items Loaded</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{apiType}</span>
                    <span className="stat-label">API Type</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{totalPages}</span>
                    <span className="stat-label">Total Pages</span>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default ApiIntegration;