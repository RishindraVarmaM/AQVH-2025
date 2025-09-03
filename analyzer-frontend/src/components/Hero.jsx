import React from "react";
import { Link } from "react-router-dom";
import BlochSphere from "./BlochSphere";

const Hero = () => (
  <section className="hero">
    <div className="container">
      <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          textAlign: 'center',
          background: 'linear-gradient(90deg, #1ce1ff, #ff4db8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '32px',
        }}>
          Visualize Quantum States with<br />Interactive Bloch Spheres
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#a9b3c9', textAlign: 'center', maxWidth: 700, marginBottom: 40 }}>
          Explore the fascinating world of quantum computing through our interactive Bloch sphere visualizer. Understand quantum states, gates, and circuits like never before.
        </p>
        <div className="hero-buttons" style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 60 }}>
          <Link to="/visualizer" className="primary-btn" style={{ background: 'linear-gradient(90deg, #6e44ff, #ff4db8)', color: 'white', padding: '18px 48px', borderRadius: 32, fontWeight: 700, fontSize: '1.15rem', boxShadow: '0 5px 15px rgba(110,68,255,0.18)', textDecoration: 'none' }}>Launch Visualizer</Link>
          <Link to="/education" className="secondary-btn" style={{ background: '#23243a', color: 'white', padding: '18px 48px', borderRadius: 32, fontWeight: 700, fontSize: '1.15rem', textDecoration: 'none' }}>Learn More</Link>
        </div>
        <div className="hero-visualization">
          <BlochSphere />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
