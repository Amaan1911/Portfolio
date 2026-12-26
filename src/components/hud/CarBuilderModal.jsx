// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { X, Wrench, RotateCcw } from "lucide-react";
import { CAR_PRESETS, DEFAULT_CAR_CONFIG } from "../../_helpers/constants";

export default function CarBuilderModal({ isOpen, onClose, carConfig, onChangeCarConfig }) {
  const updateField = (key, value) => {
    onChangeCarConfig?.({ ...carConfig, [key]: value });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.25 }}
          className="fixed top-20 right-4 bottom-20 z-40 w-[calc(100vw-2rem)] sm:w-88 rounded-3xl bg-[#0d0e16]/92 backdrop-blur-xl border border-white/12 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#5eead4]/15 text-[#5eead4]">
                <Wrench size={16} />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white leading-tight">
                  Custom Garage
                </h3>
                <p className="text-[11px] font-mono text-white/40">Live 3D Car Builder</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                title="Reset to Default"
                onClick={() => onChangeCarConfig?.(DEFAULT_CAR_CONFIG)}
                className="p-2 rounded-xl bg-white/[0.05] text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                title="Close Garage"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/[0.05] text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Controls */}
          <div className="p-5 overflow-y-auto space-y-6 flex-1">
            {/* Paint */}
            <div>
              <span className="text-[11px] font-mono text-[#5eead4] uppercase tracking-widest block mb-2.5">
                Body Paint
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CAR_PRESETS.paints.map((p) => {
                  const selected = carConfig?.paint === p.hex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => updateField("paint", p.hex)}
                      className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#5eead4] bg-white/[0.08]"
                          : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"
                      }`}
                    >
                      <span
                        className="block w-full h-4 rounded-md mb-1.5 border border-white/15"
                        style={{ backgroundColor: p.hex }}
                      />
                      <span className="text-[10px] font-medium text-white/80 block truncate">
                        {p.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Body Kit */}
            <div>
              <span className="text-[11px] font-mono text-[#c084fc] uppercase tracking-widest block mb-2.5">
                Body Kit
              </span>
              <div className="space-y-2">
                {CAR_PRESETS.kits.map((k) => {
                  const selected = carConfig?.kit === k.id;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => updateField("kit", k.id)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#c084fc] bg-[#c084fc]/10"
                          : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"
                      }`}
                    >
                      <div className="text-xs font-semibold text-white">{k.name}</div>
                      <div className="text-[10px] text-white/40">{k.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rim Finish */}
            <div>
              <span className="text-[11px] font-mono text-[#fbbf24] uppercase tracking-widest block mb-2.5">
                Wheel Rims
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CAR_PRESETS.rims.map((r) => {
                  const selected = carConfig?.rim === r.hex;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => updateField("rim", r.hex)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? "border-[#fbbf24] bg-[#fbbf24]/10"
                          : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                        style={{ backgroundColor: r.hex }}
                      />
                      <span className="text-[11px] font-medium text-white/85 truncate">{r.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Neon Underglow */}
            <div>
              <span className="text-[11px] font-mono text-[#fb7185] uppercase tracking-widest block mb-2.5">
                Neon Underglow
              </span>
              <div className="flex flex-wrap gap-2">
                {CAR_PRESETS.underglows.map((u) => {
                  const selected = carConfig?.underglow === u.hex;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => updateField("underglow", u.hex)}
                      className={`px-3 py-1.5 rounded-xl border text-[11px] font-medium transition-all cursor-pointer ${
                        selected
                          ? "border-[#fb7185] bg-[#fb7185]/15 text-white"
                          : "border-white/[0.07] bg-white/[0.02] text-white/60 hover:text-white"
                      }`}
                    >
                      {u.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-3.5 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-[#5eead4] text-[#07070a] text-xs font-bold hover:bg-[#99f6e4] transition-colors cursor-pointer"
            >
              Drive This Build
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
