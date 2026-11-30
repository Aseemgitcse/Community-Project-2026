"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";

interface CameraControllerProps {
  scrollProgress: number;
  reducedMotion?: boolean;
}

/**
 * Smoothly interpolates camera position and lookAt target as the user
 * scrolls from the Hero (Enter India) through the regional journey.
 */
export function CameraController({
  scrollProgress,
  reducedMotion = false,
}: CameraControllerProps) {
  const { camera } = useThree();

  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const lookAtVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const p = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    // Hero approach -> Sweeping arc across regions -> High overview
    const camX = Math.sin(p * Math.PI * 2) * 2.2;
    const camY = 4.6 - p * 1.4;
    const camZ = 8.4 - Math.sin(p * Math.PI) * 2.1;

    targetVec.set(camX, camY, camZ);
    lookAtVec.set(0, 0.2 - p * 0.35, -0.4 + p * 0.8);

    if (reducedMotion) {
      camera.position.copy(targetVec);
      camera.lookAt(lookAtVec);
      return;
    }

    const damp = 1 - Math.exp(-delta * 3.5);
    camera.position.lerp(targetVec, damp);
    camera.lookAt(lookAtVec);
  });

  return null;
}
