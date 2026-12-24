import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Allow optional cross-origin frontend deployments (e.g. GitHub Pages via VITE_API_BASE_URL)
app.use("/api", (req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// Shared Gemini clients (module-scope cached, initialized lazily after dotenv.config())
let genAI: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set.");
    }
    genAI = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: { "User-Agent": "aistudio-build" },
        timeout: 15000,
      },
    });
  }
  return genAI;
}

// Dedicated v1beta audio client for gemini-3.5-transcribe and TTS models
let audioGenAI: GoogleGenAI | null = null;
function getAudioGenAI(): GoogleGenAI {
  if (!audioGenAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    audioGenAI = new GoogleGenAI({
      apiKey: apiKey || "",
      apiVersion: "v1beta",
      httpOptions: {
        headers: { "User-Agent": "aistudio-build" },
        timeout: 15000,
      },
    });
  }
  return audioGenAI;
}

// Server-side in-memory TTS cache (saves daily TTS quota across turns & refreshes)
const SERVER_TTS_CACHE_MAX = 150;
const serverTtsCache = new Map<string, { audioBase64: string; mimeType: string }>();
function setServerTtsCache(key: string, value: { audioBase64: string; mimeType: string }) {
  if (serverTtsCache.size >= SERVER_TTS_CACHE_MAX) {
    const oldest = serverTtsCache.keys().next().value;
    if (oldest) serverTtsCache.delete(oldest);
  }
  serverTtsCache.set(key, value);
}

// Per-model quota cooldowns so exhausted models fail over in 0ms instead of hanging 30s+
const ttsModelCooldowns = new Map<string, number>();
const chatModelCooldowns = new Map<string, number>();
const TTS_MODELS = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"];
const CHAT_MODELS = ["gemini-3.5-flash-lite", "gemini-helium"];

function isQuotaError(err: any): boolean {
  const statusCode = err?.statusCode || err?.status || err?.cause?.statusCode;
  const msg = String(err?.message || "");
  return (
    statusCode === 429 ||
    msg.includes("429") ||
    msg.includes("Rate limit") ||
    msg.includes("too_many_requests") ||
    msg.includes("RESOURCE_EXHAUSTED")
  );
}

function normalizeAudioMimeType(raw?: string): string {
  const base = (raw || "audio/webm").split(";")[0].trim().toLowerCase();
  const allowed = new Set([
    "audio/webm",
    "audio/mp4",
    "audio/m4a",
    "audio/x-m4a",
    "audio/ogg",
    "audio/wav",
    "audio/x-wav",
    "audio/mp3",
    "audio/mpeg",
    "audio/flac",
    "audio/aac",
  ]);
  if (allowed.has(base)) {
    return base === "audio/x-wav" ? "audio/wav" : base === "audio/x-m4a" ? "audio/mp4" : base;
  }
  return "audio/webm";
}

function stripTextForTts(raw: string): string {
  return raw
    .replace(/[*_#`~[\]()]/g, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

const OSO_CHAT_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string", description: "Oso's reply in authentic Peninsular Spanish adapted to student's CEFR level" },
    romanianTranslation: { type: "string", description: "Faithful natural Romanian translation of Oso's reply" },
    emotion: { type: "string", enum: ["calm", "teaching", "annoyed", "proud", "laughing", "thinking"] },
    audioText: { type: "string", description: "Clean pronounceable Spanish reply without markdown or symbols" },
    corrections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          original: { type: "string" },
          corrected: { type: "string" },
          explanation: { type: "string" },
          type: { type: "string", enum: ["grammar", "vocab", "castellano_nuance", "spelling"] },
        },
        required: ["original", "corrected", "explanation", "type"],
      },
    },
    peninsularTip: { type: "string" },
    cefrFeedback: {
      type: "object",
      properties: {
        estimatedLevel: { type: "string", enum: ["A1", "A2", "B1", "B2", "C1", "C2"] },
        score: { type: "integer" },
        encouragement: { type: "string" },
      },
      required: ["estimatedLevel", "score", "encouragement"],
    },
  },
  required: ["reply", "romanianTranslation", "emotion", "audioText", "corrections", "peninsularTip", "cefrFeedback"],
};

// Resilient multi-model cascade using the Interactions API (valid SKILL.md models).
// Starts with gemini-3.5-flash-lite (~1s latency, thinking_level: "minimal"),
// then falls back to gemini-helium if a transient 429/503/timeout occurs.
const CANDIDATE_MODELS = ["gemini-3.5-flash-lite", "gemini-helium"];
const textModelCooldowns = new Map<string, number>();

function cleanJsonOutput(raw: string): string {
  if (!raw) return "{}";
  let text = raw.trim();
  if (text.startsWith("```json")) {
    text = text.slice(7);
  } else if (text.startsWith("```")) {
    text = text.slice(3);
  }
  if (text.endsWith("```")) {
    text = text.slice(0, -3);
  }
  text = text.trim();
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return text.slice(firstBrace, lastBrace + 1);
  }
  return text;
}

function extractPromptFromContents(contents: any[]): string {
  if (!Array.isArray(contents)) return String(contents || "");
  const chunks: string[] = [];
  for (const item of contents) {
    if (typeof item === "string") {
      chunks.push(item);
    } else if (Array.isArray(item?.parts)) {
      for (const part of item.parts) {
        if (typeof part?.text === "string" && part.text.trim()) {
          chunks.push(part.text);
        }
      }
    }
  }
  return chunks.join("\n\n").trim();
}

async function callGeminiWithFallback(options: {
  contents: any[];
  systemInstruction?: string;
  responseMimeType?: string;
  responseSchema?: Record<string, any>;
  temperature?: number;
  thinkingLevel?: "minimal" | "low" | "medium" | "high";
  timeoutMs?: number;
  modelOrder?: string[];
}): Promise<string> {
  const ai = getGenAI();
  const inputPrompt = extractPromptFromContents(options.contents);
  const now = Date.now();
  const preferred = options.modelOrder && options.modelOrder.length > 0 ? options.modelOrder : CANDIDATE_MODELS;
  const activeModels = preferred.filter((m) => now >= (textModelCooldowns.get(m) || 0));
  const modelOrder = activeModels.length > 0 ? activeModels : preferred;
  const timeoutMs = options.timeoutMs ?? 18000;
  const mimeType = options.responseMimeType || "application/json";
  const responseFormat: any = {
    type: "text",
    mime_type: mimeType,
  };
  if (options.responseSchema && mimeType === "application/json") {
    responseFormat.schema = options.responseSchema;
  }
  let lastError: any = null;

  for (const model of modelOrder) {
    try {
      const interaction = await ai.interactions.create(
        {
          model,
          input: inputPrompt,
          system_instruction: options.systemInstruction,
          generation_config: {
            thinking_level: options.thinkingLevel ?? "minimal",
          },
          response_format: responseFormat,
          store: false,
        },
        { maxRetries: 0, timeout: timeoutMs }
      );

      const output = interaction.output_text;
      if (output && output.trim()) {
        return mimeType === "application/json" ? cleanJsonOutput(output) : output.trim();
      }
      throw new Error(`Empty response from ${model}`);
    } catch (err: any) {
      lastError = err;
      const errMsg = err?.message || String(err);
      const isTimeout =
        errMsg.includes("504") ||
        errMsg.includes("DEADLINE_EXCEEDED") ||
        errMsg.toLowerCase().includes("timed out") ||
        errMsg.toLowerCase().includes("timeout");
      const isOverloaded =
        isQuotaError(err) ||
        errMsg.includes("503") ||
        errMsg.includes("UNAVAILABLE") ||
        errMsg.includes("high demand");

      if (isQuotaError(err)) {
        textModelCooldowns.set(model, Date.now() + 10 * 60 * 1000);
      } else if (isTimeout || isOverloaded) {
        textModelCooldowns.set(model, Date.now() + 60 * 1000);
      }

      console.warn(
        `[Gemini Fallback] Model ${model} encountered ${isQuotaError(err) ? "quota limit (429)" : isTimeout ? "timeout (504)" : isOverloaded ? "high demand (503)" : "transient error"}. Switching to next candidate model...`
      );
    }
  }

  throw lastError || new Error("All candidate Gemini models are temporarily unavailable");
}

