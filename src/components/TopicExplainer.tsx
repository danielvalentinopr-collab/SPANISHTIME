import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Volume2,
  Loader2,
  RotateCcw,
  AlertTriangle,
  Globe,
  Check,
  X,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { CEFRLevel } from "../types";
import { apiUrl, isStaticHostErrorResponse } from "../utils/api";
import { speakCastellano, playChime } from "../utils/speech";

type Tone = "blue" | "emerald" | "indigo" | "amber" | "rose" | "violet" | "teal";
type FormulaTone = Tone | "slate";

interface FormulaPart {
  text: string;
  label: string;
  tone: FormulaTone;
}

interface FormulaBlock {
  title: string;
  parts: FormulaPart[];
  exampleEs: string;
  exampleRo: string;
}

interface KeyPointCard {
  label: string;
  explanation: string;
  exampleEs: string;
  exampleRo: string;
  tone: Tone;
}

interface QuickTable {
  title: string;
  headers: string[];
  rows: string[][];
}

interface MiniQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

interface TopicExplainResult {
  rejected: boolean;
  rejectionReason?: string;
  title?: string;
  summary?: string;
  formulas?: FormulaBlock[];
  keyPoints?: KeyPointCard[];
  quickTable?: QuickTable | null;
  spainTip?: string;
  miniQuiz?: MiniQuiz | null;
}

const FORMULA_TONE_CLASSES: Record<FormulaTone, string> = {
  blue: "bg-blue-100/90 text-blue-900 border-blue-200",
  emerald: "bg-emerald-100/90 text-emerald-900 border-emerald-200",
  indigo: "bg-indigo-100/90 text-indigo-900 border-indigo-200",
  amber: "bg-amber-100/90 text-amber-950 border-amber-200",
  rose: "bg-rose-100/90 text-rose-900 border-rose-200",
  violet: "bg-violet-100/90 text-violet-900 border-violet-200",
  teal: "bg-teal-100/90 text-teal-900 border-teal-200",
  slate: "bg-transparent text-slate-400 border-transparent px-1 font-bold",
};

const CARD_TONE_CLASSES: Record<
  Tone,
  { dot: string; heading: string; exampleBg: string; exampleBorder: string; cardBorder: string }
> = {
  blue: {
    dot: "bg-blue-500",
    heading: "text-blue-800",
    exampleBg: "bg-blue-50/75",
    exampleBorder: "border-blue-200/70",
    cardBorder: "border-blue-200/75",
  },
  emerald: {
    dot: "bg-emerald-500",
    heading: "text-emerald-800",
    exampleBg: "bg-emerald-50/75",
    exampleBorder: "border-emerald-200/70",
    cardBorder: "border-emerald-200/75",
  },
  indigo: {
    dot: "bg-indigo-500",
    heading: "text-indigo-800",
    exampleBg: "bg-indigo-50/75",
    exampleBorder: "border-indigo-200/70",
    cardBorder: "border-indigo-200/75",
  },
  amber: {
    dot: "bg-amber-500",
    heading: "text-amber-800",
    exampleBg: "bg-amber-50/80",
    exampleBorder: "border-amber-200/80",
    cardBorder: "border-amber-200/80",
  },
  rose: {
    dot: "bg-rose-500",
    heading: "text-rose-800",
    exampleBg: "bg-rose-50/75",
    exampleBorder: "border-rose-200/70",
    cardBorder: "border-rose-200/75",
  },
  violet: {
    dot: "bg-violet-500",
    heading: "text-violet-800",
    exampleBg: "bg-violet-50/75",
    exampleBorder: "border-violet-200/70",
    cardBorder: "border-violet-200/75",
  },
  teal: {
    dot: "bg-teal-500",
    heading: "text-teal-800",
    exampleBg: "bg-teal-50/75",
    exampleBorder: "border-teal-200/70",
    cardBorder: "border-teal-200/75",
  },
};

