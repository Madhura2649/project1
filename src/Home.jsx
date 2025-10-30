import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div
      style={{
        minHeight: '100vh',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          padding: '40px',
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
          maxWidth: '700px',
          width: '100%',
        }}
      >
        <h1 style={{ color: '#000', fontSize: '2.5rem', marginBottom: '20px' }}>
          Welcome to Our Learning Platform
        </h1>

        <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '40px' }}>
          Explore our interactive and beginner-friendly courses designed to help you grow your
          technical skills and career. Whether you’re starting your journey or expanding your
          knowledge, we’ve got something for you!
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          <Link
            to="/courses"
            style={{
              backgroundColor: '#007bff',
              color: 'white',
              padding: '12px 25px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '1.1rem',
              transition: '0.3s',
            }}
          >
            View Courses
          </Link>

          <Link
            to="/contact"
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              padding: '12px 25px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '1.1rem',
              transition: '0.3s',
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
