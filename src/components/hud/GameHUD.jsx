// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Video, Compass, Sparkles, Zap, Wrench, LayoutGrid, RotateCcw, SlidersHorizontal } from "lucide-react";
import { STATIONS } from "../../_helpers/constants";
import Minimap from "./Minimap";
import MobileJoystick from "./MobileJoystick";

export default function GameHUD({
  playerRef,
  joystickRef,
  nearbyStationId,
  activeStationId,
  discoveredStations,
  xp,
  speed,
  soundEnabled,
  onToggleSound,
  cameraMode,
  onToggleCamera,
  quality,
  onToggleQuality,
  onResetCar,
  onFastTravel,
  onOpenStation,
  onOpenGarage,
  onOpenQuickView,
  toast,
  isBoosting,
}) {
  const nearbyStation = STATIONS.find((s) => s.id === nearbyStationId);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-3 sm:p-5">
      {/* TOP BAR */}
      <header className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Brand & XP */}
        <div className="pointer-events-auto flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5eead4] animate-pulse" />
            <span className="font-display font-bold text-sm text-white tracking-wide">
              AMAAN<span className="text-[#5eead4]">.DRIVE</span>
            </span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-[#5eead4] font-semibold">{xp} XP</span>
            <span className="text-white/35">
              ({discoveredStations.length}/{STATIONS.length})
            </span>
          </div>
        </div>

        {/* Center: Fast Travel Zone Nav */}
        <nav className="pointer-events-auto hidden xl:flex items-center gap-1 p-1.5 rounded-2xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10">
          {STATIONS.map((st) => {
            const active = activeStationId === st.id || nearbyStationId === st.id;
            const discovered = discoveredStations.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => onFastTravel?.(st.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? "bg-white/12 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: st.color,
                    opacity: discovered ? 1 : 0.4,
                  }}
                />
                {st.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Right: Garage, Quick View, Camera & Audio */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenGarage}
            title="Customize Car"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#5eead4]/15 backdrop-blur-md border border-[#5eead4]/35 text-xs font-semibold text-[#5eead4] hover:bg-[#5eead4]/25 transition-colors cursor-pointer"
          >
            <Wrench size={14} />
            <span className="hidden sm:inline">Garage</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuickView}
            title="Switch to 2D Quick Portfolio View"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10 text-xs font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            <LayoutGrid size={14} className="text-[#c084fc]" />
            <span className="hidden sm:inline">Quick View</span>
          </button>

          <button
            type="button"
            onClick={onResetCar}
            title="Reset Car Position (R)"
            className="p-2 rounded-xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10 text-white/75 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            <RotateCcw size={15} />
          </button>

          <button
            type="button"
            onClick={onToggleQuality}
            title="Toggle Graphics Quality"
            className="hidden sm:flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/75 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            <SlidersHorizontal size={13} className="text-[#fbbf24]" />
            <span>{quality === "high" ? "HQ" : "Perf"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleCamera}
            title="Switch Camera Mode"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10 text-xs font-mono text-white/75 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            {cameraMode === "follow" ? <Video size={14} className="text-[#5eead4]" /> : <Compass size={14} className="text-[#c084fc]" />}
            <span className="hidden md:inline capitalize">{cameraMode}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? "Mute SFX" : "Enable SFX"}
            className="p-2 rounded-xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10 text-white/75 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 size={16} className="text-[#5eead4]" /> : <VolumeX size={16} className="text-white/40" />}
          </button>
        </div>
      </header>

      {/* COMPACT ZONE PILLS FOR < XL */}
      <div className="pointer-events-auto xl:hidden flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
        {STATIONS.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => onFastTravel?.(st.id)}
            className="shrink-0 px-3 py-1.5 rounded-xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white/80 hover:text-white flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.color }} />
            {st.shortLabel}
          </button>
        ))}
      </div>

      {/* TOAST NOTIFICATION */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="px-4 py-2.5 rounded-2xl bg-[#0f111a]/95 backdrop-blur-md border border-[#5eead4]/35 shadow-xl flex items-center gap-2.5 max-w-sm text-center"
            >
              <Sparkles size={15} className="text-[#5eead4] shrink-0" />
              <div className="text-xs text-white/90 font-medium">{toast.message}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM ROW */}
      <footer className="flex items-end justify-between gap-4">
        {/* Bottom-Left: Minimap (Desktop) & Joystick (Mobile) */}
        <div className="pointer-events-auto flex items-end gap-3">
          <Minimap
            playerRef={playerRef}
            discoveredStations={discoveredStations}
            nearbyStationId={nearbyStationId}
            onSelectStation={onFastTravel}
          />
          <MobileJoystick joystickRef={joystickRef} />
        </div>

        {/* Bottom-Center: Proximity Interact Prompt */}
        <div className="pointer-events-auto flex-1 flex justify-center">
          <AnimatePresence>
            {nearbyStation && !activeStationId && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                onClick={() => onOpenStation?.(nearbyStation.id)}
                className="px-5 py-3 rounded-2xl bg-[#0f111a]/95 backdrop-blur-md border text-sm font-display font-bold text-white shadow-2xl flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform"
                style={{
                  borderColor: nearbyStation.color,
                  boxShadow: `0 0 28px ${nearbyStation.color}35`,
                }}
              >
                <span
                  className="px-2 py-0.5 rounded-md text-xs font-mono font-bold text-[#07070a]"
                  style={{ backgroundColor: nearbyStation.color }}
                >
                  E
                </span>
                <span>Inspect {nearbyStation.label}</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom-Right: Speedometer & Controls Legend */}
        <div className="hidden md:flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-2">
            {isBoosting && (
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#5eead4]/15 border border-[#5eead4]/35 text-[10px] font-mono text-[#5eead4]">
                <Zap size={11} /> NITRO
              </div>
            )}
            <div className="px-3 py-1 rounded-xl bg-[#0b0c12]/85 backdrop-blur-md border border-white/10 font-mono text-xs text-white/90">
              <span className="text-[#5eead4] font-bold">{speed}</span>{" "}
              <span className="text-[10px] text-white/40">KM/H</span>
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#0b0c12]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/45 flex items-center gap-3">
            <span><strong className="text-white/80">WASD</strong> Drive</span>
            <span><strong className="text-white/80">Space</strong> Hop</span>
            <span><strong className="text-white/80">Shift</strong> Nitro</span>
            <span><strong className="text-white/80">R</strong> Reset</span>
            <span><strong className="text-white/80">E</strong> Open</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
