import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, { damping: 20, stiffness: 400, mass: 0.3 });
  const y = useSpring(mouseY, { damping: 20, stiffness: 400, mass: 0.3 });
  const ox = useSpring(mouseX, { damping: 30, stiffness: 150, mass: 0.6 });
  const oy = useSpring(mouseY, { damping: 30, stiffness: 150, mass: 0.6 });

  useEffect(() => {
    const move = (e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); setVisible(true); };
    const over = (e) => {
      const el = e.target;
      setHover(el.tagName === "A" || el.tagName === "BUTTON" || !!el.closest("a,button") || getComputedStyle(el).cursor === "pointer");
    };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseleave", () => setVisible(false));
    document.addEventListener("mouseover", over, { passive: true });
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const check = () => {
      const touch = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
      if (touch) setVisible(false);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!visible) return null;

  return (
    <>
      <motion.div className="fixed pointer-events-none z-[9998] rounded-full mix-blend-difference"
        style={{ x: ox, y: oy, translateX: "-50%", translateY: "-50%",
          width: hover ? 48 : 32, height: hover ? 48 : 32,
          border: `1.5px solid ${hover ? "rgba(94,234,212,0.9)" : "rgba(255,255,255,0.4)"}`,
          transition: "width 0.25s, height 0.25s, border-color 0.25s",
        }} />
      <motion.div className="fixed pointer-events-none z-[9999] rounded-full"
        style={{ x, y, translateX: "-50%", translateY: "-50%",
          width: hover ? 5 : 6, height: hover ? 5 : 6,
          backgroundColor: hover ? "#5eead4" : "#fff",
          transition: "all 0.15s",
        }} />
    </>
  );
}
