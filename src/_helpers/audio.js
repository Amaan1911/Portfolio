let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx?.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.06, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSfx(kind, enabled = true) {
  if (!enabled) return;
  switch (kind) {
    case "click":
      playTone(620, 0.08, "triangle", 0.05);
      break;
    case "open":
      playTone(440, 0.12, "sine", 0.05, 0);
      playTone(660, 0.16, "sine", 0.05, 0.06);
      break;
    case "close":
      playTone(520, 0.1, "sine", 0.04, 0);
      playTone(340, 0.12, "sine", 0.04, 0.05);
      break;
    case "orb":
      playTone(587.33, 0.12, "sine", 0.06, 0);
      playTone(880, 0.18, "triangle", 0.06, 0.07);
      break;
    case "discover":
      playTone(523.25, 0.14, "sine", 0.06, 0);
      playTone(659.25, 0.14, "sine", 0.06, 0.08);
      playTone(783.99, 0.24, "triangle", 0.06, 0.16);
      break;
    default:
      break;
  }
}
