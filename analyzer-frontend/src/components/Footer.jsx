import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-content">
        <div className="footer-column">
          <h3>Quantum State Insight</h3>
          <p>Visualizing the quantum world for better understanding and education.</p>
          <div className="social-icons">
            <a href="#"><i className="fa-brands fa-twitter"></i></a>
            <a href="#"><i className="fa-brands fa-github"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin"></i></a>
            <a href="#"><i className="fa-brands fa-youtube"></i></a>
          </div>
        </div>
        <div className="footer-column">
          <h3>Product</h3>
          <ul>
            <li><Link to="/visualizer">Visualizer</Link></li>
            <li><Link to="/education">Tutorials</Link></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Resources</h3>
          <ul>
            <li><Link to="/education">Documentation</Link></li>
            <li><Link to="/about">Community</Link></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="copyright">
        <p>&copy; 2023 Quantum State Insight. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
