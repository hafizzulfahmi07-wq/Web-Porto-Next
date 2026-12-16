"use client";

type SfxKind = "click" | "open" | "close" | "step" | "success";

let audioCtx: AudioContext | null = null;
let enabled = false;
const listeners = new Set<(val: boolean) => void>();

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function isSfxEnabled(): boolean {
  return enabled;
}

export function setSfxEnabled(next: boolean): void {
  enabled = next;
  if (next) {
    playTone(587.33, 0.055, "square", 0.045, 0);
    playTone(880, 0.08, "square", 0.045, 0.05);
  }
  listeners.forEach((cb) => cb(next));
}

export function subscribeSfx(cb: (val: boolean) => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType,
  gainVal: number,
  delay = 0
): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playSfx(kind: SfxKind): void {
  if (!enabled) return;
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  switch (kind) {
    case "click":
      playTone(523.25, 0.045, "square", 0.035);
      break;
    case "step":
      playTone(659.25, 0.045, "square", 0.035);
      break;
    case "open":
      playTone(440, 0.05, "square", 0.035, 0);
      playTone(659.25, 0.07, "square", 0.035, 0.045);
      break;
    case "close":
      playTone(523.25, 0.045, "square", 0.03, 0);
      playTone(349.23, 0.065, "square", 0.03, 0.04);
      break;
    case "success":
      playTone(523.25, 0.05, "square", 0.04, 0);
      playTone(659.25, 0.05, "square", 0.04, 0.05);
      playTone(783.99, 0.09, "square", 0.04, 0.1);
      break;
  }
}
