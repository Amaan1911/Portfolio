import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WORLD_CONFIG, STATIONS, DATA_ORBS, BOOST_PADS, STUNT_RAMPS } from "../../_helpers/constants";
import { clamp, distance2D, shortestAngleDiff } from "../../_helpers/math";

function Wheel({ position, rimColor, spinRef, steerAngle = 0 }) {
  return (
    <group position={position} rotation={[0, steerAngle, 0]}>
      <group ref={spinRef} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.37, 0.37, 0.27, 22]} />
          <meshStandardMaterial color="#111318" roughness={0.85} metalness={0.1} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.24, 0.24, 0.28, 12]} />
          <meshStandardMaterial color={rimColor} roughness={0.2} metalness={0.95} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.09, 0.09, 0.29, 8]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export default function PlayerCar({
  playerRef,
  joystickRef,
  autopilotTarget,
  onClearAutopilot,
  onNearbyStationChange,
  onCollectOrb,
  collectedOrbs,
  onHitBoostPad,
  onAirTime,
  isModalOpen,
  onBoostChange,
  carConfig,
  onSpeedChange,
}) {
  const carGroupRef = useRef(null);
  const chassisRef = useRef(null);
  const flSpinRef = useRef(null);
  const frSpinRef = useRef(null);
  const rlSpinRef = useRef(null);
  const rrSpinRef = useRef(null);

  const keysRef = useRef({});
  const speedRef = useRef(0);
  const steerRef = useRef(0);
  const yRef = useRef(0);
  const vyRef = useRef(0);
  const padBoostTimerRef = useRef(0);
  const lastBoostPadIdRef = useRef(null);
  const lastRampIdRef = useRef(null);
  const lastNearbyRef = useRef(null);
  const wasBoostingRef = useRef(false);
  const speedReportTimerRef = useRef(0);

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

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const keys = keysRef.current;

    let throttle = 0;
    let steerInput = 0;
    let wantJump = false;
    let wantBoost = false;

    if (!isModalOpen) {
      if (keys.KeyW || keys.ArrowUp) throttle += 1;
      if (keys.KeyS || keys.ArrowDown) throttle -= 1;
      if (keys.KeyA || keys.ArrowLeft) steerInput += 1;
      if (keys.KeyD || keys.ArrowRight) steerInput -= 1;
      if (keys.Space) wantJump = true;
      if (keys.ShiftLeft || keys.ShiftRight) wantBoost = true;

      // Gamepad API support
      const gp = navigator.getGamepads?.()?.[0];
      if (gp) {
        if (Math.abs(gp.axes?.[0] ?? 0) > 0.15) steerInput -= gp.axes[0];
        if ((gp.buttons?.[7]?.value ?? 0) > 0.1) throttle += gp.buttons[7].value;
        if ((gp.buttons?.[6]?.value ?? 0) > 0.1) throttle -= gp.buttons[6].value;
        if (gp.buttons?.[0]?.pressed) wantJump = true;
        if (gp.buttons?.[1]?.pressed) wantBoost = true;
      }

      if (joystickRef?.current) {
        const jx = joystickRef.current.x ?? 0;
        const jy = joystickRef.current.y ?? 0;
        if (Math.hypot(jx, jy) > 0.12) {
          const targetAngle = Math.atan2(jx, jy);
          const diff = shortestAngleDiff(playerRef.current.rotY, targetAngle);
          throttle = Math.min(1, Math.hypot(jx, jy));
          steerInput = clamp(diff * 1.8, -1, 1);
        }
      }
    }

    const hasManualInput = Math.abs(throttle) > 0.05 || Math.abs(steerInput) > 0.05;
    if (hasManualInput && autopilotTarget) {
      onClearAutopilot?.();
    }

    if (padBoostTimerRef.current > 0) {
      padBoostTimerRef.current = Math.max(0, padBoostTimerRef.current - dt);
    }

    const isBoosting = wantBoost || padBoostTimerRef.current > 0;
    if (isBoosting !== wasBoostingRef.current) {
      wasBoostingRef.current = isBoosting;
      onBoostChange?.(isBoosting);
    }

    const maxSpeed = WORLD_CONFIG.CAR_MAX_SPEED * (isBoosting ? WORLD_CONFIG.BOOST_MULTIPLIER : 1);

    if (hasManualInput) {
      if (throttle > 0) {
        speedRef.current = Math.min(maxSpeed, speedRef.current + WORLD_CONFIG.CAR_ACCEL * (isBoosting ? 1.4 : 1) * dt);
      } else if (throttle < 0) {
        speedRef.current = Math.max(-WORLD_CONFIG.CAR_REVERSE_SPEED, speedRef.current - WORLD_CONFIG.CAR_ACCEL * dt);
      } else {
        if (speedRef.current > 0) speedRef.current = Math.max(0, speedRef.current - WORLD_CONFIG.CAR_DECEL * dt);
        else if (speedRef.current < 0) speedRef.current = Math.min(0, speedRef.current + WORLD_CONFIG.CAR_DECEL * dt);
      }

      const turnFactor = Math.abs(speedRef.current) > 0.4 ? Math.sign(speedRef.current) : 1;
      const turnRate = WORLD_CONFIG.CAR_TURN_SPEED * (Math.abs(speedRef.current) > 0.4 ? 1 : 0.55);
      playerRef.current.rotY += steerInput * turnRate * turnFactor * dt;
      steerRef.current = THREE.MathUtils.lerp(steerRef.current, steerInput * 0.4, dt * 10);
    } else if (autopilotTarget && !isModalOpen) {
      const dx = autopilotTarget[0] - playerRef.current.x;
      const dz = autopilotTarget[1] - playerRef.current.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 0.7) {
        const targetAngle = Math.atan2(dx, dz);
        const angleDiff = shortestAngleDiff(playerRef.current.rotY, targetAngle);
        playerRef.current.rotY += clamp(angleDiff, -4.5 * dt, 4.5 * dt);
        steerRef.current = clamp(angleDiff, -0.4, 0.4);
        const targetSpd = Math.min(maxSpeed * 0.9, dist * 3.2);
        speedRef.current = THREE.MathUtils.lerp(speedRef.current, targetSpd, dt * 5);
      } else {
        speedRef.current = 0;
        steerRef.current = 0;
        onClearAutopilot?.();
      }
    } else {
      if (Math.abs(speedRef.current) < 0.15) speedRef.current = 0;
      else speedRef.current -= Math.sign(speedRef.current) * WORLD_CONFIG.CAR_DECEL * dt;
      steerRef.current = THREE.MathUtils.lerp(steerRef.current, 0, dt * 8);
    }

    // Car Hop & Gravity
    if (wantJump && yRef.current <= 0.02) {
      vyRef.current = 6.2;
    }
    if (yRef.current > 0 || vyRef.current > 0) {
      vyRef.current -= 20 * dt;
      yRef.current = Math.max(0, yRef.current + vyRef.current * dt);
      if (yRef.current === 0 && vyRef.current < 0) vyRef.current = 0;
    }

    playerRef.current.x += Math.sin(playerRef.current.rotY) * speedRef.current * dt;
    playerRef.current.z += Math.cos(playerRef.current.rotY) * speedRef.current * dt;
    playerRef.current.speed = speedRef.current;

    const distFromCenter = Math.hypot(playerRef.current.x, playerRef.current.z);
    if (distFromCenter > WORLD_CONFIG.BOUNDARY_RADIUS - 1.5) {
      const scale = (WORLD_CONFIG.BOUNDARY_RADIUS - 1.5) / distFromCenter;
      playerRef.current.x *= scale;
      playerRef.current.z *= scale;
      speedRef.current *= 0.5;
    }

    if (carGroupRef.current) {
      carGroupRef.current.position.set(playerRef.current.x, yRef.current, playerRef.current.z);
      carGroupRef.current.rotation.y = playerRef.current.rotY;
    }

    if (chassisRef.current) {
      const targetRoll = -steerRef.current * Math.min(1, Math.abs(speedRef.current) / 10) * 0.12;
      const targetPitch = yRef.current > 0.1 ? -vyRef.current * 0.035 : 0;
      chassisRef.current.rotation.z = THREE.MathUtils.lerp(chassisRef.current.rotation.z, targetRoll, dt * 8);
      chassisRef.current.rotation.x = THREE.MathUtils.lerp(chassisRef.current.rotation.x, targetPitch, dt * 8);
      chassisRef.current.position.y = carConfig?.kit === "rally" ? 0.14 : 0;
    }

    const wheelDelta = speedRef.current * dt * 2.8;
    [flSpinRef, frSpinRef, rlSpinRef, rrSpinRef].forEach((ref) => {
      if (ref.current) ref.current.rotation.x += wheelDelta;
    });

    speedReportTimerRef.current += dt;
    if (speedReportTimerRef.current > 0.08) {
      speedReportTimerRef.current = 0;
      onSpeedChange?.(Math.round(Math.abs(speedRef.current) * 6.5));
    }

    // Stunt Ramps
    let onAnyRamp = null;
    for (const ramp of STUNT_RAMPS) {
      const d = distance2D(playerRef.current.x, playerRef.current.z, ramp.position[0], ramp.position[2]);
      if (d <= 2.3 && Math.abs(speedRef.current) > 7) {
        onAnyRamp = ramp.id;
        if (lastRampIdRef.current !== ramp.id && yRef.current < 0.3) {
          lastRampIdRef.current = ramp.id;
          vyRef.current = 9.5;
          onAirTime?.();
        }
        break;
      }
    }
    if (!onAnyRamp) lastRampIdRef.current = null;

    // Turbo Boost Pads
    let onAnyPad = null;
    for (const pad of BOOST_PADS) {
      const d = distance2D(playerRef.current.x, playerRef.current.z, pad.position[0], pad.position[2]);
      if (d <= WORLD_CONFIG.BOOST_PAD_RADIUS) {
        onAnyPad = pad.id;
        if (lastBoostPadIdRef.current !== pad.id) {
          lastBoostPadIdRef.current = pad.id;
          padBoostTimerRef.current = 1.6;
          speedRef.current = Math.max(speedRef.current, WORLD_CONFIG.CAR_MAX_SPEED * 1.45);
          onHitBoostPad?.(pad);
        }
        break;
      }
    }
    if (!onAnyPad) lastBoostPadIdRef.current = null;

    // Station Proximity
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

    // Collectible Data Orbs
    for (const orb of DATA_ORBS) {
      if (collectedOrbs.includes(orb.id)) continue;
      const d = distance2D(playerRef.current.x, playerRef.current.z, orb.position[0], orb.position[2]);
      if (d <= WORLD_CONFIG.ORB_COLLECT_RADIUS) {
        onCollectOrb?.(orb);
      }
    }
  });

  const paint = carConfig?.paint ?? "#5eead4";
  const kit = carConfig?.kit ?? "gt";
  const rim = carConfig?.rim ?? "#cbd5e1";
  const underglow = carConfig?.underglow;
  const isBraking = speedRef.current < -0.2;

  return (
    <group ref={carGroupRef}>
      {underglow && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <planeGeometry args={[1.95, 3.85]} />
          <meshBasicMaterial color={underglow} transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}

      <group ref={chassisRef}>
        {/* Main Sculpted Chassis */}
        <mesh position={[0, 0.48, 0]} castShadow>
          <boxGeometry args={[1.68, 0.44, 3.45]} />
          <meshPhysicalMaterial
            color={paint}
            roughness={0.18}
            metalness={0.75}
            clearcoat={0.95}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Tinted Glass Cabin */}
        <mesh position={[0, 0.85, -0.15]} castShadow>
          <boxGeometry args={[1.34, 0.36, 1.78]} />
          <meshPhysicalMaterial
            color="#0b0f1a"
            roughness={0.08}
            metalness={0.35}
            clearcoat={1}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Aerodynamic Wedge Hood */}
        <mesh position={[0, 0.61, 1.08]} rotation={[0.18, 0, 0]}>
          <boxGeometry args={[1.48, 0.14, 1.15]} />
          <meshPhysicalMaterial
            color={paint}
            roughness={0.18}
            metalness={0.75}
            clearcoat={0.95}
          />
        </mesh>

        {/* Side Skirts */}
        <mesh position={[-0.86, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.12, 2.2]} />
          <meshStandardMaterial color="#0f121a" roughness={0.5} metalness={0.6} />
        </mesh>
        <mesh position={[0.86, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.12, 2.2]} />
          <meshStandardMaterial color="#0f121a" roughness={0.5} metalness={0.6} />
        </mesh>

        {/* LED Headlights */}
        <mesh position={[-0.55, 0.5, 1.74]}>
          <boxGeometry args={[0.36, 0.1, 0.05]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
        <mesh position={[0.55, 0.5, 1.74]}>
          <boxGeometry args={[0.36, 0.1, 0.05]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>

        {/* LED Taillight Bar */}
        <mesh position={[0, 0.52, -1.74]}>
          <boxGeometry args={[1.48, 0.1, 0.05]} />
          <meshBasicMaterial color={isBraking ? "#ff1e4d" : "#fb7185"} />
        </mesh>

        {/* Body Kit: Aero GT */}
        {kit === "gt" && (
          <>
            <mesh position={[0, 0.27, 1.78]}>
              <boxGeometry args={[1.8, 0.06, 0.3]} />
              <meshStandardMaterial color="#11131a" roughness={0.4} metalness={0.6} />
            </mesh>
            <mesh position={[-0.55, 0.86, -1.5]}>
              <boxGeometry args={[0.08, 0.36, 0.18]} />
              <meshStandardMaterial color="#11131a" />
            </mesh>
            <mesh position={[0.55, 0.86, -1.5]}>
              <boxGeometry args={[0.08, 0.36, 0.18]} />
              <meshStandardMaterial color="#11131a" />
            </mesh>
            <mesh position={[0, 1.05, -1.52]}>
              <boxGeometry args={[1.72, 0.06, 0.36]} />
              <meshPhysicalMaterial color={paint} roughness={0.2} metalness={0.8} clearcoat={0.9} />
            </mesh>
          </>
        )}

        {/* Body Kit: Cyber Rally */}
        {kit === "rally" && (
          <group position={[0, 1.09, 0.2]}>
            <mesh>
              <boxGeometry args={[1.18, 0.08, 0.18]} />
              <meshStandardMaterial color="#11131a" />
            </mesh>
            <mesh position={[0, 0, 0.1]}>
              <boxGeometry args={[0.98, 0.05, 0.03]} />
              <meshBasicMaterial color="#fef08a" />
            </mesh>
          </group>
        )}

        {/* Nitro Boost Flames */}
        {wasBoostingRef.current && (
          <>
            <mesh position={[-0.42, 0.36, -1.96]} rotation={[Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.13, 0.72, 10]} />
              <meshBasicMaterial color="#38bdf8" transparent opacity={0.88} />
            </mesh>
            <mesh position={[0.42, 0.36, -1.96]} rotation={[Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.13, 0.72, 10]} />
              <meshBasicMaterial color="#38bdf8" transparent opacity={0.88} />
            </mesh>
          </>
        )}
      </group>

      {/* 4 Wheels */}
      <Wheel position={[-0.88, 0.37, 1.06]} rimColor={rim} spinRef={flSpinRef} steerAngle={steerRef.current} />
      <Wheel position={[0.88, 0.37, 1.06]} rimColor={rim} spinRef={frSpinRef} steerAngle={steerRef.current} />
      <Wheel position={[-0.88, 0.37, -1.06]} rimColor={rim} spinRef={rlSpinRef} />
      <Wheel position={[0.88, 0.37, -1.06]} rimColor={rim} spinRef={rrSpinRef} />
    </group>
  );
}
