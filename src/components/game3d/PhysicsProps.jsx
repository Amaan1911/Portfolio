import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { KNOCKABLE_PROPS, STUNT_RAMPS, COLORS } from "../../_helpers/constants";

function KnockableItem({ item, playerRef, onKnock }) {
  const meshRef = useRef(null);
  const stateRef = useRef({
    x: item.position[0],
    y: item.type === "cone" ? 0.42 : 0.45,
    z: item.position[2],
    vx: 0,
    vy: 0,
    vz: 0,
    rx: 0,
    rz: 0,
    vrx: 0,
    vrz: 0,
    knocked: false,
  });

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = stateRef.current;
    const px = playerRef?.current?.x ?? 999;
    const pz = playerRef?.current?.z ?? 999;

    const dx = s.x - px;
    const dz = s.z - pz;
    const dist = Math.hypot(dx, dz);

    if (dist < 1.65) {
      const nx = dist > 0.01 ? dx / dist : 1;
      const nz = dist > 0.01 ? dz / dist : 0;
      const carSpd = Math.max(6, Math.abs(playerRef?.current?.speed ?? 8));
      s.vx = nx * carSpd * 1.15;
      s.vz = nz * carSpd * 1.15;
      s.vy = 4.5 + Math.random() * 2.5;
      s.vrx = (Math.random() - 0.5) * 12;
      s.vrz = (Math.random() - 0.5) * 12;
      if (!s.knocked) {
        s.knocked = true;
        onKnock?.(item.id);
      }
    }

    // Apply gravity & damping
    const baseH = item.type === "cone" ? 0.42 : 0.45;
    if (s.y > baseH || s.vy > 0) {
      s.vy -= 18 * dt;
    }

    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.z += s.vz * dt;
    s.rx += s.vrx * dt;
    s.rz += s.vrz * dt;

    if (s.y <= baseH) {
      s.y = baseH;
      if (Math.abs(s.vy) > 1.5) {
        s.vy = -s.vy * 0.35;
      } else {
        s.vy = 0;
      }
      s.vx *= Math.max(0, 1 - dt * 3.5);
      s.vz *= Math.max(0, 1 - dt * 3.5);
      s.vrx *= Math.max(0, 1 - dt * 4);
      s.vrz *= Math.max(0, 1 - dt * 4);
    }

    if (meshRef.current) {
      meshRef.current.position.set(s.x, s.y, s.z);
      meshRef.current.rotation.set(s.rx, 0, s.rz);
    }
  });

  if (item.type === "cone") {
    return (
      <group ref={meshRef} position={[item.position[0], 0.42, item.position[2]]}>
        <mesh castShadow>
          <coneGeometry args={[0.28, 0.84, 12]} />
          <meshStandardMaterial color="#f97316" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.14, 0.2, 0.16, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.38, 0]}>
          <boxGeometry args={[0.62, 0.08, 0.62]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>
      </group>
    );
  }

  return (
    <mesh ref={meshRef} position={[item.position[0], 0.45, item.position[2]]} castShadow>
      <boxGeometry args={[0.85, 0.85, 0.85]} />
      <meshStandardMaterial color="#d97706" roughness={0.65} metalness={0.15} />
    </mesh>
  );
}

function StuntRamp({ ramp }) {
  return (
    <group position={ramp.position} rotation={[0, ramp.rotation, 0]}>
      <mesh position={[0, 0.45, 0]} rotation={[-0.24, 0, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.2, 0.16, 4.2]} />
        <meshStandardMaterial color="#161926" roughness={0.5} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.54, 0]} rotation={[-0.24, 0, 0]}>
        <boxGeometry args={[0.35, 0.04, 4.0]} />
        <meshBasicMaterial color={COLORS.AMBER} />
      </mesh>
    </group>
  );
}

export default function PhysicsProps({ playerRef, onKnockProp }) {
  return (
    <group>
      {STUNT_RAMPS.map((ramp) => (
        <StuntRamp key={ramp.id} ramp={ramp} />
      ))}
      {KNOCKABLE_PROPS.map((item) => (
        <KnockableItem
          key={item.id}
          item={item}
          playerRef={playerRef}
          onKnock={onKnockProp}
        />
      ))}
    </group>
  );
}
