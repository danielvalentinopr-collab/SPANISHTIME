/**
 * Reliable Speech & Audio Playback utilities for SPANISH TIME (Castellano - es-ES).
 *
 * Uses a 3-tier playback pipeline so Oso is ALWAYS audible during calls and chats:
 *  1. Web Audio API (AudioContext.decodeAudioData -> BufferSource) — avoids HTMLAudioElement
 *     autoplay blocks, blob URL revocation races, and Safari currentTime errors.
 *  2. HTMLAudioElement using a direct data URL fallback if decodeAudioData fails.
 *  3. Browser SpeechSynthesis (locked male Castellano preference, primed on click,
 *     without the Chrome-breaking pause/resume keepAlive hack) if TTS hits 429 quota or offline.
 */

import {
  apiUrl,
  isBackendLikelyUnavailable,
  isStaticHostErrorResponse,
  markBackendAvailable,
  markBackendUnavailable,
} from "./api";

let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeAudioEl: HTMLAudioElement | null = null;
let activeBufferSource: AudioBufferSourceNode | null = null;
let activeTtsAbort: AbortController | null = null;
let safetyTimeout: ReturnType<typeof setTimeout> | null = null;
let activePlayToken = 0;
let ttsQuotaCooldownUntil = 0;
let speechPrimed = false;
let availableVoices: SpeechSynthesisVoice[] = [];

interface CachedTtsEntry {
  base64: string;
  mimeType: string;
  arrayBuffer: ArrayBuffer;
}
const ttsCache = new Map<string, CachedTtsEntry>();
const MAX_TTS_CACHE = 40;

const MALE_VOICE_HINTS = [
  "jorge",
  "pablo",
  "charon",
  "álvaro",
  "alvaro",
  "diego",
  "enrique",
  "mateo",
  "manuel",
  "juan",
  "carlos",
  "pedro",
  "miguel",
  "antonio",
  "tomás",
  "tomas",
  "raúl",
  "raul",
  "david",
  "sergio",
  "fernando",
  "alex",
  "eddy",
  "reed",
  "grandpa",
  "rocko",
  "daniel",
  "arnau",
  "alberto",
  "emilio",
  "gonzalo",
  "héctor",
  "hector",
  "jordi",
  "luis",
  "mario",
  "nicolás",
  "nicolas",
  "rafael",
  "rodrigo",
  "santiago",
  "sebastián",
  "sebastian",
  "alonso",
  "darío",
  "dario",
  "iván",
  "ivan",
  "gabriel",
  "andrés",
  "andres",
  "male",
  "hombre",
];

const FEMALE_VOICE_HINTS = [
  "mónica",
  "monica",
  "helena",
  "laura",
  "lucía",
  "lucia",
  "conchita",
  "sabina",
  "paulina",
  "marisol",
  "inés",
  "ines",
  "elvira",
  "camila",
  "sofía",
  "sofia",
  "isabela",
  "mia",
  "valeria",
  "maría",
  "maria",
  "carmen",
  "elena",
  "female",
  "mujer",
];

