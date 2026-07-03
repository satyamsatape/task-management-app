import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FaPlus, FaSearch, FaTrash, FaCheck, FaUndo } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './TaskManager.css';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('work');
  const [priority, setPriority] = useState('medium');

  // Load tasks from Local Storage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        setTasks(parsedTasks);
        console.log('📦 Tasks loaded from Local Storage:', parsedTasks.length);
      } catch (error) {
        console.error('Error loading tasks:', error);
        setTasks([]);
      }
    } else {
      // Default tasks if no data in Local Storage
      const defaultTasks = [
        {
          id: Date.now() + 1,
          title: 'Welcome to Task Manager!',
          completed: false,
          category: 'work',
          priority: 'high',
          createdAt: new Date().toISOString()
        },
        {
          id: Date.now() + 2,
          title: 'Add your first task',
          completed: false,
          category: 'personal',
          priority: 'medium',
          createdAt: new Date().toISOString()
        },
        {
          id: Date.now() + 3,
          title: 'Complete this example task',
          completed: true,
          category: 'work',
          priority: 'low',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        }
      ];
      setTasks(defaultTasks);
      localStorage.setItem('tasks', JSON.stringify(defaultTasks));
      console.log('📝 Default tasks saved to Local Storage');
    }
  }, []);

  // Save tasks to Local Storage whenever tasks change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
      console.log('💾 Tasks saved to Local Storage:', tasks.length);
    }
  }, [tasks]);

  const addTask = () => {
    if (!title.trim()) {
      toast.warning('Please enter a task title');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      category,
      priority,
      createdAt: new Date().toISOString()
    };

    setTasks([newTask, ...tasks]);
    setTitle('');
    toast.success('Task added successfully! 🎉');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
    toast.info('Task status updated');
  };

  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const updatedTasks = tasks.filter(task => task.id !== id);
      setTasks(updatedTasks);
      toast.success('Task deleted');
    }
  };

  const clearAllTasks = () => {
    if (window.confirm('Are you sure you want to clear all tasks?')) {
      setTasks([]);
      localStorage.removeItem('tasks');
      toast.success('All tasks cleared');
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'completed' && task.completed) ||
                         (filter === 'active' && !task.completed);
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
                         task.category.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length
  };

  return (
    <>
      <Helmet>
        <title>Task Manager - Manage Your Tasks</title>
        <meta name="description" content="Manage your tasks efficiently with our task management tool" />
      </Helmet>

      <section className="task-manager-section">
        <div className="container">
          <div className="task-header">
            <h1 className="page-title">Task Manager</h1>
            <div className="storage-status">
              <span className="storage-badge">
                💾 {tasks.length} tasks saved in Local Storage
              </span>
            </div>
          </div>
          
          <div className="task-stats">
            <div className="stat-item">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.active}</span>
              <span className="stat-label">Active</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.completed}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>

          <div className="task-input-section">
            <div className="task-input-row">
              <input
                type="text"
                placeholder="Add a new task..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                className="task-input"
              />
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="task-select"
              >
                <option value="work">💼 Work</option>
                <option value="personal">👤 Personal</option>
                <option value="study">📚 Study</option>
                <option value="other">📌 Other</option>
              </select>
              <select 
                value={priority} 
                onChange={(e) => setPriority(e.target.value)}
                className="task-select"
              >
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
              <button onClick={addTask} className="btn add-btn">
                <FaPlus /> Add
              </button>
            </div>
          </div>

          <div className="task-controls">
            <div className="filter-buttons">
              <button 
                onClick={() => setFilter('all')}
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              >
                All ({stats.total})
              </button>
              <button 
                onClick={() => setFilter('active')}
                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              >
                Active ({stats.active})
              </button>
              <button 
                onClick={() => setFilter('completed')}
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              >
                Completed ({stats.completed})
              </button>
            </div>
            <div className="task-actions-right">
              <div className="search-box">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-input"
                />
              </div>
              {tasks.length > 0 && (
                <button onClick={clearAllTasks} className="btn clear-btn">
                  Clear All
                </button>
              )}
            </div>
          </div>

          <div className="task-list">
            <AnimatePresence>
              {filteredTasks.length === 0 ? (
                <motion.div 
                  className="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="empty-icon">📋</span>
                  <h3>No tasks found</h3>
                  <p>Start by adding your first task above!</p>
                  {tasks.length > 0 && (
                    <button onClick={() => setFilter('all')} className="btn">
                      View all tasks
                    </button>
                  )}
                </motion.div>
              ) : (
                filteredTasks.map((task) => (
                  <motion.div 
                    key={task.id}
                    className={`task-item ${task.completed ? 'completed' : ''}`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="task-content">
                      <div className="task-header">
                        <h3 className="task-title">{task.title}</h3>
                        <span className={`priority-badge priority-${task.priority}`}>
                          {task.priority}
                        </span>
                      </div>
                      <div className="task-meta">
                        <span className="task-category">📁 {task.category}</span>
                        <span className="task-date">
                          📅 {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                        <span className="task-time">
                          🕐 {new Date(task.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                    <div className="task-actions">
                      <button 
                        className={`action-btn complete-btn ${task.completed ? 'active' : ''}`}
                        onClick={() => toggleTask(task.id)}
                        title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                      >
                        {task.completed ? <FaUndo /> : <FaCheck />}
                      </button>
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => deleteTask(task.id)}
                        title="Delete task"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Local Storage Info */}
          <div className="storage-info">
            <div className="storage-details">
              <span>💾 Data stored in: <strong>Local Storage</strong></span>
              <span>📦 Total tasks: <strong>{tasks.length}</strong></span>
              <span>🔄 Auto-save: <strong>Enabled</strong></span>
            </div>
            <div className="storage-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  const saved = localStorage.getItem('tasks');
                  toast.info(`Found ${saved ? JSON.parse(saved).length : 0} tasks in Local Storage`);
                }}
              >
                Check Storage
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TaskManager;