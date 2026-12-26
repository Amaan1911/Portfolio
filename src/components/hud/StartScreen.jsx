// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Car, LayoutGrid, Wrench, Compass, Keyboard } from "lucide-react";
import { PROFILE } from "../../_helpers/constants";

export default function StartScreen({ onStart, onQuickView }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#07070a]/75 backdrop-blur-md"
    >
      <div className="relative max-w-xl w-full rounded-3xl border border-white/10 bg-[#0d0e16]/92 p-8 md:p-10 shadow-2xl text-center overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#5eead4]/10 blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#5eead4] mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute h-full w-full rounded-full bg-[#5eead4] opacity-75" />
            <span className="relative rounded-full h-2 w-2 bg-[#5eead4]" />
          </span>
          {PROFILE.status}
        </div>

        <h1 className="font-display text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-none mb-3">
          {PROFILE.name}
        </h1>
        <p className="text-sm md:text-base text-white/60 font-medium mb-2">
          {PROFILE.title}
        </p>
        <p className="text-xs font-mono text-white/35 tracking-widest uppercase mb-8">
          3D Drive &amp; Car Garage Portfolio
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#5eead4] text-[#07070a] font-display font-bold text-sm md:text-base hover:bg-[#99f6e4] transition-all shadow-xl shadow-[#5eead4]/25 cursor-pointer"
          >
            <Car size={18} />
            Drive in 3D World
          </button>

          <button
            type="button"
            onClick={onQuickView}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/[0.06] border border-white/12 text-white/85 font-display font-semibold text-sm hover:bg-white/10 hover:text-white transition-all cursor-pointer"
          >
            <LayoutGrid size={16} />
            Quick Portfolio View
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/[0.07] text-left">
          <div className="flex items-start gap-2.5">
            <Keyboard size={15} className="text-[#5eead4] mt-0.5 shrink-0" />
            <div>
              <div className="text-[11px] font-semibold text-white/85">WASD / Click</div>
              <div className="text-[10px] text-white/40">Drive or auto-pilot</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Wrench size={15} className="text-[#c084fc] mt-0.5 shrink-0" />
            <div>
              <div className="text-[11px] font-semibold text-white/85">Car Garage</div>
              <div className="text-[10px] text-white/40">Paint, kits &amp; rims</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Compass size={15} className="text-[#fb7185] mt-0.5 shrink-0" />
            <div>
              <div className="text-[11px] font-semibold text-white/85">All Users</div>
              <div className="text-[10px] text-white/40">Switch 3D / 2D anytime</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
