import React from 'react';
import './Education.css';
import BlochSphereDemoPage from './BlochSphereDemoPage';

const Education = () => {
  return (
    <section className="education-content">
      <div className="container">
        {/* Hero Section */}
        <div className="education-hero">
          <h1>Quantum State Visualizer Guide</h1>
          <p>Learn how to use our interactive quantum state visualizer to explore quantum states, analyze circuits, and understand quantum mechanics through hands-on visualization.</p>
        </div>

        {/* How Our Visualizer Works */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-eye"></i>
            </div>
            <div>
              <h2 className="concept-title">How Our Quantum Visualizer Works</h2>
              <p className="concept-subtitle">Understanding the technology behind our interactive quantum state visualization</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>Real-Time Quantum State Visualization</h3>
              <p>Our quantum visualizer uses advanced 3D graphics and mathematical algorithms to represent quantum states in real-time. The Bloch sphere visualization shows the exact position of quantum states as they evolve through quantum circuits.</p>
              
              <h3>Interactive Circuit Processing</h3>
              <ul>
                <li><strong>JSON-Based Input:</strong> Circuits are defined using structured JSON format for easy modification</li>
                <li><strong>Real-Time Simulation:</strong> Quantum states are calculated instantly as you modify circuits</li>
                <li><strong>State Vector Tracking:</strong> Each qubit's state is tracked and visualized on the Bloch sphere</li>
                <li><strong>Density Matrix Analysis:</strong> Complete quantum state analysis including purity and trace calculations</li>
              </ul>
              
              <h3>Mathematical Foundation</h3>
              <p>The visualizer implements quantum mechanics principles:</p>
              <div className="math-formula">
                |ψ⟩ = α|0⟩ + β|1⟩ → Bloch Sphere Coordinates
              </div>
              <p>Where the quantum state is mapped to spherical coordinates (θ, φ) on the Bloch sphere surface.</p>
              
              <div className="key-terms">
                <h4>Visualization Features:</h4>
                <ul>
                  <li><strong>3D Bloch Sphere:</strong> Interactive 3D representation with coordinate axes</li>
                  <li><strong>State Vector:</strong> Red line showing the quantum state direction</li>
                  <li><strong>Real-Time Updates:</strong> Instant visualization as circuits change</li>
                  <li><strong>Audio Reactivity:</strong> Microphone input affects quantum state visualization</li>
                </ul>
              </div>
            </div>
            
            <div className="concept-visual">
              <div className="visualizer-demo">
                <div style={{textAlign: 'center', color: 'var(--accent)', fontSize: '1.1rem', marginBottom: '10px'}}>
                  Interactive Bloch Sphere
                </div>
                <div style={{fontSize: '0.9rem', opacity: 0.8, textAlign: 'center'}}>
                  Real-time quantum state visualization
                </div>
                <div style={{fontSize: '0.8rem', marginTop: '10px', opacity: 0.7, textAlign: 'center'}}>
                  • Drag to rotate • Zoom to explore • Audio reactive
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Using the Visualizer Section */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-mouse-pointer"></i>
            </div>
            <div>
              <h2 className="concept-title">How to Use the Quantum State Visualizer</h2>
              <p className="concept-subtitle">Step-by-step guide to exploring quantum states with our interactive tool</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>Getting Started with the Visualizer</h3>
              <p>Our quantum state visualizer allows you to explore quantum states through an interactive 3D Bloch sphere. Here's how to get the most out of it:</p>
              
              <h3>Interactive Controls</h3>
              <ul>
                <li><strong>Mouse Drag:</strong> Rotate the Bloch sphere to view from different angles</li>
                <li><strong>Mouse Wheel:</strong> Zoom in and out to explore details</li>
                <li><strong>Click and Hold:</strong> Enable audio-reactive mode for voice interaction</li>
                <li><strong>Auto-Rotation:</strong> Watch the quantum state evolve automatically</li>
              </ul>
              
              <h3>Understanding the Display</h3>
              <ul>
                <li><strong>Coordinate Axes:</strong> X, Y, Z labels show the 3D coordinate system</li>
                <li><strong>State Vector:</strong> Red line from center to the quantum state point</li>
                <li><strong>Quantum State Point:</strong> Glowing sphere showing the current state position</li>
                <li><strong>Motion Trail:</strong> Pulsing trail showing recent state movement</li>
              </ul>
              
              <div className="key-terms">
                <h4>Visualization Features:</h4>
                <ul>
                  <li><strong>Real-Time Updates:</strong> See state changes instantly as you modify circuits</li>
                  <li><strong>Audio Reactivity:</strong> Your voice affects the quantum state visualization</li>
                  <li><strong>3D Navigation:</strong> Full 360-degree exploration of the Bloch sphere</li>
                  <li><strong>State Tracking:</strong> Follow how quantum states evolve through circuits</li>
                </ul>
              </div>
            </div>
            
            <div className="concept-visual">
              <div className="visualizer-demo">
                <div style={{textAlign: 'center', color: 'var(--accent)', fontSize: '1.1rem', marginBottom: '10px'}}>
                  Interactive Controls
                </div>
                <div style={{fontSize: '0.9rem', opacity: 0.8, textAlign: 'center'}}>
                  • Drag to rotate • Scroll to zoom
                </div>
                <div style={{fontSize: '0.8rem', marginTop: '10px', opacity: 0.7, textAlign: 'center'}}>
                  • Click for audio mode • Watch state evolution
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Circuit Input Section */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-code"></i>
            </div>
            <div>
              <h2 className="concept-title">Circuit Input & JSON Format</h2>
              <p className="concept-subtitle">How to define quantum circuits for the visualizer</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>JSON-Based Circuit Definition</h3>
              <p>Our visualizer uses a structured JSON format to define quantum circuits. This makes it easy to modify circuits and experiment with different quantum operations.</p>
              
              <h3>Circuit Structure</h3>
              <div className="math-formula">
                {"{"}
                  "num_qubits": 2,
                  "gates": [
                    {"{"}"type": "H", "target": 0{"}"},
                    {"{"}"type": "X", "target": 1{"}"},
                    {"{"}"type": "CNOT", "control": 0, "target": 1{"}"}
                  ]
                {"}"}
              </div>
              
              <h3>Supported Gate Types</h3>
              <ul>
                <li><strong>Single-Qubit Gates:</strong> H (Hadamard), X (NOT), Y, Z, S, T</li>
                <li><strong>Two-Qubit Gates:</strong> CNOT (controlled-NOT), SWAP</li>
                <li><strong>Parameter Gates:</strong> RX, RY, RZ (rotation gates)</li>
                <li><strong>Measurement:</strong> Measure qubit states</li>
              </ul>
              
              <h3>Circuit Processing</h3>
              <ul>
                <li><strong>Step-by-Step Execution:</strong> Gates are applied in sequence</li>
                <li><strong>State Tracking:</strong> Each qubit's state is tracked throughout</li>
                <li><strong>Real-Time Updates:</strong> Bloch sphere updates after each gate</li>
                <li><strong>Error Handling:</strong> Invalid circuits are detected and reported</li>
              </ul>
              
              <div className="key-terms">
                <h4>Circuit Features:</h4>
                <ul>
                  <li><strong>Predefined Circuits:</strong> Built-in examples to learn from</li>
                  <li><strong>Custom Circuits:</strong> Create your own quantum circuits</li>
                  <li><strong>Validation:</strong> Automatic circuit validation and error checking</li>
                  <li><strong>Analysis:</strong> Complete quantum state analysis for each qubit</li>
                </ul>
              </div>
            </div>
            
            <div className="concept-visual">
              <div className="circuit-demo">
                <div style={{textAlign: 'center', color: 'var(--accent)', fontSize: '1rem', marginBottom: '10px'}}>
                  Circuit Input
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • JSON format
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Multiple gate types
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Real-time processing
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* State Analysis Section */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-chart-bar"></i>
            </div>
            <div>
              <h2 className="concept-title">Understanding State Analysis Results</h2>
              <p className="concept-subtitle">How to interpret the quantum state analysis output</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>State Analysis Components</h3>
              <p>Our visualizer provides comprehensive analysis of quantum states, showing detailed information about each qubit's state and the overall system.</p>
              
              <h3>Key Metrics Explained</h3>
              <ul>
                <li><strong>State Vector:</strong> Complex amplitudes showing the quantum state</li>
                <li><strong>Density Matrix:</strong> Complete quantum state representation</li>
                <li><strong>Bloch Coordinates:</strong> (x, y, z) position on the Bloch sphere</li>
                <li><strong>Purity:</strong> Measures how "pure" the quantum state is (1 = pure, 0 = mixed)</li>
                <li><strong>Trace:</strong> Sum of diagonal elements (should be 1 for valid states)</li>
              </ul>
              
              <h3>Reading the Output</h3>
              <div className="math-formula">
                State Vector: |ψ⟩ = α|0⟩ + β|1⟩
                Bloch Coordinates: (x, y, z) = (⟨X⟩, ⟨Y⟩, ⟨Z⟩)
                Purity: Tr(ρ²) = |α|⁴ + |β|⁴ + 2|α|²|β|²
              </div>
              
              <h3>What Each Metric Tells You</h3>
              <ul>
                <li><strong>State Vector:</strong> Shows the superposition coefficients</li>
                <li><strong>Bloch Coordinates:</strong> Visual position on the 3D sphere</li>
                <li><strong>Purity:</strong> Indicates if the state is pure or mixed</li>
                <li><strong>Trace:</strong> Validates that the state is properly normalized</li>
              </ul>
              
              <div className="key-terms">
                <h4>Analysis Features:</h4>
                <ul>
                  <li><strong>Real-Time Calculation:</strong> Metrics update instantly with circuit changes</li>
                  <li><strong>Multi-Qubit Support:</strong> Analyze each qubit individually</li>
                  <li><strong>Visual Correlation:</strong> See how metrics relate to Bloch sphere position</li>
                  <li><strong>Error Detection:</strong> Identify invalid or problematic quantum states</li>
                </ul>
              </div>
            </div>
            
            <div className="concept-visual">
              <div className="analysis-demo">
                <div style={{textAlign: 'center', color: 'var(--accent)', fontSize: '1rem', marginBottom: '10px'}}>
                  State Analysis
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • State Vector
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Bloch Coordinates
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Purity & Trace
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Circuit Analysis Section */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <div>
              <h2 className="concept-title">Circuit Analysis & State Tracking</h2>
              <p className="concept-subtitle">How our visualizer analyzes quantum circuits and tracks state evolution</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>Circuit Processing Algorithm</h3>
              <p>Our visualizer processes quantum circuits step-by-step, applying each gate operation and tracking the resulting quantum state changes.</p>
              
              <h3>State Evolution Tracking</h3>
              <ul>
                <li><strong>Initial State:</strong> All qubits start in |0⟩ state</li>
                <li><strong>Gate Application:</strong> Each gate transforms the quantum state</li>
                <li><strong>State Vector Update:</strong> Complex amplitudes are recalculated</li>
                <li><strong>Bloch Sphere Mapping:</strong> Updated state is mapped to sphere coordinates</li>
              </ul>
              
              <h3>Analysis Metrics</h3>
              <div className="math-formula">
                Purity = Tr(ρ²) | Trace = Tr(ρ) | State Vector = |ψ⟩
              </div>
              
              <ul>
                <li><strong>Density Matrix:</strong> Complete quantum state representation</li>
                <li><strong>Purity:</strong> Measures how "pure" the quantum state is</li>
                <li><strong>Trace:</strong> Sum of diagonal elements (should be 1)</li>
                <li><strong>Bloch Coordinates:</strong> (x, y, z) position on sphere</li>
              </ul>
              
              <div className="key-terms">
                <h4>Visualization Features:</h4>
                <ul>
                  <li><strong>Real-Time Updates:</strong> See state changes as you modify circuits</li>
                  <li><strong>Multi-Qubit Support:</strong> Analyze circuits with multiple qubits</li>
                  <li><strong>State History:</strong> Track how states evolve through the circuit</li>
                  <li><strong>Interactive Controls:</strong> Zoom, rotate, and explore the Bloch sphere</li>
                </ul>
              </div>
            </div>
            
            <div className="concept-visual">
              <div className="analysis-demo">
                <div style={{textAlign: 'center', color: 'var(--accent)', fontSize: '1rem', marginBottom: '10px'}}>
                  Circuit Analysis
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • State Vector Calculation
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Density Matrix Analysis
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Bloch Sphere Mapping
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audio Reactivity Section */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-microphone"></i>
            </div>
            <div>
              <h2 className="concept-title">Audio-Reactive Quantum States</h2>
              <p className="concept-subtitle">How your voice affects quantum state visualization</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>Audio-Reactive Features</h3>
              <p>Our visualizer includes unique audio-reactive capabilities that allow your voice to influence the quantum state visualization in real-time.</p>
              
              <h3>How Audio Reactivity Works</h3>
              <ul>
                <li><strong>Microphone Input:</strong> Captures your voice through the browser's microphone</li>
                <li><strong>Audio Analysis:</strong> Processes audio using Fast Fourier Transform (FFT)</li>
                <li><strong>Real-Time Processing:</strong> Analyzes frequency content and amplitude</li>
                <li><strong>Quantum State Modulation:</strong> Your voice affects the quantum state position</li>
              </ul>
              
              <h3>Audio Effects on Visualization</h3>
              <ul>
                <li><strong>Position Changes:</strong> Voice amplitude affects state position on Bloch sphere</li>
                <li><strong>Color Intensity:</strong> Frequency content influences visual brightness</li>
                <li><strong>Motion Patterns:</strong> Speech patterns create dynamic state evolution</li>
                <li><strong>Vector Scaling:</strong> Audio affects the state vector's visual properties</li>
              </ul>
              
              <h3>Enabling Audio Mode</h3>
              <ol>
                <li><strong>Click and Hold:</strong> Click on the Bloch sphere to enable audio mode</li>
                <li><strong>Microphone Permission:</strong> Allow browser access to your microphone</li>
                <li><strong>Speak or Make Sounds:</strong> Your voice will affect the quantum state</li>
                <li><strong>Watch the Changes:</strong> Observe how your voice influences the visualization</li>
              </ol>
              
              <div className="key-terms">
                <h4>Audio Features:</h4>
                <ul>
                  <li><strong>Real-Time Processing:</strong> Instant audio-to-quantum state mapping</li>
                  <li><strong>Frequency Analysis:</strong> FFT-based audio spectrum analysis</li>
                  <li><strong>Amplitude Detection:</strong> RMS-based volume measurement</li>
                  <li><strong>Visual Feedback:</strong> Immediate visual response to audio input</li>
                </ul>
              </div>
            </div>
            
            <div className="concept-visual">
              <div className="audio-demo">
                <div style={{textAlign: 'center', color: 'var(--accent)', fontSize: '1rem', marginBottom: '10px'}}>
                  Audio Reactive
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Voice input
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Real-time effects
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Interactive visualization
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Bloch Sphere Demo Section */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-cube"></i>
            </div>
            <div>
              <h2 className="concept-title">Interactive Bloch Sphere Demo</h2>
              <p className="concept-subtitle">Explore quantum states with our interactive 3D Bloch sphere</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>Hands-On Quantum State Exploration</h3>
              <p>Use the interactive Bloch sphere below to explore different quantum states. Adjust the θ (theta) and φ (phi) angles to see how they affect the quantum state representation.</p>
              
              <h3>How to Use the Demo</h3>
              <ul>
                <li><strong>Adjust Angles:</strong> Use the sliders to change θ (polar angle) and φ (azimuthal angle)</li>
                <li><strong>Preset States:</strong> Click the preset buttons to explore common quantum states</li>
                <li><strong>Mouse Control:</strong> Move your mouse to rotate the view around the sphere</li>
                <li><strong>State Display:</strong> Watch the quantum state formula update in real-time</li>
              </ul>
              
              <h3>Key Quantum States to Explore</h3>
              <ul>
                <li><strong>|0⟩ State:</strong> North pole of the sphere (θ = 0°)</li>
                <li><strong>|1⟩ State:</strong> South pole of the sphere (θ = 180°)</li>
                <li><strong>|+⟩ State:</strong> Equator at φ = 0° (θ = 90°, φ = 0°)</li>
                <li><strong>|-⟩ State:</strong> Equator at φ = 180° (θ = 90°, φ = 180°)</li>
                <li><strong>|+i⟩ State:</strong> Equator at φ = 90° (θ = 90°, φ = 90°)</li>
                <li><strong>|-i⟩ State:</strong> Equator at φ = 270° (θ = 90°, φ = 270°)</li>
              </ul>
              
              <div className="key-terms">
                <h4>Demo Features:</h4>
                <ul>
                  <li><strong>3D Visualization:</strong> Interactive 3D Bloch sphere with coordinate axes</li>
                  <li><strong>Real-Time Updates:</strong> State vector and formula update instantly</li>
                  <li><strong>Color Coding:</strong> Vector color changes based on position</li>
                  <li><strong>Educational Labels:</strong> Clear labeling of key quantum states</li>
                </ul>
              </div>
            </div>
            
            
          </div>
        </div>

        {/* Tips & Best Practices Section */}
        <div className="concept-section">
          <div className="concept-header">
            <div className="concept-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <div>
              <h2 className="concept-title">Tips & Best Practices</h2>
              <p className="concept-subtitle">Get the most out of your quantum state visualization experience</p>
            </div>
          </div>
          
          <div className="concept-content">
            <div className="concept-text">
              <h3>Optimizing Your Experience</h3>
              <p>Follow these tips to enhance your quantum state visualization and learning experience.</p>
              
              <h3>Visualization Tips</h3>
              <ul>
                <li><strong>Start Simple:</strong> Begin with basic single-qubit circuits to understand the basics</li>
                <li><strong>Use Predefined Circuits:</strong> Explore built-in examples to learn different patterns</li>
                <li><strong>Observe State Evolution:</strong> Watch how each gate affects the quantum state</li>
                <li><strong>Experiment with Audio:</strong> Try different sounds and speech patterns</li>
                <li><strong>Take Notes:</strong> Document interesting state transformations you observe</li>
              </ul>
              
              <h3>Circuit Design Best Practices</h3>
              <ul>
                <li><strong>Validate Your JSON:</strong> Ensure proper syntax and structure</li>
                <li><strong>Test Incrementally:</strong> Add gates one at a time to see their effects</li>
                <li><strong>Use Meaningful Names:</strong> Comment your circuits for better understanding</li>
                <li><strong>Check Results:</strong> Verify that purity and trace values are correct</li>
                <li><strong>Experiment Freely:</strong> Don't be afraid to try unusual gate combinations</li>
              </ul>
              
              <h3>Learning Strategies</h3>
              <ul>
                <li><strong>Compare States:</strong> Observe how different gates create different states</li>
                <li><strong>Predict Outcomes:</strong> Try to predict where the state will move before applying gates</li>
                <li><strong>Use Multiple Views:</strong> Rotate and zoom to see states from different angles</li>
                <li><strong>Focus on Patterns:</strong> Notice how similar gates affect states similarly</li>
                <li><strong>Practice Regularly:</strong> Regular use builds intuition for quantum behavior</li>
              </ul>
              
              <div className="key-terms">
                <h4>Pro Tips:</h4>
                <ul>
                  <li><strong>Browser Compatibility:</strong> Use modern browsers for best performance</li>
                  <li><strong>Audio Quality:</strong> Clear audio input provides better reactive effects</li>
                  <li><strong>Performance:</strong> Complex circuits may take longer to process</li>
                  <li><strong>Learning Curve:</strong> Start with basics and gradually explore advanced features</li>
                </ul>
              </div>
            </div>
            
            <div className="concept-visual">
              <div className="tips-demo">
                <div style={{textAlign: 'center', color: 'var(--accent)', fontSize: '1rem', marginBottom: '10px'}}>
                  Best Practices
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Start simple
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Experiment freely
                </div>
                <div style={{fontSize: '0.8rem', opacity: 0.8, textAlign: 'center'}}>
                  • Learn by doing
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
