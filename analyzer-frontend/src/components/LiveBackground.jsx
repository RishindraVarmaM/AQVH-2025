import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ paused, reduceMotion }) {
  const pointsRef = useRef();
  const { positions, colors } = useMemo(() => {
    const num = reduceMotion ? 600 : 1500;
    const positions = new Float32Array(num * 3);
    const colors = new Float32Array(num * 3);
    const color = new THREE.Color();
    for (let i = 0; i < num; i++) {
      const r = 18;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = r * Math.cbrt(Math.random());
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      color.setHSL(0.58 + Math.random() * 0.1, 0.7, 0.6);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return { positions, colors };
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      if (paused) return;
      const t = clock.getElapsedTime();
      pointsRef.current.rotation.y = t * 0.02;
      pointsRef.current.rotation.x = Math.sin(t * 0.1) * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.8} depthWrite={false} />
    </points>
  );
}

const LiveBackground = () => {
  const [reduceMotion, setReduceMotion] = React.useState(false);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    const appRoot = document.getElementById('root').firstElementChild;
    const updateFlags = () => {
      if (!appRoot) return;
      setReduceMotion(appRoot.classList.contains('reduce-motion') || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      setPaused(appRoot.classList.contains('pause-visuals'));
    };
    updateFlags();
    const observer = new MutationObserver(updateFlags);
    if (appRoot && appRoot.parentElement) {
      observer.observe(appRoot, { attributes: true, attributeFilter: ['class'] });
    }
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
  return (
    <div className="live-bg" aria-hidden>
      <Canvas camera={{ position: [0, 0, 22], fov: 60 }}>
        <color attach="background" args={[0, 0, 0, 0]} />
        <fog attach="fog" args={[new THREE.Color(0x000000), 15, 45]} />
        <Particles paused={paused} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
};

export default LiveBackground;
