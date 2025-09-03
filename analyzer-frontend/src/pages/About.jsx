import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-content">
      <div className="container">
        {/* Hero Section */}
        <div className="about-hero">
          <h1>Meet Our Team</h1>
          <p>We are a passionate group of 3rd year students from KL University, dedicated to making quantum computing accessible and understandable through innovative visualization tools. Our diverse team brings together expertise in computer science, mathematics, and design to create an educational platform that bridges the gap between complex quantum concepts and intuitive understanding.</p>
        </div>

        {/* Mission Section */}
        <div className="mission-section">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>To democratize quantum computing education by creating intuitive, interactive visualizations that make complex quantum concepts accessible to students, researchers, and enthusiasts worldwide.</p>
              <p>We believe that understanding quantum computing shouldn't be limited to those with advanced mathematical backgrounds. Through our Bloch sphere visualizer and comprehensive educational resources, we're building a bridge between abstract quantum mechanics and practical understanding.</p>
            </div>
            <div className="mission-visual">
              <h3>Visualizing the Quantum World</h3>
              <p>Making complex quantum states tangible through interactive 3D representations and real-time simulations</p>
            </div>
          </div>
        </div>

        {/* University Info */}
        <div className="university-info">
          <h3><i className="fas fa-graduation-cap"></i> KL University</h3>
          <p>Pursuing Computer Science & Engineering | 3rd Year Students</p>
        </div>

        {/* Team Section */}
        <div className="team-section">
          <div className="section-title">
            <h2>The Team Behind Quantum State Visualizer</h2>
            <p>Meet the passionate minds working to revolutionize quantum computing education</p>
          </div>
          
          <div className="team-grid">
            {/* Team Member 1 */}
            <div className="team-card">
              <div className="member-avatar">
                <i className="fas fa-crown"></i>
              </div>
              <h3 className="member-name">MD Sameer Ahmed</h3>
              <p className="member-role">Project Leader & Quantum Computing Specialist</p>
              <p className="member-description">Leads the team with exceptional vision and coordination skills while contributing to quantum computing research and implementation. Manages project timelines and coordinates team efforts while working on quantum algorithms and educational content.</p>
              <div className="member-skills">
                <span className="skill-tag">Project Management</span>
                <span className="skill-tag">Quantum Computing</span>
                <span className="skill-tag">Team Leadership</span>
                <span className="skill-tag">Qiskit</span>
              </div>
              <div className="member-social">
                <a href="#" className="social-link"><i className="fab fa-github"></i></a>
                <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="team-card">
              <div className="member-avatar">
                <i className="fas fa-server"></i>
              </div>
              <h3 className="member-name">Mopuri Guru Shailesh</h3>
              <p className="member-role">Backend Developer & System Architect</p>
              <p className="member-description">A systems thinker with expertise in scalable architecture and backend development. Focuses on building robust, efficient systems that can handle complex quantum simulations and calculations.</p>
              <div className="member-skills">
                <span className="skill-tag">Python</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">Database</span>
                <span className="skill-tag">API Design</span>
              </div>
              <div className="member-social">
                <a href="#" className="social-link"><i className="fab fa-github"></i></a>
                <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="team-card">
              <div className="member-avatar">
                <i className="fas fa-code"></i>
              </div>
              <h3 className="member-name">Shruthika Padma</h3>
              <p className="member-role">Frontend Developer & UI Specialist</p>
              <p className="member-description">Passionate about creating beautiful and intuitive user interfaces. Specializes in modern web technologies and responsive design to deliver exceptional user experiences for our quantum visualization platform.</p>
              <div className="member-skills">
                <span className="skill-tag">React</span>
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">UI/UX</span>
              </div>
              <div className="member-social">
                <a href="#" className="social-link"><i className="fab fa-github"></i></a>
                <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            {/* Team Member 4 */}
            <div className="team-card">
              <div className="member-avatar">
                <i className="fas fa-atom"></i>
              </div>
              <h3 className="member-name">C. Heshmitha</h3>
              <p className="member-role">Quantum Computing Specialist</p>
              <p className="member-description">Deeply passionate about quantum computing and its applications. Specializes in quantum algorithms, circuit design, and implementing complex quantum operations for educational purposes.</p>
              <div className="member-skills">
                <span className="skill-tag">Qiskit</span>
                <span className="skill-tag">Quantum Algorithms</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">Mathematics</span>
              </div>
              <div className="member-social">
                <a href="#" className="social-link"><i className="fab fa-github"></i></a>
                <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            {/* Team Member 5 */}
            <div className="team-card">
              <div className="member-avatar">
                <i className="fas fa-brain"></i>
              </div>
              <h3 className="member-name">T. Harshitha</h3>
              <p className="member-role">Quantum Research & Content Developer</p>
              <p className="member-description">Focuses on quantum computing research and educational content development. Creates comprehensive learning materials and helps bridge the gap between complex quantum concepts and student understanding.</p>
              <div className="member-skills">
                <span className="skill-tag">Quantum Research</span>
                <span className="skill-tag">Content Development</span>
                <span className="skill-tag">Education</span>
                <span className="skill-tag">Documentation</span>
              </div>
              <div className="member-social">
                <a href="#" className="social-link"><i className="fab fa-github"></i></a>
                <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            {/* Team Member 6 */}
            <div className="team-card">
              <div className="member-avatar">
                <i className="fas fa-laptop-code"></i>
              </div>
              <h3 className="member-name">Rishindra Varma Manthena</h3>
              <p className="member-role">Frontend Developer & Interactive Designer</p>
              <p className="member-description">Creates engaging and interactive frontend experiences. Specializes in modern web development, responsive design, and building intuitive user interfaces that make quantum computing concepts accessible.</p>
              <div className="member-skills">
                <span className="skill-tag">React</span>
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">Interactive Design</span>
              </div>
              <div className="member-social">
                <a href="#" className="social-link"><i className="fab fa-github"></i></a>
                <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
