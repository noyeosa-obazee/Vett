let audioCtx = null;

function getCtx() {
  if (!audioCtx && typeof window !== "undefined") {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isMuted() {
  return localStorage.getItem("vett_muted") === "true";
}

export function setMuted(val) {
  localStorage.setItem("vett_muted", String(val));
}

function playTone(
  freq,
  duration = 0.08,
  type = "sine",
  volume = 0.06,
  delay = 0,
) {
  if (isMuted()) return;
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

  gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    ctx.currentTime + delay + duration,
  );

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

export const soundFx = {
  select: () => playTone(520, 0.06, "triangle", 0.05),
  next: () => {
    playTone(440, 0.06, "sine", 0.04, 0);
    playTone(660, 0.08, "sine", 0.05, 0.05);
  },
  tickWarning: () => playTone(880, 0.04, "square", 0.025),
  victory: () => {
    playTone(523.25, 0.12, "triangle", 0.07, 0);
    playTone(659.25, 0.12, "triangle", 0.07, 0.1);
    playTone(783.99, 0.14, "triangle", 0.08, 0.2);
    playTone(1046.5, 0.25, "triangle", 0.09, 0.32);
  },
  complete: () => {
    playTone(440, 0.1, "sine", 0.06, 0);
    playTone(554.37, 0.18, "sine", 0.06, 0.1);
  },
};