// Pre-load voices on browser initialization
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  const loadVoices = () => {
    try {
      availableVoices = window.speechSynthesis.getVoices();
    } catch {}
  };
  loadVoices();
  if ("onvoiceschanged" in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

// Shared Web Audio API context for chimes AND reliable TTS playback
let audioCtx: AudioContext | null = null;
function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx || audioCtx.state === "closed") {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

async function ensureAudioContextRunning(): Promise<AudioContext | null> {
  const ctx = getAudioContext();
  if (!ctx) return null;
  if (ctx.state === "suspended" || (ctx.state as string) === "interrupted") {
    try {
      await ctx.resume();
    } catch {}
  }
  return ctx;
}

/**
 * Call on direct user gestures (clicks) to wake up Web Audio API and prime SpeechSynthesis
 * so async responses after network requests play loudly without autoplay blocks.
 */
export function unlockAudio() {
  if (typeof window === "undefined") return;
  try {
    const ctx = getAudioContext();
    if (ctx) {
      if (ctx.state === "suspended" || (ctx.state as string) === "interrupted") {
        ctx.resume().catch(() => {});
      }
      // Play a silent 1-sample buffer to permanently unlock output on iOS/Safari/iframes
      const silent = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    }

    if ("speechSynthesis" in window) {
      try {
        availableVoices = window.speechSynthesis.getVoices();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        // Prime speechSynthesis once on a genuine click so async fallback speech works in Chrome/Safari
        if (!speechPrimed && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
          speechPrimed = true;
          const primer = new SpeechSynthesisUtterance(" ");
          primer.lang = "es-ES";
          primer.volume = 0;
          primer.rate = 1;
          window.speechSynthesis.speak(primer);
        }
      } catch {}
    }
  } catch {}
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function cacheTtsEntry(key: string, entry: CachedTtsEntry) {
  if (ttsCache.size >= MAX_TTS_CACHE) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, entry);
}

function pickSpanishVoice(
  voices: SpeechSynthesisVoice[],
  preferMale: boolean
): SpeechSynthesisVoice | null {
  const esSpain = voices.filter(
    (v) => v.lang === "es-ES" || v.lang === "es_ES" || v.lang.startsWith("es-ES")
  );
  const esAny = voices.filter((v) => v.lang.toLowerCase().startsWith("es"));

  const isMale = (v: SpeechSynthesisVoice) => {
    const n = v.name.toLowerCase();
    return MALE_VOICE_HINTS.some((h) => n.includes(h));
  };
  const isFemale = (v: SpeechSynthesisVoice) => {
    const n = v.name.toLowerCase();
    return FEMALE_VOICE_HINTS.some((h) => n.includes(h));
  };

  const isNatural = (v: SpeechSynthesisVoice) => {
    const n = v.name.toLowerCase();
    return n.includes("natural") || n.includes("neural") || n.includes("online") || n.includes("google") || n.includes("enhanced") || n.includes("premium");
  };

  if (preferMale) {
    return (
      esSpain.find((v) => isMale(v) && !isFemale(v) && isNatural(v)) ||
      esSpain.find((v) => isMale(v) && !isFemale(v)) ||
      esAny.find((v) => isMale(v) && !isFemale(v) && isNatural(v)) ||
      esAny.find((v) => isMale(v) && !isFemale(v)) ||
      esSpain.find((v) => !isFemale(v) && isNatural(v)) ||
      esSpain.find((v) => !isFemale(v)) ||
      esAny.find((v) => !isFemale(v)) ||
      esSpain.find((v) => isNatural(v)) ||
      esSpain[0] ||
      esAny[0] ||
      null
    );
  }

  return esSpain.find((v) => isMale(v) && isNatural(v)) || esSpain.find((v) => isMale(v)) || esSpain[0] || esAny[0] || null;
}

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/[*_#`~[\]()]/g, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function stopSpeaking() {
  activePlayToken++;

  if (activeTtsAbort) {
    try {
      activeTtsAbort.abort();
    } catch {}
    activeTtsAbort = null;
  }

  if (activeBufferSource) {
    try {
      activeBufferSource.onended = null;
      activeBufferSource.stop();
      activeBufferSource.disconnect();
    } catch {}
    activeBufferSource = null;
  }

  if (activeAudioEl) {
    try {
      activeAudioEl.onplay = null;
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
    } catch {}
    activeAudioEl = null;
  }

  if (safetyTimeout) {
    clearTimeout(safetyTimeout);
    safetyTimeout = null;
  }

  activeUtterance = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {}
  }
}

export function speakCastellano(
  text: string,
  onEnd?: () => void,
  rate = 0.95,
  preferMale = true,
  onStart?: () => void
): SpeechSynthesisUtterance | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return null;
  }

  const cleanText = cleanSpeechText(text);
  if (!cleanText) {
    onEnd?.();
    return null;
  }

  if (safetyTimeout) {
    clearTimeout(safetyTimeout);
    safetyTimeout = null;
  }

  const token = ++activePlayToken;

  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch (e) {
    console.warn("SpeechSynthesis reset warning:", e);
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = "es-ES";
  utterance.rate = rate;
  utterance.volume = 1.0;

  let chosenIsFemale = false;
  try {
    const liveVoices = window.speechSynthesis.getVoices();
    const voices = liveVoices.length > 0 ? liveVoices : availableVoices;
    if (liveVoices.length > 0) availableVoices = liveVoices;
    const picked = pickSpanishVoice(voices, preferMale);
    if (picked) {
      utterance.voice = picked;
      const n = picked.name.toLowerCase();
      chosenIsFemale = FEMALE_VOICE_HINTS.some((h) => n.includes(h));
    }
  } catch {}

  utterance.pitch = preferMale && chosenIsFemale ? 0.86 : preferMale ? 0.97 : 1.0;

  let finished = false;
  const finish = (notifyEnd: boolean) => {
    if (finished) return;
    finished = true;
    if (safetyTimeout) {
      clearTimeout(safetyTimeout);
      safetyTimeout = null;
    }
    if (activeUtterance === utterance) {
      activeUtterance = null;
    }
    if (notifyEnd && token === activePlayToken) {
      onEnd?.();
    }
  };

  utterance.onstart = () => {
    if (token === activePlayToken) onStart?.();
  };
  utterance.onend = () => finish(true);
  utterance.onerror = (err: any) => {
    const errType = err?.error || "";
    const isCanceled = errType === "canceled" || errType === "interrupted";
    if (!isCanceled) {
      console.warn("SpeechSynthesis utterance error:", errType);
    }
    finish(!isCanceled);
  };

  // Guaranteed timeout so speaking UI can never stay stuck if browser skips onend
  const estimatedMs = Math.max(4500, cleanText.length * 140 + 2000);
  safetyTimeout = setTimeout(() => {
    finish(true);
  }, estimatedMs);

  activeUtterance = utterance;
  (window as any).__activeUtterance = utterance;

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    onStart?.();
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn("Failed to speak:", err);
    finish(true);
  }

  return utterance;
}

