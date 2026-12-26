import { ArrowLeft, ExternalLink, Layers, Target, CheckCircle2, Sparkles } from "lucide-react";

export default function CaseStudyDetail({ project, onBack }) {
  if (!project) return null;
  const cs = project.caseStudy;

  return (
    <div className="space-y-5">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to Projects
        </button>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5eead4] text-[#07070a] text-xs font-bold hover:bg-[#99f6e4] transition-colors"
        >
          Visit Live Site <ExternalLink size={13} />
        </a>
      </div>

      {/* Hero Banner */}
      <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden border border-white/10 bg-[#0a0b10]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e16] via-[#0d0e16]/40 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            {cs?.role && (
              <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#5eead4]/20 text-[#5eead4] border border-[#5eead4]/30 mb-1.5">
                {cs.role}
              </span>
            )}
            <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
            <p className="text-xs font-mono text-white/55">{project.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-0.5 rounded-md text-[10px] font-mono text-white/80 bg-[#0d0e16]/80 border border-white/15"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Structured Engineering Breakdown */}
      {cs && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#fb7185] uppercase tracking-wider mb-2">
                <Target size={14} /> Problem
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{cs.problem}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#c084fc] uppercase tracking-wider mb-2">
                <Layers size={14} /> Architecture
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{cs.architecture}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-mono text-[#5eead4] uppercase tracking-wider mb-3">
              <CheckCircle2 size={14} /> Key Engineering Highlights
            </div>
            <ul className="space-y-2">
              {cs.highlights?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5eead4] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-[#5eead4]/[0.06] border border-[#5eead4]/25">
            <div className="flex items-center gap-2 text-xs font-mono text-[#5eead4] uppercase tracking-wider mb-1.5">
              <Sparkles size={14} /> Outcome
            </div>
            <p className="text-xs text-white/85 leading-relaxed">{cs.outcome}</p>
          </div>
        </div>
      )}
    </div>
  );
}
