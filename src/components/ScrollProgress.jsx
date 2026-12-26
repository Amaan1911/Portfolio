import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function ScrollProgress() {
  const [raw, setRaw] = useState(0);
  const progress = useSpring(raw, { stiffness: 300, damping: 40 });

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setRaw(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 h-[2px] z-[100]">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#5eead4] via-[#c084fc] to-[#fb7185]"
        style={{ scaleX: progress }}
      />
    </div>
  );
}