// Fallback generator for Oso the Bear chat (with Romanian explanations)
function generateOsoFallback(message: string, userLevel: string = "A2") {
  const lower = message.toLowerCase().trim();
  const corrections: any[] = [];
  let emotion: "calm" | "teaching" | "annoyed" | "proud" | "laughing" | "thinking" = "calm";
  let reply = "";
  let peninsularTip = "În Spania se folosește pronumele 'vosotros' pentru pluralul informal între prieteni, colegi sau familie.";

  const latamChecks = [
    { word: "carro", correct: "coche", rule: "În Spania se folosește 'coche' pentru automobil. 'Carro' desemnează doar căruțe sau cărucioare de cumpărături." },
    { word: "auto", correct: "coche", rule: "În Spania spunem 'coche' când ne referim la mașină." },
    { word: "computadora", correct: "ordenador", rule: "În Spania spunem 'el ordenador' (termen masculin), nu computadora." },
    { word: "celular", correct: "móvil", rule: "În Spania telefonul mobil este denumit exclusiv 'el móvil'." },
    { word: "ustedes", correct: "vosotros", rule: "Într-un context informal în Spania se folosește 'vosotros' (ex: vosotros tenéis, vosotros sois), nu 'ustedes'." },
    { word: "jugo", correct: "zumo", rule: "În Spania cerem 'un zumo de naranja' (suc de portocale). 'Jugo' se folosește mai degrabă pentru zeama cărnii." },
    { word: "departamento", correct: "piso", rule: "În Spania apartamentul se numește 'piso'." },
    { word: "depa", correct: "piso", rule: "În Spania se folosește 'piso'." },
    { word: "papa", correct: "patata", rule: "În Spania cartoful se numește 'patata', de unde celebra 'tortilla de patatas'." },
    { word: "platicar", correct: "hablar / charlar", rule: "În Spania spunem 'hablar' sau 'charlar' (a discuta/a flecări), 'platicar' fiind un regionalism latino-american." },
    { word: "manejar", correct: "conducir", rule: "În Spania spunem 'conducir el coche' (a conduce mașina)." },
    { word: "chido", correct: "guay / mola", rule: "În Spania spunem '¡Qué guay!' sau '¡Cómo mola!' pentru 'ce mișto/ce tare!'." },
    { word: "chévere", correct: "guay / fenomenal", rule: "În Spania folosim 'guay', 'fenomenal' sau 'genial'." },
    { word: "alberca", correct: "piscina", rule: "În Spania piscina se numește întotdeauna 'piscina'." }
  ];

  for (const item of latamChecks) {
    const regex = new RegExp(`\\b${item.word}\\b`, "i");
    if (regex.test(lower)) {
      corrections.push({
        original: item.word,
        corrected: item.correct,
        explanation: item.rule,
        type: "castellano_nuance"
      });
    }
  }

  const englishWords = ["hello", "hi", "how", "are", "you", "good", "morning", "night", "thanks", "thank", "bear", "what", "where", "can", "please", "spanish", "time", "help"];
  const containsEnglish = englishWords.filter(w => new RegExp(`\\b${w}\\b`, "i").test(lower)).length >= 2;

  let romanianTranslation = "";

  if (containsEnglish) {
    emotion = "annoyed";
    if (userLevel === "A1") {
      reply = "¡No, en inglés no! En español, por favor. Di: '¡Hola Oso!'. ¿Cómo te llamas?";
      romanianTranslation = "Nu, nu în engleză! În spaniolă, te rog. Spune: '¡Hola Oso!'. Cum te cheamă?";
    } else {
      reply = "¡Madre mía! ¿Me estás hablando en inglés? ¡Hombre, que estamos en SPANISH TIME! Vamos en castellano: salúdame o cuéntame algo sencillo.";
      romanianTranslation = "Vai de mine! Îmi vorbești în engleză? Omule, suntem la SPANISH TIME! Hai în spaniolă: salută-mă sau povestește-mi ceva simplu.";
    }
    peninsularTip = "Expresia '¡Madre mía!' este omniprezentă în Spania pentru a exprima uimire sau o mică exasperare prietenească.";
  } else if (corrections.length > 0) {
    emotion = "teaching";
    if (userLevel === "A1") {
      reply = `¡Muy bien! En España decimos "${corrections[0].corrected}". ¿Te gusta el español?`;
      romanianTranslation = `Foarte bine! În Spania spunem "${corrections[0].corrected}". Îți place spaniola?`;
    } else {
      reply = `¡Te he entendido perfectamente! Recuerda que en España decimos "${corrections[0].corrected}" en vez de "${corrections[0].original}". ¡Vas por buen camino! ¿Qué más me cuentas?`;
      romanianTranslation = `Te-am înțeles perfect! Ține minte că în Spania spunem "${corrections[0].corrected}" în loc de "${corrections[0].original}". Ești pe drumul cel bun! Ce-mi mai povestești?`;
    }
    peninsularTip = "Diferențierea vocabularului peninsular te va ajuta să comunici complet natural în Madrid, Barcelona sau Sevilla.";
  } else if (lower.includes("hola") || lower.includes("buenos días") || lower.includes("buenas tardes")) {
    emotion = "proud";
    if (userLevel === "A1") {
      reply = "¡Hola, amigo! ¿Cómo estás hoy? ¿Bien o así así?";
      romanianTranslation = "Salut, prietene! Cum ești astăzi? Bine sau așa și așa?";
    } else {
      reply = "¡Hombre, hola de nuevo! Qué alegría charlar contigo. ¿Qué tal va el día? ¿Te apetece que hablemos un rato?";
      romanianTranslation = "Salutare din nou! Ce bucurie să vorbesc cu tine. Cum merge ziua? Ai chef să povestim puțin?";
    }
    peninsularTip = "În Spania spunem '¡Hombre!' pentru a saluta călduros un prieten.";
  } else {
    emotion = "calm";
    if (userLevel === "A1") {
      reply = "¡Qué bien! Yo comprendo. ¿Te gusta España? ¿O te gusta Madrid?";
      romanianTranslation = "Ce bine! Eu înțeleg. Îți place Spania? Sau îți place Madridul?";
    } else {
      reply = `¡Qué interesante! Me parece estupendo lo que dices. Aquí en el norte siempre apreciamos a quien practica con ganas. ¿Seguimos charlando?`;
      romanianTranslation = "Ce interesant! Mi se pare minunat ce spui. Aici în nord apreciem mereu pe cine exersează cu drag. Continuăm conversația?";
    }
    peninsularTip = "În Spania se apreciază mult naturalețea și căldura în conversație.";
  }

  return {
    reply,
    romanianTranslation,
    emotion,
    audioText: reply.replace(/[¡!¿?]/g, ""),
    corrections,
    peninsularTip,
    cefrFeedback: {
      estimatedLevel: userLevel,
      score: corrections.length === 0 ? 95 : 85,
      encouragement: corrections.length === 0 ? "Excelent! Structură impecabilă și vocabular spaniol autentic." : "Foarte bun efortul! Fiecare corectură te apropie de un vorbitor nativ."
    }
  };
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "SPANISH TIME Backend", port: PORT });
});

// 1A. HIGH-ACCURACY AUDIO TRANSCRIPTION FOR VOICE CALL & MIC (gemini-3.5-transcribe)
app.post("/api/practice/transcribe", async (req, res) => {
  try {
    const { audioBase64, mimeType, userLevel = "A2", context = "" } = req.body || {};

    if (!audioBase64 || typeof audioBase64 !== "string") {
      return res.status(400).json({ error: "Datele audio lipsesc." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "Cheia API pentru transcriere nu este configurată." });
    }

    const cleanMime = normalizeAudioMimeType(mimeType);
    const cleanData = audioBase64.includes(",") ? audioBase64.split(",")[1] : audioBase64;

    if (cleanData.length < 200) {
      return res.json({ transcript: "" });
    }

    const contextHint =
      typeof context === "string" && context.trim()
        ? `\nContext (previous Spanish question from the teacher, use only to disambiguate homophones): "${context.trim().slice(0, 180)}"`
        : "";

    const audioAi = getAudioGenAI();
    let lastErr: any = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const interaction = await audioAi.interactions.create(
          {
            model: "gemini-3.5-transcribe",
            input: [
              {
                type: "audio",
                data: cleanData,
                mime_type: cleanMime,
              },
              {
                type: "text",
                text: `Transcribe EXACTLY what this Romanian student (level ${userLevel}) says in Peninsular Spanish (Castellano).${contextHint}
Rules:
- Pay special attention to short utterances and unstressed leading words that are easy to miss: silent-h auxiliaries (he, has, ha, hemos, habéis, han, había, hay — e.g. "he dicho", "he hecho", "he visto", "he comido", "he ido", "he estado"), articles (el, la, lo, un, una), pronouns (me, te, se, nos, os, le, lo), and negatives (no, ya).
- Listen carefully for Peninsular Spanish phonetics: soft intervocalic d/b/g (e.g. "dicho", "estado", "todo"), "ch" (/tʃ/), "c/z" (/θ/), and "j" (/x/).
- Preserve the speaker's actual spoken words VERBATIM including mistakes, wrong conjugations, Latin American terms (carro, jugo, ustedes), or Romanian/English words — DO NOT auto-correct their Spanish.
- Use accurate Spanish spelling/accents for valid words (¿...?, ¡...!, ñ, á, é, í, ó, ú).
- Output ONLY the plain transcript text, with no quotes, labels, or notes. If only silence/noise, output an empty string.`,
              },
            ],
            store: false,
          },
          { maxRetries: 0, timeout: 12000 }
        );

        const transcript = (interaction.output_text || "")
          .replace(/^["„“'«»\s]+|["”'«»\s]+$/g, "")
          .trim();

        return res.json({ transcript });
      } catch (err: any) {
        lastErr = err;
        if (isQuotaError(err)) {
          break;
        }
        const msg = String(err?.message || "");
        if (attempt === 0 && (msg.includes("503") || msg.includes("UNAVAILABLE"))) {
          await new Promise((r) => setTimeout(r, 200));
          continue;
        }
        break;
      }
    }

    console.error("[Practice Transcribe] Error:", lastErr?.message || lastErr);
    return res.status(isQuotaError(lastErr) ? 429 : 502).json({
      error: "Transcrierea audio nu a putut fi procesată. Reîncearcă.",
    });
  } catch (error: any) {
    console.error("[Practice Transcribe] Error:", error?.message || error);
    return res.status(502).json({
      error: "Transcrierea audio nu a putut fi procesată. Reîncearcă.",
    });
  }
});

