import { motion, useMotionValue, useSpring, useTransform, useScroll, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress,
  SiJavascript, SiTypescript, SiTailwindcss,
  SiFirebase, SiDocker, SiGit,
} from "react-icons/si";

function useTypingEffect(words) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[idx];
    let t;
    if (!del && text === word) t = setTimeout(() => setDel(true), 2000);
    else if (del && text === "") { setDel(false); setIdx((i) => (i + 1) % words.length); }
    else t = setTimeout(() => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)), del ? 35 : 70);
    return () => clearTimeout(t);
  }, [text, del, idx, words]);
  return text;
}

function Magnetic({ children, onClick, className }) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 25 });
  const sy = useSpring(my, { stiffness: 300, damping: 25 });
  const move = useCallback((e) => { if (!ref.current) return; const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left - r.width / 2) * 0.3); my.set((e.clientY - r.top - r.height / 2) * 0.3); }, [mx, my]);
  const leave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);
  return <motion.button ref={ref} onClick={onClick} onMouseMove={move} onMouseLeave={leave} style={{ x: sx, y: sy }} whileTap={{ scale: 0.95 }} className={className}>{children}</motion.button>;
}

function Parallax({ children, depth = 1, className = "" }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 30 });
  const sy = useSpring(my, { stiffness: 60, damping: 30 });
  useEffect(() => {
    const h = (e) => { mx.set((e.clientX / window.innerWidth - 0.5) * depth * 40); my.set((e.clientY / window.innerHeight - 0.5) * depth * 25); };
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, [mx, my, depth]);
  return <motion.div style={{ x: sx, y: sy }} className={className}>{children}</motion.div>;
}

