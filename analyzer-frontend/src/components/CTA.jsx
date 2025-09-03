import React from "react";
import { Link } from "react-router-dom";

const CTA = () => (
  <section className="cta">
    <div className="container">
      <h2>Ready to Explore Quantum States?</h2>
      <p>Join thousands of students, educators, and researchers who use Quantum State Insight to visualize and understand quantum computing</p>
      <Link to="/visualizer" className="primary-btn">Get Started for Free</Link>
    </div>
  </section>
);

export default CTA;
