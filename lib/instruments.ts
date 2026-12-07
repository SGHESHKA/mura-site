"use client";

/**
 * Synthesised voices of Kazakh instruments (Web Audio API).
 * No recordings are shipped: every sound is generated in the browser, so the
 * UI must label them as approximations, not as recordings of real players.
 */

export type InstrumentId = "dombra" | "kobyz" | "sybyzgy" | "shankobyz" | "dauylpaz";

type AudioCtor = typeof AudioContext;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let send: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor: AudioCtor | undefined = window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 4;
    master = ctx.createGain();
    master.gain.value = 0.8;
    master.connect(comp).connect(ctx.destination);
    // small room reverb from a decaying noise impulse
    const verb = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 1.8);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    verb.buffer = ir;
    send = ctx.createGain();
    send.gain.value = 0.22;
    send.connect(verb).connect(comp);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export const audioSupported = () => typeof window !== "undefined" && !!(window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext);

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

function noise(c: AudioContext) {
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const n = c.createBufferSource();
  n.buffer = noiseBuf;
  n.loop = true;
  return n;
}

/** A bus per performance, so a piece can be faded out and dropped at once. */
type Bus = { out: GainNode; c: AudioContext; t0: number };
function bus(c: AudioContext): Bus {
  const out = c.createGain();
  out.connect(master!);
  out.connect(send!);
  return { out, c, t0: c.currentTime + 0.06 };
}

/* ── Dombra: Karplus–Strong plucked string ─────────────────── */
const ksCache = new Map<string, AudioBuffer>();
function ksBuffer(c: AudioContext, f: number, dur = 1.8) {
  const key = `${Math.round(f * 10)}`;
  const hit = ksCache.get(key);
  if (hit) return hit;
  const sr = c.sampleRate;
  const n = Math.max(2, Math.round(sr / f));
  const len = Math.floor(sr * dur);
  const buf = c.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  const line = new Float32Array(n);
  let prev = 0;
  for (let i = 0; i < n; i++) {
    // slightly low-passed noise burst: a gut/nylon string plucked with a finger
    const r = Math.random() * 2 - 1;
    prev = prev * 0.45 + r * 0.55;
    line[i] = prev;
  }
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const cur = line[idx];
    const nxt = line[(idx + 1) % n];
    out[i] = cur;
    line[idx] = 0.997 * 0.5 * (cur + nxt);
    idx = (idx + 1) % n;
  }
  ksCache.set(key, buf);
  return buf;
}

function pluck(b: Bus, midi: number, at: number, vel = 0.7) {
  const { c } = b;
  const src = c.createBufferSource();
  src.buffer = ksBuffer(c, hz(midi));
  const body = c.createBiquadFilter();
  body.type = "peaking";
  body.frequency.value = 230;
  body.Q.value = 1.2;
  body.gain.value = 6;
  const top = c.createBiquadFilter();
  top.type = "lowpass";
  top.frequency.value = 3800;
  const g = c.createGain();
  g.gain.value = vel;
  src.connect(body).connect(top).connect(g).connect(b.out);
  src.start(at);
  src.stop(at + 1.8);
}

/** Both strings struck together (қағыс). Frets move both strings equally. */
const DOMBRA_LOW = 50; // D3
const DOMBRA_HIGH = 55; // G3 — tuned a fourth apart
function strum(b: Bus, fret: number, at: number, dir: "down" | "up", vel = 0.7) {
  const order = dir === "down" ? [DOMBRA_LOW, DOMBRA_HIGH] : [DOMBRA_HIGH, DOMBRA_LOW];
  order.forEach((m, i) => pluck(b, m + fret, at + i * 0.012, vel * (i ? 0.85 : 1)));
}

function playDombra(b: Bus) {
  // An original practice phrase in a küy-like gallop: [fret, beats]
  const phrase: [number, number][] = [
    [0, 1], [0, 0.5], [0, 0.5], [2, 1], [3, 0.5], [2, 0.5],
    [5, 1], [3, 0.5], [2, 0.5], [0, 1], [0, 1],
    [7, 1], [5, 0.5], [7, 0.5], [8, 1], [7, 0.5], [5, 0.5],
    [3, 1], [2, 0.5], [3, 0.5], [0, 2],
  ];
  const beat = 0.34;
  let t = b.t0;
  for (const [fret, beats] of phrase) {
    // down–up–down strokes subdivide each beat, as in the right-hand technique
    const strokes = beats >= 1 ? 3 : 2;
    const step = (beat * beats) / strokes;
    for (let s = 0; s < strokes; s++) strum(b, fret, t + s * step, s % 2 ? "up" : "down", s === 0 ? 0.8 : 0.5);
    t += beat * beats;
  }
  return t - b.t0 + 1.4;
}

