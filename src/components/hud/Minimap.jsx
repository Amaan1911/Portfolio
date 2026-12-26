import { useEffect, useRef } from "react";
import { STATIONS, WORLD_CONFIG } from "../../_helpers/constants";

export default function Minimap({ playerRef, discoveredStations, nearbyStationId, onSelectStation }) {
  const playerDotRef = useRef(null);

  useEffect(() => {
    let rafId;
    const update = () => {
      if (playerDotRef.current && playerRef?.current) {
        const px = playerRef.current.x ?? 0;
        const pz = playerRef.current.z ?? 0;
        const scale = 54 / WORLD_CONFIG.BOUNDARY_RADIUS;
        const left = 64 + px * scale;
        const top = 64 + pz * scale;
        playerDotRef.current.style.transform = `translate(${left - 5}px, ${top - 5}px)`;
      }
      rafId = requestAnimationFrame(update);
    };
    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [playerRef]);

  const scale = 54 / WORLD_CONFIG.BOUNDARY_RADIUS;

  return (
    <div className="hidden sm:flex flex-col items-center gap-1.5 select-none">
      <div className="relative w-32 h-32 rounded-full bg-[#0b0c12]/85 backdrop-blur-md border border-white/10 shadow-xl overflow-hidden">
        {/* Radar Rings */}
        <div className="absolute inset-3 rounded-full border border-white/[0.06]" />
        <div className="absolute inset-8 rounded-full border border-white/[0.05]" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/[0.04]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.04]" />

        {/* Station Markers */}
        {STATIONS.map((st) => {
          const left = 64 + st.position[0] * scale;
          const top = 64 + st.position[2] * scale;
          const discovered = discoveredStations.includes(st.id);
          const nearby = nearbyStationId === st.id;
          return (
            <button
              key={st.id}
              type="button"
              title={`Fast-travel to ${st.label}`}
              onClick={() => onSelectStation?.(st.id)}
              style={{
                left: `${left}px`,
                top: `${top}px`,
                backgroundColor: st.color,
                opacity: nearby ? 1 : discovered ? 0.85 : 0.45,
                boxShadow: nearby ? `0 0 8px ${st.color}` : "none",
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full hover:scale-150 transition-transform cursor-pointer"
            />
          );
        })}

        {/* Player Dot */}
        <div
          ref={playerDotRef}
          className="absolute top-0 left-0 w-2.5 h-2.5 rounded-full bg-white ring-2 ring-[#5eead4] shadow-md pointer-events-none"
        />
      </div>
      <span className="text-[9px] font-mono text-white/30 tracking-widest uppercase">
        Radar
      </span>
    </div>
  );
}