function pcmToWavBuffer(pcmBuffer: Buffer, sampleRate = 24000, numChannels = 1, bitsPerSample = 16): Buffer {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

function normalizeTtsAudioPayload(base64: string, rawMime?: string): { audioBase64: string; mimeType: string } {
  const mime = (rawMime || "audio/wav").toLowerCase();
  const buf = Buffer.from(base64, "base64");
  // Already a valid RIFF WAVE container
  if (buf.length >= 12 && buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WAVE") {
    return { audioBase64: base64, mimeType: "audio/wav" };
  }
  // Handle raw PCM (e.g. audio/L16;rate=24000 or audio/pcm)
  if (mime.includes("l16") || mime.includes("pcm")) {
    const rateMatch = mime.match(/rate=(\d+)/i);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    const wavBuf = pcmToWavBuffer(buf, sampleRate, 1, 16);
    return { audioBase64: wavBuf.toString("base64"), mimeType: "audio/wav" };
  }
  return { audioBase64: base64, mimeType: mime.split(";")[0].trim() || "audio/wav" };
}

// 1B. NATURAL PENINSULAR SPANISH TTS FOR OSO (locked male Charon voice, cached + dual-model failover)
app.post("/api/practice/tts", async (req, res) => {
  try {
    const { text, rate = "normal" } = req.body || {};

    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Textul pentru voce lipsește." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "Cheia API pentru voce nu este configurată." });
    }

    const cleanText = stripTextForTts(text);
    if (!cleanText) {
      return res.status(400).json({ error: "Text gol." });
    }

    const normalizedRate = rate === "slow" ? "slow" : "normal";
    const cacheKey = `${normalizedRate}::${cleanText}`;
    const cached = serverTtsCache.get(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const style =
      normalizedRate === "slow"
        ? "Warm, calm male Spanish teacher from northern Spain speaking Castellano slowly and clearly"
        : "Warm, calm, friendly male Spanish teacher from northern Spain speaking natural Castellano";

    const audioAi = getAudioGenAI();
    const now = Date.now();
    let lastErr: any = null;
    let triedAny = false;
    let allQuota = true;

    for (const modelName of TTS_MODELS) {
      const cooledUntil = ttsModelCooldowns.get(modelName) || 0;
      if (now < cooledUntil) {
        continue;
      }
      triedAny = true;

      try {
        const interaction = await audioAi.interactions.create(
          {
            model: modelName,
            input: [
              {
                type: "text",
                text: cleanText,
                annotations: [
                  {
                    type: "speech_metadata",
                    style,
                  },
                ],
              },
            ],
            response_format: { type: "audio" },
            generation_config: {
              speech_config: [
                {
                  language: "es-ES",
                  voice: "Charon",
                },
              ],
            },
            store: false,
          },
          { maxRetries: 0, timeout: 12000 }
        );

        const audio = interaction.output_audio;
        if (!audio?.data) {
          throw new Error("Missing audio payload");
        }

        const normalized = normalizeTtsAudioPayload(audio.data, audio.mime_type);
        setServerTtsCache(cacheKey, normalized);
        return res.json(normalized);
      } catch (err: any) {
        lastErr = err;
        if (isQuotaError(err)) {
          // Cool down exhausted model for 1 hour so subsequent turns jump immediately to backup model
          ttsModelCooldowns.set(modelName, Date.now() + 60 * 60 * 1000);
          console.warn(`[Practice TTS] ${modelName} hit quota (429), failing over immediately.`);
          continue;
        }
        allQuota = false;
        console.warn(`[Practice TTS] ${modelName} failed:`, String(err?.message || err).slice(0, 140));
      }
    }

    if (!triedAny || allQuota) {
      return res.status(429).json({
        error: "Limita zilnică TTS a fost atinsă. Se folosește vocea locală.",
        code: "all_tts_quota_exceeded",
      });
    }

    console.error("[Practice TTS] Error:", lastErr?.message || lastErr);
    return res.status(502).json({
      error: "Generarea vocii nu este disponibilă momentan.",
    });
  } catch (error: any) {
    console.error("[Practice TTS] Error:", error?.message || error);
    return res.status(502).json({
      error: "Generarea vocii nu este disponibilă momentan.",
    });
  }
});

// 1C. PRACTICE CHAT & VOICE CALL ENDPOINT (OSO EL MAESTRO — gemini-helium, ultra-low latency)
app.post("/api/practice/chat", async (req, res) => {
  try {
    const { message, chatHistory = [], userLevel = "A2", scenario = "free_talk", voiceMode = false } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message is required." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "Cheia API nu este configurată." });
    }

    const ai = getGenAI();

    let levelGuidance = "";
    if (userLevel === "A1") {
      levelGuidance = "CEFR A1: elementary words only, 1-2 ultra-short sentences (3-7 words each), Present Indicative ONLY, end with one simple question.";
    } else if (userLevel === "A2") {
      levelGuidance = "CEFR A2: everyday words, short clear sentences (5-10 words), Presente / ir a + inf / simple past.";
    } else if (userLevel === "B1") {
      levelGuidance = "CEFR B1: natural Castellano, compound tenses, basic subjunctive and conditional.";
    } else if (userLevel === "B2") {
      levelGuidance = "CEFR B2: fluent Peninsular Spanish, colloquial expressions, full subjunctive.";
    } else {
      levelGuidance = "CEFR C1/C2: advanced native Peninsular Spanish, rich idioms and nuance.";
    }

    const modeRules = voiceMode
      ? "VOICE MODE: ignore missing ¿¡, capitalization, and minor punctuation. Keep reply punchy (1-2 short spoken sentences)."
      : "TEXT MODE: also flag missing accents (tildes, ñ) and spelling errors. Keep reply concise and natural.";

    const systemPrompt = `You are "Oso el Maestro", a friendly brown bear from northern Spain teaching authentic Peninsular Spanish (Castellano) to ONE single Romanian learner.
You are speaking to ONE person: ALWAYS address the student directly using singular "tú" (e.g., "¿Cómo estás?", "¿Qué te apetece?", "Tienes razón", "Has dicho...", "Me alegro de verte").
NEVER use "vosotros", "vosotras", "vuestro/a", "os", or 2nd-person plural verbs (-áis, -éis, -ís, -ad/-ed/-id) when talking to the student! Only mention "vosotros" when explicitly talking about a group of multiple people or teaching the plural grammar rule itself.
Use authentic Spain vocabulary (coche, ordenador, móvil, patata, zumo, piso).
NO emojis in any field.
Languages: "reply" and "audioText" in Castellano. "romanianTranslation" MUST faithfully translate Oso's "reply" into natural Romanian (with ă, â, î, ș, ț). "explanation", "peninsularTip", and "encouragement" in concise natural Romanian (with ă, â, î, ș, ț).
${levelGuidance}
${modeRules}
Catch ALL real mistakes: conjugation, ser/estar, por/para, gender/number, prepositions, articles, word order, Latin American terms, or Romanian/English words.
Keep each "explanation" to ONE crisp sentence in Romanian. If spotless, return "corrections": [].
"cefrFeedback.score" MUST be an integer from 0 to 100 (NOT 0 to 10): 95-100 spotless, 80-94 1 minor error, 60-79 2-3 errors, 40-59 multiple errors.
Scenario: ${scenario}`;

    const historyLimit = voiceMode ? 4 : 6;
    const historyLines: string[] = [];
    if (Array.isArray(chatHistory)) {
      for (const msg of chatHistory.slice(-historyLimit)) {
        if (!msg || typeof msg.text !== "string" || !msg.text.trim()) continue;
        historyLines.push(`${msg.sender === "user" ? "Student" : "Oso"}: ${msg.text.trim()}`);
      }
    }

    const promptInput = historyLines.length > 0
      ? `History:\n${historyLines.join("\n")}\n\nStudent: ${message.trim()}`
      : `Student: ${message.trim()}`;

    const now = Date.now();
    const activeChatModels = CHAT_MODELS.filter((m) => now >= (chatModelCooldowns.get(m) || 0));
    const modelOrder = activeChatModels.length > 0 ? activeChatModels : CHAT_MODELS;
    let lastErr: any = null;
    for (const modelName of modelOrder) {
      try {
        const interaction = await ai.interactions.create(
          {
            model: modelName,
            input: promptInput,
            system_instruction: systemPrompt,
            generation_config: {
              thinking_level: "minimal",
            },
            response_format: {
              type: "text",
              mime_type: "application/json",
              schema: OSO_CHAT_SCHEMA,
            },
            store: false,
          },
          { maxRetries: 0, timeout: 14000 }
        );

        const rawText = cleanJsonOutput(interaction.output_text || "{}");
        const data = JSON.parse(rawText);
        if (!data || typeof data.reply !== "string" || !data.reply.trim()) {
          throw new Error("Empty reply from Oso model");
        }
        // Normalize stray 0-10 scores to 0-100 scale defensively
        if (data.cefrFeedback && typeof data.cefrFeedback.score === "number") {
          const s = data.cefrFeedback.score;
          if (s > 0 && s <= 10) {
            data.cefrFeedback.score = Math.round(s * 10);
          }
          data.cefrFeedback.score = Math.max(0, Math.min(100, Math.round(data.cefrFeedback.score)));
        }
        return res.json(data);
      } catch (err: any) {
        lastErr = err;
        const msg = err?.message || String(err);
        if (isQuotaError(err)) {
          chatModelCooldowns.set(modelName, Date.now() + 10 * 60 * 1000);
        } else if (
          msg.includes("504") ||
          msg.includes("DEADLINE_EXCEEDED") ||
          msg.toLowerCase().includes("timed out") ||
          msg.toLowerCase().includes("timeout")
        ) {
          chatModelCooldowns.set(modelName, Date.now() + 60 * 1000);
        }
        console.warn(`[Oso Chat] ${modelName} failed:`, msg.slice(0, 140));
      }
    }

    const errMsg = lastErr?.message || "Serviciul de conversație este temporar ocupat.";
    const statusCode = errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") ? 429 : 503;
    return res.status(statusCode).json({
      error: "Oso nu a putut răspunde chiar acum. Te rugăm să reîncerci în câteva secunde.",
    });
  } catch (error: any) {
    console.error("[Oso Chat] Unexpected error:", error?.message || error);
    return res.status(500).json({
      error: "A apărut o eroare la conversație. Te rugăm să reîncerci.",
    });
  }
});

