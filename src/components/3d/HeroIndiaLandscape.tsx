"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface HeroIndiaLandscapeProps {
  scrollProgress: number;
  reducedMotion?: boolean;
  isMobile?: boolean;
}

/**
 * Stylized 3D geographical relief of India emerging from midnight darkness,
 * featuring Himalayan ridges in the north, Deccan plateau contours, and
 * subtle warm atmospheric particles.
 */
export function HeroIndiaLandscape({
  scrollProgress,
  reducedMotion = false,
  isMobile = false,
}: HeroIndiaLandscapeProps) {
  const terrainRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const terrainGeometry = useMemo(() => {
    const segs = isMobile ? 42 : 76;
    const geom = new THREE.PlaneGeometry(11, 13, segs, segs);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Approximate stylized peninsula silhouette mask (z negative = North, z positive = South)
      const normZ = (z + 6.5) / 13; // 0 (north) .. 1 (south)
      const maxWidth =
        normZ < 0.25
          ? 2.2 + normZ * 5
          : normZ < 0.55
            ? 3.8 - (normZ - 0.25) * 1.4
            : Math.max(0.35, 3.38 - (normZ - 0.55) * 6.8);

      // Northeast spur around x > 1.2, normZ ~ 0.28..0.42
      const northeastMask =
        x > 1.1 && x < 4.4 && normZ > 0.22 && normZ < 0.44 ? 1 : 0;

      const insideIndia = Math.abs(x) < maxWidth || northeastMask === 1;

      if (!insideIndia) {
        pos.setY(i, -0.55);
      } else {
        // Himalayan crest in north + Western Ghats ridge + Deccan undulations
        const himalaya =
          normZ < 0.26
            ? Math.exp(-Math.pow((normZ - 0.14) * 11, 2)) * 1.35
            : 0;
        const westernGhats =
          x < -0.25 && normZ > 0.48 && normZ < 0.9
            ? Math.exp(-Math.pow((x + 1.05) * 2.2, 2)) * 0.45
            : 0;
        const waves =
          Math.sin(x * 1.35) * Math.cos(z * 1.2) * 0.14 +
          Math.sin((x + z) * 2.4) * 0.06;

        pos.setY(i, 0.12 + himalaya + westernGhats + waves);
      }
    }

    geom.computeVertexNormals();
    return geom;
  }, [isMobile]);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 90 : 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution to keep renders predictable
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.346) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 11;
      arr[i * 3 + 1] = (s2 - Math.floor(s2)) * 4.2 + 0.2;
      arr[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 12;
    }
    return arr;
  }, [isMobile]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (terrainRef.current) {
      terrainRef.current.rotation.y =
        Math.sin(t * 0.12) * 0.05 + scrollProgress * 0.35;
      terrainRef.current.position.y = -0.35 + Math.sin(t * 0.4) * 0.04;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.025;
    }
  });

  // Cultural coordinate beacons on the relief
  const beacons: Array<{ pos: [number, number, number]; color: string }> = [
    { pos: [-1.4, 0.65, -1.8], color: "#E07A22" }, // Rajasthan
    { pos: [-0.8, 0.9, -2.9], color: "#C9A24D" }, // Punjab
    { pos: [0.1, 0.7, -2.0], color: "#FAF6EE" }, // Delhi & Agra
    { pos: [-1.8, 0.5, -0.3], color: "#F29D4B" }, // Gujarat
    { pos: [-1.1, 0.55, 1.0], color: "#C2593F" }, // Maharashtra
    { pos: [-0.4, 0.55, 2.5], color: "#2A8C6D" }, // Karnataka / Kerala
    { pos: [0.4, 0.5, 3.1], color: "#C9A24D" }, // Tamil Nadu
    { pos: [2.6, 0.65, -1.5], color: "#2A8C6D" }, // Northeast
    { pos: [-0.1, 1.45, -3.7], color: "#FAF6EE" }, // Himalayas
  ];

  return (
    <group position={[0, -0.3, 0]}>
      <mesh ref={terrainRef} geometry={terrainGeometry} receiveShadow>
        <meshStandardMaterial
          color="#162140"
          roughness={0.62}
          metalness={0.22}
          wireframe={false}
        />
      </mesh>

      {/* Subtle antique gold topographic wireframe overlay */}
      <mesh
        geometry={terrainGeometry}
        position={[0, -0.34, 0]}
        rotation={[0, scrollProgress * 0.35, 0]}
      >
        <meshBasicMaterial
          color="#C9A24D"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      {/* Regional light beacons */}
      {beacons.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshStandardMaterial
            color={b.color}
            emissive={b.color}
            emissiveIntensity={1.8}
          />
        </mesh>
      ))}

      {/* Floating cultural motes */}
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
          color="#EAD49B"
          size={isMobile ? 0.055 : 0.04}
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
