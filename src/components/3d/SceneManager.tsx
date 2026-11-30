"use client";

import { CulturalMeshLibrary } from "@/components/3d/CulturalMeshLibrary";
import { HeroIndiaLandscape } from "@/components/3d/HeroIndiaLandscape";
import { ObjectAnimator } from "@/components/3d/ObjectAnimator";
import type { StateCulturalProfile } from "@/types/india";

interface SceneManagerProps {
  activeRegion: StateCulturalProfile;
  scrollProgress: number;
  reducedMotion?: boolean;
  isMobile?: boolean;
}

/**
 * Coordinates atmospheric lighting and floating 3D cultural objects
 * detached from the active state's collage.
 */
export function SceneManager({
  activeRegion,
  scrollProgress,
  reducedMotion = false,
  isMobile = false,
}: SceneManagerProps) {
  const featured3DItems = activeRegion.items
    .filter((item) => item.has3DAsset && item.proceduralShape)
    .slice(0, isMobile ? 2 : 3);

  const objectSlots: Array<[number, number, number]> = [
    [-2.5, 1.35, 1.4],
    [2.5, 1.15, 1.1],
    [0.15, 2.05, 1.9],
  ];

  return (
    <>
      <color attach="background" args={[activeRegion.themePalette.atmosphere]} />
      <fog
        attach="fog"
        args={[activeRegion.themePalette.atmosphere, 7.5, 20]}
      />

      <ambientLight intensity={0.48} />
      <directionalLight
        position={[5, 7, 4]}
        intensity={1.35}
        color={activeRegion.themePalette.highlight}
      />
      <pointLight
        position={[-4, 3, 2]}
        intensity={1.1}
        color={activeRegion.themePalette.primary}
      />
      <pointLight
        position={[3, -1, 3]}
        intensity={0.7}
        color={activeRegion.themePalette.secondary}
      />

      <HeroIndiaLandscape
        scrollProgress={scrollProgress}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      {featured3DItems.map((item, idx) => (
        <ObjectAnimator
          key={item.id}
          behavior={item.animationType}
          scrollProgress={scrollProgress}
          basePosition={objectSlots[idx] ?? [0, 1.5, 1.5]}
          phaseOffset={idx * 1.4}
          reducedMotion={reducedMotion}
        >
          <CulturalMeshLibrary
            shape={item.proceduralShape}
            accentHex={item.accentHex}
          />
        </ObjectAnimator>
      ))}
    </>
  );
}