// Fallback generator for Translate Breakdown
function generateTranslateFallback(text: string, sourceLang: string = "auto", targetLang: string = "ro") {
  const words = text.trim().split(/\s+/);
  const colors = [
    "#3b82f6", "#10b981", "#f59e0b", "#ec4899",
    "#8b5cf6", "#06b6d4", "#ef4444", "#6366f1",
    "#14b8a6", "#d97706"
  ];

  const isRomanianInput = sourceLang === "ro" || /ă|â|î|ș|ț|sunt|este|vreau|am|fost/i.test(text);
  const detectedSource = isRomanianInput ? "ro" : "es";
  const detectedTarget = detectedSource === "ro" ? "es" : "ro";

  const alignmentPairs = words.map((w, idx) => ({
    id: idx + 1,
    sourceToken: w,
    targetToken: w,
    color: colors[idx % colors.length],
    role: idx === 0 ? "Subiect / Început de frază" : "Element lexical contextual",
    lemma: w.toLowerCase().replace(/[^a-záéíóúüñăâîșț]/gi, ""),
    explanation: `Cuvânt în structura propoziției (${detectedSource.toUpperCase()} ➔ ${detectedTarget.toUpperCase()}).`
  }));

  // Detect likely tense from keywords
  const lower = text.toLowerCase();
  let detectedTense = "Presente de Indicativo (Prezent)";
  let tenseExplanation = "Acțiune din prezent, stare curentă sau adevăr general.";
  let timeMarkers = ["ahora (acum)", "siempre (mereu)", "hoy en día (în zilele noastre)"];
  let whyInSpain = "Conjugarea standard indicativă folosită pentru acțiuni obișnuite sau planuri sigure.";

  if (/\b(he|has|ha|hemos|habéis|han)\b/i.test(lower) || /\b(hoy|esta mañana|esta semana|este año|ya|todavía)\b/i.test(lower)) {
    detectedTense = "Pretérito Perfecto Compuesto (Perfect Compus)";
    tenseExplanation = "Exprimă acțiuni încheiate într-o perioadă de timp care încă nu s-a terminat (astăzi, săptămâna asta) sau acțiuni cu ecou direct în prezent.";
    timeMarkers = ["hoy (azi)", "esta mañana (azi-dimineață)", "esta semana (săptămâna aceasta)", "ya (deja)"];
    whyInSpain = "REGULĂ CRUCIALĂ ÎN SPANIA: Dacă o acțiune a avut loc azi, în Spania se folosește OBLIGATORIU Pretérito Perfecto Compuesto ('Hoy he comido tapas', niciodată 'Hoy comí').";
  } else if (/\b(ayer|anoche|año pasado|hace|fui|estuve|comí|hice|dije|llegó)\b/i.test(lower)) {
    detectedTense = "Pretérito Indefinido (Perfect Simplu)";
    tenseExplanation = "Acțiune punctuală încheiată definitiv într-o perioadă de timp izolată în trecut (ieri, anul trecut).";
    timeMarkers = ["ayer (ieri)", "anoche (aseară)", "el año pasado (anul trecut)", "en 2020"];
    whyInSpain = "În Spania marchează o barieră temporală închisă clar separată de ziua de azi.";
  } else if (/\b(iba|era|hacía|estaba|comía|vivía|cuando era)\b/i.test(lower)) {
    detectedTense = "Pretérito Imperfecto (Imperfect)";
    tenseExplanation = "Descrieri de stări din trecut, decorul unei acțiuni sau obiceiuri repetate de demult.";
    timeMarkers = ["antes (înainte)", "cuando era pequeño (când eram mic)", "todos los días (zilnic)"];
    whyInSpain = "Cadrul narativ firesc pentru orice poveste spusă de un vorbitor nativ din Spania.";
  } else if (/\b(comeré|iré|haré|viajaré|será|habrá)\b/i.test(lower) || /\b(mañana|próxima semana|el año que viene)\b/i.test(lower)) {
    detectedTense = "Futuro Simple (Viitor Simplu)";
    tenseExplanation = "Acțiune care se va produce în viitor sau ipoteză/probabilitate în prezent.";
    timeMarkers = ["mañana (mâine)", "el próximo año (anul viitor)", "algún día (într-o zi)"];
    whyInSpain = "Pe lângă viitor, spaniolii îl folosesc des pentru deducții în prezent: '¿Dónde estará Juan?' (Unde o fi oare Juan?).";
  } else if (/\b(quiera|pueda|tenga|haga|venga|vengáis|seáis|ojalá)\b/i.test(lower)) {
    detectedTense = "Presente de Subjuntivo (Prezent Subjonctiv)";
    tenseExplanation = "Exprimă dorințe, ipoteze, îndoieli, recomandări sau evenimente viitoare nesigure după 'cuando'.";
    timeMarkers = ["ojalá (să dea Domnul)", "espero que (sper să)", "cuando (când - cu referire la viitor)"];
    whyInSpain = "Folosit după verbe de influență, sentimente sau negații de opinie ('No creo que sea verdad').";
  }

  return {
    sourceText: text,
    translatedText: text,
    sourceLanguage: detectedSource,
    targetLanguage: detectedTarget,
    alignmentPairs,
    tensesDetected: [detectedTense],
    tenseDetails: [
      {
        tenseName: detectedTense,
        verbForm: words[0] || text,
        explanation: tenseExplanation,
        timeMarkers: timeMarkers,
        whyInSpain: whyInSpain,
      }
    ],
    castellanoAdvice: "În Spania se preferă vocabularul peninsular autentic (coche, móvil, ordenador, piso, zumo) și conjugarea firească cu vosotros.",
    alternativePhrasings: [
      { text: `Oye, ${text}`, register: "Colocvial / Stradal în Spania" },
      { text: `Disculpe, ${text}`, register: "Formal / De politețe" }
    ]
  };
}

