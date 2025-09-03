import React from "react";
import { Link } from "react-router-dom";

const Demo = () => (
  <section className="demo">
    <div className="container">
      <div className="demo-content">
        <div className="demo-text">
          <h2>Experience Quantum Computing Visually</h2>
          <p>Our interactive Bloch sphere visualizer helps you understand complex quantum concepts through intuitive visual representations. Manipulate qubits, apply gates, and see the results in real-time.</p>
          <p>Whether you're a student, researcher, or quantum computing enthusiast, our tools will enhance your understanding of quantum states and operations.</p>
          <Link to="/demo" className="primary-btn">Try Live Demo</Link>
        </div>
      </div>
    </div>
  </section>
);

export default Demo;
