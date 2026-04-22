import React from 'react';
import { Link, Navigate } from 'react-router-dom';

const Landing = () => {
  const userInfo = localStorage.getItem('userInfo');

  if (userInfo) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="page-container flex-center">
      <div className="glass-panel animate-fade-in-up" style={{ textAlign: 'center', maxWidth: '800px' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '0.5rem' }} className="text-gradient">
          ZipURL
        </h1>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          Shorten Links. Expand Your Reach.
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2.5rem', lineHeight: '1.6' }}>
          Create pristine, trackable short links instantly. Monitor your global 
          audience with our stunning analytics dashboard.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/signup" className="btn" style={{ padding: '14px 32px', fontSize: '1.1rem' }}>
            Get Started For Free
          </Link>
          <Link to="/login" className="btn btn-outline" style={{ padding: '14px 32px', fontSize: '1.1rem' }}>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
