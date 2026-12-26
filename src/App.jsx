import { useState, useRef, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { STATIONS, DEFAULT_CAR_CONFIG } from "./_helpers/constants";
import { playSfx } from "./_helpers/audio";
import WorldCanvas from "./components/game3d/WorldCanvas";
import GameHUD from "./components/hud/GameHUD";
import StationDrawer from "./components/hud/StationDrawer";
import StartScreen from "./components/hud/StartScreen";
import CarBuilderModal from "./components/hud/CarBuilderModal";
import QuickPortfolioView from "./components/hud/QuickPortfolioView";

export default function App() {
  const [started, setStarted] = useState(false);
  const [isQuickView, setIsQuickView] = useState(false);
  const [isGarageOpen, setIsGarageOpen] = useState(false);
  const [carConfig, setCarConfig] = useState(DEFAULT_CAR_CONFIG);
  const [activeStationId, setActiveStationId] = useState(null);
  const [nearbyStationId, setNearbyStationId] = useState("hub");
  const [discoveredStations, setDiscoveredStations] = useState(["hub"]);
  const [collectedOrbs, setCollectedOrbs] = useState([]);
  const [xp, setXp] = useState(100);
  const [speed, setSpeed] = useState(0);
  const [autopilotTarget, setAutopilotTarget] = useState(null);
  const [cameraMode, setCameraMode] = useState("follow");
  const [quality, setQuality] = useState("high");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toast, setToast] = useState(null);
  const [isBoosting, setIsBoosting] = useState(false);

  const playerRef = useRef({ x: 0, z: 5, rotY: Math.PI });
  const joystickRef = useRef({ x: 0, y: 0 });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message });
    toastTimerRef.current = setTimeout(() => setToast(null), 3600);
  }, []);

  const handleOpenStation = useCallback(
    (id) => {
      if (!id) return;
      setIsGarageOpen(false);
      setActiveStationId(id);
      playSfx("open", soundEnabled);
    },
    [soundEnabled]
  );

  const handleCloseStation = useCallback(() => {
    setActiveStationId(null);
    playSfx("close", soundEnabled);
  }, [soundEnabled]);

  const handleFastTravel = useCallback(
    (id) => {
      const station = STATIONS.find((s) => s.id === id);
      if (!station) return;
      setIsGarageOpen(false);
      setAutopilotTarget([station.position[0], station.position[2]]);
      setActiveStationId(id);
      playSfx("click", soundEnabled);
    },
    [soundEnabled]
  );

  const handleNearbyChange = useCallback(
    (id) => {
      setNearbyStationId(id);
      if (id && !discoveredStations.includes(id)) {
        const station = STATIONS.find((s) => s.id === id);
        setDiscoveredStations((prev) => [...prev, id]);
        if (station) {
          setXp((prev) => prev + station.xp);
          playSfx("discover", soundEnabled);
          showToast(`Sector ${station.sector} Discovered: ${station.label} (+${station.xp} XP)`);
        }
      }
    },
    [discoveredStations, soundEnabled, showToast]
  );

  const handleCollectOrb = useCallback(
    (orb) => {
      setCollectedOrbs((prev) => (prev.includes(orb.id) ? prev : [...prev, orb.id]));
      setXp((prev) => prev + 100);
      playSfx("orb", soundEnabled);
      showToast(`+100 XP · ${orb.fact}`);
    },
    [soundEnabled, showToast]
  );

  const handleHitBoostPad = useCallback(() => {
    setXp((prev) => prev + 25);
    playSfx("orb", soundEnabled);
    showToast("NITRO PAD! +25 XP");
  }, [soundEnabled, showToast]);

  const handleAirTime = useCallback(() => {
    setXp((prev) => prev + 50);
    playSfx("discover", soundEnabled);
    showToast("STUNT AIR TIME! +50 XP");
  }, [soundEnabled, showToast]);

  const handleKnockProp = useCallback(() => {
    setXp((prev) => prev + 15);
    playSfx("click", soundEnabled);
  }, [soundEnabled]);

  const handleResetCar = useCallback(() => {
    setAutopilotTarget(null);
    playerRef.current = { x: 0, z: 5, rotY: Math.PI, speed: 0 };
    playSfx("click", soundEnabled);
    showToast("Car respawned at Command Hub");
  }, [soundEnabled, showToast]);

  const handleGroundClick = useCallback(
    (point) => {
      if (!started || activeStationId || isQuickView) return;
      setAutopilotTarget(point);
      playSfx("click", soundEnabled);
    },
    [started, activeStationId, isQuickView, soundEnabled]
  );

  const handleStart = useCallback(() => {
    setStarted(true);
    setIsQuickView(false);
    playSfx("discover", soundEnabled);
    showToast("Drive with WASD, customize your car in Garage, or use Quick View anytime!");
  }, [soundEnabled, showToast]);

  const handleQuickView = useCallback(() => {
    setStarted(true);
    setIsQuickView(true);
    playSfx("open", soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!started || activeStationId || isQuickView) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (e.code === "KeyE" && nearbyStationId) {
        e.preventDefault();
        handleOpenStation(nearbyStationId);
      } else if (e.code === "KeyR") {
        e.preventDefault();
        handleResetCar();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [started, activeStationId, isQuickView, nearbyStationId, handleOpenStation, handleResetCar]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#07070a] text-[#f0f0f5] select-none">
      <WorldCanvas
        playerRef={playerRef}
        joystickRef={joystickRef}
        autopilotTarget={autopilotTarget}
        onClearAutopilot={() => setAutopilotTarget(null)}
        onGroundClick={handleGroundClick}
        nearbyStationId={nearbyStationId}
        onNearbyStationChange={handleNearbyChange}
        discoveredStations={discoveredStations}
        onSelectStation={handleFastTravel}
        collectedOrbs={collectedOrbs}
        onCollectOrb={handleCollectOrb}
        onHitBoostPad={handleHitBoostPad}
        onAirTime={handleAirTime}
        onKnockProp={handleKnockProp}
        isModalOpen={!started || Boolean(activeStationId) || isQuickView}
        cameraMode={isGarageOpen ? "orbit" : cameraMode}
        quality={quality}
        onBoostChange={setIsBoosting}
        carConfig={carConfig}
        onSpeedChange={setSpeed}
      />

      {started && !isQuickView && (
        <GameHUD
          playerRef={playerRef}
          joystickRef={joystickRef}
          nearbyStationId={nearbyStationId}
          activeStationId={activeStationId}
          discoveredStations={discoveredStations}
          xp={xp}
          speed={speed}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((v) => !v)}
          cameraMode={cameraMode}
          onToggleCamera={() => setCameraMode((m) => (m === "follow" ? "orbit" : "follow"))}
          quality={quality}
          onToggleQuality={() => setQuality((q) => (q === "high" ? "low" : "high"))}
          onResetCar={handleResetCar}
          onFastTravel={handleFastTravel}
          onOpenStation={handleOpenStation}
          onOpenGarage={() => {
            setActiveStationId(null);
            setIsGarageOpen((v) => !v);
            playSfx("open", soundEnabled);
          }}
          onOpenQuickView={() => {
            setIsQuickView(true);
            playSfx("open", soundEnabled);
          }}
          toast={toast}
          isBoosting={isBoosting}
        />
      )}

      <CarBuilderModal
        isOpen={isGarageOpen && !isQuickView}
        onClose={() => {
          setIsGarageOpen(false);
          playSfx("close", soundEnabled);
        }}
        carConfig={carConfig}
        onChangeCarConfig={(next) => {
          setCarConfig(next);
          playSfx("click", soundEnabled);
        }}
      />

      <StationDrawer
        stationId={activeStationId}
        onClose={handleCloseStation}
        onNavigateStation={handleFastTravel}
      />

      {isQuickView && (
        <QuickPortfolioView
          onSwitchTo3D={() => {
            setIsQuickView(false);
            playSfx("close", soundEnabled);
          }}
        />
      )}

      <AnimatePresence>
        {!started && (
          <StartScreen onStart={handleStart} onQuickView={handleQuickView} />
        )}
      </AnimatePresence>
    </div>
  );
}
