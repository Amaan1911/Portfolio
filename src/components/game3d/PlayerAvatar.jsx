import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WORLD_CONFIG, STATIONS, DATA_ORBS, COLORS } from "../../_helpers/constants";
import { clamp, distance2D, shortestAngleDiff } from "../../_helpers/math";

export default function PlayerAvatar({
  playerRef,
  joystickRef,
  autopilotTarget,
  onClearAutopilot,
  onNearbyStationChange,
  onCollectOrb,
  collectedOrbs,
  isModalOpen,
  onBoostChange,
}) {
  const groupRef = useRef(null);
  const bodyRef = useRef(null);
  const haloRef = useRef(null);
  const keysRef = useRef({});
  const lastNearbyRef = useRef(null);
  const wasBoostingRef = useRef(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const keys = keysRef.current;

    let moveX = 0;
    let moveZ = 0;

    if (!isModalOpen) {
      if (keys.KeyW || keys.ArrowUp) moveZ -= 1;
      if (keys.KeyS || keys.ArrowDown) moveZ += 1;
      if (keys.KeyA || keys.ArrowLeft) moveX -= 1;
      if (keys.KeyD || keys.ArrowRight) moveX += 1;

      if (joystickRef?.current) {
        moveX += joystickRef.current.x ?? 0;
        moveZ += joystickRef.current.y ?? 0;
      }
    }

    const hasManualInput = Math.hypot(moveX, moveZ) > 0.08;
    if (hasManualInput && autopilotTarget) {
      onClearAutopilot?.();
    }

    let isMoving = false;
    const isBoosting = !isModalOpen && Boolean(keys.ShiftLeft || keys.ShiftRight || keys.Space);

    if (isBoosting !== wasBoostingRef.current) {
      wasBoostingRef.current = isBoosting;
      onBoostChange?.(isBoosting);
    }

    const speed = WORLD_CONFIG.PLAYER_SPEED * (isBoosting ? WORLD_CONFIG.BOOST_MULTIPLIER : 1);

    if (hasManualInput) {
      const len = Math.hypot(moveX, moveZ);
      const nx = moveX / len;
      const nz = moveZ / len;
      playerRef.current.x += nx * speed * dt;
      playerRef.current.z += nz * speed * dt;
      const targetAngle = Math.atan2(nx, nz);
      playerRef.current.rotY += shortestAngleDiff(playerRef.current.rotY, targetAngle) * Math.min(1, dt * 12);
      isMoving = true;
    } else if (autopilotTarget && !isModalOpen) {
      const dx = autopilotTarget[0] - playerRef.current.x;
      const dz = autopilotTarget[1] - playerRef.current.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 0.45) {
        const nx = dx / dist;
        const nz = dz / dist;
        const step = Math.min(dist, speed * 1.15 * dt);
        playerRef.current.x += nx * step;
        playerRef.current.z += nz * step;
        const targetAngle = Math.atan2(nx, nz);
        playerRef.current.rotY += shortestAngleDiff(playerRef.current.rotY, targetAngle) * Math.min(1, dt * 12);
        isMoving = true;
      } else {
        onClearAutopilot?.();
      }
    }

    // Clamp to arena boundary
    const distFromCenter = Math.hypot(playerRef.current.x, playerRef.current.z);
    if (distFromCenter > WORLD_CONFIG.BOUNDARY_RADIUS - 1) {
      const scale = (WORLD_CONFIG.BOUNDARY_RADIUS - 1) / distFromCenter;
      playerRef.current.x *= scale;
      playerRef.current.z *= scale;
    }
    playerRef.current.x = clamp(playerRef.current.x, -WORLD_CONFIG.BOUNDARY_RADIUS, WORLD_CONFIG.BOUNDARY_RADIUS);
    playerRef.current.z = clamp(playerRef.current.z, -WORLD_CONFIG.BOUNDARY_RADIUS, WORLD_CONFIG.BOUNDARY_RADIUS);

    // Apply transform
    if (groupRef.current) {
      groupRef.current.position.set(playerRef.current.x, 0, playerRef.current.z);
      groupRef.current.rotation.y = playerRef.current.rotY;
    }

    if (bodyRef.current) {
      bodyRef.current.position.y = 0.95 + Math.sin(t * 4) * 0.08;
      bodyRef.current.rotation.x = THREE.MathUtils.lerp(
        bodyRef.current.rotation.x,
        isMoving ? (isBoosting ? 0.28 : 0.16) : 0,
        dt * 8
      );
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = t * (isBoosting ? 6 : 2.2);
    }

    // Check proximity to stations
    let closestId = null;
    let closestDist = Infinity;
    for (const st of STATIONS) {
      const d = distance2D(playerRef.current.x, playerRef.current.z, st.position[0], st.position[2]);
      if (d <= WORLD_CONFIG.INTERACT_RADIUS && d < closestDist) {
        closestDist = d;
        closestId = st.id;
      }
    }

    if (closestId !== lastNearbyRef.current) {
      lastNearbyRef.current = closestId;
      onNearbyStationChange?.(closestId);
    }

    // Check collectible data orbs
    for (const orb of DATA_ORBS) {
      if (collectedOrbs.includes(orb.id)) continue;
      const d = distance2D(playerRef.current.x, playerRef.current.z, orb.position[0], orb.position[2]);
      if (d <= WORLD_CONFIG.ORB_COLLECT_RADIUS) {
        onCollectOrb?.(orb);
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ground Glow Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[0.7, 0.95, 32]} />
        <meshBasicMaterial color={COLORS.TEAL} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>

      {/* Hovering Drone Body */}
      <group ref={bodyRef} position={[0, 0.95, 0]}>
        {/* Core Chassis */}
        <mesh castShadow>
          <sphereGeometry args={[0.52, 24, 24]} />
          <meshStandardMaterial color="#161926" roughness={0.25} metalness={0.85} />
        </mesh>

        {/* Glowing Visor */}
        <mesh position={[0, 0.08, 0.42]}>
          <boxGeometry args={[0.48, 0.16, 0.16]} />
          <meshBasicMaterial color={COLORS.TEAL} />
        </mesh>

        {/* Stabilizer Wings */}
        <mesh position={[-0.64, 0, -0.05]} rotation={[0, 0, 0.25]}>
          <boxGeometry args={[0.32, 0.08, 0.45]} />
          <meshStandardMaterial color="#23283d" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.64, 0, -0.05]} rotation={[0, 0, -0.25]}>
          <boxGeometry args={[0.32, 0.08, 0.45]} />
          <meshStandardMaterial color="#23283d" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Energy Halo */}
        <mesh ref={haloRef} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
          <torusGeometry args={[0.82, 0.03, 12, 36]} />
          <meshBasicMaterial color={COLORS.PURPLE} transparent opacity={0.8} />
        </mesh>
      </group>
    </group>
  );
}
