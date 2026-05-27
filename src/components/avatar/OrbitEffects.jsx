import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function OrbitEffects() {
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    
    // Smooth independent rotations for high-tech HUD feel
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = elapsed * 0.15;
      ring1Ref.current.rotation.x = Math.sin(elapsed * 0.08) * 0.2 + (Math.PI / 2);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -elapsed * 0.22;
      ring2Ref.current.rotation.z = Math.cos(elapsed * 0.05) * 0.15 + (Math.PI / 4);
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = elapsed * 0.25;
      ring3Ref.current.rotation.y = Math.sin(elapsed * 0.1) * 0.1;
    }
  });

  return (
    <group>
      {/* 1. Cyan Inner Ring */}
      <mesh ref={ring1Ref}>
        <ringGeometry args={[1.7, 1.72, 64]} />
        <meshBasicMaterial 
          color="#06b6d4" 
          side={2} 
          transparent 
          opacity={0.35} 
          wireframe 
        />
      </mesh>

      {/* 2. Neon Purple Medium Tilted Ring */}
      <mesh ref={ring2Ref}>
        <ringGeometry args={[1.4, 1.415, 64]} />
        <meshBasicMaterial 
          color="#a855f7" 
          side={2} 
          transparent 
          opacity={0.25} 
          wireframe 
        />
      </mesh>

      {/* 3. Pink Outer Ring */}
      <mesh ref={ring3Ref}>
        <ringGeometry args={[2.0, 2.012, 64]} />
        <meshBasicMaterial 
          color="#ec4899" 
          side={2} 
          transparent 
          opacity={0.15} 
          wireframe 
        />
      </mesh>
    </group>
  );
}
