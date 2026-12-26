import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Calendar,
  Send,
  CheckCircle,
  XCircle,
  Mail,
  Github,
  Linkedin,
  GraduationCap,
  Box,
  Headphones,
  BookOpen,
  FileText,
} from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";
import CaseStudyDetail from "./CaseStudyDetail";
import {
  STATIONS,
  PROFILE,
  STATS,
  TECH_STACK,
  EXPERIENCE,
  PROJECTS,
  EDUCATION,
  CURRENT_FOCUS,
  FORMSPREE_URL,
  SOCIALS,
} from "../../_helpers/constants";

const SOCIAL_ICONS = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  whatsapp: BsWhatsapp,
};

function HubContent({ onNavigateStation }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
        <img
          src={PROFILE.avatar}
          alt={PROFILE.name}
          className="w-20 h-20 rounded-2xl object-cover border-2 border-[#5eead4]/30 shrink-0"
        />
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#5eead4] uppercase tracking-wider mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5eead4]" /> {PROFILE.status}
          </span>
          <h3 className="font-display text-2xl font-bold text-white">{PROFILE.name}</h3>
          <p className="text-sm text-white/55">{PROFILE.title}</p>
          <p className="text-xs text-white/35 flex items-center gap-1 mt-1">
            <MapPin size={12} /> {PROFILE.location}
          </p>
        </div>
      </div>

      <p className="text-sm text-white/65 leading-relaxed">{PROFILE.bio[0]}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STATS.map((s) => (
          <div key={s.label} className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.06] text-center">
            <div className="font-display text-2xl font-bold text-[#5eead4]">{s.value}</div>
            <div className="text-[11px] font-mono text-white/40 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigateStation?.("projects")}
          className="px-5 py-2.5 rounded-xl bg-[#5eead4] text-[#07070a] text-xs font-bold hover:bg-[#99f6e4] transition-colors cursor-pointer"
        >
          Explore 7 Projects
        </button>
        <button
          type="button"
          onClick={() => onNavigateStation?.("contact")}
          className="px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-white text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
        >
          Open Comms Tower
        </button>
      </div>
    </div>
  );
}

function AboutContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-3 text-sm text-white/65 leading-relaxed">
        {PROFILE.bio.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      <div>
        <h4 className="text-xs font-mono text-[#5eead4] uppercase tracking-widest mb-3">
          Tech Matrix
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {TECH_STACK.map((t) => (
            <div
              key={t.name}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: t.color }} />
                <span className="text-xs font-medium text-white/85">{t.name}</span>
              </div>
              <span className="text-[10px] font-mono text-white/30">{t.category}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center">
        <p className="font-display text-base font-semibold text-white/75">
          &ldquo;{PROFILE.quote}&rdquo;
        </p>
        <p className="text-[11px] font-mono text-white/30 mt-1">— {PROFILE.quoteAuthor}</p>
      </div>
    </div>
  );
}

