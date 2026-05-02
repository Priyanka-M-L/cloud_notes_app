import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CloudLightning } from 'lucide-react';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="badge">
            <CloudLightning size={16} />
            <span>The future of note taking</span>
          </div>
          <h1 className="hero-title">
            CloudSync <span>Notes</span>
          </h1>
          <p className="hero-subtitle">
            Sync your notes across devices in real time. Capture your thoughts, organize your ideas, and access them anywhere, instantly.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn-primary btn-lg">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary btn-lg">
              Login to Account
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
    </div>
  );
};

export default Landing;
