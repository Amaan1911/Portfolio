import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { WORLD_CONFIG } from "../../_helpers/constants";

function StationSculpture({ shape, color, isNearby }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = isNearby ? 1.8 : 0.7;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * speed;
      groupRef.current.position.y = 2.1 + Math.sin(t * 2) * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 1.1;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t) * 0.15;
    }
  });

  return (
    <group>
      <group ref={groupRef} position={[0, 2.1, 0]}>
        {shape === "core" && (
          <>
            <mesh>
              <icosahedronGeometry args={[0.85, 0]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.65} wireframe />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.45, 0]} />
              <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={1.4} />
            </mesh>
          </>
        )}

        {shape === "crystal" && (
          <mesh>
            <octahedronGeometry args={[0.85, 0]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.8}
              roughness={0.15}
              metalness={0.9}
            />
          </mesh>
        )}

        {shape === "pillars" && (
          <group position={[0, -0.3, 0]}>
            {[-0.55, -0.18, 0.18, 0.55].map((x, idx) => {
              const h = 0.6 + idx * 0.35;
              return (
                <mesh key={idx} position={[x, h / 2, 0]}>
                  <boxGeometry args={[0.24, h, 0.24]} />
                  <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.75} />
                </mesh>
              );
            })}
          </group>
        )}

        {shape === "arcade" && (
          <group>
            <mesh>
              <boxGeometry args={[1.4, 0.9, 0.14]} />
              <meshStandardMaterial color="#121420" emissive={color} emissiveIntensity={0.35} />
            </mesh>
            <mesh position={[0, 0, 0.08]}>
              <planeGeometry args={[1.2, 0.72]} />
              <meshBasicMaterial color={color} transparent opacity={0.45} />
            </mesh>
          </group>
        )}

        {shape === "cube" && (
          <>
            <mesh>
              <boxGeometry args={[1.1, 1.1, 1.1]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} wireframe />
            </mesh>
            <mesh>
              <boxGeometry args={[0.62, 0.62, 0.62]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.0} />
            </mesh>
          </>
        )}

        {shape === "tower" && (
          <group>
            <mesh position={[0, 0.1, 0]}>
              <coneGeometry args={[0.45, 1.5, 6]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} wireframe />
            </mesh>
            <mesh position={[0, 0.95, 0]}>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        )}
      </group>

      {/* Orbital Accent Ring */}
      <mesh ref={ringRef} position={[0, 2.1, 0]}>
        <torusGeometry args={[1.25, 0.025, 12, 48]} />
        <meshBasicMaterial color={color} transparent opacity={isNearby ? 0.85 : 0.35} />
      </mesh>
    </group>
  );
}

export default function StationBeacon({
  station,
  isNearby,
  isDiscovered,
  onSelect,
  showLabel = true,
}) {
  const pulseRingRef = useRef(null);

  useFrame((state) => {
    if (pulseRingRef.current) {
      const t = state.clock.elapsedTime;
      const scale = isNearby ? 1 + Math.sin(t * 5) * 0.08 : 1;
      pulseRingRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={station.position}>
      {/* Base Pedestal */}
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[1.6, 1.9, 0.28, 32]} />
        <meshStandardMaterial color="#11131d" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* Glowing Interaction Zone Ring */}
      <mesh ref={pulseRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[WORLD_CONFIG.INTERACT_RADIUS - 0.12, WORLD_CONFIG.INTERACT_RADIUS, 48]} />
        <meshBasicMaterial
          color={station.color}
          transparent
          opacity={isNearby ? 0.75 : isDiscovered ? 0.28 : 0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle Vertical Light Beam */}
      <mesh position={[0, 4.5, 0]}>
        <cylinderGeometry args={[0.04, 0.5, 9, 16, 1, true]} />
        <meshBasicMaterial
          color={station.color}
          transparent
          opacity={isNearby ? 0.16 : 0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Clickable Sculpture */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.(station.id);
        }}
      >
        <StationSculpture shape={station.shape} color={station.color} isNearby={isNearby} />
      </group>

      {/* Floating 3D HUD Label */}
      {showLabel && (
        <Html position={[0, 4.1, 0]} center distanceFactor={18} zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={() => onSelect?.(station.id)}
            className="group flex flex-col items-center cursor-pointer select-none focus:outline-none"
          >
            <div
              className="px-3 py-1.5 rounded-xl backdrop-blur-md border transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
              style={{
                backgroundColor: isNearby ? "rgba(15, 17, 26, 0.92)" : "rgba(11, 12, 18, 0.72)",
                borderColor: isNearby ? station.color : "rgba(255,255,255,0.12)",
                boxShadow: isNearby ? `0 0 20px ${station.color}40` : "none",
              }}
            >
              <span
                className="text-[10px] font-mono font-semibold"
                style={{ color: station.color }}
              >
                {station.sector}
              </span>
              <span className="text-xs font-display font-bold text-white tracking-wide">
                {station.label}
              </span>
              {isNearby && (
                <span
                  className="ml-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-[#07070a]"
                  style={{ backgroundColor: station.color }}
                >
                  E
                </span>
              )}
            </div>
          </button>
        </Html>
      )}
    </group>
  );
}