const TRANSLATE_PALETTE = [
  "#2563eb",
  "#059669",
  "#d97706",
  "#db2777",
  "#7c3aed",
  "#0891b2",
  "#dc2626",
  "#4f46e5",
  "#0d9488",
  "#ea580c",
];

const TRANSLATE_BREAKDOWN_SCHEMA = {
  type: "object",
  properties: {
    sourceText: { type: "string" },
    translatedText: { type: "string" },
    sourceLanguage: { type: "string", enum: ["es", "ro"] },
    targetLanguage: { type: "string", enum: ["es", "ro"] },
    alignmentPairs: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "integer" },
          sourceToken: { type: "string" },
          targetToken: { type: "string" },
          targetOrder: { type: "integer" },
          color: { type: "string" },
          role: { type: "string" },
          lemma: { type: "string" },
          explanation: { type: "string" },
        },
        required: ["id", "sourceToken", "targetToken", "targetOrder", "color", "role", "explanation"],
      },
    },
    tensesDetected: {
      type: "array",
      items: { type: "string" },
    },
    tenseDetails: {
      type: "array",
      items: {
        type: "object",
        properties: {
          tenseName: { type: "string" },
          verbForm: { type: "string" },
          explanation: { type: "string" },
          timeMarkers: {
            type: "array",
            items: { type: "string" },
          },
          whyInSpain: { type: "string" },
        },
        required: ["tenseName", "verbForm", "explanation"],
      },
    },
    castellanoAdvice: { type: "string" },
  },
  required: [
    "sourceText",
    "translatedText",
    "sourceLanguage",
    "targetLanguage",
    "alignmentPairs",
    "tensesDetected",
    "tenseDetails",
  ],
};

function sanitizeTranslationBreakdown(raw: any, cleanInput: string, requestedSourceLang: string) {
  const translatedText = typeof raw?.translatedText === "string" ? raw.translatedText.trim() : "";
  if (!translatedText) {
    throw new Error("Empty translation returned");
  }

  const srcLang = raw?.sourceLanguage === "ro" || raw?.sourceLanguage === "es"
    ? raw.sourceLanguage
    : requestedSourceLang === "ro"
    ? "ro"
    : "es";
  const tgtLang = raw?.targetLanguage === "ro" || raw?.targetLanguage === "es"
    ? raw.targetLanguage
    : srcLang === "ro"
    ? "es"
    : "ro";

  const rawPairs = Array.isArray(raw?.alignmentPairs) ? raw.alignmentPairs : [];
  const alignmentPairs = rawPairs
    .filter((p: any) => p && typeof p.sourceToken === "string" && typeof p.targetToken === "string")
    .map((p: any) => ({
      sourceToken: p.sourceToken.trim(),
      targetToken: p.targetToken.trim(),
      targetOrder: Number.isFinite(Number(p.targetOrder)) ? Number(p.targetOrder) : NaN,
      color: typeof p.color === "string" && TRANSLATE_PALETTE.includes(p.color.toLowerCase())
        ? p.color.toLowerCase()
        : "",
      role: typeof p.role === "string" && p.role.trim() ? p.role.trim() : "Element lexical",
      lemma: typeof p.lemma === "string" ? p.lemma.trim() : "",
      explanation: typeof p.explanation === "string" && p.explanation.trim()
        ? p.explanation.trim()
        : "Corespondență contextuală în traducere.",
    }))
    .filter((p: any) => p.sourceToken.length > 0 && p.targetToken.length > 0)
    .map((p: any, idx: number) => ({
      id: idx + 1,
      sourceToken: p.sourceToken,
      targetToken: p.targetToken,
      targetOrder: Number.isFinite(p.targetOrder) && p.targetOrder >= 1 ? Math.round(p.targetOrder) : idx + 1,
      color: p.color || TRANSLATE_PALETTE[idx % TRANSLATE_PALETTE.length],
      role: p.role,
      lemma: p.lemma,
      explanation: p.explanation,
    }));

  // Normalize targetOrder to dense unique 1..N while preserving relative order
  const orderSortable = alignmentPairs.map((p: any, idx: number) => ({ idx, order: p.targetOrder }));
  orderSortable.sort((a: any, b: any) => (a.order !== b.order ? a.order - b.order : a.idx - b.idx));
  orderSortable.forEach((item: any, rank: number) => {
    alignmentPairs[item.idx].targetOrder = rank + 1;
  });

  const tenseDetails = Array.isArray(raw?.tenseDetails)
    ? raw.tenseDetails
        .filter((d: any) => d && typeof d.tenseName === "string" && d.tenseName.trim())
        .map((d: any) => ({
          tenseName: d.tenseName.trim(),
          verbForm: typeof d.verbForm === "string" ? d.verbForm.trim() : "",
          explanation: typeof d.explanation === "string" ? d.explanation.trim() : "",
          timeMarkers: Array.isArray(d.timeMarkers)
            ? d.timeMarkers.filter((m: any) => typeof m === "string" && m.trim()).map((m: string) => m.trim())
            : [],
          whyInSpain: typeof d.whyInSpain === "string" ? d.whyInSpain.trim() : "",
        }))
    : [];

  const tensesDetected = Array.isArray(raw?.tensesDetected)
    ? raw.tensesDetected.filter((t: any) => typeof t === "string" && t.trim())
    : tenseDetails.map((d: any) => d.tenseName);

  return {
    sourceText: cleanInput,
    translatedText,
    sourceLanguage: srcLang,
    targetLanguage: tgtLang,
    alignmentPairs,
    tensesDetected,
    tenseDetails,
    castellanoAdvice: typeof raw?.castellanoAdvice === "string" ? raw.castellanoAdvice.trim() : "",
  };
}

