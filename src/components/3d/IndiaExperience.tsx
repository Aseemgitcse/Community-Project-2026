"use client";

import { Canvas } from "@react-three/fiber";
import { Component, useEffect, useState, type ReactNode } from "react";
import { CameraController } from "@/components/3d/CameraController";
import { Hero2DFallback } from "@/components/3d/Hero2DFallback";
import { SceneManager } from "@/components/3d/SceneManager";
import type { StateCulturalProfile } from "@/types/india";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface IndiaExperienceProps {
  activeRegion: StateCulturalProfile;
  scrollProgress: number;
}

/**
 * Lazy-mounted Three.js / React Three Fiber canvas with WebGL detection,
 * responsive pixel ratio, reduced-motion awareness, and 2D fallback.
 */
export function IndiaExperience({
  activeRegion,
  scrollProgress,
}: IndiaExperienceProps) {
  const [webglSupported, setWebglSupported] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 767px)");

    const updateFlags = () => {
      setReducedMotion(mqMotion.matches);
      setIsMobile(mqMobile.matches);
    };

    updateFlags();
    mqMotion.addEventListener("change", updateFlags);
    mqMobile.addEventListener("change", updateFlags);
    return () => {
      mqMotion.removeEventListener("change", updateFlags);
      mqMobile.removeEventListener("change", updateFlags);
    };
  }, []);

  if (!webglSupported) {
    return <Hero2DFallback activeRegion={activeRegion} />;
  }

  return (
    <CanvasErrorBoundary fallback={<Hero2DFallback activeRegion={activeRegion} />}>
      <div className="h-full w-full" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.2] : [1, 1.5]}
          camera={{ position: [0, 4.4, 8.4], fov: 45, near: 0.1, far: 45 }}
          gl={{ antialias: !isMobile, powerPreference: "high-performance" }}
        >
          <CameraController
            scrollProgress={scrollProgress}
            reducedMotion={reducedMotion}
          />
          <SceneManager
            activeRegion={activeRegion}
            scrollProgress={scrollProgress}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