async function playBufferViaWebAudio(
  entry: CachedTtsEntry,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<boolean> {
  const ctx = await ensureAudioContextRunning();
  if (!ctx || token !== activePlayToken) return false;

  // decodeAudioData detaches the passed ArrayBuffer, so always clone with slice(0)
  const decoded = await ctx.decodeAudioData(entry.arrayBuffer.slice(0));
  if (token !== activePlayToken) return true;

  if (ctx.state !== "running") {
    try {
      await ctx.resume();
    } catch {}
  }

  return new Promise<boolean>((resolve) => {
    if (token !== activePlayToken) {
      resolve(true);
      return;
    }

    try {
      const source = ctx.createBufferSource();
      source.buffer = decoded;
      const gain = ctx.createGain();
      gain.gain.value = 1.0;
      source.connect(gain);
      gain.connect(ctx.destination);

      let done = false;
      const cleanup = (notify: boolean) => {
        if (done) return;
        done = true;
        source.onended = null;
        if (safetyTimeout) {
          clearTimeout(safetyTimeout);
          safetyTimeout = null;
        }
        if (activeBufferSource === source) activeBufferSource = null;
        if (notify && token === activePlayToken) onEnd?.();
        resolve(true);
      };

      source.onended = () => cleanup(true);

      // Safety timeout matching real audio duration + buffer
      const durationMs = Math.max(2000, Math.ceil(decoded.duration * 1000) + 1500);
      safetyTimeout = setTimeout(() => cleanup(true), durationMs);

      activeBufferSource = source;
      onStart?.();
      source.start(0);
    } catch (err) {
      console.warn("Web Audio playback error:", err);
      resolve(false);
    }
  });
}

function playDataUrlViaAudioElement(
  entry: CachedTtsEntry,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    if (typeof Audio === "undefined" || token !== activePlayToken) {
      resolve(false);
      return;
    }

    const audio = new Audio(`data:${entry.mimeType || "audio/wav"};base64,${entry.base64}`);
    audio.volume = 1.0;
    audio.preload = "auto";
    activeAudioEl = audio;

    let done = false;
    const finish = (ok: boolean, notify: boolean) => {
      if (done) return;
      done = true;
      audio.onplay = null;
      audio.onended = null;
      audio.onerror = null;
      if (safetyTimeout) {
        clearTimeout(safetyTimeout);
        safetyTimeout = null;
      }
      if (activeAudioEl === audio) activeAudioEl = null;
      if (notify && token === activePlayToken) onEnd?.();
      resolve(ok);
    };

    audio.onplay = () => {
      if (token === activePlayToken) onStart?.();
    };
    audio.onended = () => finish(true, true);
    audio.onerror = () => finish(false, false);

    safetyTimeout = setTimeout(() => finish(true, true), 30000);

    audio.play().catch(() => {
      finish(false, false);
    });
  });
}

/**
 * Play consistent male Peninsular Spanish audio for Oso via Gemini TTS (/api/practice/tts, voice: Charon).
 * Guarantees sound via Web Audio API -> HTMLAudioElement data URL -> primed male SpeechSynthesis fallback.
 */