// 2. TRANSLATE & DEEP BREAKDOWN ENDPOINT (high accuracy + long-sentence alignment + resilient fallback)
app.post("/api/translate/breakdown", async (req, res) => {
  try {
    const { text, sourceLang = "auto" } = req.body;

    if (!text || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ error: "Textul este obligatoriu." });
    }

    const cleanInput = text.trim();
    const wordCount = cleanInput.split(/\s+/).filter(Boolean).length;
    const isLongSentence = wordCount >= 14 || cleanInput.length >= 90;
    const directionInstruction =
      sourceLang === "ro"
        ? "Romanian to standard Peninsular Spanish (Castellano from Spain)"
        : sourceLang === "es"
        ? "Peninsular Spanish (Castellano) to natural Romanian"
        : "auto-detected source language (Romanian <-> Peninsular Spanish)";

    const systemPrompt = `You are a native RAE-certified linguist specializing in standard Peninsular Spanish (Castellano from Spain) and Romanian.
Your absolute #1 priority is 100% GRAMMATICAL, LEXICAL, AND ORTHOGRAPHIC ACCURACY — including on LONG multi-clause sentences.

STRICT TRANSLATION RULES:
1. Romanian -> Spanish (Castellano):
   - Produce 100% correct, natural, complete Peninsular Spanish. NEVER drop or summarize any clause from long sentences.
   - MANDATORY exact diacritics and punctuation: á, é, í, ó, ú, ü, ñ, ¿...?, ¡...!.
   - Use "vosotros/vosotras" + exact endings (-áis, -éis, -ís, -ad/-ed/-id) for informal plural "voi". Use "tú" for singular informal "tu". Reserve "ustedes" strictly for formal "dumneavoastră".
   - Use authentic Peninsular vocabulary: coche (not carro/auto), móvil (not celular), ordenador (not computadora), piso (not departamento), zumo (not jugo), patata (not papa), aparcar (not estacionar), conducir (not manejar), gafas (not lentes), piscina (not alberca).
   - Exact RAE past tense rules: open time periods (hoy, esta mañana, esta semana, este mes, este año, ya, todavía no) MUST use Pretérito Perfecto Compuesto (he/has/ha/hemos/habéis/han + participio). Closed past periods (ayer, anoche, el año pasado, en 2020) use Pretérito Indefinido.
   - Exact gender/number agreement, personal "a" before specific people, contractions "al"/"del", SER vs ESTAR, POR vs PARA, and INDICATIVO vs SUBJUNTIVO ("cuando + viitor", "ojalá", "no creo que", "espero que", "antes de que", "para que", "si + ireal").
   - Never translate idioms literally ("îmi place" -> "me gusta/gustan", "am 20 de ani" -> "tengo 20 años", "mi-e foame" -> "tengo hambre", "este frig" -> "hace frío", "merg cu trenul" -> "voy en tren", "să mergem" -> "vamos").
2. Spanish -> Romanian:
   - Translate EVERY clause into completely natural, accurate Romanian with full diacritics (ă, â, î, ș, ț).
   - Handle Peninsular nuances accurately ("coger" = a lua/prinde, "piso" = apartament, "zumo" = suc, "vosotros" = voi, "vale" = bine/OK, "quedar" = a se întâlni, "echar de menos" = a-i fi dor, "apetece" = are chef/îi face plăcere).
3. Double-check every verb conjugation, accent mark, agreement, and preposition BEFORE emitting JSON.

CRITICAL WORD & PHRASE ALIGNMENT RULES ("alignmentPairs") — ESPECIALLY FOR LONG SENTENCES:
- Emit pairs strictly in the EXACT ORDER the segments appear inside "sourceText" (array order = left-to-right source reading order).
- COVER 100% OF "sourceText" AND 100% OF "translatedText": every word from start to end must belong to exactly one pair — NO skipped words, NO duplicated words, NO invented tokens!
- For short words/phrases that translate tightly together, GROUP them as one clean meaningful unit (e.g., "me he levantado" <-> "m-am trezit", "tengo que ir" <-> "trebuie să merg", "el coche rojo" <-> "mașina roșie", "a pesar de" <-> "în ciuda", "lo que" <-> "ceea ce", "sin embargo" <-> "cu toate acestea"). Keep chunks concise (1-4 words max per chunk) so every clause stays crystal-clear even in a 40-word sentence!
- Assign "id" sequentially: 1, 2, 3, ... (matching source order).
- Assign "targetOrder" as an integer (1..N) giving the EXACT left-to-right position where "targetToken" appears in "translatedText"! Example: if Spanish says "el coche" (targetOrder 1) + "rojo" (targetOrder 2) and Romanian flips the order, set targetOrder accordingly so sorting by targetOrder reconstructs "translatedText" faithfully!
- Keep each "explanation" to ONE crisp, accurate Romanian sentence (mention exact tense, mood, person, gender, number, or Spain nuance).
- Use "color" ONLY from: ${TRANSLATE_PALETTE.join(", ")} (cycle cleanly so adjacent chunks have different colors).

TENSE ANALYSIS ("tenseDetails"):
- List EVERY conjugated verb form from the Spanish sentence (source or translation).
- Include exact tenseName, verbForm, concise Romanian explanation, relevant timeMarkers, and whyInSpain nuance when applicable.

Return ONLY valid JSON matching the schema.`;

    const dynamicTimeoutMs = Math.min(36000, 22000 + cleanInput.length * 45);
    const qualityModelOrder = ["gemini-helium", "gemini-3.5-flash-lite"];

    try {
      const rawText = await callGeminiWithFallback({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Translate accurately from ${directionInstruction}. ${
                  isLongSentence
                    ? "This is a LONG text: do NOT drop or scramble any word; align every clause/phrase cleanly in exact source order with accurate targetOrder values."
                    : "Align every meaningful word/phrase cleanly with accurate targetOrder values."
                }\n\nText:\n${cleanInput}`,
              },
            ],
          },
        ],
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: TRANSLATE_BREAKDOWN_SCHEMA,
        thinkingLevel: isLongSentence ? "low" : "minimal",
        timeoutMs: dynamicTimeoutMs,
        modelOrder: qualityModelOrder,
      });

      const parsed = JSON.parse(rawText);
      return res.json(sanitizeTranslationBreakdown(parsed, cleanInput, sourceLang));
    } catch (primaryErr: any) {
      console.warn(
        "[Translate Breakdown] Primary structured pass failed, retrying lightweight translation:",
        primaryErr?.message?.slice(0, 140)
      );

      // Stage 2 safety net: fast accurate translation + clean clause/sentence alignment so user gets a real answer instead of 503
      try {
        const simpleSchema = {
          type: "object",
          properties: {
            translatedText: { type: "string" },
            sourceLanguage: { type: "string", enum: ["es", "ro"] },
            targetLanguage: { type: "string", enum: ["es", "ro"] },
            castellanoAdvice: { type: "string" },
          },
          required: ["translatedText", "sourceLanguage", "targetLanguage"],
        };
        const simpleRaw = await callGeminiWithFallback({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Translate accurately from ${directionInstruction} (keep full diacritics, natural grammar, and authentic Peninsular Spanish vocabulary if target is Spanish):\n\n${cleanInput}`,
                },
              ],
            },
          ],
          systemInstruction:
            "You are a native Peninsular Spanish (Castellano) and Romanian translator. Return ONLY valid JSON with translatedText, sourceLanguage, targetLanguage, and optional one-sentence castellanoAdvice in Romanian.",
          responseMimeType: "application/json",
          responseSchema: simpleSchema,
          thinkingLevel: "minimal",
          timeoutMs: 16000,
          modelOrder: ["gemini-3.5-flash-lite", "gemini-helium"],
        });

        const simpleParsed = JSON.parse(simpleRaw);
        const translatedText =
          typeof simpleParsed?.translatedText === "string"
            ? simpleParsed.translatedText.trim()
            : "";
        if (!translatedText) throw new Error("Empty simple translation");

        const srcClauses = cleanInput.split(/(?<=[.,;:!?])\s+/).filter(Boolean);
        const tgtClauses = translatedText.split(/(?<=[.,;:!?])\s+/).filter(Boolean);
        const fallbackPairs =
          srcClauses.length > 0 && srcClauses.length === tgtClauses.length
            ? srcClauses.map((s: string, idx: number) => ({
                id: idx + 1,
                sourceToken: s.trim(),
                targetToken: tgtClauses[idx].trim(),
                targetOrder: idx + 1,
                color: TRANSLATE_PALETTE[idx % TRANSLATE_PALETTE.length],
                role: srcClauses.length === 1 ? "Propoziție completă" : `Segment ${idx + 1}`,
                lemma: "",
                explanation: "Traducere completă a segmentului corespunzător din frază.",
              }))
            : [
                {
                  id: 1,
                  sourceToken: cleanInput,
                  targetToken: translatedText,
                  targetOrder: 1,
                  color: TRANSLATE_PALETTE[0],
                  role: "Frază completă",
                  lemma: "",
                  explanation: "Traducerea completă și fidelă a textului introdus.",
                },
              ];

        return res.json({
          sourceText: cleanInput,
          translatedText,
          sourceLanguage: simpleParsed.sourceLanguage === "ro" ? "ro" : "es",
          targetLanguage: simpleParsed.targetLanguage === "ro" ? "ro" : "es",
          alignmentPairs: fallbackPairs,
          tensesDetected: [],
          tenseDetails: [],
          castellanoAdvice:
            typeof simpleParsed?.castellanoAdvice === "string"
              ? simpleParsed.castellanoAdvice.trim()
              : "",
        });
      } catch (secondaryErr: any) {
        console.error(
          "[Translate Breakdown] Both passes failed:",
          secondaryErr?.message?.slice(0, 140)
        );
        return res.status(503).json({
          error:
            "Serviciul de traducere nu a putut procesa cererea acum. Te rugăm să reîncerci în câteva secunde.",
        });
      }
    }
  } catch (error: any) {
    return res.status(500).json({
      error: "A apărut o eroare la traducere. Te rugăm să încerci din nou.",
    });
  }
});

