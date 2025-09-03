import React from "react";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="bloch-sphere-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Bloch Sphere Circle */}
                <circle cx="16" cy="16" r="14" stroke="#1ce1ff" strokeWidth="2" fill="none" opacity="0.6"/>
                {/* Grid Lines */}
                <line x1="2" y1="16" x2="30" y2="16" stroke="#1ce1ff" strokeWidth="1" opacity="0.4"/>
                <line x1="16" y1="2" x2="16" y2="30" stroke="#1ce1ff" strokeWidth="1" opacity="0.4"/>
                {/* Quantum State Point */}
                <circle cx="20" cy="12" r="3" fill="#1ce1ff" opacity="0.8">
                  <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite"/>
                </circle>
                {/* State Vector Line */}
                <line x1="16" y1="16" x2="20" y2="12" stroke="#1ce1ff" strokeWidth="2" opacity="0.7"/>
                {/* Coordinate Axes */}
                <line x1="16" y1="16" x2="26" y2="16" stroke="#ff4444" strokeWidth="1.5" opacity="0.6"/>
                <line x1="16" y1="16" x2="16" y2="6" stroke="#44ff44" strokeWidth="1.5" opacity="0.6"/>
                <line x1="16" y1="16" x2="22" y2="10" stroke="#4444ff" strokeWidth="1.5" opacity="0.6"/>
              </svg>
            </div>
            <span>Quantum State Visualizer</span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <nav>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/visualizer">Visualizer</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/education">Education</Link></li>
              </ul>
            </nav>
            <Link to="/visualizer" className="cta-button">Get Started</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
