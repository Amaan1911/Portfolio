import { motion } from "framer-motion";
import { GraduationCap, School, Award, BookOpen } from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const data = [
  { icon: GraduationCap, title: "BCA (Bachelor of Computer Applications)", place: "IGNOU University", period: "2022 - 2026", type: "Graduation" },
  { icon: BookOpen, title: "Full Stack Development Diploma", place: "Yhills, Noida", period: "2024", type: "Diploma" },
  { icon: BookOpen, title: "MERN Stack Development Course", place: "Acciojob, Noida", period: "Dec 2024 - Aug 2025", extra: "Weekends Batch", type: "Professional" },
  { icon: Award, title: "C++ Certification", place: "Smart Computer, Delhi", period: "Completed", type: "Certification" },
  { icon: School, title: "School Pass Out", place: "Senior Secondary", period: "2022", type: "School" },
];

export default function Education() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div initial="hidden" animate="show" variants={stagger} className="mb-16">
          <motion.span variants={fadeUp} className="inline-flex items-center gap-2 text-xs font-mono text-[#5eead4] tracking-[0.2em] uppercase mb-5">
            <span className="w-8 h-px bg-[#5eead4]/60" /> Education
          </motion.span>
          <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl font-extrabold text-white leading-[0.9] mb-5">
            Learning<br /><span className="text-outline">journey.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-white/35 max-w-lg">Formal education, professional courses, and hands-on learning.</motion.p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[19px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-[#5eead4]/30 via-[#c084fc]/20 to-transparent" />
          <div className="space-y-8">
            {data.map((item, i) => {
              const Icon = item.icon;
              const left = i % 2 === 0;
              return (
                <motion.div key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${left ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 top-2 z-10">
                    <div className="w-[9px] h-[9px] rounded-full bg-[#5eead4] ring-4 ring-[#07070a]" />
                  </div>
                  <div className="w-10 flex-shrink-0 md:hidden" />
                  <div className={`flex-1 md:w-[calc(50%-40px)] ${left ? "md:pr-12" : "md:pl-12"}`}>
                    <div className="glass glass-hover rounded-2xl p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2.5 rounded-xl bg-[#5eead4]/10 border border-[#5eead4]/10 flex-shrink-0"><Icon size={18} className="text-[#5eead4]" /></div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-mono text-[#5eead4]/70 tracking-wider uppercase">{item.type}</span>
                          <h3 className="text-base font-semibold text-white mt-1 mb-1">{item.title}</h3>
                          <p className="text-sm text-white/40">{item.place}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs font-mono text-white/25">{item.period}</span>
                            {item.extra && <><span className="text-white/10">|</span><span className="text-xs text-white/25">{item.extra}</span></>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block flex-1 md:w-[calc(50%-40px)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