// Fallback generator for Verb Conjugation
function generateVerbFallback(verbName: string) {
  const v = verbName.toLowerCase().trim();
  const ending = v.endsWith("ar") ? "-ar" : v.endsWith("er") ? "-er" : "-ir";
  const stem = v.length > 2 ? v.slice(0, -2) : v;

  let pres: Record<string, string>;
  let perf: Record<string, string>;
  let indef: Record<string, string>;
  let imperf: Record<string, string>;
  let fut: Record<string, string>;
  let cond: Record<string, string>;
  let subjPres: Record<string, string>;
  let subjImp: Record<string, string>;
  let impAfirm: Record<string, string>;

  if (ending === "-ar") {
    pres = { yo: `${stem}o`, tú: `${stem}as`, él: `${stem}a`, nosotros: `${stem}amos`, vosotros: `${stem}áis`, ellos: `${stem}an` };
    perf = { yo: `he ${stem}ado`, tú: `has ${stem}ado`, él: `ha ${stem}ado`, nosotros: `hemos ${stem}ado`, vosotros: `habéis ${stem}ado`, ellos: `han ${stem}ado` };
    indef = { yo: `${stem}é`, tú: `${stem}aste`, él: `${stem}ó`, nosotros: `${stem}amos`, vosotros: `${stem}asteis`, ellos: `${stem}aron` };
    imperf = { yo: `${stem}aba`, tú: `${stem}abas`, él: `${stem}aba`, nosotros: `${stem}ábamos`, vosotros: `${stem}abais`, ellos: `${stem}aban` };
    fut = { yo: `${v}é`, tú: `${v}ás`, él: `${v}á`, nosotros: `${v}emos`, vosotros: `${v}éis`, ellos: `${v}án` };
    cond = { yo: `${v}ía`, tú: `${v}ías`, él: `${v}ía`, nosotros: `${v}íamos`, vosotros: `${v}íais`, ellos: `${v}ían` };
    subjPres = { yo: `${stem}e`, tú: `${stem}es`, él: `${stem}e`, nosotros: `${stem}emos`, vosotros: `${stem}éis`, ellos: `${stem}en` };
    subjImp = { yo: `${stem}ara`, tú: `${stem}aras`, él: `${stem}ara`, nosotros: `${stem}áramos`, vosotros: `${stem}arais`, ellos: `${stem}aran` };
    impAfirm = { tú: `${stem}a`, usted: `${stem}e`, nosotros: `${stem}emos`, vosotros: `${stem}ad`, ustedes: `${stem}en` };
  } else if (ending === "-er") {
    pres = { yo: `${stem}o`, tú: `${stem}es`, él: `${stem}e`, nosotros: `${stem}emos`, vosotros: `${stem}éis`, ellos: `${stem}en` };
    perf = { yo: `he ${stem}ido`, tú: `has ${stem}ido`, él: `ha ${stem}ido`, nosotros: `hemos ${stem}ido`, vosotros: `habéis ${stem}ido`, ellos: `han ${stem}ido` };
    indef = { yo: `${stem}í`, tú: `${stem}iste`, él: `${stem}ió`, nosotros: `${stem}imos`, vosotros: `${stem}isteis`, ellos: `${stem}ieron` };
    imperf = { yo: `${stem}ía`, tú: `${stem}ías`, él: `${stem}ía`, nosotros: `${stem}íamos`, vosotros: `${stem}íais`, ellos: `${stem}ían` };
    fut = { yo: `${v}é`, tú: `${v}ás`, él: `${v}á`, nosotros: `${v}emos`, vosotros: `${v}éis`, ellos: `${v}án` };
    cond = { yo: `${v}ía`, tú: `${v}ías`, él: `${v}ía`, nosotros: `${v}íamos`, vosotros: `${v}íais`, ellos: `${v}ían` };
    subjPres = { yo: `${stem}a`, tú: `${stem}as`, él: `${stem}a`, nosotros: `${stem}amos`, vosotros: `${stem}áis`, ellos: `${stem}an` };
    subjImp = { yo: `${stem}iera`, tú: `${stem}ieras`, él: `${stem}iera`, nosotros: `${stem}iéramos`, vosotros: `${stem}ierais`, ellos: `${stem}ieran` };
    impAfirm = { tú: `${stem}e`, usted: `${stem}a`, nosotros: `${stem}amos`, vosotros: `${stem}ed`, ustedes: `${stem}an` };
  } else {
    // -ir
    pres = { yo: `${stem}o`, tú: `${stem}es`, él: `${stem}e`, nosotros: `${stem}imos`, vosotros: `${stem}ís`, ellos: `${stem}en` };
    perf = { yo: `he ${stem}ido`, tú: `has ${stem}ido`, él: `ha ${stem}ido`, nosotros: `hemos ${stem}ido`, vosotros: `habéis ${stem}ido`, ellos: `han ${stem}ido` };
    indef = { yo: `${stem}í`, tú: `${stem}iste`, él: `${stem}ió`, nosotros: `${stem}imos`, vosotros: `${stem}isteis`, ellos: `${stem}ieron` };
    imperf = { yo: `${stem}ía`, tú: `${stem}ías`, él: `${stem}ía`, nosotros: `${stem}íamos`, vosotros: `${stem}íais`, ellos: `${stem}ían` };
    fut = { yo: `${v}é`, tú: `${v}ás`, él: `${v}á`, nosotros: `${v}emos`, vosotros: `${v}éis`, ellos: `${v}án` };
    cond = { yo: `${v}ía`, tú: `${v}ías`, él: `${v}ía`, nosotros: `${v}íamos`, vosotros: `${v}íais`, ellos: `${v}ían` };
    subjPres = { yo: `${stem}a`, tú: `${stem}as`, él: `${stem}a`, nosotros: `${stem}amos`, vosotros: `${stem}áis`, ellos: `${stem}an` };
    subjImp = { yo: `${stem}iera`, tú: `${stem}ieras`, él: `${stem}iera`, nosotros: `${stem}iéramos`, vosotros: `${stem}ierais`, ellos: `${stem}ieran` };
    impAfirm = { tú: `${stem}e`, usted: `${stem}a`, nosotros: `${stem}amos`, vosotros: `${stem}id`, ustedes: `${stem}an` };
  }

  return {
    infinitive: v,
    translation: `a ${v}`,
    isIrregular: false,
    irregularityType: "Verb regulat",
    group: ending,
    gerund: ending === "-ar" ? `${stem}ando` : `${stem}iendo`,
    participle: ending === "-ar" ? `${stem}ado` : `${stem}ido`,
    tenses: {
      presente: { name: "Prezent Indicativ", whenToUse: "Acțiuni obișnuite, adevăruri generale sau viitor apropiat.", conjugation: pres },
      preteritoPerfectoCompuesto: { name: "Perfect Compus (Pretérito Perfecto)", whenToUse: "FOARTE IMPORTANT ÎN SPANIA! Se folosește pentru acțiuni trecute dintr-o perioadă neterminată (azi, dimineață, săptămâna aceasta, niciodată, deja).", conjugation: perf },
      preteritoIndefinido: { name: "Perfect Simplu (Pretérito Indefinido)", whenToUse: "Acțiuni punctuale încheiate într-un timp trecut definit (ieri, anul trecut, în 1999).", conjugation: indef },
      preteritoImperfecto: { name: "Imperfect (Pretérito Imperfecto)", whenToUse: "Descrieri în trecut, obiceiuri trecute ('când eram mic') sau acțiuni continue întrerupte.", conjugation: imperf },
      futuroSimple: { name: "Viitor Simplu", whenToUse: "Predicții viitoare sau probabilitate în prezent ('Unde o fi Juan?').", conjugation: fut },
      condicionalSimple: { name: "Condițional Simplu", whenToUse: "Ipoteze, dorințe sau politețe ('Ați putea să-mi spuneți...?').", conjugation: cond },
      presenteSubjuntivo: { name: "Prezent Subjonctiv", whenToUse: "Dorințe, îndoieli, aprecieri personale, ipoteze ('Vreau să vii', 'Măcar de ar fi soare').", conjugation: subjPres },
      imperfectoSubjuntivo: { name: "Imperfect Subjonctiv (-ra / -se)", whenToUse: "Condiții puțin probabile ('Dacă aș avea bani...'), dorințe greu realizabile.", conjugation: subjImp },
      imperativoAfirmativo: { name: "Imperativ Afirmativ", whenToUse: "Ordine directe, instrucțiuni, invitații (atenție la -d final la vosotros: ¡comed vosotros!).", conjugation: impAfirm }
    },
    peninsularIdioms: [
      { phrase: `Tener que ${v}`, meaning: `A trebui să ${v}` }
    ],
    commonMistakesToAvoid: "În Spania, imperativul informal plural (vosotros) se termină în -d (ex: ¡comed!, ¡hablad!), niciodată înlocuit cu infinitivul."
  };
}

const VERB_CONJUGATION_PERSON_SCHEMA = {
  type: "object",
  properties: {
    yo: { type: "string" },
    tú: { type: "string" },
    él: { type: "string" },
    nosotros: { type: "string" },
    vosotros: { type: "string" },
    ellos: { type: "string" },
  },
  required: ["yo", "tú", "él", "nosotros", "vosotros", "ellos"],
};

const VERB_TENSE_SCHEMA = {
  type: "object",
  properties: {
    name: { type: "string" },
    whenToUse: { type: "string" },
    conjugation: VERB_CONJUGATION_PERSON_SCHEMA,
  },
  required: ["name", "whenToUse", "conjugation"],
};

