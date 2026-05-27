import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

import OrbitEffects from './OrbitEffects';
import ParticleField from './ParticleField';

// Standard public rigged Ready Player Me placeholder avatar GLB 
// Features full ARKit facial blendshapes (eyeBlink, jawOpen, mouthOpen, etc.)
const rpmAvatarUrl = 'https://models.readyplayer.me/648a86a60d6ee942c7e0c4b2.glb';

function RPMAvatar({ isPlaying, activeFrequency }) {
  const { scene } = useGLTF(rpmAvatarUrl);
  const modelGroupRef = useRef(null);
  const neckRef = useRef(null);
  const headRef = useRef(null);
  const headMeshRef = useRef(null);

  // 1. Traverse and override standard materials with high-end holograms (Safely tagging outlines to prevent HMR recursion)
  useEffect(() => {
    neckRef.current = scene.getObjectByName('Neck');
    headRef.current = scene.getObjectByName('Head');

    scene.traverse((child) => {
      if (child.isMesh && child.name !== 'hologram_outline') {
        // Hologram Cyan grid wireframe
        child.material = new THREE.MeshBasicMaterial({
          color: new THREE.Color(0x06b6d4),
          wireframe: true,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide
        });

        // Double-layered backshell outline glow - Only add if not already present
        if (!child.getObjectByName('hologram_outline')) {
          const outlineGeo = child.geometry.clone();
          const outlineMat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(0xa855f7), // Neon purple outlines
            wireframe: false,
            transparent: true,
            opacity: 0.04,
            blending: THREE.AdditiveBlending,
            side: THREE.BackSide
          });
          const outlineMesh = new THREE.Mesh(outlineGeo, outlineMat);
          outlineMesh.name = 'hologram_outline';
          child.add(outlineMesh);
        }

        // Fetch reference to the primary head mesh for morph target manipulation
        if (child.name.includes('Head') || child.name.includes('Avatar')) {
          headMeshRef.current = child;
        }
      }
    });
  }, [scene]);

  // 2. Animate morph targets, floating idle, and skeletal bones in R3F frame loop
  let blinkTimer = 0;
  let nextBlinkTime = Math.random() * 4 + 2;

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();

    // Floating Idle
    if (modelGroupRef.current) {
      modelGroupRef.current.position.y = Math.sin(elapsed * 1.3) * 0.08 - 1.25; // Center avatar model height
    }

    // Skeletal head tracking (smooth Lerp neck & head towards pointer)
    const { x, y } = state.pointer; // Pointer ranges normalized between -1 and 1
    if (neckRef.current) {
      neckRef.current.rotation.y = THREE.MathUtils.lerp(neckRef.current.rotation.y, x * 0.32, 0.06);
      neckRef.current.rotation.x = THREE.MathUtils.lerp(neckRef.current.rotation.x, -y * 0.22, 0.06);
    }
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, x * 0.1, 0.06);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -y * 0.08, 0.06);
    }

    // Fetch facial morph arrays
    const mesh = headMeshRef.current;
    if (!mesh || !mesh.morphTargetDictionary || !mesh.morphTargetInfluences) return;

    const leftBlinkIdx = mesh.morphTargetDictionary['eyeBlinkLeft'];
    const rightBlinkIdx = mesh.morphTargetDictionary['eyeBlinkRight'];
    const jawOpenIdx = mesh.morphTargetDictionary['jawOpen'] || mesh.morphTargetDictionary['mouthOpen'];

    // --- BLINK LOGIC ---
    if (leftBlinkIdx !== undefined && rightBlinkIdx !== undefined) {
      blinkTimer += delta;
      if (blinkTimer > nextBlinkTime) {
        const cycle = (blinkTimer - nextBlinkTime) / 0.16; // 160ms blink duration
        if (cycle <= 1.0) {
          const blinkVal = Math.sin(cycle * Math.PI);
          mesh.morphTargetInfluences[leftBlinkIdx] = blinkVal;
          mesh.morphTargetInfluences[rightBlinkIdx] = blinkVal;
        } else {
          mesh.morphTargetInfluences[leftBlinkIdx] = 0;
          mesh.morphTargetInfluences[rightBlinkIdx] = 0;
          blinkTimer = 0;
          nextBlinkTime = Math.random() * 4 + 3.5; // Next blink in 3.5-7.5s
        }
      }
    }

    // --- SPEAK REAL-TIME LIP-SYNC ---
    if (jawOpenIdx !== undefined) {
      if (isPlaying) {
        // Translate audio energy directly to jaw opening amplitude
        const voiceVol = activeFrequency / 255.0;
        mesh.morphTargetInfluences[jawOpenIdx] = THREE.MathUtils.lerp(
          mesh.morphTargetInfluences[jawOpenIdx],
          voiceVol * 1.15 + Math.sin(elapsed * 40) * 0.12, // Chatter movement
          0.25
        );
      } else {
        // Fade jaw shut
        mesh.morphTargetInfluences[jawOpenIdx] = THREE.MathUtils.lerp(
          mesh.morphTargetInfluences[jawOpenIdx],
          0,
          0.16
        );
      }
    }
  });

  return (
    <group ref={modelGroupRef} scale={1.2}>
      <primitive object={scene} />
    </group>
  );
}

// Fallback Loading HUD mesh
function LoadingFallback() {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.8;
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[0.6, 16, 16]} />
      <meshBasicMaterial 
        color="#06b6d4" 
        wireframe 
        transparent 
        opacity={0.3} 
        blending={THREE.AdditiveBlending} 
      />
    </mesh>
  );
}

export default function AvatarScene({ isPlaying, activeFrequency }) {
  return (
    <div className="w-full h-full relative flex items-center justify-center min-h-[350px] select-none">
      
      {/* 3D R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
      >
        {/* Subtle, ambient holographic styling lights */}
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.4} color="#06b6d4" />
        <pointLight position={[-10, -10, -10]} intensity={0.2} color="#a855f7" />

        {/* Orbit Rings Effects */}
        <OrbitEffects />

        {/* Dynamic audio-reactive cyber particle dust */}
        <ParticleField count={120} activeFrequency={activeFrequency} />

        {/* Rigged Avatar Model */}
        <Suspense fallback={<LoadingFallback />}>
          <RPMAvatar isPlaying={isPlaying} activeFrequency={activeFrequency} />
        </Suspense>

        {/* Prevent user from accidentally panning avatar scene, keeping locks strict */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          minPolarAngle={Math.PI / 2.2} 
          maxPolarAngle={Math.PI / 1.8} 
        />
      </Canvas>
    </div>
  );
}

// Pre-load avatar mesh coordinates to prevent dynamic lag spikes
useGLTF.preload(rpmAvatarUrl);