/* ── Kobyz: bowed horsehair strings ───────────────────────── */
function bowed(b: Bus, notes: [number, number][], drone: number | null, opts: { formants: [number, number][]; vib: number; rasp: number }) {
  const { c } = b;
  const dur = notes.reduce((s, [, d]) => s + d, 0);
  const end = b.t0 + dur;
  const voice = c.createGain();
  voice.gain.setValueAtTime(0, b.t0);
  voice.gain.linearRampToValueAtTime(0.55, b.t0 + 0.35);
  voice.gain.setValueAtTime(0.55, end - 0.4);
  voice.gain.linearRampToValueAtTime(0, end);
  const mix = c.createGain();
  mix.gain.value = 0.12;
  for (const [f, q] of opts.formants) {
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = f;
    bp.Q.value = q;
    mix.connect(bp).connect(voice);
  }
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 900;
  mix.connect(lp).connect(voice);
  voice.connect(b.out);

  const lfo = c.createOscillator();
  lfo.frequency.value = 5.2;
  const lfoAmt = c.createGain();
  lfoAmt.gain.value = opts.vib;
  lfo.connect(lfoAmt);
  lfo.start(b.t0);
  lfo.stop(end);

  [0, 7].forEach((det) => {
    const o = c.createOscillator();
    o.type = "sawtooth";
    o.detune.value = det;
    lfoAmt.connect(o.detune);
    let t = b.t0;
    o.frequency.setValueAtTime(hz(notes[0][0]), t);
    for (const [m, d] of notes) {
      o.frequency.setTargetAtTime(hz(m), t, 0.035); // slight glide between notes
      t += d;
    }
    o.connect(mix);
    o.start(b.t0);
    o.stop(end);
  });

  // bow and hair noise
  const n = noise(c);
  const nb = c.createBiquadFilter();
  nb.type = "bandpass";
  nb.frequency.value = 2600;
  nb.Q.value = 0.8;
  const ng = c.createGain();
  ng.gain.value = opts.rasp;
  n.connect(nb).connect(ng).connect(voice);
  n.start(b.t0);
  n.stop(end);

  if (drone !== null) {
    const d = c.createOscillator();
    d.type = "sawtooth";
    d.frequency.value = hz(drone);
    const dl = c.createBiquadFilter();
    dl.type = "lowpass";
    dl.frequency.value = 500;
    const dg = c.createGain();
    dg.gain.value = 0.05;
    d.connect(dl).connect(dg).connect(voice);
    d.start(b.t0);
    d.stop(end);
  }
  return dur + 0.3;
}

function playKobyz(b: Bus) {
  const n: [number, number][] = [
    [57, 1.2], [60, 0.6], [62, 0.6], [64, 1.4], [62, 0.5], [60, 0.5], [62, 1.6],
    [57, 0.8], [60, 0.8], [59, 0.5], [57, 2.2],
  ];
  return bowed(b, n, 50, { formants: [[480, 3], [1150, 4], [2500, 5]], vib: 9, rasp: 0.05 });
}