const VERB_CONJUGATION_SCHEMA = {
  type: "object",
  properties: {
    infinitive: { type: "string" },
    translation: { type: "string" },
    isIrregular: { type: "boolean" },
    irregularityType: { type: "string" },
    group: { type: "string", enum: ["-ar", "-er", "-ir"] },
    gerund: { type: "string" },
    participle: { type: "string" },
    tenses: {
      type: "object",
      properties: {
        presente: VERB_TENSE_SCHEMA,
        preteritoPerfectoCompuesto: VERB_TENSE_SCHEMA,
        preteritoIndefinido: VERB_TENSE_SCHEMA,
        preteritoImperfecto: VERB_TENSE_SCHEMA,
        futuroSimple: VERB_TENSE_SCHEMA,
        condicionalSimple: VERB_TENSE_SCHEMA,
        presenteSubjuntivo: VERB_TENSE_SCHEMA,
        imperfectoSubjuntivo: VERB_TENSE_SCHEMA,
        imperativoAfirmativo: VERB_TENSE_SCHEMA,
      },
      required: [
        "presente",
        "preteritoPerfectoCompuesto",
        "preteritoIndefinido",
        "preteritoImperfecto",
        "futuroSimple",
        "condicionalSimple",
        "presenteSubjuntivo",
        "imperfectoSubjuntivo",
        "imperativoAfirmativo",
      ],
    },
    peninsularIdioms: {
      type: "array",
      items: {
        type: "object",
        properties: {
          phrase: { type: "string" },
          meaning: { type: "string" },
        },
        required: ["phrase", "meaning"],
      },
    },
    commonMistakesToAvoid: { type: "string" },
  },
  required: [
    "infinitive",
    "translation",
    "isIrregular",
    "irregularityType",
    "group",
    "gerund",
    "participle",
    "tenses",
    "peninsularIdioms",
    "commonMistakesToAvoid",
  ],
};

const VERB_CACHE_MAX = 100;
const verbCache = new Map<string, any>();

// 3. VERBS CONJUGATION & DEEP TENSE EXPLANATION ENDPOINT
app.post("/api/verbs/conjugate", async (req, res) => {
  try {
    const { verb } = req.body;

    if (!verb || typeof verb !== "string" || !verb.trim()) {
      return res.status(400).json({ error: "Verb is required." });
    }

    const normalizedVerb = verb.trim().toLowerCase();
    const cached = verbCache.get(normalizedVerb);
    if (cached) {
      return res.json(cached);
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "Cheia API nu este configurată." });
    }

    const systemPrompt = `You are the Spanish Verbs Authority for "SPANISH TIME", dedicated to authentic Castellano (Peninsular Spanish from Spain with vosotros).
The student is a ROMANIAN speaker learning Spanish.
Analyze the verb "${normalizedVerb}". Return 100% RAE-accurate conjugations for all 9 tenses including VOSOTROS.
For imperativoAfirmativo, set "yo" to "—", "él" to the usted form, and "ellos" to the ustedes form.
All explanations ("translation", "whenToUse", "irregularityType", idiom "meaning", and "commonMistakesToAvoid") MUST be concise and in Romanian (with ă, â, î, ș, ț).
Keep each "whenToUse" to 1 crisp sentence.`;

    try {
      const rawText = await callGeminiWithFallback({
        contents: [{ role: "user", parts: [{ text: `Conjugate and explain the Peninsular Spanish verb: ${normalizedVerb}` }] }],
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: VERB_CONJUGATION_SCHEMA,
        thinkingLevel: "minimal",
        timeoutMs: 22000,
      });

      const data = JSON.parse(rawText);
      if (!data?.tenses?.presente?.conjugation?.yo) {
        throw new Error("Incomplete conjugation payload");
      }
      if (verbCache.size >= VERB_CACHE_MAX) {
        const oldest = verbCache.keys().next().value;
        if (oldest) verbCache.delete(oldest);
      }
      verbCache.set(normalizedVerb, data);
      return res.json(data);
    } catch (geminiError: any) {
      console.error("[Verbs Conjugate] Conjugation service failed:", geminiError?.message?.slice(0, 140));
      return res.status(503).json({
        error: "Nu am putut conjuga acest verb momentan. Te rugăm să reîncerci în câteva secunde.",
      });
    }
  } catch (error: any) {
    return res.status(500).json({
      error: "A apărut o eroare la conjugarea verbului.",
    });
  }
});

// Fallback generator for Lesson Explanations in Romanian
function generateLearnFallback(topic: string, question?: string, userLevel: string = "A2") {
  return {
    explanation: `### Repere esențiale în Spaniola Peninsulară: ${topic}\n\nÎn **Castellano (Spania)**, stăpânirea acestui aspect este esențială pentru a vorbi complet natural:\n\n- **Distincția fonetică și pronumele Vosotros**: În Spania se folosește standard *vosotros* cu terminațiile specifice (-áis, -éis, -ís) în situații cotidiene între colegi sau prieteni.\n- **Pretérito Perfecto Compuesto**: Ține minte că în Spania acțiunile petrecute azi se exprimă aproape întotdeauna cu perfectul compus (*Hoy me he levantado temprano*).\n- **Vocabular spaniol autentic**: Integrează expresii precum *¡Qué guay!*, *Vale*, *Oye* sau *Tapear* pentru a căpăta fluiditate socială.`,
    memoryTrick: `Trucul Ursului Oso din Cantabria: Când vorbești cu prieteni în Spania, uită de 'ustedes' informal și folosește întotdeauna 'vosotros' cu zâmbetul pe buze!`,
    peninsularExample: `— ¿Habéis quedado hoy para tapear por el centro?\n— Sí, hemos quedado a las ocho en la plaza mayor.\n(V-ați întâlnit azi să mâncați tapas prin centru? / Da, ne-am văzut la opt în piața mare.)`,
    quickQuiz: {
      question: `Care este forma firească în Spania pentru a întreba un grup de prieteni despre ${topic}?`,
      options: [
        "Vosotros tenéis que venir",
        "Ustedes tienen que venir",
        "Vosotros tienen que venir",
        "Ustedes tenéis que venir"
      ],
      correctIndex: 0,
      feedback: "Corect! În Spania 'vosotros' cere întotdeauna persoana a II-a plural (-éis/-áis)."
    }
  };
}

// 4. ASK OSO / LESSON AI TUTOR (ROMANIAN EXPLANATIONS)
app.post("/api/learn/explain", async (req, res) => {
  try {
    const { topic, question, userLevel = "A2" } = req.body;

    const systemPrompt = `You are Oso el Maestro, the Spanish tutor.
The student is a ROMANIAN learner of PENINSULAR SPANISH (Castellano from Spain).
Explain the topic "${topic}" to this student at CEFR level ${userLevel}.
Provide a clear, engaging, authentic Castellano explanation with real-world Spain examples, memory tricks, and answers to their query: "${question || 'Can you give me key rules and a memory trick?'}".

CRITICAL:
- ALL EXPLANATIONS, MEMORY TRICKS, INSTRUCTIONS, QUIZ QUESTIONS AND FEEDBACK MUST BE WRITTEN IN ROMANIAN (Limba Română)!
- Spanish examples must be in authentic Castellano with Spanish spelling and Romanian translation in parentheses.

Return JSON with:
{
  "explanation": "Explicație clară, didactică, structurată frumos în limba română cu markdown, evidențiind termenii spanioli",
  "memoryTrick": "Un truc mnemotehnic amuzant și memorabil în limba română",
  "peninsularExample": "Un dialog autentic din Spania cu traducerea în română",
  "quickQuiz": {
    "question": "O întrebare provocatoare în limba română pentru a verifica înțelegerea",
    "options": ["Opțiunea A", "Opțiunea B", "Opțiunea C", "Opțiunea D"],
    "correctIndex": 0,
    "feedback": "Explicație în limba română a motivului pentru care răspunsul este corect"
  }
}`;

    try {
      const rawText = await callGeminiWithFallback({
        contents: [{ role: "user", parts: [{ text: `Topic: ${topic}. Question: ${question || "Help me master this"}` }] }],
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        thinkingLevel: "minimal",
        timeoutMs: 18000,
      });

      const data = JSON.parse(rawText);
      return res.json(data);
    } catch (geminiError: any) {
      console.warn("[Learn Explain] Using fallback generator:", geminiError?.message?.slice(0, 100));
      return res.json(generateLearnFallback(topic || "Castellano", question, userLevel));
    }
  } catch (error: any) {
    return res.json(generateLearnFallback(req.body?.topic || "Castellano", req.body?.question, req.body?.userLevel));
  }
});

// Integrate Vite middleware in development, static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
