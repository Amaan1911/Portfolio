import { useRef, useState } from "react";

export default function MobileJoystick({ joystickRef }) {
  const baseRef = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const maxRadius = 32;

  const updateStick = (clientX, clientY) => {
    if (!baseRef.current) return;
    const rect = baseRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxRadius);
    const angle = Math.atan2(dy, dx);
    const kx = Math.cos(angle) * clamped;
    const ky = Math.sin(angle) * clamped;

    setKnob({ x: kx, y: ky });
    if (joystickRef?.current) {
      joystickRef.current.x = kx / maxRadius;
      joystickRef.current.y = ky / maxRadius;
    }
  };

  const resetStick = () => {
    setKnob({ x: 0, y: 0 });
    if (joystickRef?.current) {
      joystickRef.current.x = 0;
      joystickRef.current.y = 0;
    }
  };

  return (
    <div
      ref={baseRef}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        updateStick(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 0 && e.pointerType === "mouse") return;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          updateStick(e.clientX, e.clientY);
        }
      }}
      onPointerUp={resetStick}
      onPointerCancel={resetStick}
      className="md:hidden relative w-24 h-24 rounded-full bg-[#0b0c12]/75 backdrop-blur-md border border-white/15 flex items-center justify-center touch-none select-none"
    >
      <div
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        className="w-10 h-10 rounded-full bg-[#5eead4]/85 shadow-lg shadow-[#5eead4]/30 border border-white/40 pointer-events-none"
      />
    </div>
  );
}