/* ── Sybyzgy: end-blown flute with a throat drone ─────────── */
function playSybyzgy(b: Bus) {
  const { c } = b;
  const notes: [number, number][] = [
    [74, 0.9], [76, 0.45], [77, 0.45], [79, 1.2], [77, 0.4], [76, 0.4], [74, 1.4],
    [81, 0.9], [79, 0.45], [77, 0.45], [76, 0.9], [74, 2],
  ];
  const dur = notes.reduce((s, [, d]) => s + d, 0);
  const end = b.t0 + dur;
  const out = c.createGain();
  out.gain.value = 0.9;
  out.connect(b.out);

  const lfo = c.createOscillator();
  lfo.frequency.value = 5.6;
  const amt = c.createGain();
  amt.gain.value = 12;
  lfo.connect(amt);
  lfo.start(b.t0);
  lfo.stop(end);

  let t = b.t0;
  for (const [m, d] of notes) {
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(hz(m) * 0.985, t); // breath scoop into the note
    o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.07);
    amt.connect(o.detune);
    const h = c.createOscillator();
    h.type = "triangle";
    h.frequency.value = hz(m) * 2;
    const hg = c.createGain();
    hg.gain.value = 0.06;
    const g = c.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.06);
    g.gain.setValueAtTime(0.2, t + d - 0.06);
    g.gain.linearRampToValueAtTime(0, t + d + 0.02);
    o.connect(g);
    h.connect(hg).connect(g);
    g.connect(out);
    o.start(t);
    h.start(t);
    o.stop(t + d + 0.05);
    h.stop(t + d + 0.05);
    // breath
    const n = noise(c);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = hz(m) * 1.5;
    bp.Q.value = 1.4;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0, t);
    ng.gain.linearRampToValueAtTime(0.06, t + 0.03);
    ng.gain.linearRampToValueAtTime(0.025, t + 0.15);
    ng.gain.linearRampToValueAtTime(0, t + d);
    n.connect(bp).connect(ng).connect(out);
    n.start(t);
    n.stop(t + d + 0.05);
    t += d;
  }
  // the player's hummed drone (бурдон)
  const hum = c.createOscillator();
  hum.type = "sawtooth";
  hum.frequency.value = hz(50);
  const hl = c.createBiquadFilter();
  hl.type = "lowpass";
  hl.frequency.value = 420;
  const hg = c.createGain();
  hg.gain.setValueAtTime(0, b.t0);
  hg.gain.linearRampToValueAtTime(0.05, b.t0 + 0.4);
  hg.gain.setValueAtTime(0.05, end - 0.3);
  hg.gain.linearRampToValueAtTime(0, end);
  hum.connect(hl).connect(hg).connect(out);
  hum.start(b.t0);
  hum.stop(end);
  return dur + 0.4;
}

/* ── Shankobyz: jaw harp, mouth shapes the overtones ──────── */
function twang(b: Bus, at: number, formFrom: number, formTo: number, len = 0.42, vel = 0.6) {
  const { c } = b;
  const o = c.createOscillator();
  o.type = "sawtooth";
  o.frequency.value = hz(43); // G2 — fixed fundamental of the reed
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 9;
  bp.frequency.setValueAtTime(formFrom, at);
  bp.frequency.exponentialRampToValueAtTime(formTo, at + len * 0.8);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 260;
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(vel, at + 0.004);
  g.gain.exponentialRampToValueAtTime(0.08, at + len);
  g.gain.exponentialRampToValueAtTime(0.0005, at + len + 0.25);
  const bg = c.createGain();
  bg.gain.value = 1.6;
  o.connect(bp).connect(bg).connect(g);
  o.connect(lp).connect(g);
  g.connect(b.out);
  o.start(at);
  o.stop(at + len + 0.3);
}
function playShankobyz(b: Bus) {
  const pattern: [number, number, number][] = [
    [0, 500, 1400], [0.36, 900, 600], [0.54, 700, 1600], [0.9, 1600, 800],
    [1.26, 500, 1200], [1.44, 1200, 700], [1.8, 800, 1900], [2.16, 1900, 700],
    [2.52, 500, 1400], [2.7, 900, 600], [3.06, 700, 1700], [3.42, 1700, 900],
    [3.78, 600, 1300], [3.96, 1300, 600], [4.32, 800, 2000],
  ];
  pattern.forEach(([t, a, z], i) => twang(b, b.t0 + t, a, z, i === pattern.length - 1 ? 0.9 : 0.42, i % 2 ? 0.45 : 0.65));
  return 4.32 + 1.3;
}

