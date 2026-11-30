"use client";

import type { Procedural3DShape } from "@/types/india";

interface CulturalMeshProps {
  shape?: Procedural3DShape;
  accentHex?: string;
}

/**
 * Lightweight, instancing-friendly procedural 3D cultural sculptures.
 * Keeps draw calls minimal for smooth 60fps rendering on laptops and mobile.
 */
export function CulturalMeshLibrary({
  shape = "lotus_medallion",
  accentHex = "#C9A24D",
}: CulturalMeshProps) {
  switch (shape) {
    case "jharokha_palace":
      return (
        <group>
          <mesh position={[0, -0.35, 0]}>
            <boxGeometry args={[1.5, 0.85, 0.45]} />
            <meshStandardMaterial color={accentHex} roughness={0.62} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[1.15, 0.48, 0.36]} />
            <meshStandardMaterial color="#E8D9C0" roughness={0.55} />
          </mesh>
          {[-0.45, 0, 0.45].map((x) => (
            <mesh key={x} position={[x, 0.65, 0]}>
              <coneGeometry args={[0.16, 0.36, 8]} />
              <meshStandardMaterial color="#C9A24D" metalness={0.35} roughness={0.4} />
            </mesh>
          ))}
        </group>
      );

    case "pottery_vessel":
      return (
        <group>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.48, 24, 24]} />
            <meshStandardMaterial color={accentHex} roughness={0.22} metalness={0.15} />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <cylinderGeometry args={[0.18, 0.24, 0.26, 20]} />
            <meshStandardMaterial color="#FAF6EE" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.2, 0.045, 12, 24]} />
            <meshStandardMaterial color="#C9A24D" metalness={0.4} roughness={0.35} />
          </mesh>
        </group>
      );

    case "brass_lamp":
      return (
        <group>
          <mesh position={[0, -0.55, 0]}>
            <cylinderGeometry args={[0.12, 0.34, 0.14, 20]} />
            <meshStandardMaterial color="#C9A24D" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.06, 0.09, 0.9, 16]} />
            <meshStandardMaterial color="#C9A24D" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.32, 0.12, 0.14, 20]} />
            <meshStandardMaterial color="#EAD49B" metalness={0.8} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.62, 0]}>
            <coneGeometry args={[0.07, 0.22, 12]} />
            <meshStandardMaterial
              color="#F29D4B"
              emissive="#E07A22"
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      );

    case "houseboat":
      return (
        <group>
          <mesh position={[0, -0.18, 0]} scale={[1.6, 0.35, 0.62]}>
            <sphereGeometry args={[0.55, 20, 14]} />
            <meshStandardMaterial color="#6D482B" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.12, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.32, 0.32, 0.95, 16, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#D6BE9B" roughness={0.85} />
          </mesh>
        </group>
      );

    case "dhol_drum":
      return (
        <group rotation={[0.25, 0.3, 0.2]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.38, 0.38, 0.9, 24]} />
            <meshStandardMaterial color={accentHex} roughness={0.55} />
          </mesh>
          {[-0.45, 0.45].map((x) => (
            <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.39, 0.04, 10, 24]} />
              <meshStandardMaterial color="#FAF6EE" roughness={0.5} />
            </mesh>
          ))}
        </group>
      );

    case "wheat_stalks":
      return (
        <group>
          {[-0.22, 0, 0.22].map((x, idx) => (
            <group key={x} position={[x, 0, 0]} rotation={[0, 0, (idx - 1) * -0.15]}>
              <mesh position={[0, -0.15, 0]}>
                <cylinderGeometry args={[0.025, 0.03, 0.9, 8]} />
                <meshStandardMaterial color="#C9A24D" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.38, 0]}>
                <capsuleGeometry args={[0.08, 0.28, 6, 10]} />
                <meshStandardMaterial color="#EAD49B" roughness={0.45} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case "marble_dome":
      return (
        <group>
          <mesh position={[0, -0.35, 0]}>
            <boxGeometry args={[1.35, 0.32, 1.35]} />
            <meshStandardMaterial color="#E8D9C0" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.42, 0.44, 0.45, 24]} />
            <meshStandardMaterial color="#FAF6EE" roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.36, 0]}>
            <sphereGeometry args={[0.4, 24, 18]} />
            <meshStandardMaterial color="#FAF6EE" roughness={0.2} metalness={0.08} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <coneGeometry args={[0.05, 0.24, 10]} />
            <meshStandardMaterial color="#C9A24D" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
      );

    case "stepwell_terrace":
      return (
        <group>
          {[0, 1, 2, 3].map((step) => (
            <mesh key={step} position={[0, 0.3 - step * 0.22, 0]}>
              <boxGeometry args={[1.4 - step * 0.26, 0.16, 1.1 - step * 0.2]} />
              <meshStandardMaterial
                color={step % 2 === 0 ? "#E8D9C0" : "#B89A71"}
                roughness={0.65}
              />
            </mesh>
          ))}
        </group>
      );

    case "gateway_arch":
    case "palace_facade":
      return (
        <group>
          <mesh position={[-0.45, -0.1, 0]}>
            <boxGeometry args={[0.3, 1.0, 0.32]} />
            <meshStandardMaterial color={accentHex} roughness={0.55} />
          </mesh>
          <mesh position={[0.45, -0.1, 0]}>
            <boxGeometry args={[0.3, 1.0, 0.32]} />
            <meshStandardMaterial color={accentHex} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <boxGeometry args={[1.3, 0.28, 0.38]} />
            <meshStandardMaterial color="#E8D9C0" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#C9A24D" metalness={0.45} roughness={0.35} />
          </mesh>
        </group>
      );

    case "temple_gopuram":
      return (
        <group>
          {[0, 1, 2, 3].map((tier) => (
            <mesh key={tier} position={[0, -0.42 + tier * 0.26, 0]}>
              <boxGeometry args={[1.2 - tier * 0.22, 0.22, 0.75 - tier * 0.14]} />
              <meshStandardMaterial
                color={tier % 2 === 0 ? accentHex : "#C9A24D"}
                roughness={0.55}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.52, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.48, 12]} />
            <meshStandardMaterial color="#C9A24D" metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      );

    case "charminar_minar":
      return (
        <group>
          <mesh position={[0, -0.15, 0]}>
            <boxGeometry args={[0.9, 0.55, 0.9]} />
            <meshStandardMaterial color="#E8D9C0" roughness={0.5} />
          </mesh>
          {[
            [-0.4, -0.4],
            [0.4, -0.4],
            [-0.4, 0.4],
            [0.4, 0.4],
          ].map(([x, z], idx) => (
            <mesh key={idx} position={[x, 0.25, z]}>
              <cylinderGeometry args={[0.08, 0.1, 0.85, 12]} />
              <meshStandardMaterial color="#FAF6EE" roughness={0.4} />
            </mesh>
          ))}
        </group>
      );

    case "living_root_arch":
      return (
        <group>
          <mesh position={[0, -0.1, 0]}>
            <torusGeometry args={[0.55, 0.1, 10, 24, Math.PI]} />
            <meshStandardMaterial color="#15614B" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.25, 0]}>
            <boxGeometry args={[1.4, 0.12, 0.45]} />
            <meshStandardMaterial color="#5E4632" roughness={0.85} />
          </mesh>
        </group>
      );

    case "himalayan_peak":
      return (
        <group>
          <mesh position={[0, 0.08, 0]}>
            <coneGeometry args={[0.68, 1.15, 5]} />
            <meshStandardMaterial color="#8BA0B8" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.46, 0]}>
            <coneGeometry args={[0.28, 0.46, 5]} />
            <meshStandardMaterial color="#FAF6EE" roughness={0.35} />
          </mesh>
          <mesh position={[-0.45, -0.15, 0.2]}>
            <coneGeometry args={[0.4, 0.72, 5]} />
            <meshStandardMaterial color="#4D6278" roughness={0.8} />
          </mesh>
        </group>
      );

    case "silk_ribbon":
      return (
        <group rotation={[0.4, 0.2, 0.3]}>
          <mesh>
            <torusKnotGeometry args={[0.38, 0.1, 72, 12, 2, 3]} />
            <meshStandardMaterial
              color={accentHex}
              roughness={0.3}
              metalness={0.35}
            />
          </mesh>
        </group>
      );

    case "mask_sculpture":
      return (
        <group>
          <mesh position={[0, 0, 0]}>
            <dodecahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color={accentHex} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.44, 0]}>
            <cylinderGeometry args={[0.44, 0.24, 0.24, 14]} />
            <meshStandardMaterial color="#C9A24D" metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      );

    case "spice_bowl":
      return (
        <group>
          <mesh position={[0, -0.1, 0]}>
            <sphereGeometry args={[0.46, 20, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshStandardMaterial color="#A67C2E" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <coneGeometry args={[0.38, 0.28, 16]} />
            <meshStandardMaterial color={accentHex} roughness={0.85} />
          </mesh>
        </group>
      );

    case "island_coral":
      return (
        <group>
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.72, 0.85, 0.12, 24]} />
            <meshStandardMaterial color="#2A8C6D" roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <torusGeometry args={[0.36, 0.12, 10, 20]} />
            <meshStandardMaterial color="#E8D9C0" roughness={0.75} />
          </mesh>
        </group>
      );

    case "lotus_medallion":
    default:
      return (
        <group>
          <mesh>
            <octahedronGeometry args={[0.48, 0]} />
            <meshStandardMaterial
              color={accentHex}
              metalness={0.5}
              roughness={0.28}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.62, 0.04, 12, 32]} />
            <meshStandardMaterial color="#FAF6EE" metalness={0.45} roughness={0.3} />
          </mesh>
        </group>
      );
  }
}
