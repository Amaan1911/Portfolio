import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";

const projects = [
  { title: "Beeros", subtitle: "Clothing Brand E-commerce", description: "Full-featured clothing brand store with MERN stack, Razorpay gateway, and responsive design.", image: "/Beeros_Img.png", link: "https://beeros.in", tech: ["MERN", "Razorpay", "Passport.js", "MongoDB"], color: "#5eead4" },
  { title: "AI Notes", subtitle: "Intelligent Note-Taking", description: "AI-powered note-taking with summarization, search, and intelligent suggestions.", image: "/Ai_notes.jpg", link: "https://ai-notes-front-end.vercel.app/", tech: ["React", "OpenAI API", "Node.js"], color: "#c084fc" },
  { title: "Netflix Clone", subtitle: "Streaming Platform", description: "Netflix-inspired UI with auth, watchlist, real-time TMDB data, and responsive design.", image: "/Netlfix.png", link: "https://netflix-clone-vert-delta.vercel.app/", tech: ["React", "Firebase", "TMDB API"], color: "#fb7185" },
  { title: "E-Commerce", subtitle: "Shopping Platform", description: "Modern shopping app with listings, cart, checkout flow, and Stripe integration.", image: "/Ecom.png", link: "https://ecom-two-pink-20.vercel.app/", tech: ["MERN", "Redux", "Stripe"], color: "#5eead4" },
  { title: "Abdullah Jewels", subtitle: "Jewellery Shop", description: "Frontend jewellery shop for browsing items and contacting the owner.", image: "/shop.png", link: "https://shop-neon-nine.vercel.app/", tech: ["React", "Tailwind", "Vercel"], color: "#c084fc" },
  { title: "Chat App", subtitle: "Real-Time Messaging", description: "Real-time chat with Socket.io, authentication, and friend messaging.", image: "/Chat.png", link: "https://amaan-chat-app-fe.vercel.app/", tech: ["Socket.io", "Express", "React"], color: "#fb7185" },
  { title: "Consultancy", subtitle: "Modern Landing Page", description: "Consultancy site with service exploration and contact form.", image: "/Consultancy.png", link: "https://amaan-consultancy-modern-frontend-p.vercel.app/", tech: ["React", "Framer Motion", "UI/UX"], color: "#5eead4" },
];

function TiltCard({ children, className, onClick }) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });
  const move = useCallback((e) => { if (!ref.current) return; const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }, [mx, my]);
  const leave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);
  return (
    <motion.div ref={ref} className={className} style={{ perspective: "1000px", rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      onMouseMove={move} onMouseLeave={leave} onClick={onClick}>{children}</motion.div>
  );
}

const ProjectCard = ({ project, index, onSelect }) => {
  const even = index % 2 === 0;
  return (
    <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <TiltCard className={`relative rounded-3xl overflow-hidden group cursor-pointer ${!even ? "lg:order-2" : ""}`} onClick={() => onSelect(project)}>
        <div className="aspect-[16/10] relative overflow-hidden rounded-3xl">
          <motion.div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }}
            whileHover={{ scale: 1.08 }} transition={{ duration: 0.8 }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/80 via-[#07070a]/20 to-transparent" />
          <div className="absolute inset-0 bg-[#07070a]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[3px]">
            <div className="flex items-center gap-2 text-sm font-medium text-white"><span>View</span><ArrowUpRight size={16} /></div>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />
        </div>
      </TiltCard>
      <div className={`py-4 ${!even ? "lg:order-1 lg:text-right" : ""}`}>
        <span className="text-7xl md:text-8xl font-display font-bold text-white/[0.02] block mb-[-2rem]">{String(index + 1).padStart(2, "0")}</span>
        <div className={`flex flex-wrap gap-1.5 mb-4 ${!even ? "lg:justify-end" : ""}`}>
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="px-2.5 py-0.5 rounded-full text-[10px] font-medium text-white/25 bg-white/[0.03] border border-white/[0.05]">{t}</span>
          ))}
        </div>
        <h3 className="font-display text-2xl md:text-4xl font-bold text-white mb-2 cursor-pointer hover:text-[#5eead4] transition-colors"
          onClick={() => onSelect(project)}>{project.title}</h3>
        <p className="text-sm text-white/25 mb-3">{project.subtitle}</p>
        <p className="text-sm text-white/20 leading-relaxed max-w-md mb-6">{project.description}</p>
        <a href={project.link} target="_blank" rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-[#5eead4] hover:text-[#c084fc] transition-colors link-underline">
          Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
};

const Modal = ({ project, onClose }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8" onClick={onClose}>
    <div className="absolute inset-0 bg-[#07070a]/70 backdrop-blur-md" />
    <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()} className="relative z-10 w-full max-w-3xl glass rounded-3xl overflow-hidden shadow-2xl">
      <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-white transition-colors"><X size={16} /></button>
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] via-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />
      </div>
      <div className="p-8 -mt-12 relative z-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (<span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-[#5eead4]/10 text-[#5eead4] border border-[#5eead4]/15">{t}</span>))}
        </div>
        <h2 className="font-display text-3xl font-bold text-white mb-2">{project.title}</h2>
        <p className="text-sm text-white/30 mb-3">{project.subtitle}</p>
        <p className="text-white/25 text-sm leading-relaxed mb-6">{project.description}</p>
        <a href={project.link} target="_blank" rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5eead4] text-[#07070a] text-sm font-bold hover:bg-[#99f6e4] transition-colors shadow-lg shadow-[#5eead4]/20">
          Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </motion.div>
  </motion.div>
);

export default function Projects() {
  const [sel, setSel] = useState(null);
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-[#5eead4] tracking-[0.2em] uppercase mb-5"><span className="w-8 h-px bg-[#5eead4]/60" /> Selected Work</span>
          <h1 className="font-display text-5xl md:text-7xl font-extrabold text-white leading-[0.9]">Things I've<br /><span className="text-outline">built.</span></h1>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="text-xs font-mono text-white/15 tracking-wider mb-16">{String(projects.length).padStart(2, "0")} projects</motion.p>
        <div className="space-y-24 md:space-y-32">
          {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} onSelect={setSel} />)}
        </div>
      </div>
      <AnimatePresence>{sel && <Modal project={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </section>
  );
}
