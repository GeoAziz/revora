import { EngineProfile } from '../data/revoraData';

interface EngineConfig {
  idleHz: number;
  peakHz: number;
  harmonicRatio: number;
  filterStart: number;
  filterPeak: number;
  duration: number;
  hasBlowOff?: boolean;
  isTurbine?: boolean;
}

const PROFILES: Record<EngineProfile, EngineConfig> = {
  v12: {
    idleHz: 78,
    peakHz: 265,
    harmonicRatio: 1.5,
    filterStart: 420,
    filterPeak: 2400,
    duration: 2.0,
  },
  v16: {
    idleHz: 68,
    peakHz: 235,
    harmonicRatio: 2.0,
    filterStart: 380,
    filterPeak: 2100,
    duration: 2.2,
  },
  v8: {
    idleHz: 46,
    peakHz: 148,
    harmonicRatio: 1.33,
    filterStart: 260,
    filterPeak: 1450,
    duration: 2.1,
  },
  turbo6: {
    idleHz: 62,
    peakHz: 205,
    harmonicRatio: 1.5,
    filterStart: 350,
    filterPeak: 2200,
    duration: 2.1,
    hasBlowOff: true,
  },
  twinTurbo: {
    idleHz: 56,
    peakHz: 185,
    harmonicRatio: 1.49,
    filterStart: 310,
    filterPeak: 1900,
    duration: 2.0,
    hasBlowOff: true,
  },
  turbine: {
    idleHz: 160,
    peakHz: 620,
    harmonicRatio: 2.5,
    filterStart: 600,
    filterPeak: 4200,
    duration: 2.2,
    isTurbine: true,
  },
};

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

export function playEngineRev(profile: EngineProfile): () => void {
  const ctx = getAudioContext();
  if (!ctx) return () => {};

  const cfg = PROFILES[profile] || PROFILES.v12;
  const now = ctx.currentTime;
  const total = cfg.duration;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.18, now + 0.14);
  master.gain.setValueAtTime(0.18, now + total * 0.62);
  master.gain.exponentialRampToValueAtTime(0.0001, now + total);
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = cfg.isTurbine ? 'bandpass' : 'lowpass';
  filter.Q.value = cfg.isTurbine ? 2.4 : 3.2;
  filter.frequency.setValueAtTime(cfg.filterStart, now);
  filter.frequency.exponentialRampToValueAtTime(cfg.filterPeak, now + total * 0.45);
  filter.frequency.exponentialRampToValueAtTime(cfg.filterStart * 1.15, now + total * 0.92);
  filter.connect(master);

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = cfg.isTurbine ? 'sine' : 'sawtooth';
  osc2.type = cfg.isTurbine ? 'triangle' : 'triangle';

  // Rev curve: idle -> blip -> peak -> settle
  const tBlip = now + 0.16;
  const tPeak = now + total * 0.48;
  const tEnd = now + total;

  osc1.frequency.setValueAtTime(cfg.idleHz, now);
  osc1.frequency.exponentialRampToValueAtTime(cfg.idleHz * 1.35, tBlip);
  osc1.frequency.exponentialRampToValueAtTime(cfg.peakHz, tPeak);
  osc1.frequency.exponentialRampToValueAtTime(cfg.idleHz * 1.1, tEnd);

  osc2.frequency.setValueAtTime(cfg.idleHz * cfg.harmonicRatio, now);
  osc2.frequency.exponentialRampToValueAtTime(cfg.idleHz * cfg.harmonicRatio * 1.35, tBlip);
  osc2.frequency.exponentialRampToValueAtTime(cfg.peakHz * cfg.harmonicRatio, tPeak);
  osc2.frequency.exponentialRampToValueAtTime(cfg.idleHz * cfg.harmonicRatio * 1.1, tEnd);

  const g2 = ctx.createGain();
  g2.gain.value = 0.55;
  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(tEnd + 0.05);
  osc2.stop(tEnd + 0.05);

  // Optional turbo blow-off chirp on throttle lift
  if (cfg.hasBlowOff) {
    const bufferSize = Math.floor(ctx.sampleRate * 0.28);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(3400, tPeak + 0.04);
    bp.frequency.exponentialRampToValueAtTime(1400, tPeak + 0.3);
    bp.Q.value = 4;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, tPeak + 0.03);
    ng.gain.linearRampToValueAtTime(0.16, tPeak + 0.07);
    ng.gain.exponentialRampToValueAtTime(0.001, tPeak + 0.32);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    noise.start(tPeak + 0.04);
  }

  return () => {
    try {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
      osc1.stop(ctx.currentTime + 0.08);
      osc2.stop(ctx.currentTime + 0.08);
    } catch {
      // Ignore already-stopped oscillators
    }
  };
}
