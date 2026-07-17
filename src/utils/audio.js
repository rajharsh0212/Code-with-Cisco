// src/utils/audio.js
// Synthetic sound effects utilizing Web Audio API from reference project

let ctx = null;
let enabled = true;

function getCtx() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.error('AudioContext not supported by this browser', e);
    }
  }
  return ctx;
}

export function setAudioEnabled(val) {
  enabled = val;
  const c = getCtx();
  if (c && !val && c.state !== 'suspended') {
    c.suspend();
  } else if (c && val && c.state === 'suspended') {
    c.resume();
  }
}

export function isAudioEnabled() {
  return enabled;
}

function playBeep(freq, duration, type = 'sine', gainVal = 0.08) {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  if (c.state === 'suspended') {
    c.resume();
  }
  const osc = c.createOscillator();
  const gainNode = c.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime);
  gainNode.gain.setValueAtTime(gainVal, c.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.00001, c.currentTime + duration);

  osc.connect(gainNode);
  gainNode.connect(c.destination);

  osc.start();
  osc.stop(c.currentTime + duration);
}

export function playHover() {
  playBeep(1200, 0.04, 'sine', 0.02);
}

export function playClick() {
  playBeep(900, 0.06, 'triangle', 0.08);
}

export function playUpgrade() {
  const c = getCtx();
  if (!enabled || !c) return;
  if (c.state === 'suspended') c.resume();
  const now = c.currentTime;
  const osc = c.createOscillator();
  const gainNode = c.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(250, now);
  osc.frequency.exponentialRampToValueAtTime(900, now + 0.3);

  gainNode.gain.setValueAtTime(0.08, now);
  gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.3);

  osc.connect(gainNode);
  gainNode.connect(c.destination);

  osc.start();
  osc.stop(now + 0.32);
}

export function playSecure() {
  const c = getCtx();
  if (!enabled || !c) return;
  if (c.state === 'suspended') c.resume();
  playBeep(880, 0.12, 'sine', 0.06);
  setTimeout(() => playBeep(1174, 0.22, 'sine', 0.06), 100);
}

export function playAlarm() {
  const c = getCtx();
  if (!enabled || !c) return;
  if (c.state === 'suspended') c.resume();
  const now = c.currentTime;
  const osc = c.createOscillator();
  const gainNode = c.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(550, now);
  osc.frequency.linearRampToValueAtTime(750, now + 0.2);
  osc.frequency.linearRampToValueAtTime(550, now + 0.4);

  gainNode.gain.setValueAtTime(0.06, now);
  gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.4);

  osc.connect(gainNode);
  gainNode.connect(c.destination);

  osc.start();
  osc.stop(now + 0.42);
}

export function playExplosion() {
  const c = getCtx();
  if (!enabled || !c) return;
  if (c.state === 'suspended') c.resume();
  
  const bufferSize = c.sampleRate * 0.4;
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = c.createBufferSource();
  noise.buffer = buffer;

  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(500, c.currentTime);
  filter.frequency.exponentialRampToValueAtTime(30, c.currentTime + 0.3);

  const gainNode = c.createGain();
  gainNode.gain.setValueAtTime(0.12, c.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.00001, c.currentTime + 0.35);

  noise.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(c.destination);

  noise.start();
}

// Keep matching compatibility functions
export function playCorrect() {
  playSecure();
}

export function playWrong() {
  playExplosion();
}

export function playIgnore() {
  playBeep(300, 0.1, 'sawtooth', 0.1);
}

export function playTick() {
  playBeep(800, 0.02, 'square', 0.05);
}

export function playLevelComplete() {
  playSecure();
}
