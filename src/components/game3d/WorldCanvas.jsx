import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, Sky } from "@react-three/drei";
import * as THREE from "three";
import { STATIONS, WORLD_CONFIG, COLORS } from "../../_helpers/constants";
import WorldEnvironment from "./WorldEnvironment";
import StationBeacon from "./StationBeacon";
import PlayerCar from "./PlayerCar";
import PhysicsProps from "./PhysicsProps";

function CameraRig({ playerRef, cameraMode }) {
  const { camera } = useThree();
  const controlsRef = useRef(null);
  const desiredPos = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const px = playerRef.current.x;
    const pz = playerRef.current.z;
    const rot = playerRef.current.rotY;

    if (cameraMode === "follow") {
      const backX = px - Math.sin(rot) * WORLD_CONFIG.CAMERA_DISTANCE;
      const backZ = pz - Math.cos(rot) * WORLD_CONFIG.CAMERA_DISTANCE;
      desiredPos.current.set(backX, WORLD_CONFIG.CAMERA_HEIGHT, backZ);
      desiredTarget.current.set(px + Math.sin(rot) * 3, 1.0, pz + Math.cos(rot) * 3);
      camera.position.lerp(desiredPos.current, Math.min(1, dt * 4.5));
      camera.lookAt(desiredTarget.current);
    } else if (controlsRef.current) {
      controlsRef.current.target.lerp(
        desiredTarget.current.set(px, 0.8, pz),
        Math.min(1, dt * 4)
      );
      controlsRef.current.update();
    }
  });

  if (cameraMode === "orbit") {
    return (
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={7}
        maxDistance={38}
        maxPolarAngle={Math.PI / 2.25}
        minPolarAngle={0.3}
      />
    );
  }

  return null;
}

export default function WorldCanvas({
  playerRef,
  joystickRef,
  autopilotTarget,
  onClearAutopilot,
  onGroundClick,
  nearbyStationId,
  onNearbyStationChange,
  discoveredStations,
  onSelectStation,
  collectedOrbs,
  onCollectOrb,
  onHitBoostPad,
  onAirTime,
  onKnockProp,
  isModalOpen,
  cameraMode,
  onBoostChange,
  carConfig,
  onSpeedChange,
  quality = "high",
}) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        shadows={quality === "high"}
        dpr={quality === "high" ? [1, 2] : 1}
        camera={{ position: [0, WORLD_CONFIG.CAMERA_HEIGHT, -WORLD_CONFIG.CAMERA_DISTANCE], fov: 52 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <color attach="background" args={[COLORS.BG]} />
        <fog attach="fog" args={["#bae6fd", 55, 135]} />

        <Sky sunPosition={[60, 28, -40]} turbidity={3.5} rayleigh={1.1} mieCoefficient={0.005} mieDirectionalG={0.8} />

        <hemisphereLight args={["#bae6fd", "#3f6212", 0.75]} />
        <directionalLight
          position={[35, 45, -25]}
          intensity={1.85}
          color="#fff7ed"
          castShadow={quality === "high"}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-45}
          shadow-camera-right={45}
          shadow-camera-top={45}
          shadow-camera-bottom={-45}
        />

        {quality === "high" && (
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={2.2} position={[0, 14, 0]} scale={[30, 10, 1]} rotation={[Math.PI / 2, 0, 0]} color="#e0f2fe" />
            <Lightformer form="rect" intensity={1.8} position={[20, 8, -20]} scale={[16, 6, 1]} color="#fef3c7" />
            <Lightformer form="rect" intensity={1.2} position={[-20, 6, 20]} scale={[16, 6, 1]} color="#bae6fd" />
          </Environment>
        )}

        <WorldEnvironment
          onGroundClick={onGroundClick}
          clickTarget={autopilotTarget}
          collectedOrbs={collectedOrbs}
          playerRef={playerRef}
        />

        <PhysicsProps playerRef={playerRef} onKnockProp={onKnockProp} />

        {STATIONS.map((station) => (
          <StationBeacon
            key={station.id}
            station={station}
            isNearby={nearbyStationId === station.id}
            isDiscovered={discoveredStations.includes(station.id)}
            onSelect={onSelectStation}
            showLabel={!isModalOpen}
          />
        ))}

        <PlayerCar
          playerRef={playerRef}
          joystickRef={joystickRef}
          autopilotTarget={autopilotTarget}
          onClearAutopilot={onClearAutopilot}
          onNearbyStationChange={onNearbyStationChange}
          onCollectOrb={onCollectOrb}
          collectedOrbs={collectedOrbs}
          onHitBoostPad={onHitBoostPad}
          onAirTime={onAirTime}
          isModalOpen={isModalOpen}
          onBoostChange={onBoostChange}
          carConfig={carConfig}
          onSpeedChange={onSpeedChange}
        />

        <CameraRig playerRef={playerRef} cameraMode={cameraMode} />
      </Canvas>
    </div>
  );
}
