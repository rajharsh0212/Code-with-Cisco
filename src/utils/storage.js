// src/utils/storage.js — localStorage persistence for game progress
// TODO(security): Only stores non-sensitive game progress data (level completions, scores).
// No auth tokens or PII are stored here.

const KEY = 'timelock-q:progress';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // localStorage might be unavailable in some environments — fail silently
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
