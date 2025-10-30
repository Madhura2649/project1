import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Courses from './Courses';
import Contact from './Contact';
import './index.css';

export default function App() {
  return (
    <Router>
      <div>
        {/* Header Navigation */}
        <nav
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            padding: '15px 0',
            textAlign: 'center',
          }}
        >
          <Link
            to="/"
            style={{
              margin: '0 20px',
              textDecoration: 'none',
              color: '#000',
              fontWeight: '600',
              fontSize: '1.1rem',
              transition: 'color 0.3s',
            }}
            onMouseOver={(e) => (e.target.style.color = '#007bff')}
            onMouseOut={(e) => (e.target.style.color = '#000')}
          >
            Home
          </Link>

          <Link
            to="/courses"
            style={{
              margin: '0 20px',
              textDecoration: 'none',
              color: '#000',
              fontWeight: '600',
              fontSize: '1.1rem',
              transition: 'color 0.3s',
            }}
            onMouseOver={(e) => (e.target.style.color = '#007bff')}
            onMouseOut={(e) => (e.target.style.color = '#000')}
          >
            Courses
          </Link>

          <Link
            to="/contact"
            style={{
              margin: '0 20px',
              textDecoration: 'none',
              color: '#000',
              fontWeight: '600',
              fontSize: '1.1rem',
              transition: 'color 0.3s',
            }}
            onMouseOver={(e) => (e.target.style.color = '#007bff')}
            onMouseOut={(e) => (e.target.style.color = '#000')}
          >
            Contact
          </Link>
        </nav>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}
