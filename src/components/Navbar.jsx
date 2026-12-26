import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Work", path: "/projects" },
  { name: "Education", path: "/education" },
  { name: "Experience", path: "/experience" },
  { name: "Contact", path: "/contact" },
  { name: "Now", path: "/now" },
];

const socials = [
  { href: "https://github.com/Amaan1911", label: "GH" },
  { href: "https://www.linkedin.com/in/amaan-sheikh-3b25a2317/", label: "LI" },
  { href: "https://wa.me/qr/VYUIPCRU4S2ZF1", label: "WA" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-50 px-6 md:px-10"
      >
        <div
          className="flex items-center justify-between py-4 transition-all duration-700"
          style={{
            background: scrolled ? "rgba(7,7,10,0.85)" : "transparent",
            backdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
            borderBottom: scrolled ? "1px solid rgba(255,255,255,0.04)" : "1px solid transparent",
          }}
        >
          <Link to="/" className="relative z-50 font-display text-xl font-extrabold tracking-tight text-white hover:text-[#5eead4] transition-colors duration-300">
            A<span className="text-[#5eead4]">.</span>S
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.slice(0, 5).map((l) => {
              const active = location.pathname === l.path;
              return (
                <Link key={l.name} to={l.path}
                  className={`relative px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 ${active ? "text-white" : "text-white/25 hover:text-white/60"}`}>
                  <span className="relative z-10">{l.name}</span>
                  {active && (
                    <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white/[0.06] border border-white/[0.06]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 relative z-50">
            <Link to="/contact"
              className="hidden lg:inline-flex px-5 py-2 rounded-full text-[13px] font-semibold bg-[#5eead4] text-[#07070a] hover:bg-[#99f6e4] transition-colors duration-300 shadow-lg shadow-[#5eead4]/20">
              Hire Me
            </Link>
            <button onClick={() => setOpen(!open)} className="p-2 rounded-lg hover:bg-white/[0.04] transition-colors" aria-label="Menu">
              <div className="relative w-6 h-4 flex flex-col justify-between">
                <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  className="block w-full h-[1.5px] bg-white origin-center transition-colors" />
                <motion.span animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  className="block w-full h-[1.5px] bg-white origin-left" />
                <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  className="block w-full h-[1.5px] bg-white origin-center transition-colors" />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            animate={{ clipPath: "circle(160% at calc(100% - 3rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fullscreen-menu"
          >
            <div className="h-full flex flex-col justify-center px-8 md:px-20 lg:px-32 max-w-5xl">
              <nav className="space-y-2 mb-16">
                {links.map((l, i) => (
                  <motion.div key={l.name}
                    initial={{ opacity: 0, x: -50, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                    <Link to={l.path} className={`menu-link block ${location.pathname === l.path ? "active" : ""}`}>
                      <span className="text-sm font-mono text-white/[0.06] mr-4">{String(i + 1).padStart(2, "0")}</span>
                      {l.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                className="flex items-center gap-6 border-t border-white/[0.04] pt-8">
                {socials.map(({ href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="text-xs font-mono text-white/20 hover:text-[#5eead4] transition-colors tracking-wider uppercase">{label}</a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
