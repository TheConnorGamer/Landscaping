import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const trunkColor = useMemo(() => new THREE.Color('#5c4033'), []);
  const leafColor = useMemo(() => new THREE.Color('#3a6b3a'), []);
  const leafColor2 = useMemo(() => new THREE.Color('#4a7c59'), []);

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.25, 2, 8]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.5, 0]} castShadow>
        <coneGeometry args={[0.8, 1.8, 8]} />
        <meshStandardMaterial color={leafColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, 3.3, 0]} castShadow>
        <coneGeometry args={[0.65, 1.5, 8]} />
        <meshStandardMaterial color={leafColor2} roughness={0.7} />
      </mesh>
      <mesh position={[0, 4.0, 0]} castShadow>
        <coneGeometry args={[0.45, 1.2, 8]} />
        <meshStandardMaterial color={leafColor} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Bush({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const color = useMemo(() => new THREE.Color('#4a7c59'), []);

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.4, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[0.3, 0.25, 0.2]}>
        <sphereGeometry args={[0.3, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[-0.25, 0.2, -0.15]}>
        <sphereGeometry args={[0.35, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    </group>
  );
}

function Flower({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 0.4, 6]} />
        <meshStandardMaterial color="#2d5a1e" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.08, 6, 6]} />
        <meshStandardMaterial color="#e8a0bf" roughness={0.5} emissive="#e8a0bf" emissiveIntensity={0.1} />
      </mesh>
    </group>
  );
}

function WaterFeature({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.8, 32]} />
        <meshStandardMaterial color="#4a90d9" roughness={0.2} metalness={0.3} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.8, 0.85, 32]} />
        <meshStandardMaterial color="#6b6b6b" roughness={0.6} />
      </mesh>
    </group>
  );
}

function StonePath() {
  const stones = useMemo(() => {
    const result: Array<{ pos: [number, number, number]; rot: number; w: number }> = [];
    for (let i = 0; i < 8; i++) {
      result.push({
        pos: [-3 + i * 0.85, 0.02, -1.5 + Math.sin(i * 0.3) * 0.5],
        rot: Math.random() * 0.3 - 0.15,
        w: 0.3 + Math.random() * 0.15,
      });
    }
    return result;
  }, []);

  return (
    <group>
      {stones.map((stone, i) => (
        <mesh key={i} position={stone.pos} rotation={[0, stone.rot, 0]}>
          <boxGeometry args={[stone.w, 0.05, 0.4]} />
          <meshStandardMaterial color="#a0a0a0" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function PollenParticles() {
  const count = 60;
  const meshRef = useRef<THREE.Points>(null!);
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = Math.random() * 5 + 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      const pos = meshRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        pos[i * 3 + 1] += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.002;
        if (pos[i * 3 + 1] > 5.5) pos[i * 3 + 1] = 0.5;
        if (pos[i * 3 + 1] < 0) pos[i * 3 + 1] = 5;
      }
      meshRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#f5e6a3"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GardenSceneContent() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#4a7c3f" roughness={0.9} />
      </mesh>

      <Tree position={[-3.5, 0, 1.5]} scale={1.2} />
      <Tree position={[-4, 0, -1.5]} scale={0.9} />
      <Tree position={[3.8, 0, 1.8]} scale={1.1} />
      <Tree position={[4.2, 0, -1.2]} scale={0.95} />
      <Tree position={[0, 0, 2.5]} scale={0.8} />

      <Bush position={[-2, 0, -2]} scale={0.8} />
      <Bush position={[2.5, 0, 2]} scale={0.9} />
      <Bush position={[-2.8, 0, 2.2]} scale={0.7} />
      <Bush position={[3, 0, -2]} scale={0.75} />

      <Flower position={[-1.5, 0, 1.8]} />
      <Flower position={[1.8, 0, 2.2]} />
      <Flower position={[-3, 0, -1.8]} />
      <Flower position={[2.2, 0, -1.5]} />
      <Flower position={[0.5, 0, -2.2]} />
      <Flower position={[-0.8, 0, 2.5]} />

      <StonePath />

      <WaterFeature position={[0, 0, -2.8]} />

      <PollenParticles />
    </group>
  );
}

export default function GardenScene() {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        shadows
        camera={{ position: [6, 5, 4], fov: 50, near: 0.1, far: 50 }}
        dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} color="#f5f0e8" />
        <directionalLight
          position={[5, 8, 3]}
          intensity={0.7}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          color="#ffffff"
        />
        <hemisphereLight
          args={['#87ceeb', '#4a7c3f', 0.4]}
        />
        <GardenSceneContent />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          maxPolarAngle={Math.PI / 2.5}
          minPolarAngle={Math.PI / 4}
        />
        <fog attach="fog" args={['#f5f0e8', 8, 20]} />
      </Canvas>
    </div>
  );
}
