import React from 'react';

export default function Courses() {
  const pageStyle = {
    background: 'linear-gradient(120deg, #a1c4fd, #c2e9fb)',
    minHeight: '100vh',
    padding: '40px 0',
    fontFamily: "'Poppins', sans-serif",
  };

  const headingStyle = {
    textAlign: 'center',
    fontSize: '2.2rem',
    color: '#000',
    marginBottom: '30px',
    fontWeight: '600',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '25px',
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 6px 15px rgba(0,0,0,0.15)',
    textAlign: 'left',
    transition: 'transform 0.2s ease-in-out',
  };

  const linkStyle = {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: '600',
  };

  const courses = [
    {
      title: 'Front-End Development Frameworks',
      desc: 'Learn how to build modern, responsive websites using React, Angular, and Vue. Master HTML, CSS, and JavaScript to create stunning user interfaces.',
      link: 'https://react.dev/',
    },
    {
      title: 'Artificial Intelligence & Machine Learning (AIML)',
      desc: 'Explore the fascinating world of AI! Learn how machines think and make decisions using algorithms, Python, and data-driven techniques.',
      link: 'https://www.coursera.org/learn/machine-learning',
    },
    {
      title: 'Database Management Systems (DBMS)',
      desc: 'Understand how data is stored, managed, and retrieved efficiently. Learn SQL, normalization, and relational database concepts.',
      link: 'https://www.w3schools.com/sql/',
    },
    {
      title: 'Object-Oriented Programming (OOP)',
      desc: 'Dive into the principles of OOP — encapsulation, inheritance, polymorphism, and abstraction. Master languages like Java, Python, or C++.',
      link: 'https://docs.oracle.com/javase/tutorial/java/concepts/',
    },
    {
      title: 'Operating Systems (OS)',
      desc: 'Learn how computer systems manage hardware and software. Explore processes, memory management, file systems, and scheduling.',
      link: 'https://www.geeksforgeeks.org/operating-systems/',
    },
    {
      title: 'Computer Networks (CN)',
      desc: 'Understand how computers communicate across the internet. Learn about network layers, IP addressing, protocols, and data transmission.',
      link: 'https://www.geeksforgeeks.org/computer-network-tutorials/',
    },
  ];

  return (
    <div style={pageStyle}>
      <h1 style={headingStyle}>Courses Offered</h1>

      <div style={gridStyle}>
        {courses.map((course, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <h2 style={{ color: '#000', fontSize: '1.3rem' }}>
              {index + 1}. {course.title}
            </h2>
            <p style={{ color: '#333', fontSize: '1rem', lineHeight: '1.6' }}>
              {course.desc}
            </p>
            <a href={course.link} style={linkStyle} target="_blank" rel="noreferrer">
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
