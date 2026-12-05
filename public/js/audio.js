// Ink Fables · 墨韵成语
// Pentatonic Folklore Sound Effects + Gemini 3.8 Flash TTS (Zero-Overlap Voice Queue!)

let audioCtx = null;
let soundEnabled = true;
let activeAudioEl = null;
let activeAbortController = null;
let speechToken = 0; // Monotonic guard prevents 2 voices EVER playing on top of each other!
const blobCache = new Map();

const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

export const VOICE_CAST = {
  narrator: 'Aoede', // Warm Chinese folklore storyteller
  farmer: 'Puck',    // Expressive, lively farmer
  rabbit: 'Kore',    // Bright, cute wild hare
  zhangsan: 'Fenrir',// Dramatic, nervous villager
  wanger: 'Orus',    // Mischievous sneaky neighbor
  artist: 'Puck',    // Proud boastful artist
  rival: 'Charon',   // Calm witty friend
};

function getCtx() {
  if (!soundEnabled) return null;
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function stopAllVoice() {
  speechToken += 1;
  if (activeAbortController) {
    try { activeAbortController.abort(); } catch {}
    activeAbortController = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {}
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function setSoundEnabled(val) {
  soundEnabled = Boolean(val);
  if (!soundEnabled) stopAllVoice();
}

export function getStoredGeminiKey() {
  try {
    return sessionStorage.getItem('ink_fables_gemini_key') || '';
  } catch {
    return '';
  }
}

export function setStoredGeminiKey(key) {
  try {
    if (key) sessionStorage.setItem('ink_fables_gemini_key', key.trim());
    else sessionStorage.removeItem('ink_fables_gemini_key');
  } catch {}
}

export function playPluck(noteIdx = 3, duration = 0.45) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const freq = PENTATONIC[noteIdx % PENTATONIC.length];
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.15, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playClink() {
  const ctx = getCtx();
  if (!ctx) return;
  [1318.5, 1760].forEach((freq, idx) => {
    const now = ctx.currentTime + idx * 0.06;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  });
}

export function playBonk() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(68, now + 0.18);
  gain.gain.setValueAtTime(0.24, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.22);
}

export function playStampFanfare() {
  const ctx = getCtx();
  if (!ctx) return;
  [0, 2, 3, 5, 7].forEach((n, idx) => {
    setTimeout(() => playPluck(n, 0.55), idx * 90);
  });
}

export function speak(text, lang = 'zh-CN', { onStart, onEnd } = {}) {
  if (!soundEnabled || typeof window === 'undefined' || !window.speechSynthesis) {
    if (onEnd) onEnd();
    return;
  }
  stopAllVoice();
  const myToken = speechToken;
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang.startsWith('zh') ? 0.88 : 0.94;
    utter.onstart = () => {
      if (myToken === speechToken && onStart) onStart();
    };
    utter.onend = () => {
      if (myToken === speechToken && onEnd) onEnd();
    };
    utter.onerror = () => {
      if (myToken === speechToken && onEnd) onEnd();
    };
    window.speechSynthesis.speak(utter);
  } catch {
    if (onEnd) onEnd();
  }
}

export function triggerHaptic(pattern = 20) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {}
}

/**
 * Preload an array of { text, role } items into the client WAV blob cache in parallel
 * so story playback has 0ms audio latency and perfect animation sync!
 */
export async function preloadStoryAudio(items, onProgress) {
  let done = 0;
  const total = items.length;
  if (onProgress) onProgress(0, total);

  const tasks = items.map(async ({ text, role = 'narrator' }) => {
    const voiceName = VOICE_CAST[role] || VOICE_CAST.narrator;
    const cacheKey = `${voiceName}|${text}`;
    if (!blobCache.has(cacheKey)) {
      try {
        const headers = { 'Content-Type': 'application/json' };
        const userKey = getStoredGeminiKey();
        if (userKey) headers['X-Gemini-Key'] = userKey;
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers,
          body: JSON.stringify({ text, voiceName }),
        });
        if (res.ok) {
          const blob = await res.blob();
          blobCache.set(cacheKey, URL.createObjectURL(blob));
        }
      } catch {
        // graceful fallback if offline
      }
    }
    done += 1;
    if (onProgress) onProgress(done, total);
  });

  await Promise.all(tasks);
}

/**
 * Clean, zero-overlap Gemini 3.8 Flash TTS player.
 * Sends ONLY pure dialogue text so no English instructions are ever spoken aloud.
 */
export async function speakWithGemini({ text, role = 'narrator', lang = 'zh-CN', onStart, onEnd }) {
  if (!soundEnabled || !text) {
    if (onEnd) onEnd();
    return;
  }

  stopAllVoice();
  const myToken = speechToken;
  const voiceName = VOICE_CAST[role] || VOICE_CAST.narrator;
  const cacheKey = `${voiceName}|${text}`;

  try {
    let url = blobCache.get(cacheKey);
    if (!url) {
      const controller = new AbortController();
      activeAbortController = controller;
      const headers = { 'Content-Type': 'application/json' };
      const userKey = getStoredGeminiKey();
      if (userKey) headers['X-Gemini-Key'] = userKey;

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({ text, voiceName }),
      });

      if (myToken !== speechToken) return; // Cancelled while fetching!
      if (!res.ok) throw new Error(`TTS ${res.status}`);

      const blob = await res.blob();
      if (myToken !== speechToken) return;
      url = URL.createObjectURL(blob);
      blobCache.set(cacheKey, url);
    }

    if (myToken !== speechToken) return;

    const audio = new Audio(url);
    activeAudioEl = audio;
    audio.onplay = () => {
      if (myToken === speechToken && onStart) onStart();
    };
    audio.onended = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      if (myToken === speechToken && onEnd) onEnd();
    };
    audio.onerror = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      if (myToken === speechToken && onEnd) onEnd();
    };
    await audio.play();
  } catch (err) {
    if (myToken !== speechToken || err?.name === 'AbortError') return;
    speak(text, lang, { onStart, onEnd });
  }
}
