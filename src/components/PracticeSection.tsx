import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Mic,
  Send,
  PhoneCall,
  PhoneOff,
  Volume2,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Languages,
  X,
  ArrowRight,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { OsoAvatar } from "./OsoAvatar";
import {
  ChatMessage,
  ChatCorrection,
  OsoEmotion,
  CEFRLevel,
  UserProgress,
} from "../types";
import {
  playOsoVoice,
  speakCastellano,
  stopSpeaking,
  playChime,
  createSpeechRecognizer,
  unlockAudio,
  isSpeechRecognitionSupported,
} from "../utils/speech";
import {
  VoiceRecorderSession,
  isMediaRecorderSupported,
} from "../utils/audioRecorder";
import {
  apiUrl,
  isBackendLikelyUnavailable,
  isStaticHostErrorResponse,
  markBackendAvailable,
  markBackendUnavailable,
} from "../utils/api";
import { generateLocalOsoReply } from "../utils/localOsoFallback";

interface PracticeSectionProps {
  progress: UserProgress;
  onUpdateStats: (newWords: number, accuracy: number) => void;
  onChangeLevel?: (level: CEFRLevel) => void;
}

interface CallFeedbackSnapshot {
  id: string;
  userText: string;
  osoReply: string;
  osoTranslation: string;
  corrections: ChatCorrection[];
  peninsularTip?: string;
  cefrFeedback?: {
    estimatedLevel: CEFRLevel;
    score: number;
    encouragement: string;
  };
  timestamp: string;
}

const CORRECTION_LABELS: Record<ChatCorrection["type"], { label: string; style: string }> = {
  grammar: { label: "Gramatică", style: "bg-rose-50 text-rose-700" },
  vocab: { label: "Vocabular", style: "bg-amber-50 text-amber-800" },
  castellano_nuance: { label: "Spania", style: "bg-blue-50 text-blue-700" },
  spelling: { label: "Ortografie", style: "bg-violet-50 text-violet-700" },
};

const LEVEL_STARTERS: Record<CEFRLevel, string[]> = {
  A1: [
    "¡Hola Oso! ¿Cómo estás?",
    "Me gusta mucho el español.",
    "¿De dónde eres tú?",
    "No entiendo, ¿más despacio?",
  ],
  A2: [
    "Hoy he tenido un buen día.",
    "He dicho que me gusta Madrid.",
    "¿Qué tapas me recomiendas?",
    "Mañana voy a viajar.",
  ],
  B1: [
    "¿Qué opinas del tapeo?",
    "Ojalá hable como un nativo.",
    "¿Me recomiendas un sitio en el norte?",
  ],
  B2: [
    "¿Qué expresiones usas en Madrid?",
    "Si tuviera tiempo, iría a Asturias.",
  ],
  C1: [
    "Háblame del leísmo en castellano.",
    "¿Cómo ha cambiado el habla madrileña?",
  ],
  C2: [
    "Hablemos de refranes castizos.",
  ],
};