/* ── Dauylpaz: signal kettle drum ─────────────────────────── */
function hit(b: Bus, at: number, vel = 0.9, pitch = 120) {
  const { c } = b;
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(pitch, at);
  o.frequency.exponentialRampToValueAtTime(pitch * 0.45, at + 0.22);
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(vel, at + 0.003);
  g.gain.exponentialRampToValueAtTime(0.001, at + 0.65);
  o.connect(g).connect(b.out);
  o.start(at);
  o.stop(at + 0.7);
  const n = noise(c);
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 850;
  bp.Q.value = 0.9;
  const ng = c.createGain();
  ng.gain.setValueAtTime(vel * 0.5, at);
  ng.gain.exponentialRampToValueAtTime(0.001, at + 0.09);
  n.connect(bp).connect(ng).connect(b.out);
  n.start(at);
  n.stop(at + 0.12);
}
function playDauylpaz(b: Bus) {
  // gallop rhythm: ta-ta-DUM, twice, then a signal roll
  const seq: [number, number, number][] = [
    [0, 0.5, 130], [0.16, 0.5, 130], [0.32, 1, 105], [0.8, 0.5, 130], [0.96, 0.5, 130], [1.12, 1, 105],
    [1.6, 0.5, 130], [1.76, 0.5, 130], [1.92, 1, 105], [2.4, 0.5, 130], [2.56, 0.5, 130], [2.72, 1, 105],
  ];
  seq.forEach(([t, v, p]) => hit(b, b.t0 + t, v, p));
  for (let i = 0; i < 14; i++) hit(b, b.t0 + 3.2 + i * 0.07, 0.25 + i * 0.04, 125);
  hit(b, b.t0 + 4.25, 1, 95);
  return 5;
}

const PIECES: Record<InstrumentId, (b: Bus) => number> = {
  dombra: playDombra,
  kobyz: playKobyz,
  sybyzgy: playSybyzgy,
  shankobyz: playShankobyz,
  dauylpaz: playDauylpaz,
};

/* ── Public API ────────────────────────────────────────────── */
type Playing = { id: InstrumentId; bus: Bus; timer: number };
let current: Playing | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function subscribePlaying(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
export const nowPlaying = (): InstrumentId | null => current?.id ?? null;

function release(b: Bus) {
  const t = b.c.currentTime;
  b.out.gain.cancelScheduledValues(t);
  b.out.gain.setValueAtTime(b.out.gain.value, t);
  b.out.gain.linearRampToValueAtTime(0, t + 0.15);
  window.setTimeout(() => b.out.disconnect(), 400);
}

export function stopAll() {
  if (!current) return;
  window.clearTimeout(current.timer);
  release(current.bus);
  current = null;
  emit();
}

/** Plays a short sample phrase for the instrument. Returns false if audio is unavailable. */
export function playInstrument(id: InstrumentId) {
  const c = audio();
  if (!c) return false;
  stopAll();
  const b = bus(c);
  const dur = PIECES[id](b);
  const timer = window.setTimeout(() => {
    if (current?.bus === b) {
      current = null;
      emit();
    }
  }, dur * 1000);
  current = { id, bus: b, timer };
  emit();
  return true;
}

export function toggleInstrument(id: InstrumentId) {
  if (current?.id === id) stopAll();
  else playInstrument(id);
}

/** Pluck one open dombra string (0 = lower, 1 = upper), optionally fretted. */
export function pluckString(string: 0 | 1, fret = 0) {
  const c = audio();
  if (!c) return;
  const b = bus(c);
  pluck(b, (string ? DOMBRA_HIGH : DOMBRA_LOW) + fret, c.currentTime + 0.01, 0.85);
  window.setTimeout(() => b.out.disconnect(), 2200);
}

/** Tiny feedback sounds for games. */
export const sfx = {
  correct() {
    const c = audio();
    if (!c) return;
    const b = bus(c);
    b.out.gain.value = 0.7;
    strum(b, 7, c.currentTime + 0.01, "down", 0.6);
    strum(b, 12, c.currentTime + 0.13, "down", 0.6);
    window.setTimeout(() => b.out.disconnect(), 2200);
  },
  wrong() {
    const c = audio();
    if (!c) return;
    const b = bus(c);
    b.out.gain.value = 0.7;
    hit(b, c.currentTime + 0.01, 0.8, 90);
    window.setTimeout(() => b.out.disconnect(), 1000);
  },
  fanfare() {
    const c = audio();
    if (!c) return;
    const b = bus(c);
    [0, 3, 5, 7, 12].forEach((f, i) => strum(b, f, c.currentTime + 0.02 + i * 0.14, "down", 0.6));
    window.setTimeout(() => b.out.disconnect(), 3000);
  },
};
