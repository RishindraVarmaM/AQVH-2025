import React from "react";

const features = [
  {
    icon: "fa-solid fa-globe",
    title: "Interactive Bloch Sphere Visualization",
    desc: "Experience quantum states in stunning 3D with our interactive Bloch sphere. Rotate, zoom, and explore quantum states with coordinate axes (X, Y, Z) and state vectors. See real-time updates as you modify quantum circuits with precise mathematical accuracy.",
  },
  {
    icon: "fa-solid fa-project-diagram",
    title: "JSON-Based Circuit Input",
    desc: "Define quantum circuits using structured JSON format for easy modification and experimentation. Our visualizer processes circuits step-by-step, applying each gate operation and tracking the resulting quantum state changes.",
  },
  {
    icon: "fa-solid fa-bolt",
    title: "Real-time Circuit Analysis",
    desc: "Watch quantum states evolve as you build circuits. Our simulation engine calculates state vectors, density matrices, purity, trace, and Bloch coordinates in real-time, providing instant feedback on your quantum operations.",
  },
  {
    icon: "fa-solid fa-microphone",
    title: "Audio-Reactive Visualization",
    desc: "Experience unique audio-reactive quantum states. Our Bloch sphere responds to microphone input, creating dynamic visualizations that change based on your voice, adding an interactive dimension to quantum state exploration.",
  },
  {
    icon: "fa-solid fa-book-open",
    title: "Educational Resources",
    desc: "Access comprehensive educational content covering qubits, quantum gates, Bloch spheres, and quantum computing fundamentals. Perfect for students learning quantum mechanics and educators teaching quantum computing concepts.",
  },
  {
    icon: "fa-solid fa-eye",
    title: "Live Background Effects",
    desc: "Immerse yourself in a dynamic particle field background that creates a futuristic quantum computing atmosphere. The animated background enhances the overall experience while maintaining focus on the quantum visualizations.",
  },
];

const Features = () => (
  <section className="features">
    <div className="container">
      <div className="section-title">
        <h2>Interactive Quantum State Visualizer</h2>
        <p>Experience quantum computing like never before with our interactive Bloch sphere visualizer. Explore quantum states in 3D, analyze circuits in real-time, and learn quantum mechanics through hands-on visualization.</p>
      </div>
      <div className="features-grid">
        {features.map((f, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon"><i className={f.icon}></i></div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
