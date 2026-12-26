import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WORLD_CONFIG, STATIONS, DATA_ORBS, BOOST_PADS, COLORS } from "../../_helpers/constants";

const CITY_BUILDINGS = [
  [-33, -29, 4.5, 13, 4.5, "#f97316", "#fed7aa"],
  [29, -31, 5, 17, 5, "#3b82f6", "#bfdbfe"],
  [34, 13, 4.8, 14, 4.5, "#ec4899", "#fbcfe8"],
  [-34, 19, 5, 12, 4.5, "#eab308", "#fef08a"],
  [0, -37, 6.5, 19, 5, "#14b8a6", "#99f6e4"],
  [22, 33, 4.5, 15, 4.5, "#8b5cf6", "#ddd6fe"],
  [-24, 33, 5, 14, 5, "#ef4444", "#fecaca"],
  [37, -8, 4.2, 11, 4.2, "#10b981", "#a7f3d0"],
  [-37, -9, 4.2, 13, 4.2, "#f59e0b", "#fde68a"],
];

const TREES = [
  [-8, -12, "#22c55e", 1.1],
  [9, -12, "#16a34a", 1.2],
  [-12, 4, "#4ade80", 1.0],
  [13, 4, "#22c55e", 1.25],
  [23, -16, "#f472b6", 1.15],
  [-24, -15, "#fb923c", 1.1],
  [24, 8, "#22c55e", 1.3],
  [-24, 9, "#f472b6", 1.2],
  [8, -24, "#16a34a", 1.15],
  [-9, -24, "#4ade80", 1.1],
  [7, 25, "#fb923c", 1.2],
  [-8, 25, "#22c55e", 1.15],
  [25, 22, "#16a34a", 1.25],
  [-25, 22, "#4ade80", 1.1],
];

function Tree({ x, z, foliageColor, scale }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.28, 1.6, 8]} />
        <meshStandardMaterial color="#78350f" roughness={0.9} />
      </mesh>
      {/* Foliage Layers */}
      <mesh position={[0, 2.1, 0]} castShadow>
        <coneGeometry args={[1.15, 1.8, 8]} />
        <meshStandardMaterial color={foliageColor} roughness={0.75} />
      </mesh>
      <mesh position={[0, 3.0, 0]} castShadow>
        <coneGeometry args={[0.82, 1.4, 8]} />
        <meshStandardMaterial color={foliageColor} roughness={0.75} />
      </mesh>
    </group>
  );
}

function DataOrb({ orb, collected, playerRef }) {
  const meshRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state) => {
    if (collected) return;
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 1.8;
      meshRef.current.rotation.x = Math.sin(t * 1.2) * 0.3;
      meshRef.current.position.y = orb.position[1] + Math.sin(t * 2.5 + orb.position[0]) * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 1.5;
      const dx = (playerRef?.current?.x ?? 999) - orb.position[0];
      const dz = (playerRef?.current?.z ?? 999) - orb.position[2];
      const near = Math.hypot(dx, dz) < 5;
      ringRef.current.scale.setScalar(near ? 1.25 : 1);
    }
  });

  if (collected) return null;

  return (
    <group position={[orb.position[0], 0, orb.position[2]]}>
      <mesh ref={meshRef} position={[0, orb.position[1], 0]} castShadow>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color={orb.color}
          emissive={orb.color}
          emissiveIntensity={1.1}
          roughness={0.15}
          metalness={0.7}
        />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.68, 0.82, 24]} />
        <meshBasicMaterial color={orb.color} transparent opacity={0.65} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function BoostPad({ pad }) {
  const ref = useRef(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.material.opacity = 0.55 + Math.sin(state.clock.elapsedTime * 5) * 0.3;
    }
  });

  return (
    <group position={[pad.position[0], 0.04, pad.position[2]]} rotation={[0, pad.rotation, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.6, 3.6]} />
        <meshStandardMaterial color="#0f172a" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.85, 1.15, 4]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function RoadSegment({ start, end }) {
  const { mid, length, angle } = useMemo(() => {
    const dx = end[0] - start[0];
    const dz = end[2] - start[2];
    return {
      mid: [(start[0] + end[0]) / 2, 0.025, (start[2] + end[2]) / 2],
      length: Math.hypot(dx, dz),
      angle: Math.atan2(dx, dz),
    };
  }, [start, end]);

  return (
    <group position={mid} rotation={[0, angle, 0]}>
      {/* Asphalt Avenue */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.6, length]} />
        <meshStandardMaterial color={COLORS.ASPHALT} roughness={0.85} metalness={0.05} />
      </mesh>
      {/* Yellow Center Lane Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[0.12, length]} />
        <meshBasicMaterial color="#facc15" transparent opacity={0.85} />
      </mesh>
      {/* White Curb Edges */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.72, 0.01, 0]}>
        <planeGeometry args={[0.12, length]} />
        <meshBasicMaterial color="#f8fafc" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.72, 0.01, 0]}>
        <planeGeometry args={[0.12, length]} />
        <meshBasicMaterial color="#f8fafc" transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

