import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ count = 150, activeFrequency = 0 }) {
  const pointsRef = useRef(null);

  // Generate random stable particle coordinates inside a spherical bounding space
  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = Math.random() * 3.5 + 1.2; // Keep outside model bounding sphere

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      spd[i] = Math.random() * 0.4 + 0.15;
    }
    return [pos, spd];
  }, [count]);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;
    
    const positionsAttr = points.geometry.attributes.position;
    const elapsed = state.clock.getElapsedTime();
    const voiceFactor = activeFrequency / 255.0; // Scaled audio amplitude

    // Drift particles vertically upwards (simulating cyber-dust)
    for (let i = 0; i < count; i++) {
      const yIndex = i * 3 + 1;
      // Speed up drift when speaking is active!
      positionsAttr.array[yIndex] += (speeds[i] + voiceFactor * 1.5) * 0.008;
      
      // Recycle particle at bounds
      if (positionsAttr.array[yIndex] > 3.5) {
        positionsAttr.array[yIndex] = -3.5;
      }
    }
    positionsAttr.needsUpdate = true;

    // Slowly rotate points cloud
    points.rotation.y = elapsed * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#06b6d4"
        size={0.03}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
