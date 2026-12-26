import { useState } from "react";
import { Car, ExternalLink, MapPin, Calendar, Mail, Github, Linkedin, FileText, X } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";
import CaseStudyDetail from "./CaseStudyDetail";
import {
  PROFILE,
  STATS,
  TECH_STACK,
  EXPERIENCE,
  PROJECTS,
  EDUCATION,
  SOCIALS,
} from "../../_helpers/constants";

const SOCIAL_ICONS = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  whatsapp: BsWhatsapp,
};

export default function QuickPortfolioView({ onSwitchTo3D }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#07070a] text-[#f0f0f5]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-[#07070a]/85 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#5eead4]" />
            <span className="font-display font-bold text-base text-white">
              {PROFILE.name}
            </span>
            <span className="hidden sm:inline text-xs font-mono text-white/40">
              · {PROFILE.title}
            </span>
          </div>

          <button
            type="button"
            onClick={onSwitchTo3D}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5eead4] text-[#07070a] text-xs font-bold hover:bg-[#99f6e4] transition-colors cursor-pointer"
          >
            <Car size={15} /> Switch to 3D Drive Mode
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-10 space-y-14">
        {/* Hero / About */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#5eead4]">
              {PROFILE.status} · {PROFILE.location}
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white leading-tight">
              {PROFILE.name}
            </h1>
            <div className="space-y-2.5 text-sm text-white/65 leading-relaxed">
              {PROFILE.bio.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-4">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="w-36 h-36 rounded-3xl object-cover border-2 border-[#5eead4]/30 shadow-xl"
            />
            <div className="grid grid-cols-2 gap-2.5 w-full">
              {STATS.map((s) => (
                <div key={s.label} className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-center">
                  <div className="font-display text-xl font-bold text-[#5eead4]">{s.value}</div>
                  <div className="text-[10px] font-mono text-white/40">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <h2 className="text-xs font-mono text-[#5eead4] uppercase tracking-widest mb-4">
            Core Technologies
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {TECH_STACK.map((t) => (
              <div
                key={t.name}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: t.color }} />
                  <span className="text-xs font-medium text-white">{t.name}</span>
                </div>
                <span className="text-[10px] font-mono text-white/35">{t.category}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-xs font-mono text-[#c084fc] uppercase tracking-widest mb-4">
            Work Experience
          </h2>
          <div className="space-y-3">
            {EXPERIENCE.map((job) => (
              <div
                key={job.company + job.role}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {job.role} · <span className="text-[#c084fc]">{job.company}</span>
                    </h3>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono text-white/40">
                    <span className="flex items-center gap-1"><Calendar size={11} /> {job.period}</span>
                    <span className="flex items-center gap-1"><MapPin size={11} /> {job.location}</span>
                  </div>
                </div>
                <p className="text-xs text-white/60 leading-relaxed mb-3">{job.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {job.tech.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-white/50 bg-white/[0.04]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-xs font-mono text-[#fb7185] uppercase tracking-widest mb-4">
            Featured Projects ({PROJECTS.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.08] flex flex-col"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-36 object-cover bg-[#0d0e16]"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{project.title}</h3>
                    <p className="text-[11px] font-mono text-white/40 mb-2">{project.subtitle}</p>
                    <p className="text-xs text-white/60 leading-relaxed mb-3">{project.description}</p>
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
                      className="inline-flex items-center gap-1 text-xs font-medium text-white/65 hover:text-white"
                    >
                      Live Site <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Contact */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
          <div>
            <h2 className="text-xs font-mono text-[#fbbf24] uppercase tracking-widest mb-4">
              Education
            </h2>
            <div className="space-y-2.5">
              {EDUCATION.map((ed) => (
                <div key={ed.title} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <div className="text-xs font-semibold text-white">{ed.title}</div>
                  <div className="text-[11px] text-white/45 mt-0.5">{ed.place} · {ed.period}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-mono text-[#38bdf8] uppercase tracking-widest mb-4">
              Connect
            </h2>
            <div className="space-y-2.5">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.id] ?? Mail;
                return (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-[#38bdf8]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={16} className="text-[#38bdf8]" />
                      <div>
                        <div className="text-xs font-semibold text-white">{s.label}</div>
                        <div className="text-[11px] text-white/45">{s.sub}</div>
                      </div>
                    </div>
                    <ExternalLink size={13} className="text-white/30" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07070a]/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0d0e16] border border-white/12 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#5eead4] uppercase tracking-widest">
                Project Case Study
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-white/[0.06] text-white/70 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <CaseStudyDetail
              project={selectedProject}
              onBack={() => setSelectedProject(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