const SUGGESTION_TOPICS = [
  "Diferența dintre por și para",
  "Când folosim subjonctivul cu aunque",
  "Obiceiuri de tapas și sobremesa în Spania",
  "Diferența dintre muy și mucho",
];

interface TopicExplainerProps {
  userLevel: CEFRLevel;
  onClose: () => void;
}

/**
 * Ephemeral AI topic explainer strictly scoped to Spanish language, Spain, and Spanish culture.
 * Stores all generated content strictly in memory; exiting unmounts and discards everything.
 */
export const TopicExplainer: React.FC<TopicExplainerProps> = ({ userLevel, onClose }) => {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TopicExplainResult | null>(null);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const resetAll = () => {
    abortRef.current?.abort();
    setTopic("");
    setError(null);
    setResult(null);
    setSelectedQuizIdx(null);
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleClose = () => {
    abortRef.current?.abort();
    setTopic("");
    setError(null);
    setResult(null);
    setSelectedQuizIdx(null);
    onClose();
  };

  const fetchExplanation = async (queryText: string) => {
    const clean = queryText.trim();
    if (clean.length < 2) {
      setError("Scrie un subiect despre limba spaniolă, Spania sau cultura spaniolă.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setResult(null);
    setSelectedQuizIdx(null);

    const attempt = async () => {
      const timeoutId = window.setTimeout(() => controller.abort(), 32000);
      try {
        const res = await fetch(apiUrl("/api/learn/topic-explain"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic: clean, userLevel }),
          signal: controller.signal,
        });

        if (isStaticHostErrorResponse(res)) {
          throw new Error("Serverul AI nu este conectat în această versiune.");
        }

        const raw = await res.text();
        let data: any = null;
        try {
          data = raw ? JSON.parse(raw) : null;
        } catch {
          throw new Error("Răspuns invalid de la server. Încearcă din nou.");
        }

        if (!res.ok) {
          const msg = data?.error || "Nu am putut genera explicația acum.";
          const err: any = new Error(msg);
          err.status = res.status;
          throw err;
        }

        return data as TopicExplainResult;
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    try {
      let data: TopicExplainResult;
      try {
        data = await attempt();
      } catch (firstErr: any) {
        if (controller.signal.aborted) throw firstErr;
        if (firstErr?.status === 502 || firstErr?.status === 503 || firstErr?.status === 504) {
          await new Promise((r) => setTimeout(r, 450));
          data = await attempt();
        } else {
          throw firstErr;
        }
      }

      if (!controller.signal.aborted) {
        setResult(data);
      }
    } catch (err: any) {
      if (controller.signal.aborted) return;
      setError(
        err?.name === "AbortError"
          ? "Cererea a durat prea mult. Încearcă din nou."
          : err?.message || "A apărut o eroare. Încearcă din nou."
      );
    } finally {
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void fetchExplanation(topic);
  };

  const handleSelectQuizOption = (idx: number) => {
    if (!result?.miniQuiz || selectedQuizIdx !== null) return;
    setSelectedQuizIdx(idx);
    playChime(idx === result.miniQuiz.correctIndex ? "success" : "error");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleClose}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Înapoi la lecții</span>
        </button>

        <span className="text-xs text-slate-400">
          Temporar · se șterge la ieșire
        </span>
      </div>

      {/* Input Card */}
      <section className="bg-white border border-slate-200/85 rounded-3xl p-5 sm:p-7 space-y-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-[-0.025em] font-display">
            Explică un subiect
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed">
            Scrie orice vrei să înțelegi despre limba spaniolă, Spania sau cultura spaniolă și primești pe loc o explicație scurtă, cu scheme colorate și exemple audio.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            ref={inputRef}
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            maxLength={240}
            placeholder="Ex: por vs para, subjuntivo, tapas, ser vs estar..."
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
          />
          <button
            type="submit"
            disabled={loading || topic.trim().length < 2}
            className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Se explică...</span>
              </>
            ) : (
              <span>Explică</span>
            )}
          </button>
        </form>

        {/* Quick suggestions before first result */}
        {!result && !loading && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTION_TOPICS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setTopic(suggestion);
                  void fetchExplanation(suggestion);
                }}
                className="text-xs font-medium px-3.5 py-2 rounded-full bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-colors cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Loading State */}
      {loading && (
        <div className="bg-white border border-slate-200/80 rounded-3xl p-8 flex flex-col items-center justify-center gap-3 text-center">
          <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
          <p className="text-sm font-medium text-slate-700">
            Se pregătește explicația cu scheme și exemple...
          </p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-rose-50/80 border border-rose-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <p className="text-sm text-rose-800 leading-relaxed">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => void fetchExplanation(topic)}
            className="px-4 py-2 rounded-full bg-white hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Încearcă din nou
          </button>
        </div>
      )}

      {/* Domain Guardrail Rejection */}
      {result?.rejected && !loading && (
        <div className="bg-amber-50/80 border border-amber-200/90 rounded-3xl p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-bold text-amber-950 font-display">
                Doar despre spaniolă, Spania și cultura spaniolă
              </h2>
              <p className="text-sm text-amber-900/90 leading-relaxed">
                {result.rejectionReason}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="px-4 py-2 rounded-full bg-white hover:bg-amber-100/70 border border-amber-200 text-amber-900 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Alt subiect</span>
          </button>
        </div>
      )}

      {/* Generated Ephemeral Explanation */}
      {result && !result.rejected && !loading && (
        <div className="space-y-5 animate-fadeIn">
          {/* Summary Header */}
          <article className="bg-blue-50/65 border border-blue-200/75 rounded-3xl p-6 sm:p-7 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Explicație rapidă · Nivel {userLevel}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-[-0.02em] font-display">
                  {result.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={resetAll}
                className="self-start px-3.5 py-2 rounded-full bg-white hover:bg-blue-100/60 border border-blue-200 text-blue-700 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Alt subiect</span>
              </button>
            </div>

            {result.summary && (
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {result.summary}
              </p>
            )}
          </article>

          {/* Visual Color-Coded Formulas / Schemes */}
          {result.formulas && result.formulas.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 font-display px-1">
                Scheme vizuale
              </h3>
              <div className="space-y-3">
                {result.formulas.map((formula, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200/85 rounded-3xl p-5 space-y-3.5"
                  >
                    {formula.title && (
                      <div className="text-xs sm:text-sm font-bold text-slate-800">
                        {formula.title}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      {formula.parts.map((part, pIdx) => {
                        const isConnector = part.tone === "slate" || part.text === "+" || part.text === "→" || part.text === "->";
                        if (isConnector) {
                          return (
                            <span
                              key={pIdx}
                              className="text-slate-400 font-bold px-0.5 text-sm"
                              aria-hidden="true"
                            >
                              {part.text === "->" ? <ArrowRight className="w-4 h-4 inline" /> : part.text}
                            </span>
                          );
                        }
                        return (
                          <div
                            key={pIdx}
                            className={`rounded-2xl border px-3.5 py-2 flex flex-col items-start ${
                              FORMULA_TONE_CLASSES[part.tone] || FORMULA_TONE_CLASSES.blue
                            }`}
                          >
                            <span className="text-sm font-bold leading-tight">{part.text}</span>
                            {part.label && (
                              <span className="text-[11px] opacity-75 leading-tight mt-0.5">
                                {part.label}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {formula.exampleEs && (
                      <div className="flex items-start justify-between gap-3 bg-slate-50 border border-slate-200/70 rounded-2xl px-4 py-3">
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-sm font-semibold text-slate-900">
                            {formula.exampleEs}
                          </div>
                          {formula.exampleRo && (
                            <div className="text-xs text-slate-500">
                              {formula.exampleRo}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakCastellano(formula.exampleEs)}
                          className="p-2 rounded-full text-blue-600 hover:bg-blue-100/70 transition-colors shrink-0 cursor-pointer"
                          aria-label="Ascultă exemplul"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Color-Coded Key Points */}
          {result.keyPoints && result.keyPoints.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 font-display px-1">
                Idei esențiale
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {result.keyPoints.map((kp, idx) => {
                  const toneStyle = CARD_TONE_CLASSES[kp.tone] || CARD_TONE_CLASSES.blue;
                  return (
                    <div
                      key={idx}
                      className={`bg-white border ${toneStyle.cardBorder} rounded-3xl p-5 flex flex-col justify-between gap-3.5`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${toneStyle.dot}`} aria-hidden="true" />
                          <h4 className={`text-sm font-bold ${toneStyle.heading}`}>
                            {kp.label}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {kp.explanation}
                        </p>
                      </div>

                      {kp.exampleEs && (
                        <div
                          className={`rounded-2xl border ${toneStyle.exampleBorder} ${toneStyle.exampleBg} px-3.5 py-2.5 flex items-start justify-between gap-2.5`}
                        >
                          <div className="space-y-0.5 min-w-0">
                            <div className="text-xs sm:text-sm font-semibold text-slate-900">
                              {kp.exampleEs}
                            </div>
                            {kp.exampleRo && (
                              <div className="text-xs text-slate-600">
                                {kp.exampleRo}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakCastellano(kp.exampleEs)}
                            className="p-1.5 rounded-full text-slate-600 hover:bg-white/80 transition-colors shrink-0 cursor-pointer"
                            aria-label="Ascultă exemplul"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Optional Compact Comparison Table */}
          {result.quickTable &&
            result.quickTable.headers.length >= 2 &&
            result.quickTable.rows.length > 0 && (
              <section className="bg-white border border-slate-200/85 rounded-3xl overflow-hidden">
                {result.quickTable.title && (
                  <div className="px-5 py-3.5 border-b border-slate-100 text-sm font-bold text-slate-900 font-display">
                    {result.quickTable.title}
                  </div>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-blue-50/80 border-b border-blue-100">
                        {result.quickTable.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-4 py-3 text-xs font-bold text-blue-900 whitespace-nowrap"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {result.quickTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-blue-50/30 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 text-xs sm:text-sm ${
                                cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-600"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

          {/* Spain Nuance / Memory Tip */}
          {result.spainTip && (
            <section className="bg-amber-50/75 border border-amber-200/85 rounded-3xl p-5 space-y-1">
              <div className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                Sfat din Spania
              </div>
              <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                {result.spainTip}
              </p>
            </section>
          )}

          {/* Interactive 1-Question Mini Quiz */}
          {result.miniQuiz && result.miniQuiz.options.length >= 2 && (
            <section className="bg-white border border-slate-200/85 rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-indigo-700 uppercase tracking-wide">
                  Verificare rapidă
                </div>
                <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-snug">
                  {result.miniQuiz.question}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {result.miniQuiz.options.map((opt, idx) => {
                  const answered = selectedQuizIdx !== null;
                  const isSelected = selectedQuizIdx === idx;
                  const isCorrect = idx === result.miniQuiz!.correctIndex;

                  let style =
                    "bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-200";
                  if (answered) {
                    if (isCorrect) {
                      style = "bg-emerald-50 border-emerald-300 text-emerald-900";
                    } else if (isSelected) {
                      style = "bg-rose-50 border-rose-300 text-rose-900";
                    } else {
                      style = "bg-slate-50 border-slate-200 text-slate-400";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`px-4 py-3 rounded-2xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors ${style} ${
                        answered ? "cursor-default" : "cursor-pointer"
                      }`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {answered && isSelected && !isCorrect && (
                        <X className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedQuizIdx !== null && result.miniQuiz.feedback && (
                <div className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3 leading-relaxed">
                  {result.miniQuiz.feedback}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
