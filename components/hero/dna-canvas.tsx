"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";

type ScrollState = {
  progress: number;
};

type DnaCanvasProps = {
  scrollStateRef: MutableRefObject<ScrollState>;
};

type HelixNode = {
  left: [number, number, number];
  right: [number, number, number];
};

function DNAHelix({ scrollStateRef }: DnaCanvasProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const helixNodes = useMemo<HelixNode[]>(() => {
    return Array.from({ length: 28 }, (_, index) => {
      const t = index * 0.45;
      const y = (index - 14) * 0.36;
      const radius = 1.05;
      return {
        left: [Math.cos(t) * radius, y, Math.sin(t) * radius],
        right: [Math.cos(t + Math.PI) * radius, y, Math.sin(t + Math.PI) * radius]
      };
    });
  }, []);

  const particlePositions = useMemo(() => {
    const points = new Float32Array(700 * 3);

    for (let i = 0; i < 700; i += 1) {
      const radius = 2.8 + Math.random() * 2.8;
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 7;
      points[i * 3] = Math.cos(angle) * radius;
      points[i * 3 + 1] = height;
      points[i * 3 + 2] = Math.sin(angle) * radius;
    }

    return points;
  }, []);

  useFrame((state) => {
    const group = groupRef.current;
    const particles = particlesRef.current;

    if (!group || !particles) {
      return;
    }

    const progress = scrollStateRef.current.progress;
    const elapsed = state.clock.getElapsedTime();

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, elapsed * 0.18 + progress * Math.PI * 1.15, 0.06);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, -0.18 + progress * 0.12, 0.06);
    group.position.y = THREE.MathUtils.lerp(group.position.y, 0.2 - progress * 0.85, 0.06);

    const targetScale = 1 + progress * 0.16;
    group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, targetScale, 0.06));

    particles.rotation.y += 0.0009;
    particles.rotation.x = Math.sin(elapsed * 0.12) * 0.1;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.35}>
        {helixNodes.map((node, index) => (
          <group key={index}>
            <mesh position={node.left}>
              <sphereGeometry args={[0.12, 24, 24]} />
              <meshStandardMaterial color="blue" emissive="#10b981" emissiveIntensity={1.1} metalness={0.25} roughness={0.12} />
            </mesh>
            <mesh position={node.right}>
              <sphereGeometry args={[0.12, 24, 24]} />
              <meshStandardMaterial color="green" emissive="#10b981" emissiveIntensity={1.1} metalness={0.25} roughness={0.12} />
            </mesh>
            <Line points={[node.left, node.right]} color="#93c5fd" lineWidth={0.9} transparent opacity={0.45} />
            {index < helixNodes.length - 1 ? (
              <>
                <Line points={[node.left, helixNodes[index + 1].left]} color="#67e8f9" lineWidth={1.1} transparent opacity={0.52} />
                <Line points={[node.right, helixNodes[index + 1].right]} color="#818cf8" lineWidth={1.1} transparent opacity={0.52} />
              </>
            ) : null}
          </group>
        ))}
      </Float>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="cyan"
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.1}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function DnaCanvas({ scrollStateRef }: DnaCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
  
      <fog attach="fog" args={["#04060d", 5.5, 12]} />
      <ambientLight intensity={0.75} />
      <pointLight position={[0, 2, 4]} color="#67e8f9" intensity={18} distance={12} />
      <pointLight position={[2, -3, 3]} color="#8b5cf6" intensity={12} distance={12} />
      <DNAHelix scrollStateRef={scrollStateRef} />
    </Canvas>
  );
}