const CharReveal = ({ text, className, delay = 0 }) => (
  <span className={className}>
    {text.split("").map((c, i) => (
      <motion.span key={i}
        initial={{ opacity: 0, y: 100, rotateX: -90 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: delay + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block" style={{ perspective: "600px", whiteSpace: c === " " ? "pre" : undefined }}>
        {c}
      </motion.span>
    ))}
  </span>
);

function WordReveal({ text, className, accent = [] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <span ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span
            className={`inline-block ${accent.includes(w.replace(/[^a-zA-Z]/g, "")) ? "text-gradient" : ""}`}
            initial={{ y: "120%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}>
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const techs = [
  { Icon: SiReact, label: "React", color: "#61DAFB" },
  { Icon: SiNodedotjs, label: "Node.js", color: "#68A063" },
  { Icon: SiMongodb, label: "MongoDB", color: "#47A248" },
  { Icon: SiExpress, label: "Express", color: "#fff" },
  { Icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  { Icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { Icon: SiTailwindcss, label: "Tailwind", color: "#06B6D4" },
  { Icon: SiFirebase, label: "Firebase", color: "#FFCA28" },
  { Icon: SiDocker, label: "Docker", color: "#2496ED" },
  { Icon: SiGit, label: "Git", color: "#F05032" },
];

const Marquee = () => (
  <div className="w-full overflow-hidden py-8 border-y border-white/[0.03]">
    <div className="marquee-track">
      {[...techs, ...techs].map(({ Icon, label, color }, i) => (
        <div key={i} className="flex items-center gap-3 px-10 text-white/10 hover:text-white/30 transition-colors whitespace-nowrap">
          <Icon size={18} style={{ color }} className="opacity-50" />
          <span className="text-sm font-medium tracking-wide">{label}</span>
          <span className="text-[#5eead4]/15 mx-4">&bull;</span>
        </div>
      ))}
    </div>
  </div>
);

const featured = [
  { title: "Beeros", sub: "E-commerce Platform", img: "/Beeros_Img.png", tags: ["MERN", "Razorpay"], color: "#5eead4" },
  { title: "AI Notes", sub: "Smart Note-Taking", img: "/Ai_notes.jpg", tags: ["React", "OpenAI"], color: "#c084fc" },
  { title: "Netflix Clone", sub: "Streaming UI", img: "/Netlfix.png", tags: ["React", "Firebase"], color: "#fb7185" },
];

function HorizontalScroll() {
  const ref = useRef(null);
  const nav = useNavigate();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-60%"]);

  return (
    <section ref={ref} className="h-[300vh] relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <div className="absolute top-24 left-8 md:left-12 z-10">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-xs font-mono text-[#5eead4] tracking-[0.2em] uppercase flex items-center gap-2">
            <span className="w-6 h-px bg-[#5eead4]" /> Featured
          </motion.span>
        </div>
        <motion.div style={{ x }} className="flex gap-8 px-8 w-max">
          {featured.map((p, i) => (
            <motion.div key={p.title}
              className="relative flex-shrink-0 w-[82vw] md:w-[55vw] h-[65vh] rounded-3xl overflow-hidden group cursor-pointer"
              onClick={() => nav("/projects")} whileHover={{ scale: 0.97 }} transition={{ duration: 0.5 }}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] group-hover:scale-110"
                style={{ backgroundImage: `url(${p.img})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-8 md:p-12">
                <div className="flex gap-2 mb-3">
                  {p.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-[10px] font-medium text-white/50 bg-white/[0.06] border border-white/[0.08] backdrop-blur">{t}</span>
                  ))}
                </div>
                <h3 className="font-display text-3xl md:text-5xl font-bold text-white">{p.title}</h3>
                <p className="text-white/30 text-sm mt-1">{p.sub}</p>
              </div>
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ boxShadow: `inset 0 0 0 1px ${p.color}30` }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  const nav = useNavigate();
  const typed = useTypingEffect(["modern", "accessible", "scalable", "performant"]);
  const [cursor, setCursor] = useState(true);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOp = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);

  useEffect(() => { const id = setInterval(() => setCursor(v => !v), 530); return () => clearInterval(id); }, []);

  return (
    <div ref={heroRef}>
      {/* HERO */}
      <motion.section style={{ opacity: heroOp, scale: heroScale }}
        className="relative flex flex-col items-center justify-center min-h-screen px-6">

        <Parallax depth={2} className="absolute top-[18%] left-[6%] hidden md:block pointer-events-none">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border border-[#5eead4]/8 rounded-xl" />
        </Parallax>
        <Parallax depth={-1.5} className="absolute top-[22%] right-[10%] hidden md:block pointer-events-none">
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border border-[#c084fc]/10 rounded-full" />
        </Parallax>
        <Parallax depth={1.5} className="absolute bottom-[30%] left-[14%] hidden md:block pointer-events-none">
          <div className="w-3 h-3 bg-[#fb7185]/20 rounded-full" />
        </Parallax>

        <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex justify-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-white/[0.03] text-white/40 border border-white/[0.06] backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-[#5eead4] opacity-60" />
                <span className="relative rounded-full h-2 w-2 bg-[#5eead4]" />
              </span>
              Open to opportunities
            </span>
          </motion.div>

          {/* Name */}
          <Parallax depth={0.2} className="mb-8">
            <h1 className="font-display font-extrabold leading-[0.85] tracking-tight">
              <CharReveal text="AMAAN" className="block text-[clamp(5rem,15vw,12rem)] text-white" delay={0.4} />
              <CharReveal text="SHEIKH" className="block text-[clamp(5rem,15vw,12rem)] text-outline" delay={0.8} />
            </h1>
          </Parallax>

          {/* Typing */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
            className="text-lg md:text-xl text-white/30 max-w-lg mx-auto mb-3">
            MERN Stack Developer crafting{" "}
            <span className="text-white/80 font-medium">{typed}<span className={`inline-block w-[2px] h-[1em] bg-[#5eead4] ml-0.5 align-middle ${cursor ? "opacity-100" : "opacity-0"}`} /></span>{" "}
            digital experiences.
          </motion.p>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
            className="text-[11px] font-mono text-white/10 tracking-[0.4em] uppercase mb-14">
            Code &mdash; Create &mdash; Ship
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Magnetic onClick={() => nav("/projects")}
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-[#5eead4] text-[#07070a] text-sm font-bold hover:bg-[#99f6e4] transition-all duration-300 shadow-xl shadow-[#5eead4]/20">
              View My Work <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Magnetic>
            <Magnetic onClick={() => nav("/contact")}
              className="group flex items-center gap-3 px-8 py-4 rounded-full border border-white/[0.08] text-white/50 text-sm font-medium hover:border-[#5eead4]/30 hover:text-white transition-all duration-300 glow-btn">
              Get in Touch <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Magnetic>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
          <span className="text-[9px] font-mono text-white/10 tracking-[0.3em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown size={14} className="text-[#5eead4]/30" />
          </motion.div>
        </motion.div>
      </motion.section>

      <div className="divider-glow" />
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}><Marquee /></motion.div>

      {/* Philosophy */}
      <section className="py-32 md:py-44 px-6">
        <div className="max-w-5xl mx-auto">
          <WordReveal
            text="I build digital products that feel alive — fast, accessible, and genuinely delightful to use."
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white/35 leading-snug block"
            accent={["alive", "fast", "delightful"]}
          />
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.5 }} className="mt-10">
            <button onClick={() => nav("/about")}
              className="group inline-flex items-center gap-2 text-sm text-white/20 hover:text-white/60 transition-colors link-underline">
              More about me <ArrowRight size={14} className="text-[#5eead4] group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      <HorizontalScroll />

      {/* Bottom CTA */}
      <section className="py-28 px-6">
        <div className="divider-glow mb-20" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-xs font-mono text-[#5eead4] tracking-[0.2em] uppercase mb-6">
              <span className="inline-block w-6 h-px bg-[#5eead4]/50 mr-3 align-middle" />Next step
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8">
              Let's make it <span className="text-gradient">happen.</span>
            </h2>
            <Magnetic onClick={() => nav("/contact")}
              className="group inline-flex items-center gap-3 px-10 py-5 rounded-full border border-white/[0.08] text-white text-sm font-semibold hover:bg-[#5eead4] hover:text-[#07070a] hover:border-[#5eead4] transition-all duration-400">
              Start a Conversation <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Magnetic>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