export async function playOsoVoice(
  text: string,
  options?: {
    rate?: "slow" | "normal";
    onStart?: () => void;
    onEnd?: () => void;
  }
): Promise<void> {
  const clean = cleanSpeechText(text);
  if (!clean) {
    options?.onEnd?.();
    return;
  }

  stopSpeaking();
  const token = ++activePlayToken;
  const rate = options?.rate || "normal";
  const cacheKey = `${rate}::${clean}`;

  const playEntry = async (entry: CachedTtsEntry): Promise<boolean> => {
    try {
      const ok = await playBufferViaWebAudio(entry, token, options?.onStart, options?.onEnd);
      if (ok) return true;
    } catch (err) {
      console.warn("Web Audio decode failed, trying Audio element:", err);
    }

    if (token !== activePlayToken) return true;

    const elOk = await playDataUrlViaAudioElement(entry, token, options?.onStart, options?.onEnd);
    return elOk;
  };

  // 1. Instant cached playback (saves TTS daily quota & 0ms latency)
  const cached = ttsCache.get(cacheKey);
  if (cached) {
    const ok = await playEntry(cached);
    if (!ok && token === activePlayToken) {
      speakCastellano(
        clean,
        options?.onEnd,
        rate === "slow" ? 0.84 : 0.96,
        true,
        options?.onStart
      );
    }
    return;
  }

  // 2. Skip doomed network calls on static hosts (GitHub Pages) or while TTS quota cooldown is active
  if (isBackendLikelyUnavailable() || Date.now() < ttsQuotaCooldownUntil) {
    if (token === activePlayToken) {
      speakCastellano(
        clean,
        options?.onEnd,
        rate === "slow" ? 0.84 : 0.96,
        true,
        options?.onStart
      );
    }
    return;
  }

  // 3. Fetch natural male Charon voice from server (server caches & cascades across TTS models)
  const controller = new AbortController();
  activeTtsAbort = controller;
  const fetchTimeout = setTimeout(() => {
    try {
      controller.abort();
    } catch {}
  }, 12000);

  let lastErr: any = null;
  try {
    const res = await fetch(apiUrl("/api/practice/tts"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: clean, rate }),
      signal: controller.signal,
    });

    clearTimeout(fetchTimeout);
    if (token !== activePlayToken || controller.signal.aborted) return;

    if (isStaticHostErrorResponse(res)) {
      markBackendUnavailable();
      lastErr = new Error(`Backend TTS unavailable (${res.status})`);
    } else if (res.status === 429) {
      // Server already tried all TTS models; cool down briefly so calls stay instant with local male voice
      ttsQuotaCooldownUntil = Date.now() + 2 * 60 * 1000;
      lastErr = new Error("All TTS models quota exceeded (429)");
    } else if (!res.ok) {
      lastErr = new Error(`TTS HTTP ${res.status}`);
    } else {
      const data = await res.json();
      if (token !== activePlayToken || controller.signal.aborted) return;
      if (!data?.audioBase64) throw new Error("Missing TTS audio payload");

      markBackendAvailable();
      const entry: CachedTtsEntry = {
        base64: data.audioBase64,
        mimeType: data.mimeType || "audio/wav",
        arrayBuffer: base64ToArrayBuffer(data.audioBase64),
      };
      cacheTtsEntry(cacheKey, entry);
      if (activeTtsAbort === controller) activeTtsAbort = null;

      const played = await playEntry(entry);
      if (!played && token === activePlayToken) {
        speakCastellano(
          clean,
          options?.onEnd,
          rate === "slow" ? 0.84 : 0.96,
          true,
          options?.onStart
        );
      }
      return;
    }
  } catch (err: any) {
    clearTimeout(fetchTimeout);
    if (token !== activePlayToken) return;
    lastErr = err?.name === "AbortError" ? new Error("TTS request timed out") : err;
  }

  if (activeTtsAbort === controller) activeTtsAbort = null;
  if (token !== activePlayToken) return;

  console.warn("Falling back to browser Castellano voice:", lastErr?.message || lastErr);
  speakCastellano(
    clean,
    options?.onEnd,
    rate === "slow" ? 0.84 : 0.96,
    true,
    options?.onStart
  );
}

// Web Audio API chimes
export function playChime(type: "success" | "error" | "pop" | "call_ring" | "hangup") {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === "suspended" || (ctx.state as string) === "interrupted") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "success") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.42);
    } else if (type === "error") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(240, now + 0.18);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === "pop") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.05);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === "call_ring") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === "hangup") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.2);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  } catch {}
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
}

// Helper to create SpeechRecognition instance
export function createSpeechRecognizer(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError?: (error: string) => void,
  onEnd?: () => void,
  continuous: boolean = true
): any {
  if (typeof window === "undefined") return null;

  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  try {
    const recognizer = new SpeechRecognition();
    recognizer.lang = "es-ES";
    recognizer.continuous = continuous;
    recognizer.interimResults = true;
    recognizer.maxAlternatives = 1;

    recognizer.onresult = (event: any) => {
      let finalChunk = "";
      let interimChunk = "";

      for (let i = 0; i < event.results.length; ++i) {
        const res = event.results[i];
        if (!res || !res[0]) continue;
        const piece = res[0].transcript.trim();
        if (!piece) continue;
        if (res.isFinal) {
          finalChunk += (finalChunk ? " " : "") + piece;
        } else {
          interimChunk += (interimChunk ? " " : "") + piece;
        }
      }

      const combined = [finalChunk, interimChunk].filter(Boolean).join(" ").trim();
      if (combined) {
        onResult(combined, interimChunk.length === 0 && finalChunk.length > 0);
      }
    };

    recognizer.onerror = (event: any) => {
      const err = event.error || "unknown";
      console.warn("Speech recognition error:", err);
      onError?.(err);
    };

    recognizer.onend = () => {
      onEnd?.();
    };

    return recognizer;
  } catch (err) {
    console.warn("Failed to create SpeechRecognition:", err);
    return null;
  }
}
