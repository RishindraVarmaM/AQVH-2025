import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import './BlockSphereDemoPage.css';

const BlochSphereDemoPage = () => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const sphereRef = useRef(null);
  const arrowHelperRef = useRef(null);
  
  const [theta, setTheta] = useState(90);
  const [phi, setPhi] = useState(0);
  const [quantumState, setQuantumState] = useState('|+⟩');

  useEffect(() => {
    init();
    return () => cleanup();
  }, []);

  useEffect(() => {
    if (arrowHelperRef.current) {
      updateQubitVector();
      updateQuantumState();
    }
  }, [theta, phi]);

  const init = () => {
    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(3, 3, 3);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    
    // Check if mountRef.current exists before appending
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement);
      // Ensure the canvas is properly positioned
      renderer.domElement.style.position = 'absolute';
      renderer.domElement.style.top = '0';
      renderer.domElement.style.left = '0';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
    }

    // Create components
    createBlochSphere();
    createCoordinateSystem();
    createQubitVector();
    addLighting();
    addOrbitControls();

    // Animation loop
    animate();
    
    console.log('Three.js scene initialized successfully');
  };

  const createBlochSphere = () => {
    const scene = sceneRef.current;
    
    // Transparent sphere
    const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: 0x4169E1,
      transparent: true,
      opacity: 0.1,
      side: THREE.DoubleSide
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphereRef.current = sphere;
    scene.add(sphere);

    // Sphere wireframe
    const wireframeGeometry = new THREE.SphereGeometry(1, 16, 16);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    scene.add(wireframe);

    // Equator circle
    const equatorGeometry = new THREE.RingGeometry(0.99, 1.01, 64);
    const equatorMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    });
    const equator = new THREE.Mesh(equatorGeometry, equatorMaterial);
    equator.rotation.x = Math.PI / 2;
    scene.add(equator);
  };

  const createCoordinateSystem = () => {
    const scene = sceneRef.current;
    const axisLength = 1.5;

    // X-axis (red)
    const xGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-axisLength, 0, 0),
      new THREE.Vector3(axisLength, 0, 0)
    ]);
    const xMaterial = new THREE.LineBasicMaterial({ color: 0xff4444 });
    const xAxis = new THREE.Line(xGeometry, xMaterial);
    scene.add(xAxis);

    // Y-axis (green)
    const yGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -axisLength, 0),
      new THREE.Vector3(0, axisLength, 0)
    ]);
    const yMaterial = new THREE.LineBasicMaterial({ color: 0x44ff44 });
    const yAxis = new THREE.Line(yGeometry, yMaterial);
    scene.add(yAxis);

    // Z-axis (blue)
    const zGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, -axisLength),
      new THREE.Vector3(0, 0, axisLength)
    ]);
    const zMaterial = new THREE.LineBasicMaterial({ color: 0x4444ff });
    const zAxis = new THREE.Line(zGeometry, zMaterial);
    scene.add(zAxis);

    // Add axis labels
    addAxisLabels();
  };

  const addAxisLabels = () => {
    const scene = sceneRef.current;

    // |0⟩ and |1⟩ labels
    addTextLabel('|0⟩', new THREE.Vector3(0, 0, 1.3), 0x4444ff);
    addTextLabel('|1⟩', new THREE.Vector3(0, 0, -1.3), 0x4444ff);

    // X, Y labels
    addTextLabel('X', new THREE.Vector3(1.3, 0, 0), 0xff4444);
    addTextLabel('Y', new THREE.Vector3(0, 1.3, 0), 0x44ff44);
  };

  const addTextLabel = (text, position, color) => {
    const scene = sceneRef.current;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 64;
    canvas.height = 64;

    context.font = '24px Arial';
    context.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({ map: texture });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.position.copy(position);
    sprite.scale.set(0.3, 0.3, 0.3);
    scene.add(sprite);
  };

  const createQubitVector = () => {
    const scene = sceneRef.current;
    const direction = new THREE.Vector3(0, 0, 1);
    const origin = new THREE.Vector3(0, 0, 0);
    const length = 1;

    const arrowHelper = new THREE.ArrowHelper(direction, origin, length, 0xff00ff, 0.2, 0.1);
    arrowHelper.line.material.linewidth = 5;
    arrowHelperRef.current = arrowHelper;
    scene.add(arrowHelper);

    // Add glowing effect
    const glowGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xff00ff,
      transparent: true,
      opacity: 0.8
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    arrowHelper.add(glow);
  };

  const addLighting = () => {
    const scene = sceneRef.current;

    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x00d4ff, 0.5);
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);
  };

  const addOrbitControls = () => {
    let mouseX = 0, mouseY = 0;
    let isMouseDown = false;
    let lastMouseX = 0, lastMouseY = 0;
    const camera = cameraRef.current;

    const handleMouseDown = (event) => {
      isMouseDown = true;
      lastMouseX = event.clientX;
      lastMouseY = event.clientY;
    };

    const handleMouseMove = (event) => {
      if (!isMouseDown) return;
      
      const deltaX = event.clientX - lastMouseX;
      const deltaY = event.clientY - lastMouseY;
      
      // Update camera position based on drag
      const radius = 4;
      const currentAngleX = Math.atan2(camera.position.z, camera.position.x);
      const currentAngleY = Math.asin(camera.position.y / radius);
      
      const newAngleX = currentAngleX - deltaX * 0.01;
      const newAngleY = Math.max(-Math.PI/2, Math.min(Math.PI/2, currentAngleY - deltaY * 0.01));
      
      camera.position.x = Math.cos(newAngleX) * Math.cos(newAngleY) * radius;
      camera.position.y = Math.sin(newAngleY) * radius;
      camera.position.z = Math.sin(newAngleX) * Math.cos(newAngleY) * radius;
      camera.lookAt(0, 0, 0);
      
      lastMouseX = event.clientX;
      lastMouseY = event.clientY;
    };

    const handleMouseUp = () => {
      isMouseDown = false;
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    // Store the event listeners for cleanup
    sceneRef.current._mouseDownHandler = handleMouseDown;
    sceneRef.current._mouseMoveHandler = handleMouseMove;
    sceneRef.current._mouseUpHandler = handleMouseUp;
  };

  const updateQubitVector = () => {
    if (!arrowHelperRef.current) return;

    const thetaRad = theta * Math.PI / 180;
    const phiRad = phi * Math.PI / 180;

    // Convert spherical to Cartesian coordinates
    const x = Math.sin(thetaRad) * Math.cos(phiRad);
    const y = Math.sin(thetaRad) * Math.sin(phiRad);
    const z = Math.cos(thetaRad);

    const direction = new THREE.Vector3(x, y, z);
    arrowHelperRef.current.setDirection(direction);

    // Update arrow color based on position
    const hue = (phiRad / (2 * Math.PI) + thetaRad / Math.PI) % 1;
    arrowHelperRef.current.setColor(new THREE.Color().setHSL(hue, 1, 0.5));
  };

  const updateQuantumState = () => {
    let stateText = '';
    if (theta === 0) stateText = '|0⟩';
    else if (theta === 180) stateText = '|1⟩';
    else if (theta === 90 && phi === 0) stateText = '|+⟩ = (|0⟩ + |1⟩)/√2';
    else if (theta === 90 && phi === 180) stateText = '|-⟩ = (|0⟩ - |1⟩)/√2';
    else if (theta === 90 && phi === 90) stateText = '|+i⟩ = (|0⟩ + i|1⟩)/√2';
    else if (theta === 90 && phi === 270) stateText = '|-i⟩ = (|0⟩ - i|1⟩)/√2';
    else {
      const alpha = Math.cos(theta * Math.PI / 180 / 2);
      const beta = Math.sin(theta * Math.PI / 180 / 2);
      const alphaStr = alpha.toFixed(3);
      const betaStr = beta.toFixed(3);
      stateText = `|ψ⟩ = ${alphaStr}|0⟩ + ${betaStr}e^(i${phi.toFixed(1)}°)|1⟩`;
    }

    setQuantumState(stateText);
  };

  const animate = () => {
    if (!sceneRef.current || !cameraRef.current || !rendererRef.current) return;

    requestAnimationFrame(animate);

    // Add subtle rotation to the sphere
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.002;
    }

    rendererRef.current.render(sceneRef.current, cameraRef.current);
  };

  const cleanup = () => {
    if (mountRef.current && rendererRef.current && rendererRef.current.domElement) {
      try {
        mountRef.current.removeChild(rendererRef.current.domElement);
      } catch (error) {
        console.log('Cleanup error:', error);
      }
    }
    
    // Remove all event listeners
    if (sceneRef.current) {
      if (sceneRef.current._mouseDownHandler) {
        document.removeEventListener('mousedown', sceneRef.current._mouseDownHandler);
      }
      if (sceneRef.current._mouseMoveHandler) {
        document.removeEventListener('mousemove', sceneRef.current._mouseMoveHandler);
      }
      if (sceneRef.current._mouseUpHandler) {
        document.removeEventListener('mouseup', sceneRef.current._mouseUpHandler);
      }
    }

    // Dispose of Three.js resources
    if (rendererRef.current) {
      rendererRef.current.dispose();
    }
  };

  const setPreset = (newTheta, newPhi) => {
    setTheta(newTheta);
    setPhi(newPhi);
  };

  const handleResize = () => {
    if (cameraRef.current && rendererRef.current) {
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      
      // Ensure the canvas is properly positioned after resize
      if (rendererRef.current.domElement) {
        rendererRef.current.domElement.style.width = '100%';
        rendererRef.current.domElement.style.height = '100%';
      }
    }
  };

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="bloch-sphere-container">
      <div className="title">Quantum Bloch Sphere</div>
      
      <div className="controls">
        <div className="control-group">
          <label htmlFor="theta">θ (Theta) - Polar Angle:</label>
          <input
            type="range"
            id="theta"
            min="0"
            max="180"
            value={theta}
            step="1"
            onChange={(e) => setTheta(parseFloat(e.target.value))}
          />
          <div className="value-display">{theta.toFixed(1)}°</div>
        </div>
        
        <div className="control-group">
          <label htmlFor="phi">φ (Phi) - Azimuthal Angle:</label>
          <input
            type="range"
            id="phi"
            min="0"
            max="360"
            value={phi}
            step="1"
            onChange={(e) => setPhi(parseFloat(e.target.value))}
          />
          <div className="value-display">{phi.toFixed(1)}°</div>
        </div>
        
        <div className="preset-buttons">
          <button className="preset-btn" onClick={() => setPreset(0, 0)}>|0⟩</button>
          <button className="preset-btn" onClick={() => setPreset(180, 0)}>|1⟩</button>
          <button className="preset-btn" onClick={() => setPreset(90, 0)}>|+⟩</button>
          <button className="preset-btn" onClick={() => setPreset(90, 180)}>|-⟩</button>
          <button className="preset-btn" onClick={() => setPreset(90, 90)}>|+i⟩</button>
          <button className="preset-btn" onClick={() => setPreset(90, 270)}>|-i⟩</button>
        </div>
      </div>
      
      <div className="info">
        <h3>Qubit State</h3>
        <div className="quantum-state">{quantumState}</div>
        <div className="info-text">
          The Bloch sphere represents all possible states of a qubit. 
          The vector points to the current quantum state.
        </div>
        <div className="interaction-hint">
          💡 Click and drag to rotate the view
        </div>
      </div>
      
      <div ref={mountRef} className="three-container" />
    </div>
  );
};

export default BlochSphereDemoPage;
