import { motion, useMotionValue, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Briefcase, GraduationCap, Heart } from "lucide-react";
import { useCallback, useRef, useState, useEffect } from "react";
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, SiTypescript, SiTailwindcss, SiFirebase, SiAmazonwebservices, SiDocker } from "react-icons/si";

const fadeUp = { hidden: { opacity: 0, y: 30, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

function Counter({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const end = parseInt(value), dur = 1400, start = Date.now();
    const t = setInterval(() => { const p = Math.min((Date.now() - start) / dur, 1); setN(Math.floor((1 - Math.pow(1 - p, 4)) * end)); if (p >= 1) clearInterval(t); }, 16);
    return () => clearInterval(t);
  }, [inView, value]);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold text-white mb-1">{n}<span className="text-[#5eead4]">+</span></div>
      <div className="text-[10px] font-mono text-white/20 tracking-wider uppercase">{label}</div>
    </div>
  );
}

function Card({ children, className = "" }) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const handle = useCallback((e) => { if (!ref.current) return; const r = ref.current.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top); }, [mx, my]);
  return (
    <motion.div ref={ref} onMouseMove={handle}
      className={`spotlight glass glass-hover rounded-2xl ${className}`}
      style={{ "--mx": mx, "--my": my }}>
      {children}
    </motion.div>
  );
}

const stack = [
  { Icon: SiReact, label: "React", color: "#61DAFB" }, { Icon: SiNodedotjs, label: "Node.js", color: "#68A063" },
  { Icon: SiMongodb, label: "MongoDB", color: "#47A248" }, { Icon: SiExpress, label: "Express", color: "#fff" },
  { Icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" }, { Icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { Icon: SiTailwindcss, label: "Tailwind", color: "#06B6D4" }, { Icon: SiFirebase, label: "Firebase", color: "#FFCA28" },
  { Icon: SiAmazonwebservices, label: "AWS", color: "#FF9900" }, { Icon: SiDocker, label: "Docker", color: "#2496ED" },
];

const stats = [{ v: "15", l: "Projects" }, { v: "1", l: "Year Exp." }, { v: "10", l: "Technologies" }];

export default function About() {
  const nav = useNavigate();
  return (
    <section className="relative min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="mb-16">
          <motion.span variants={fadeUp} className="inline-flex items-center gap-2 text-xs font-mono text-[#5eead4] tracking-[0.2em] uppercase mb-5">
            <span className="w-8 h-px bg-[#5eead4]/60" /> About
          </motion.span>
          <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl font-extrabold text-white leading-[0.9] mb-4">
            Building things<br /><span className="text-outline">that matter.</span>
          </motion.h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="md:col-span-2 md:row-span-2">
            <Card className="h-full p-8 flex flex-col">
              <div className="flex items-start gap-5 mb-6">
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#5eead4]/25 to-[#c084fc]/15 blur-lg" />
                  <img src="/Amaan_Passport_Size.jpeg" alt="Amaan" loading="lazy" className="relative w-20 h-20 rounded-full object-cover border-2 border-[#5eead4]/20" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white mb-1">Amaan Sheikh</h2>
                  <p className="text-sm text-white/30 flex items-center gap-1.5"><MapPin size={12} /> India</p>
                </div>
              </div>
              <div className="space-y-4 text-white/40 text-[0.95rem] leading-relaxed flex-1">
                <p>I'm a <span className="text-white font-medium">Software Developer</span> building modern web apps with the <span className="text-[#5eead4] font-medium">MERN stack</span>. I turn ideas into clean, maintainable code.</p>
                <p>Focused on scalable frontend/backend development, API integration, and creating interfaces that are fast and accessible.</p>
                <p>Continuously learning and aiming to grow as a production-ready engineer.</p>
              </div>
              <motion.button onClick={() => nav("/contact")} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 px-6 py-3 mt-6 rounded-full bg-[#5eead4] text-[#07070a] text-sm font-bold hover:bg-[#99f6e4] transition-colors w-fit shadow-lg shadow-[#5eead4]/20">
                Let's Talk <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </motion.button>
            </Card>
          </motion.div>

          {stats.map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08 }}>
              <Card className="p-6 h-full flex flex-col items-center justify-center"><Counter value={s.v} label={s.l} /></Card>
            </motion.div>
          ))}

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <Card className="p-6 h-full">
              <Briefcase size={20} className="text-[#5eead4] mb-3" />
              <h3 className="text-sm font-semibold text-white mb-2">What I Do</h3>
              <p className="text-xs text-white/30 leading-relaxed">Full-stack web dev, REST APIs, cloud deployment, and building products people love.</p>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="md:col-span-2">
            <Card className="p-6 h-full">
              <span className="text-xs font-mono text-[#5eead4] tracking-[0.2em] uppercase mb-4 block">Tech Stack</span>
              <div className="flex flex-wrap gap-2">
                {stack.map(({ Icon, label, color }) => (
                  <motion.div key={label} whileHover={{ y: -3 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05] text-white/40 hover:text-white/70 hover:border-[#5eead4]/20 transition-all">
                    <Icon size={14} style={{ color }} className="opacity-60" /><span className="text-xs font-medium">{label}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.35 }}>
            <Card className="p-6 h-full"><GraduationCap size={20} className="text-[#c084fc] mb-3" /><h3 className="text-sm font-semibold text-white mb-2">Education</h3><p className="text-xs text-white/30 leading-relaxed">Constantly learning through building and contributing.</p></Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <Card className="p-6 h-full"><Heart size={20} className="text-[#fb7185] mb-3" /><h3 className="text-sm font-semibold text-white mb-2">Passions</h3><p className="text-xs text-white/30 leading-relaxed">Clean architecture, great UX, open source, and coffee.</p></Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.45 }} className="md:col-span-4">
            <Card className="p-8 md:p-12 text-center">
              <p className="font-display text-2xl md:text-3xl font-bold text-white/30 leading-snug max-w-2xl mx-auto">"The best way to predict the future is to <span className="text-gradient">build</span> it."</p>
              <p className="text-xs font-mono text-white/10 mt-4 tracking-wider">— Alan Kay</p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
