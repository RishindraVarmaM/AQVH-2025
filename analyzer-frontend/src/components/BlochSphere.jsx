import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Trail, Text } from "@react-three/drei";

function Sphere() {
  return (
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <meshPhysicalMaterial
        color="#1ce1ff"
        transmission={0.3}
        roughness={0.2}
        thickness={0.3}
        clearcoat={0.8}
        clearcoatRoughness={0.2}
        opacity={0.6}
        transparent={true}
      />
    </mesh>
  );
}

function QuantumState({ getAudioLevel, quantumState }) {
  const ref = useRef();
  const materialRef = useRef();
  const vectorRef = useRef();
  
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const audio = getAudioLevel ? getAudioLevel() : 0;
    const pulse = 0.8 + Math.sin(t * 3) * 0.2 + audio * 0.6;
    
    if (ref.current) {
      // Use quantum state if provided, otherwise use default animation
      if (quantumState) {
        const r = 0.9;
        ref.current.position.x = r * quantumState.x;
        ref.current.position.y = r * quantumState.y;
        ref.current.position.z = r * quantumState.z;
        
        // Add audio-reactive motion to the quantum state
        if (audio > 0.1) {
          const audioOffset = audio * 0.1;
          ref.current.position.x += Math.sin(t * 5) * audioOffset;
          ref.current.position.y += Math.cos(t * 4) * audioOffset;
          ref.current.position.z += Math.sin(t * 3) * audioOffset;
        }
      } else {
        const r = 0.85 + audio * 0.25;
        ref.current.position.x = r * Math.sin(t * 0.8) * Math.cos(t * 0.6);
        ref.current.position.y = r * Math.sin(t * 0.7) * Math.sin(t * 0.4);
        ref.current.position.z = r * Math.cos(t * 0.9);
      }
    }
    
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = pulse;
      // Audio-reactive color intensity
      if (audio > 0.1) {
        materialRef.current.color.setHex(0x1ce1ff);
        materialRef.current.emissive.setHex(0x1ce1ff);
      }
    }
    
    // Update state vector
    if (vectorRef.current && quantumState) {
      const r = 0.9;
      vectorRef.current.position.x = r * quantumState.x * 0.5;
      vectorRef.current.position.y = r * quantumState.y * 0.5;
      vectorRef.current.position.z = r * quantumState.z * 0.5;
      
      // Audio-reactive vector length
      if (audio > 0.1) {
        const scale = 1 + audio * 0.3;
        vectorRef.current.scale.set(scale, scale, scale);
      } else {
        vectorRef.current.scale.set(1, 1, 1);
      }
    }
  });
  
  return (
    <group>
      {/* State vector (light blue line from center to state) */}
      {quantumState && (
        <mesh ref={vectorRef}>
          <cylinderGeometry args={[0.02, 0.02, 0.9]} />
          <meshStandardMaterial color="#1ce1ff" />
        </mesh>
      )}
      
      {/* Quantum state point */}
      <Trail width={2} color="#1ce1ff" length={30} decay={0.9} attenuation={(t) => t}>
        <mesh ref={ref}>
          <sphereGeometry args={[0.08, 32, 32]} />
          <meshStandardMaterial ref={materialRef} color="#1ce1ff" emissive="#1ce1ff" emissiveIntensity={0.8} />
        </mesh>
      </Trail>
    </group>
  );
}

function CoordinateAxes() {
  return (
    <group>
      {/* X-axis (red) */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 2.5]} />
        <meshStandardMaterial color="#ff4444" />
      </mesh>
      <mesh position={[1.3, 0, 0]}>
        <coneGeometry args={[0.05, 0.1]} />
        <meshStandardMaterial color="#ff4444" />
      </mesh>
      <Text position={[1.4, 0, 0]} fontSize={0.15} color="#ff4444">
        X
      </Text>
      
      {/* Y-axis (green) */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 2.5]} />
        <meshStandardMaterial color="#44ff44" />
      </mesh>
      <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.05, 0.1]} />
        <meshStandardMaterial color="#44ff44" />
      </mesh>
      <Text position={[0, 1.4, 0]} fontSize={0.15} color="#44ff44">
        Y
      </Text>
      
      {/* Z-axis (blue) */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 2.5]} />
        <meshStandardMaterial color="#4444ff" />
      </mesh>
      <mesh position={[0, 0, 1.3]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.05, 0.1]} />
        <meshStandardMaterial color="#4444ff" />
      </mesh>
      <Text position={[0, 0, 1.4]} fontSize={0.15} color="#4444ff">
        Z
      </Text>
    </group>
  );
}

const BlochSphere = ({ quantumState }) => {
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const [audioReady, setAudioReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const appRoot = document.getElementById('root').firstElementChild;
    const updateFlags = () => {
      if (!appRoot) return;
      setReduceMotion(appRoot.classList.contains('reduce-motion') || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      setPaused(appRoot.classList.contains('pause-visuals'));
    };
    updateFlags();
    const observer = new MutationObserver(updateFlags);
    if (appRoot) observer.observe(appRoot, { attributes: true, attributeFilter: ['class'] });
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    mq.addEventListener?.('change', updateFlags);
    const handleVisibility = () => {
      setPaused(document.hidden || appRoot.classList.contains('pause-visuals'));
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      observer.disconnect();
      mq.removeEventListener?.('change', updateFlags);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const getAudioLevel = () => {
    if (!analyserRef.current || !dataArrayRef.current) return 0;
    const analyser = analyserRef.current;
    const dataArray = dataArrayRef.current;
    analyser.getByteFrequencyData(dataArray);
    
    // Calculate RMS (Root Mean Square) for better audio level detection
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i] * dataArray[i];
    }
    const rms = Math.sqrt(sum / dataArray.length);
    const normalized = rms / 255; // 0..1
    
    // Apply threshold and smoothing
    return normalized > 0.05 ? normalized : 0;
  };

  const enableAudio = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      source.connect(analyser);
      analyserRef.current = analyser;
      dataArrayRef.current = dataArray;
      setAudioReady(true);
      console.log("Audio reactive mode enabled!");
    } catch (e) {
      console.error("Failed to enable audio:", e);
      setAudioReady(false);
    }
  };

           return (
      <div className="w-full h-full rounded-2xl shadow-lg border border-white/10 flex items-center justify-center" onClick={enableAudio} title={audioReady ? "Audio reactive enabled" : "Click to enable audio reactive motion"}>
        <Canvas camera={{ position: [2.2, 2.2, 2.2], fov: 50 }} frameloop={paused ? 'demand' : 'always'}>
                  <ambientLight intensity={0.8} />
          <pointLight position={[5, 5, 5]} intensity={1.2} />
          <pointLight position={[-5, -5, -5]} intensity={0.8} />
                  <CoordinateAxes />
         <Sphere />
         {paused ? null : (
           <QuantumState 
             getAudioLevel={reduceMotion ? undefined : (audioReady ? getAudioLevel : undefined)} 
             quantumState={quantumState}
           />
         )}
         <OrbitControls 
           enablePan={false} 
           enableDamping 
           dampingFactor={0.1}
           minDistance={0.5}
           maxDistance={10}
           enableZoom={true}
           zoomSpeed={1.2}
         />
       </Canvas>
     </div>
  );
};

export default BlochSphere;