export default function WorldEnvironment({
  onGroundClick,
  clickTarget,
  collectedOrbs,
  playerRef,
}) {
  const markerRef = useRef(null);

  useFrame((state) => {
    if (markerRef.current && clickTarget) {
      const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 6) * 0.2;
      markerRef.current.scale.setScalar(pulse);
    }
  });

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const { x, z } = e.point;
    onGroundClick?.([x, z]);
  };

  return (
    <group>
      {/* Surrounding Coastal Ocean */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]}>
        <circleGeometry args={[140, 64]} />
        <meshStandardMaterial color={COLORS.WATER} roughness={0.18} metalness={0.35} />
      </mesh>

      {/* Sandy Beach Perimeter */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]} receiveShadow>
        <circleGeometry args={[WORLD_CONFIG.BOUNDARY_RADIUS + 6, 64]} />
        <meshStandardMaterial color={COLORS.SAND} roughness={0.95} />
      </mesh>

      {/* Lush Green Park Island (Clickable Ground) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 0]}
        onPointerDown={handlePointerDown}
        receiveShadow
      >
        <circleGeometry args={[WORLD_CONFIG.BOUNDARY_RADIUS + 2, 64]} />
        <meshStandardMaterial color={COLORS.GRASS} roughness={0.9} metalness={0.02} />
      </mesh>

      {/* Inner Park Lawn Accent */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 0]} receiveShadow>
        <circleGeometry args={[14, 48]} />
        <meshStandardMaterial color={COLORS.GRASS_LIGHT} roughness={0.9} />
      </mesh>

      {/* Outer Ring Road Asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} receiveShadow>
        <ringGeometry args={[16.0, 21.0, 72]} />
        <meshStandardMaterial color={COLORS.ASPHALT} roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.028, 0]}>
        <ringGeometry args={[18.42, 18.58, 72]} />
        <meshBasicMaterial color="#facc15" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>

      {/* Connecting Avenues */}
      {STATIONS.filter((s) => s.id !== "hub").map((station) => (
        <RoadSegment
          key={station.id}
          start={[0, 0, 0]}
          end={station.position}
        />
      ))}

      {/* Turbo Boost Pads */}
      {BOOST_PADS.map((pad) => (
        <BoostPad key={pad.id} pad={pad} />
      ))}

      {/* Trees */}
      {TREES.map(([x, z, color, scale], idx) => (
        <Tree key={idx} x={x} z={z} foliageColor={color} scale={scale} />
      ))}

      {/* Colorful City Skyline */}
      {CITY_BUILDINGS.map(([x, z, w, h, d, bodyColor, roofColor], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color={bodyColor} roughness={0.55} metalness={0.15} />
          </mesh>
          <mesh position={[0, h + 0.16, 0]} castShadow>
            <boxGeometry args={[w + 0.25, 0.3, d + 0.25]} />
            <meshStandardMaterial color={roofColor} roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Click-to-drive Ground Marker */}
      {clickTarget && (
        <mesh
          ref={markerRef}
          position={[clickTarget[0], 0.07, clickTarget[1]]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.5, 0.75, 24]} />
          <meshBasicMaterial color="#facc15" transparent opacity={0.95} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Collectible Data Orbs */}
      {DATA_ORBS.map((orb) => (
        <DataOrb
          key={orb.id}
          orb={orb}
          collected={collectedOrbs.includes(orb.id)}
          playerRef={playerRef}
        />
      ))}
    </group>
  );
}
