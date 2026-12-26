import { motion, AnimatePresence } from "framer-motion";
import { Mail, Github, Linkedin, Send, CheckCircle, XCircle, User, MessageSquare, ArrowUpRight } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";
import { useState, useEffect } from "react";

const FORMSPREE = "https://formspree.io/f/xwvvewva";
const inputCls = "w-full px-4 py-3.5 bg-white/[0.02] border border-white/[0.06] rounded-xl text-white text-sm placeholder-white/15 outline-none focus:border-[#5eead4]/40 focus:bg-white/[0.04] focus:ring-1 focus:ring-[#5eead4]/20 transition-all duration-300";

const socials = [
  { href: "https://mail.google.com/mail/?view=cm&fs=1&to=amaansheikhbrothers@gmail.com", Icon: Mail, label: "Email", sub: "amaansheikhbrothers@gmail.com", hc: "group-hover:text-red-400" },
  { href: "https://github.com/Amaan1911", Icon: Github, label: "GitHub", sub: "@Amaan1911", hc: "group-hover:text-white" },
  { href: "https://www.linkedin.com/in/amaan-sheikh-3b25a2317/", Icon: Linkedin, label: "LinkedIn", sub: "Amaan Sheikh", hc: "group-hover:text-blue-400" },
  { href: "https://wa.me/qr/VYUIPCRU4S2ZF1", Icon: BsWhatsapp, label: "WhatsApp", sub: "Quick Chat", hc: "group-hover:text-green-400" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState(null);

  const change = (e) => { setForm(f => ({ ...f, [e.target.name]: e.target.value })); if (err) setErr(null); };

  const submit = async (e) => {
    e.preventDefault(); setSending(true); setErr(null);
    try {
      const fd = new FormData(); Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      const res = await fetch(FORMSPREE, { method: "POST", headers: { Accept: "application/json" }, body: fd });
      const data = await res.json();
      if (res.ok || data.ok || data.success) { setOk(true); setForm({ name: "", email: "", subject: "", message: "" }); setTimeout(() => setOk(false), 5000); }
      else setErr(data.error || "Something went wrong.");
    } catch { setErr("Network error."); }
    setSending(false);
  };

  useEffect(() => { if (ok) document.activeElement?.blur(); }, [ok]);

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-[#5eead4] tracking-[0.2em] uppercase mb-5">
            <span className="w-8 h-px bg-[#5eead4]/60" /> Contact
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-extrabold text-white leading-[0.9] mb-5">
            Let's work<br /><span className="text-outline">together.</span>
          </h1>
          <p className="text-white/35 text-lg max-w-md">Have a project? I'd love to hear about it.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-3">
            <div className="glass rounded-3xl p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-[#5eead4]/10 border border-[#5eead4]/15"><MessageSquare size={18} className="text-[#5eead4]" /></div>
                <div><h3 className="text-lg font-semibold text-white">Send a message</h3><p className="text-xs text-white/25 font-mono">Response within 24hrs</p></div>
              </div>
              <form onSubmit={submit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div><label className="flex items-center gap-1.5 text-[10px] font-mono text-white/30 mb-2 uppercase tracking-wider"><User size={10} /> Name</label><input name="name" value={form.name} onChange={change} required placeholder="John Doe" className={inputCls} /></div>
                  <div><label className="flex items-center gap-1.5 text-[10px] font-mono text-white/30 mb-2 uppercase tracking-wider"><Mail size={10} /> Email</label><input name="email" type="email" value={form.email} onChange={change} required placeholder="john@example.com" className={inputCls} /></div>
                </div>
                <div><label className="flex items-center gap-1.5 text-[10px] font-mono text-white/30 mb-2 uppercase tracking-wider"><MessageSquare size={10} /> Subject</label><input name="subject" value={form.subject} onChange={change} required placeholder="Project Inquiry" className={inputCls} /></div>
                <div><label className="flex items-center gap-1.5 text-[10px] font-mono text-white/30 mb-2 uppercase tracking-wider"><MessageSquare size={10} /> Message</label><textarea name="message" value={form.message} onChange={change} required rows={5} placeholder="Tell me about your project..." className={`${inputCls} resize-none`} /></div>
                <AnimatePresence mode="wait">
                  {ok && <motion.div key="ok" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/15 text-emerald-400 text-sm"><CheckCircle size={16} /> Sent! I'll get back soon.</motion.div>}
                  {err && <motion.div key="err" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/15 text-red-400 text-sm"><XCircle size={16} /> {err}</motion.div>}
                </AnimatePresence>
                <motion.button type="submit" disabled={sending || ok} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#5eead4] text-[#07070a] text-sm font-bold hover:bg-[#99f6e4] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-[#5eead4]/20">
                  {sending ? <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-[#07070a] border-t-transparent rounded-full" /> Sending...</> : ok ? <><CheckCircle size={16} /> Sent!</> : <><Send size={16} /> Send Message</>}
                </motion.button>
              </form>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 flex flex-col gap-4">
            <div className="glass rounded-2xl p-6 border border-emerald-500/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute h-full w-full rounded-full bg-emerald-400 opacity-60" /><span className="relative rounded-full h-2.5 w-2.5 bg-emerald-500" /></span>
                <span className="text-sm font-semibold text-emerald-400">Available for Work</span>
              </div>
              <p className="text-xs text-white/30">Accepting new projects and collaborations.</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <h4 className="text-[10px] font-mono text-white/25 uppercase tracking-[0.2em] mb-4">Connect</h4>
              <div className="space-y-2">
                {socials.map(({ href, Icon, label, sub, hc }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className={`group flex items-center justify-between p-3 rounded-xl border border-white/[0.04] text-white/40 hover:bg-white/[0.02] transition-all ${hc}`}>
                    <div className="flex items-center gap-3"><div className="p-1.5 rounded-lg bg-white/[0.04]"><Icon size={14} /></div><div><div className="text-sm font-medium text-white/70">{label}</div><div className="text-[10px] text-white/20 truncate max-w-[130px]">{sub}</div></div></div>
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <h4 className="text-[10px] font-mono text-white/25 uppercase tracking-[0.2em] mb-3">Location</h4>
              <p className="text-sm text-white/50">India, working worldwide</p>
              <div className="mt-4 pt-4 border-t border-white/[0.04]">
                <h4 className="text-[10px] font-mono text-white/25 uppercase tracking-[0.2em] mb-3">Preferred</h4>
                <p className="text-sm text-white/50">Remote / Hybrid</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
