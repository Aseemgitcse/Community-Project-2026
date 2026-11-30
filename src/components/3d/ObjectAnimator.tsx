"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import * as THREE from "three";
import type { AnimationBehavior } from "@/types/india";

interface ObjectAnimatorProps {
  behavior: AnimationBehavior;
  scrollProgress?: number;
  basePosition?: [number, number, number];
  speed?: number;
  amplitude?: number;
  reducedMotion?: boolean;
  phaseOffset?: number;
  children: ReactNode;
}

/**
 * Coordinates independent 3D cultural object motion across all 10
 * platform behaviors while honoring reduced-motion preferences.
 */
export function ObjectAnimator({
  behavior,
  scrollProgress = 0,
  basePosition = [0, 0, 0],
  speed = 1,
  amplitude = 0.25,
  reducedMotion = false,
  phaseOffset = 0,
  children,
}: ObjectAnimatorProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;

    const [bx, by, bz] = basePosition;
    if (reducedMotion) {
      group.position.set(bx, by, bz);
      group.rotation.set(0, 0, 0);
      group.scale.setScalar(1);
      return;
    }

    const t = clock.getElapsedTime() * speed + phaseOffset;
    const p = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    let x = bx;
    let y = by;
    let z = bz;
    let rx = 0;
    let ry = 0;
    let rz = 0;
    let scale = 1;

    switch (behavior) {
      case "FLOAT":
        y = by + Math.sin(t * 1.3) * amplitude;
        ry = Math.sin(t * 0.5) * 0.18;
        break;

      case "ROTATE":
        ry = t * 0.65;
        y = by + Math.sin(t * 0.9) * (amplitude * 0.35);
        break;

      case "APPROACH":
        z = bz + (p - 0.3) * 1.4;
        y = by + Math.sin(t * 0.8) * (amplitude * 0.4);
        scale = 0.92 + p * 0.18;
        break;

      case "DEPART":
        z = bz - p * 1.8;
        y = by + p * 0.4;
        scale = Math.max(0.6, 1 - p * 0.28);
        break;

      case "ORBIT":
        x = bx + Math.cos(t * 0.75) * (amplitude * 1.4);
        z = bz + Math.sin(t * 0.75) * (amplitude * 1.4);
        ry = -t * 0.5;
        break;

      case "REVEAL":
        y = by - (1 - p) * 0.9 + Math.sin(t) * 0.06;
        scale = 0.75 + p * 0.28;
        break;

      case "SCATTER":
        x = bx + Math.sign(bx || 1) * p * 1.1;
        y = by + Math.sin(p * Math.PI) * 0.45;
        rz = p * 0.25 * Math.sign(bx || 1);
        break;

      case "ASSEMBLE":
        x = bx * (1 - p * 0.55);
        y = by * (1 - p * 0.45) + Math.sin(t) * 0.05;
        break;

      case "MORPH":
        scale = 0.9 + Math.sin(t * 1.2) * 0.08 + p * 0.12;
        ry = t * 0.4 + p * 0.8;
        break;

      case "PARALLAX":
        y = by + (p - 0.5) * 1.2;
        x = bx + Math.sin(t * 0.6) * 0.08;
        break;
    }

    group.position.set(x, y, z);
    group.rotation.set(rx, ry, rz);
    group.scale.setScalar(scale);
  });

  return <group ref={groupRef}>{children}</group>;
}