function ExperienceContent() {
  return (
    <div className="space-y-4">
      {EXPERIENCE.map((job) => (
        <div
          key={job.company + job.role}
          className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-[#c084fc]/35 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2.5">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-display text-base font-bold text-white">{job.role}</h4>
                {job.current && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                    Current
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-[#c084fc] font-medium">
                <span>{job.company}</span>
                {job.link && (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
            <div className="text-left sm:text-right text-[11px] font-mono text-white/40 space-y-0.5">
              <div className="flex items-center sm:justify-end gap-1">
                <Calendar size={11} /> {job.period}
              </div>
              <div className="flex items-center sm:justify-end gap-1">
                <MapPin size={11} /> {job.location}
              </div>
            </div>
          </div>
          <p className="text-xs text-white/55 leading-relaxed mb-3">{job.desc}</p>
          <div className="flex flex-wrap gap-1.5">
            {job.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-white/50 bg-white/[0.04] border border-white/[0.06]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectsContent() {
  const [selectedProject, setSelectedProject] = useState(null);

  if (selectedProject) {
    return (
      <CaseStudyDetail
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {PROJECTS.map((project) => (
        <div
          key={project.title}
          className="group rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col"
        >
          <div className="relative h-40 overflow-hidden bg-[#0a0b10]">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e16] via-transparent to-transparent" />
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h4 className="font-display text-base font-bold text-white">{project.title}</h4>
              <p className="text-[11px] font-mono text-white/40 mb-2">{project.subtitle}</p>
              <p className="text-xs text-white/55 leading-relaxed mb-3">{project.description}</p>
            </div>
            <div>
              <div className="flex flex-wrap gap-1 mb-3">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono text-white/55 bg-white/[0.04]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5eead4]/15 border border-[#5eead4]/30 text-[11px] font-semibold text-[#5eead4] hover:bg-[#5eead4]/25 transition-colors cursor-pointer"
                >
                  <FileText size={12} /> Case Study
                </button>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-white/65 hover:text-white transition-colors"
                >
                  Live Site <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function LabContent() {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-[#fbbf24]/[0.06] border border-[#fbbf24]/25">
        <div className="flex items-center gap-2.5 mb-2">
          <Box size={18} className="text-[#fbbf24]" />
          <h4 className="font-display text-base font-bold text-white">
            {CURRENT_FOCUS.mainTitle}
          </h4>
        </div>
        <p className="text-xs text-white/60 leading-relaxed mb-3">{CURRENT_FOCUS.mainDesc}</p>
        <div className="flex flex-wrap gap-1.5">
          {CURRENT_FOCUS.tags.map((t) => (
            <span
              key={t}
              className="px-2.5 py-0.5 rounded-md text-[10px] font-mono text-[#fbbf24] bg-[#fbbf24]/10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
          <Headphones size={16} className="text-[#5eead4]" />
          <div>
            <div className="text-[10px] font-mono text-white/35">LISTENING TO</div>
            <div className="text-xs font-semibold text-white">{CURRENT_FOCUS.listeningTo}</div>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
          <BookOpen size={16} className="text-[#c084fc]" />
          <div>
            <div className="text-[10px] font-mono text-white/35">READING</div>
            <div className="text-xs font-semibold text-white">{CURRENT_FOCUS.reading}</div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-xs font-mono text-[#fbbf24] uppercase tracking-widest mb-3">
          Education &amp; Certifications
        </h4>
        <div className="space-y-2.5">
          {EDUCATION.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-start gap-3"
            >
              <GraduationCap size={16} className="text-[#fbbf24] mt-0.5 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">{item.title}</span>
                  <span className="text-[10px] font-mono text-white/35 shrink-0">{item.period}</span>
                </div>
                <p className="text-[11px] text-white/50 mt-0.5">
                  {item.place}
                  {item.extra ? ` · ${item.extra}` : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactContent() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (err) setErr(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErr(null);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      const data = await res.json();
      if (res.ok || data?.ok || data?.success) {
        setOk(true);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setErr(data?.error || "Something went wrong.");
      }
    } catch {
      setErr("Network error. Please try again.");
    }
    setSending(false);
  };

  const inputCls =
    "w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-white/25 outline-none focus:border-[#38bdf8]/60";

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
      <form onSubmit={handleSubmit} className="md:col-span-3 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your Name"
            className={inputCls}
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
            className={inputCls}
          />
        </div>
        <input
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          placeholder="Subject"
          className={inputCls}
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Tell me about your project or role..."
          className={`${inputCls} resize-none`}
        />

        {ok && (
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 text-xs">
            <CheckCircle size={14} /> Transmission received! I&apos;ll reply soon.
          </div>
        )}
        {err && (
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-500/15 text-red-400 text-xs">
            <XCircle size={14} /> {err}
          </div>
        )}

        <button
          type="submit"
          disabled={sending}
          className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#38bdf8] text-[#07070a] text-xs font-bold hover:bg-[#7dd3fc] transition-colors disabled:opacity-50 cursor-pointer"
        >
          <Send size={14} /> {sending ? "Transmitting..." : "Send Transmission"}
        </button>
      </form>

      <div className="md:col-span-2 space-y-2.5">
        {SOCIALS.map((s) => {
          const Icon = SOCIAL_ICONS[s.id] ?? Mail;
          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-[#38bdf8]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon size={15} className="text-[#38bdf8] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white">{s.label}</div>
                  <div className="text-[10px] text-white/40 truncate">{s.sub}</div>
                </div>
              </div>
              <ExternalLink size={12} className="text-white/30 shrink-0" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default function StationDrawer({ stationId, onClose, onNavigateStation }) {
  const stationIdx = STATIONS.findIndex((s) => s.id === stationId);
  const station = STATIONS[stationIdx];

  useEffect(() => {
    if (!stationId) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stationId, onClose]);

  const goPrev = () => {
    const prev = STATIONS[(stationIdx - 1 + STATIONS.length) % STATIONS.length];
    onNavigateStation?.(prev.id);
  };

  const goNext = () => {
    const next = STATIONS[(stationIdx + 1) % STATIONS.length];
    onNavigateStation?.(next.id);
  };

  return (
    <AnimatePresence>
      {station && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-[#07070a]/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[85vh] rounded-3xl bg-[#0d0e16]/95 border border-white/12 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <span
                  className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold text-[#07070a]"
                  style={{ backgroundColor: station.color }}
                >
                  SECTOR {station.sector}
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-white leading-tight">
                    {station.label}
                  </h2>
                  <p className="text-[11px] font-mono text-white/40">{station.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  title="Previous Sector"
                  className="p-2 rounded-xl bg-white/[0.05] text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  title="Next Sector"
                  className="p-2 rounded-xl bg-white/[0.05] text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  title="Close (Esc)"
                  className="p-2 rounded-xl bg-white/[0.05] text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto">
              {station.id === "hub" && <HubContent onNavigateStation={onNavigateStation} />}
              {station.id === "about" && <AboutContent />}
              {station.id === "experience" && <ExperienceContent />}
              {station.id === "projects" && <ProjectsContent />}
              {station.id === "lab" && <LabContent />}
              {station.id === "contact" && <ContactContent />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