const getInitialOsoMessage = (level: CEFRLevel): ChatMessage => {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (level === "A1") {
    return {
      id: "intro-a1",
      sender: "oso",
      text: "Hola, hablamos despacio y fácil. ¿Cómo estás?",
      timestamp: time,
      emotion: "calm",
      audioText: "Hola, hablamos despacio y fácil. ¿Cómo estás?",
      romanianTranslation: "Salut, vorbim rar și ușor. Cum ești?",
    };
  }
  if (level === "A2") {
    return {
      id: "intro-a2",
      sender: "oso",
      text: "Qué bien verte. ¿Qué tal tu día?",
      timestamp: time,
      emotion: "calm",
      audioText: "Qué bien verte. ¿Qué tal tu día?",
      romanianTranslation: "Ce bine te văd. Cum e ziua ta?",
    };
  }
  if (level === "B1") {
    return {
      id: "intro-b1",
      sender: "oso",
      text: "¡Buenas! ¿Qué te apetece contarme hoy?",
      timestamp: time,
      emotion: "calm",
      audioText: "Buenas! ¿Qué te apetece contarme hoy?",
      romanianTranslation: "Salut! Ce ai chef să-mi povestești azi?",
    };
  }
  if (level === "B2") {
    return {
      id: "intro-b2",
      sender: "oso",
      text: "¡Qué tal! Cuéntame cómo te va la semana, sin prisas.",
      timestamp: time,
      emotion: "calm",
      audioText: "Qué tal! Cuéntame cómo te va la semana, sin prisas.",
      romanianTranslation: "Ce mai faci? Povestește-mi cum îți merge săptămâna, fără grabă.",
    };
  }
  return {
    id: `intro-${level.toLowerCase()}`,
    sender: "oso",
    text: "¡Muy buenas! Sacamos un tema interesante y charlamos como si estuviéramos tomando un café.",
    timestamp: time,
    emotion: "calm",
    audioText: "Muy buenas! Sacamos un tema interesante y charlamos como si estuviéramos tomando un café.",
    romanianTranslation: "Salutare! Alegem un subiect interesant și povestim ca la o cafea.",
  };
};

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  progress,
  onUpdateStats,
  onChangeLevel,
}) => {
  const [practiceMode, setPracticeMode] = useState<"call" | "chat">("call");
  const [messages, setMessages] = useState<ChatMessage[]>([
    getInitialOsoMessage(progress.level),
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [osoEmotion, setOsoEmotion] = useState<OsoEmotion>("calm");
  const [isOsoSpeaking, setIsOsoSpeaking] = useState(false);
  const [slowVoice, setSlowVoice] = useState(false);

  const [isInCall, setIsInCall] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [micPermissionError, setMicPermissionError] = useState<string | null>(null);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [callLiveTranscript, setCallLiveTranscript] = useState("");
  const [lastSubmittedUserText, setLastSubmittedUserText] = useState("");
  const [callCaptions, setCallCaptions] = useState("");
  const [micLevel, setMicLevel] = useState(0);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const [latestFeedback, setLatestFeedback] = useState<CallFeedbackSnapshot | null>(null);
  const [feedbackHistory, setFeedbackHistory] = useState<CallFeedbackSnapshot[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const [callTranslation, setCallTranslation] = useState("");
  const [showCallTranslation, setShowCallTranslation] = useState(false);
  const [isTranslatingCall, setIsTranslatingCall] = useState(false);
  const [messageTranslations, setMessageTranslations] = useState<Record<string, string>>({});
  const [translatingMsgIds, setTranslatingMsgIds] = useState<Record<string, boolean>>({});

  const recorderRef = useRef<VoiceRecorderSession | null>(null);
  const speechRecognizerRef = useRef<any>(null);
  const isListeningDesiredRef = useRef(false);
  const accumulatedTranscriptRef = useRef("");
  const currentSessionTranscriptRef = useRef("");
  const recordingTimerRef = useRef<any>(null);
  const welcomeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const practiceModeRef = useRef(practiceMode);
  practiceModeRef.current = practiceMode;
  const isOsoSpeakingRef = useRef(isOsoSpeaking);
  isOsoSpeakingRef.current = isOsoSpeaking;
  const isSendingRef = useRef(isSending);
  isSendingRef.current = isSending;
  const isTranscribingRef = useRef(isTranscribing);
  isTranscribingRef.current = isTranscribing;
  const slowVoiceRef = useRef(slowVoice);
  slowVoiceRef.current = slowVoice;
  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  const callCaptionsRef = useRef(callCaptions);
  callCaptionsRef.current = callCaptions;
  const levelRef = useRef<CEFRLevel>(progress.level);
  levelRef.current = progress.level;

  const currentLevel = progress.level;
  const starters = LEVEL_STARTERS[currentLevel] || LEVEL_STARTERS.A1;

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length <= 1 && prev[0]?.id.startsWith("intro-")) {
        return [getInitialOsoMessage(progress.level)];
      }
      return prev;
    });
  }, [progress.level]);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending, isTranscribing]);

  const clearRecordingTimer = useCallback(() => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    setRecordingSeconds(0);
  }, []);

  useEffect(() => {
    return () => {
      isListeningDesiredRef.current = false;
      clearRecordingTimer();
      if (welcomeTimerRef.current) {
        clearTimeout(welcomeTimerRef.current);
        welcomeTimerRef.current = null;
      }
      stopSpeaking();
      recorderRef.current?.cancel();
      recorderRef.current = null;
      if (speechRecognizerRef.current) {
        try {
          speechRecognizerRef.current.abort();
        } catch {}
        speechRecognizerRef.current = null;
      }
    };
  }, [clearRecordingTimer]);

  const speakOsoReply = useCallback((text: string) => {
    if (!text.trim()) return;
    playOsoVoice(text, {
      rate: slowVoiceRef.current ? "slow" : "normal",
      onStart: () => {
        setIsOsoSpeaking(true);
        isOsoSpeakingRef.current = true;
      },
      onEnd: () => {
        setIsOsoSpeaking(false);
        isOsoSpeakingRef.current = false;
      },
    }).catch(() => {
      setIsOsoSpeaking(false);
      isOsoSpeakingRef.current = false;
    });
  }, []);

  const getFullBrowserTranscript = () =>
    (accumulatedTranscriptRef.current + " " + currentSessionTranscriptRef.current).trim();

  const handleSendMessage = useCallback(
    async (textToSend?: string) => {
      const messageText = (textToSend ?? inputMessage).trim();
      if (!messageText || isSendingRef.current) return;

      setChatError(null);
      setMicNotice(null);
      setInputMessage("");
      setIsSending(true);
      isSendingRef.current = true;
      setOsoEmotion("thinking");
      setLastSubmittedUserText(messageText);

      const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: "user",
        text: messageText,
        timestamp: nowTime,
      };

      const isCall = practiceModeRef.current === "call";
      const historySnapshot = messagesRef.current.slice(isCall ? -4 : -6);
      setMessages((prev) => [...prev, userMsg]);

      try {
        let data: any = null;

        if (!isBackendLikelyUnavailable()) {
          try {
            const chatCtrl = new AbortController();
            const chatTimer = setTimeout(() => chatCtrl.abort(), 16000);
            let response: Response;
            try {
              response = await fetch(apiUrl("/api/practice/chat"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  message: messageText,
                  chatHistory: historySnapshot,
                  userLevel: levelRef.current,
                  scenario: `Conversație liberă (${levelRef.current})`,
                  voiceMode: isCall,
                }),
                signal: chatCtrl.signal,
              });
            } finally {
              clearTimeout(chatTimer);
            }

            if (isStaticHostErrorResponse(response)) {
              markBackendUnavailable();
            } else if (response.ok) {
              const rawBody = await response.text();
              try {
                data = rawBody ? JSON.parse(rawBody) : null;
                if (data) markBackendAvailable();
              } catch {
                data = null;
              }
            }
          } catch {
            // Fall through to local Spanish responder so voice calls never break
          }
        }

        if (!data) {
          data = generateLocalOsoReply(messageText, levelRef.current);
        }

        const newEmotion: OsoEmotion = data.emotion || "calm";
        setOsoEmotion(newEmotion);

        const osoReplyText = data.reply || "¡Vale! Cuéntame más.";
        const osoAudioText = data.audioText || osoReplyText;
        const osoTranslation = data.romanianTranslation || "";
        const corrections: ChatCorrection[] = Array.isArray(data.corrections) ? data.corrections : [];
        const cefrFeedback = data.cefrFeedback;

        const osoMsg: ChatMessage = {
          id: `oso-${Date.now()}`,
          sender: "oso",
          text: osoReplyText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          emotion: newEmotion,
          corrections,
          peninsularTip: data.peninsularTip,
          cefrFeedback,
          audioText: osoAudioText,
          romanianTranslation: osoTranslation,
        };

        setMessages((prev) => [...prev, osoMsg]);
        setCallCaptions(osoReplyText);
        setCallTranslation(osoTranslation);
        setShowCallTranslation(false);

        const snapshot: CallFeedbackSnapshot = {
          id: osoMsg.id,
          userText: messageText,
          osoReply: osoReplyText,
          osoTranslation,
          corrections,
          peninsularTip: data.peninsularTip,
          cefrFeedback,
          timestamp: osoMsg.timestamp,
        };
        setLatestFeedback(snapshot);
        setFeedbackHistory((prev) => [snapshot, ...prev]);

        if (isCall) {
          playChime(corrections.length === 0 ? "success" : "pop");
        }

        const accuracyEstimate =
          typeof cefrFeedback?.score === "number"
            ? Math.max(0, Math.min(100, cefrFeedback.score))
            : corrections.length === 0
            ? 100
            : Math.max(40, 100 - corrections.length * 18);
        onUpdateStats(messageText.split(/\s+/).filter(Boolean).length, accuracyEstimate);

        // Immediately speak with locked male Charon voice
        speakOsoReply(osoAudioText);
      } catch (err: any) {
        setChatError(err?.message || "Eroare de conexiune. Reîncearcă.");
        setOsoEmotion("calm");
      } finally {
        setIsSending(false);
        isSendingRef.current = false;
      }
    },
    [inputMessage, progress.level, onUpdateStats, speakOsoReply]
  );

  const stopBrowserRecognizer = useCallback((abort = false) => {
    const rec = speechRecognizerRef.current;
    speechRecognizerRef.current = null;
    if (!rec) return;
    try {
      rec.onend = null;
      if (abort) rec.abort();
      else rec.stop();
    } catch {}
  }, []);

  const stopListeningClean = useCallback(() => {
    isListeningDesiredRef.current = false;
    clearRecordingTimer();
    setMicLevel(0);
    setIsMicActive(false);
    stopBrowserRecognizer(true);
    recorderRef.current?.cancel();
    recorderRef.current = null;
  }, [clearRecordingTimer, stopBrowserRecognizer]);

  const stopListeningAndSend = useCallback(async () => {
    if (!isListeningDesiredRef.current && !isMicActive) return;

    unlockAudio();
    isListeningDesiredRef.current = false;
    clearRecordingTimer();
    setMicLevel(0);
    setIsMicActive(false);
    setMicNotice(null);
    setChatError(null);

    const browserFallbackText = getFullBrowserTranscript();
    accumulatedTranscriptRef.current = "";
    currentSessionTranscriptRef.current = "";
    setCallLiveTranscript("");

    stopBrowserRecognizer(false);

    const recorder = recorderRef.current;
    recorderRef.current = null;

    let finalTranscript = "";
    if (recorder) {
      if (!isBackendLikelyUnavailable()) {
        setIsTranscribing(true);
        isTranscribingRef.current = true;
        try {
          const recorded = await recorder.stop();
          if (recorded && recorded.base64) {
            const lastOsoMsg = [...messagesRef.current].reverse().find((m) => m.sender === "oso")?.text || "";
            const trCtrl = new AbortController();
            const trTimer = setTimeout(() => trCtrl.abort(), 15000);
            let res: Response;
            try {
              res = await fetch(apiUrl("/api/practice/transcribe"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  audioBase64: recorded.base64,
                  mimeType: recorded.mimeType,
                  userLevel: progress.level,
                  context: callCaptionsRef.current || lastOsoMsg,
                }),
                signal: trCtrl.signal,
              });
            } finally {
              clearTimeout(trTimer);
            }
            if (isStaticHostErrorResponse(res)) {
              markBackendUnavailable();
            } else if (res.ok) {
              const rawTr = await res.text();
              try {
                const data = rawTr ? JSON.parse(rawTr) : null;
                const clean = typeof data?.transcript === "string" ? data.transcript.trim() : "";
                if (clean) finalTranscript = clean;
                markBackendAvailable();
              } catch {}
            }
          }
        } catch (err) {
          console.warn("Server transcription failed:", err);
        } finally {
          setIsTranscribing(false);
          isTranscribingRef.current = false;
        }
      } else {
        recorder.cancel();
      }
    }

    if (!finalTranscript && browserFallbackText) {
      finalTranscript = browserFallbackText;
    }

    if (finalTranscript && finalTranscript.length >= 2) {
      playChime("pop");
      if (practiceModeRef.current === "chat") {
        setInputMessage(finalTranscript);
      }
      await handleSendMessage(finalTranscript);
    } else {
      setMicNotice("Nu am auzit clar. Încearcă din nou mai aproape de microfon.");
    }
  }, [isMicActive, clearRecordingTimer, stopBrowserRecognizer, progress.level, handleSendMessage]);

  const cancelListening = useCallback(() => {
    stopListeningClean();
    accumulatedTranscriptRef.current = "";
    currentSessionTranscriptRef.current = "";
    setCallLiveTranscript("");
    setMicNotice(null);
  }, [stopListeningClean]);

  const startListening = useCallback(async () => {
    if (typeof window === "undefined") return;
    unlockAudio();
    setMicPermissionError(null);
    setMicNotice(null);
    setChatError(null);

    if (isSendingRef.current || isTranscribingRef.current) return;

    if (isOsoSpeakingRef.current) {
      stopSpeaking();
      setIsOsoSpeaking(false);
      isOsoSpeakingRef.current = false;
    }

    const canRecord = isMediaRecorderSupported();
    const canRecognize = isSpeechRecognitionSupported();

    if (!canRecord && !canRecognize) {
      setMicPermissionError("Browserul nu suportă microfon. Poți scrie direct mesajul.");
      return;
    }

    stopListeningClean();
    isListeningDesiredRef.current = true;
    accumulatedTranscriptRef.current = "";
    currentSessionTranscriptRef.current = "";
    setCallLiveTranscript("");
    setRecordingSeconds(0);

    let recorderStarted = false;
    if (canRecord) {
      try {
        const session = new VoiceRecorderSession();
        recorderRef.current = session;
        await session.start((level) => setMicLevel(level));
        recorderStarted = true;
      } catch (err: any) {
        recorderRef.current = null;
        if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") {
          isListeningDesiredRef.current = false;
          setMicPermissionError("Activează permisiunea pentru microfon din browser.");
          return;
        }
      }
    }

    if (canRecognize && isListeningDesiredRef.current) {
      try {
        const recognizer = createSpeechRecognizer(
          (transcript: string) => {
            if (!isListeningDesiredRef.current) return;
            currentSessionTranscriptRef.current = transcript;
            const fullText = (accumulatedTranscriptRef.current + " " + transcript).trim();
            setCallLiveTranscript(fullText);
            if (practiceModeRef.current === "chat") {
              setInputMessage(fullText);
            }
          },
          (error: string) => {
            if ((error === "not-allowed" || error === "permission-denied") && !recorderStarted) {
              setMicPermissionError("Activează permisiunea pentru microfon din browser.");
              stopListeningClean();
            }
          },
          () => {
            if (!isListeningDesiredRef.current) return;
            if (currentSessionTranscriptRef.current.trim()) {
              accumulatedTranscriptRef.current = (
                accumulatedTranscriptRef.current +
                " " +
                currentSessionTranscriptRef.current
              ).trim();
              currentSessionTranscriptRef.current = "";
            }
            setTimeout(() => {
              if (isListeningDesiredRef.current && speechRecognizerRef.current === recognizer) {
                try {
                  recognizer.start();
                } catch {}
              }
            }, 120);
          },
          true
        );

        if (recognizer) {
          speechRecognizerRef.current = recognizer;
          recognizer.start();
        }
      } catch {
        if (!recorderStarted) {
          isListeningDesiredRef.current = false;
          setMicPermissionError("Nu s-a putut porni microfonul.");
          return;
        }
      }
    }

    setIsMicActive(true);
    playChime("pop");
    recordingTimerRef.current = setInterval(() => {
      setRecordingSeconds((s) => s + 1);
    }, 1000);
  }, [stopListeningClean]);

  const handleToggleMicrophone = useCallback(() => {
    if (isMicActive) {
      stopListeningAndSend();
    } else {
      startListening();
    }
  }, [isMicActive, stopListeningAndSend, startListening]);

  useEffect(() => {
    if (practiceMode !== "call" || !isInCall) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "button" || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      handleToggleMicrophone();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [practiceMode, isInCall, handleToggleMicrophone]);

  const handleStartCall = () => {
    unlockAudio();
    stopSpeaking();
    setIsOsoSpeaking(false);
    isOsoSpeakingRef.current = false;
    setIsInCall(true);
    setMicPermissionError(null);
    setMicNotice(null);
    setChatError(null);
    stopListeningClean();
    setLatestFeedback(null);
    setLastSubmittedUserText("");

    setCallCaptions("");
    setCallTranslation("");
    setShowCallTranslation(false);
    playChime("call_ring");
    if (welcomeTimerRef.current) {
      clearTimeout(welcomeTimerRef.current);
      welcomeTimerRef.current = null;
    }
    // Start listening right after the ring chime finishes
    welcomeTimerRef.current = setTimeout(() => {
      welcomeTimerRef.current = null;
      if (practiceModeRef.current === "call") {
        void startListening();
      }
    }, 320);
  };

  const handleEndCall = () => {
    setIsInCall(false);
    if (welcomeTimerRef.current) {
      clearTimeout(welcomeTimerRef.current);
      welcomeTimerRef.current = null;
    }
    stopListeningClean();
    stopSpeaking();
    setIsOsoSpeaking(false);
    isOsoSpeakingRef.current = false;
    setCallLiveTranscript("");
    setMicNotice(null);
    playChime("hangup");
  };

  const handleToggleCallTranslation = async () => {
    if (showCallTranslation) {
      setShowCallTranslation(false);
      return;
    }
    if (callTranslation) {
      setShowCallTranslation(true);
      return;
    }
    if (!callCaptions) return;

    setIsTranslatingCall(true);
    try {
      const response = await fetch(apiUrl("/api/translate/breakdown"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: callCaptions, sourceLang: "es", targetLang: "ro" }),
      });
      const raw = await response.text();
      const data = raw ? JSON.parse(raw) : null;
      if (response.ok && data?.translatedText) {
        setCallTranslation(data.translatedText);
        setShowCallTranslation(true);
      } else {
        setChatError(data?.error || "Traducerea nu este disponibilă momentan.");
      }
    } catch {
      setChatError("Traducerea nu este disponibilă momentan.");
    } finally {
      setIsTranslatingCall(false);
    }
  };

  const handleToggleMessageTranslation = async (msg: ChatMessage) => {
    if (messageTranslations[msg.id]) {
      setMessageTranslations((prev) => {
        const next = { ...prev };
        delete next[msg.id];
        return next;
      });
      return;
    }
    if (msg.romanianTranslation) {
      setMessageTranslations((prev) => ({ ...prev, [msg.id]: msg.romanianTranslation! }));
      return;
    }

    setTranslatingMsgIds((prev) => ({ ...prev, [msg.id]: true }));
    try {
      const res = await fetch(apiUrl("/api/translate/breakdown"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: msg.text, sourceLang: "es", targetLang: "ro" }),
      });
      const raw = await res.text();
      const data = raw ? JSON.parse(raw) : null;
      if (res.ok && data?.translatedText) {
        setMessageTranslations((prev) => ({ ...prev, [msg.id]: data.translatedText }));
      } else {
        setChatError(data?.error || "Traducerea nu este disponibilă momentan.");
      }
    } catch {
      setChatError("Traducerea nu este disponibilă momentan.");
    } finally {
      setTranslatingMsgIds((prev) => ({ ...prev, [msg.id]: false }));
    }
  };

  const playSnippet = (text: string) => {
    unlockAudio();
    playOsoVoice(text, { rate: slowVoiceRef.current ? "slow" : "normal" }).catch(() => {
      speakCastellano(text, undefined, slowVoiceRef.current ? 0.84 : 0.96, true);
    });
  };

  const barMultipliers = [0.45, 0.8, 1.0, 0.7, 0.9, 0.55];

  const renderFeedbackPanel = () => (
    <aside className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] space-y-4 lg:sticky lg:top-20">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-900">Feedback</h3>
        {latestFeedback?.cefrFeedback && (
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full tabular-nums ${
              latestFeedback.cefrFeedback.score >= 85
                ? "bg-emerald-50 text-emerald-700"
                : latestFeedback.cefrFeedback.score >= 65
                ? "bg-amber-50 text-amber-800"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {latestFeedback.cefrFeedback.score}%
          </span>
        )}
      </div>

      {!latestFeedback ? (
        <div className="py-8 text-center space-y-1.5">
          <p className="text-sm font-medium text-slate-500">
            Greșelile apar instant aici
          </p>
          <p className="text-xs text-slate-400">
            Nu trebuie să dai scroll în timpul conversației.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5 animate-fadeIn">
          {/* What user said */}
          <div className="bg-slate-50/90 rounded-2xl px-3.5 py-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block mb-0.5">
              Tu ai spus
            </span>
            <p className="text-sm font-medium text-slate-900 leading-snug">
              „{latestFeedback.userText}”
            </p>
          </div>

          {/* Corrections or spotless confirmation */}
          {latestFeedback.corrections.length > 0 ? (
            <div className="space-y-2">
              {latestFeedback.corrections.map((corr, idx) => {
                const meta = CORRECTION_LABELS[corr.type] || CORRECTION_LABELS.grammar;
                return (
                  <div
                    key={idx}
                    className="border-l-2 border-rose-400 bg-rose-50/40 rounded-r-2xl px-3.5 py-2.5 space-y-1"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 text-sm">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${meta.style}`}>
                        {meta.label}
                      </span>
                      <span className="line-through text-rose-600 text-xs font-medium">
                        {corr.original}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="font-semibold text-emerald-700 text-xs">
                        {corr.corrected}
                      </span>
                      <button
                        type="button"
                        onClick={() => playSnippet(corr.corrected)}
                        className="ml-auto p-1 rounded-full hover:bg-white text-slate-400 hover:text-blue-600 transition-colors"
                        title="Ascultă"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      {corr.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-emerald-50/70 rounded-2xl px-3.5 py-3 flex items-center gap-2 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>
                {latestFeedback.cefrFeedback?.encouragement || "Corect! Exprimare naturală."}
              </span>
            </div>
          )}

          {latestFeedback.peninsularTip && (
            <p className="border-l-2 border-blue-400 pl-3 text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-blue-700">Sfat: </span>
              {latestFeedback.peninsularTip}
            </p>
          )}

          {/* Compact History Accordion */}
          {feedbackHistory.length > 1 && (
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowHistory((v) => !v)}
                className="w-full flex items-center justify-between text-xs font-semibold text-slate-500 hover:text-slate-800 py-1"
              >
                <span>Istoric ({feedbackHistory.length - 1})</span>
                {showHistory ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
              {showHistory && (
                <div className="mt-2 space-y-2 max-h-52 overflow-y-auto pr-1">
                  {feedbackHistory.slice(1).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-slate-50/70 px-3 py-2 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-slate-800 truncate">
                          „{item.userText}”
                        </span>
                        <span
                          className={`text-[10px] font-semibold shrink-0 ${
                            item.corrections.length === 0 ? "text-emerald-600" : "text-rose-600"
                          }`}
                        >
                          {item.corrections.length === 0 ? "OK" : item.corrections.length}
                        </span>
                      </div>
                      {item.corrections.map((c, idx) => (
                        <div key={idx} className="flex flex-wrap items-center gap-1 text-[11px]">
                          <span className="line-through text-rose-500">{c.original}</span>
                          <ArrowRight className="w-2.5 h-2.5 text-slate-400" />
                          <span className="font-semibold text-emerald-700">{c.corrected}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </aside>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
      {/* Minimalist Top Bar */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Practică
          </h1>

          <div className="flex items-center gap-1 bg-slate-200/50 p-1 rounded-2xl">
            <button
              type="button"
              onClick={() => setPracticeMode("call")}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                practiceMode === "call"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Apel</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPracticeMode("chat");
                if (isInCall) handleEndCall();
              }}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                practiceMode === "chat"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat</span>
            </button>
          </div>
        </div>

        {/* Clean Level + Voice Speed Row */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(["A1", "A2", "B1", "B2", "C1", "C2"] as CEFRLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onChangeLevel && onChangeLevel(lvl)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  progress.level === lvl
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSlowVoice((v) => !v)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              slowVoice
                ? "bg-blue-50 border-blue-200 text-blue-700"
                : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
            }`}
          >
            {slowVoice ? "Voce lentă" : "Voce normală"}
          </button>
        </div>
      </div>

      {/* Shared Error Banner */}
      {(micPermissionError || micNotice || chatError) && (
        <div className="bg-rose-50/70 border border-rose-200/70 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-rose-700">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span className="truncate">{micPermissionError || micNotice || chatError}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {chatError && lastSubmittedUserText && (
              <button
                type="button"
                onClick={() => handleSendMessage(lastSubmittedUserText)}
                className="font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reîncearcă</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setChatError(null);
                setMicNotice(null);
                setMicPermissionError(null);
              }}
              className="text-rose-400 hover:text-rose-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* VIEW 1: MINIMALIST VOICE CALL + ALWAYS-VISIBLE FEEDBACK */}
      {practiceMode === "call" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Clean Call Stage */}
          <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col items-center space-y-5">
            {/* Avatar + 1-line status */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
                {(isOsoSpeaking || isMicActive) && (
                  <div
                    className="oso-speaking-halo absolute -inset-3 rounded-full pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                <div
                  className={`relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full p-2.5 flex items-center justify-center transition-colors duration-300 ${
                    isMicActive
                      ? "bg-blue-50/90"
                      : isOsoSpeaking
                      ? "bg-blue-50/75"
                      : "bg-slate-50"
                  }`}
                >
                  <OsoAvatar
                    size="lg"
                    emotion={osoEmotion}
                    isSpeaking={isOsoSpeaking}
                    className="w-22 h-22 sm:w-26 sm:h-26"
                  />
                </div>
              </div>

              <h2 className="mt-2.5 text-lg font-bold text-slate-900 font-display">
                Oso el Maestro
              </h2>
              <div className="mt-0.5 text-xs font-medium text-slate-500 h-5 flex items-center justify-center">
                {isInCall ? (
                  isTranscribing ? (
                    <span className="text-blue-600 inline-flex items-center gap-1.5">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Se ascultă...
                    </span>
                  ) : isSending ? (
                    <span className="text-blue-600 inline-flex items-center gap-1.5">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Se verifică...
                    </span>
                  ) : isMicActive ? (
                    <span className="text-blue-600 font-semibold tabular-nums">
                      {formatDuration(recordingSeconds)}
                    </span>
                  ) : isOsoSpeaking ? (
                    <span className="inline-flex items-center gap-2 text-blue-600 font-semibold">
                      <span className="inline-flex items-center gap-0.5 h-3" aria-hidden="true">
                        <span className="oso-speak-bar w-0.5 h-2.5 rounded-full bg-blue-500" style={{ animationDelay: "0ms" }} />
                        <span className="oso-speak-bar w-0.5 h-3.5 rounded-full bg-blue-600" style={{ animationDelay: "180ms" }} />
                        <span className="oso-speak-bar w-0.5 h-2.5 rounded-full bg-blue-500" style={{ animationDelay: "360ms" }} />
                      </span>
                      Vorbește...
                    </span>
                  ) : (
                    <span>Apel activ</span>
                  )
                ) : (
                  <span>Nivel {progress.level}</span>
                )}
              </div>
            </div>

            {/* Minimal Live Audio Bars */}
            {isMicActive && (
              <div className="flex items-center justify-center gap-1.5 h-7" aria-hidden="true">
                {barMultipliers.map((mult, idx) => {
                  const heightPx = Math.round(5 + Math.max(0.1, micLevel) * mult * 22);
                  return (
                    <span
                      key={idx}
                      className="w-1.5 rounded-full bg-blue-500 transition-all duration-75"
                      style={{ height: `${heightPx}px` }}
                    />
                  );
                })}
              </div>
            )}

            {/* Compact Transcript / Reply */}
            <div className="w-full bg-slate-50/70 rounded-2xl px-5 py-4 text-center min-h-[84px] flex flex-col items-center justify-center gap-2.5">
              {isMicActive ? (
                <p className="text-base font-medium text-slate-900 leading-relaxed">
                  {callLiveTranscript ? `„${callLiveTranscript}”` : "Vorbește în spaniolă..."}
                </p>
              ) : isTranscribing || isSending ? (
                <p className="text-sm text-slate-500">
                  {!isTranscribing && lastSubmittedUserText
                    ? `„${lastSubmittedUserText}”`
                    : "Se procesează..."}
                </p>
              ) : callCaptions ? (
                <>
                  <p className="text-base font-medium text-slate-800 leading-relaxed">
                    „{callCaptions}”
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        unlockAudio();
                        speakOsoReply(callCaptions);
                      }}
                      className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-blue-200 text-xs font-medium text-slate-600 hover:text-blue-600 inline-flex items-center gap-1 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Ascultă</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleCallTranslation}
                      disabled={isTranslatingCall}
                      className={`px-3 py-1 rounded-full border text-xs font-medium inline-flex items-center gap-1 transition-colors ${
                        showCallTranslation
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white border-slate-200 hover:border-blue-200 text-slate-600 hover:text-blue-600"
                      }`}
                    >
                      <Languages className="w-3.5 h-3.5" />
                      <span>
                        {isTranslatingCall ? "..." : showCallTranslation ? "Ascunde" : "Tradu"}
                      </span>
                    </button>
                  </div>
                  {showCallTranslation && (
                    <p className="text-xs text-slate-500 pt-1 animate-fadeIn">
                      {callTranslation}
                    </p>
                  )}
                </>
              ) : (
                <p className="text-sm text-slate-400">
                  Apasă pentru a începe apelul vocal.
                </p>
              )}
            </div>

            {/* Clean Primary Controls */}
            {!isInCall ? (
              <button
                type="button"
                onClick={handleStartCall}
                className="btn-primary px-8 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Începe apelul</span>
              </button>
            ) : (
              <div className="flex items-center justify-center gap-2.5 w-full">
                {isMicActive ? (
                  <>
                    <button
                      type="button"
                      onClick={stopListeningAndSend}
                      className="btn-primary px-7 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Trimite</span>
                    </button>
                    <button
                      type="button"
                      onClick={cancelListening}
                      className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      title="Anulează"
                      aria-label="Anulează"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleToggleMicrophone}
                    disabled={isSending || isTranscribing}
                    className="btn-primary px-7 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Vorbește</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleEndCall}
                  className="p-3 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/70 transition-colors"
                  title="Încheie"
                  aria-label="Încheie apelul"
                >
                  <PhoneOff className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Minimal Text Fallback During Call */}
            {isInCall && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  unlockAudio();
                  if (inputMessage.trim()) handleSendMessage(inputMessage.trim());
                }}
                className="w-full flex items-center gap-2 pt-1"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Sau scrie aici..."
                  className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={isSending || isTranscribing || !inputMessage.trim()}
                  className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold disabled:opacity-40 transition-colors"
                >
                  Trimite
                </button>
              </form>
            )}
          </div>

          {/* Right: Always-Visible Live Feedback (no scrolling needed!) */}
          <div className="lg:col-span-5">{renderFeedbackPanel()}</div>
        </div>
      )}

      {/* VIEW 2: MINIMALIST CHAT + ALWAYS-VISIBLE FEEDBACK */}
      {practiceMode === "chat" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col h-[520px]">
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                const hasTranslation = !!messageTranslations[msg.id];
                const isTranslating = !!translatingMsgIds[msg.id];
                const errCount = msg.corrections?.length || 0;

                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 mb-0.5">
                        <OsoAvatar size="sm" className="w-6 h-6" />
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] px-4 py-2.5 rounded-3xl text-sm leading-relaxed ${
                        isUser
                          ? "bg-blue-600 text-white rounded-br-md"
                          : "bg-slate-50 text-slate-800 rounded-bl-md border border-slate-200/60"
                      }`}
                    >
                      <p>{msg.text}</p>

                      {hasTranslation && (
                        <p className="mt-2 pt-2 border-t border-slate-200/70 text-xs text-slate-500">
                          {messageTranslations[msg.id]}
                        </p>
                      )}

                      {!isUser && (
                        <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400">
                          <button
                            type="button"
                            onClick={() => {
                              unlockAudio();
                              speakOsoReply(msg.audioText || msg.text);
                            }}
                            className="hover:text-blue-600 inline-flex items-center gap-1 transition-colors"
                          >
                            <Volume2 className="w-3 h-3" />
                            <span>Ascultă</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleMessageTranslation(msg)}
                            disabled={isTranslating}
                            className={`hover:text-blue-600 inline-flex items-center gap-1 transition-colors ${
                              hasTranslation ? "text-blue-600" : ""
                            }`}
                          >
                            <Languages className="w-3 h-3" />
                            <span>{isTranslating ? "..." : hasTranslation ? "Ascunde" : "Tradu"}</span>
                          </button>
                          {errCount > 0 && (
                            <span className="ml-auto text-rose-500 font-semibold">
                              {errCount} {errCount === 1 ? "corectură" : "corecturi"}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {(isTranscribing || isSending) && (
                <div className="flex items-center gap-2 text-xs text-blue-600 pl-9">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{isTranscribing ? "Se ascultă..." : "Se verifică..."}</span>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Compact Starters */}
            <div className="py-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100 mt-2">
              {starters.map((phrase, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    handleSendMessage(phrase);
                  }}
                  className="text-xs px-3 py-1 rounded-full bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-700 border border-slate-200/70 whitespace-nowrap transition-colors shrink-0"
                >
                  {phrase}
                </button>
              ))}
            </div>

            {/* Clean Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                unlockAudio();
                handleSendMessage();
              }}
              className="flex items-center gap-2 pt-1"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={isMicActive ? `Te ascult (${formatDuration(recordingSeconds)})...` : "Scrie în spaniolă..."}
                  className="w-full pl-4 pr-11 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                />
                <button
                  type="button"
                  onClick={handleToggleMicrophone}
                  disabled={isSending || isTranscribing}
                  className={`absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-colors disabled:opacity-50 ${
                    isMicActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                  title={isMicActive ? "Trimite" : "Microfon"}
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>

              <button
                type="submit"
                disabled={isSending || isTranscribing || !inputMessage.trim()}
                className="btn-primary px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold disabled:opacity-40 shrink-0"
              >
                Trimite
              </button>
            </form>
          </div>

          <div className="lg:col-span-5">{renderFeedbackPanel()}</div>
        </div>
      )}
    </div>
  );
};
