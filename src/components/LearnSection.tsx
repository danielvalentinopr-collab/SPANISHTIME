import React, { useState, useMemo } from "react";
import {
  BookOpen,
  Volume2,
  AlertTriangle,
  Search,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Send,
  Check,
  PenTool,
  Bot,
  Loader2,
  MessageSquare,
  Lightbulb,
  X,
  Clock,
  ChevronRight,
  Globe,
} from "lucide-react";
import {
  Lesson,
  CEFRLevel,
  UserProgress,
  LessonAccentColor,
  LessonFormulaPart,
} from "../types";
import { CURRICULUM } from "../data/curriculum";
import { LESSON_GUIDES } from "../data/lessonGuides";
import { speakCastellano, playChime } from "../utils/speech";
import { OsoAvatar } from "./OsoAvatar";
import { TopicExplainer } from "./TopicExplainer";

interface LearnSectionProps {
  progress: UserProgress;
  onCompleteLesson: (lessonId: string, xpEarned: number) => void;
  onReadLesson?: (lessonId: string) => void;
}

const ACCENT_THEME: Record<
  LessonAccentColor,
  {
    text: string;
    softBg: string;
    softBorder: string;
    dot: string;
    tableHead: string;
    tableHeadText: string;
    ring: string;
    stripeHover: string;
    button: string;
  }
> = {
  blue: {
    text: "text-blue-700",
    softBg: "bg-blue-50/70",
    softBorder: "border-blue-200/70",
    dot: "bg-blue-500",
    tableHead: "bg-blue-50/90",
    tableHeadText: "text-blue-900",
    ring: "hover:border-blue-300",
    stripeHover: "hover:bg-blue-50/35",
    button: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  emerald: {
    text: "text-emerald-700",
    softBg: "bg-emerald-50/70",
    softBorder: "border-emerald-200/70",
    dot: "bg-emerald-500",
    tableHead: "bg-emerald-50/90",
    tableHeadText: "text-emerald-900",
    ring: "hover:border-emerald-300",
    stripeHover: "hover:bg-emerald-50/35",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white",
  },
  indigo: {
    text: "text-indigo-700",
    softBg: "bg-indigo-50/70",
    softBorder: "border-indigo-200/70",
    dot: "bg-indigo-500",
    tableHead: "bg-indigo-50/90",
    tableHeadText: "text-indigo-900",
    ring: "hover:border-indigo-300",
    stripeHover: "hover:bg-indigo-50/35",
    button: "bg-indigo-600 hover:bg-indigo-700 text-white",
  },
  amber: {
    text: "text-amber-700",
    softBg: "bg-amber-50/70",
    softBorder: "border-amber-200/80",
    dot: "bg-amber-500",
    tableHead: "bg-amber-50/90",
    tableHeadText: "text-amber-950",
    ring: "hover:border-amber-300",
    stripeHover: "hover:bg-amber-50/35",
    button: "bg-amber-600 hover:bg-amber-700 text-white",
  },
  rose: {
    text: "text-rose-700",
    softBg: "bg-rose-50/70",
    softBorder: "border-rose-200/70",
    dot: "bg-rose-500",
    tableHead: "bg-rose-50/90",
    tableHeadText: "text-rose-900",
    ring: "hover:border-rose-300",
    stripeHover: "hover:bg-rose-50/35",
    button: "bg-rose-600 hover:bg-rose-700 text-white",
  },
  teal: {
    text: "text-teal-700",
    softBg: "bg-teal-50/70",
    softBorder: "border-teal-200/70",
    dot: "bg-teal-500",
    tableHead: "bg-teal-50/90",
    tableHeadText: "text-teal-900",
    ring: "hover:border-teal-300",
    stripeHover: "hover:bg-teal-50/35",
    button: "bg-teal-600 hover:bg-teal-700 text-white",
  },
  violet: {
    text: "text-violet-700",
    softBg: "bg-violet-50/70",
    softBorder: "border-violet-200/70",
    dot: "bg-violet-500",
    tableHead: "bg-violet-50/90",
    tableHeadText: "text-violet-900",
    ring: "hover:border-violet-300",
    stripeHover: "hover:bg-violet-50/35",
    button: "bg-violet-600 hover:bg-violet-700 text-white",
  },
};

const FORMULA_TONE: Record<LessonFormulaPart["tone"], string> = {
  blue: "bg-blue-100/90 text-blue-900 border-blue-200",
  emerald: "bg-emerald-100/90 text-emerald-900 border-emerald-200",
  indigo: "bg-indigo-100/90 text-indigo-900 border-indigo-200",
  amber: "bg-amber-100/90 text-amber-950 border-amber-200",
  rose: "bg-rose-100/90 text-rose-900 border-rose-200",
  violet: "bg-violet-100/90 text-violet-900 border-violet-200",
  teal: "bg-teal-100/90 text-teal-900 border-teal-200",
  slate: "bg-transparent text-slate-400 border-transparent px-0.5 font-bold",
};

const LEVEL_ACCENT: Record<CEFRLevel, LessonAccentColor> = {
  A1: "blue",
  A2: "emerald",
  B1: "indigo",
  B2: "amber",
  C1: "violet",
  C2: "rose",
};

const getLessonAccent = (lesson: Lesson): LessonAccentColor => {
  return LEVEL_ACCENT[lesson.level] || "blue";
};

// Safe inline text emphasis: bolds quoted Spanish terms, **bold** segments, key uppercase cues, and arrows without HTML injection
const RICH_TOKEN_REGEX =
  /(\*\*[^*\n]{1,80}\*\*|„[^”\n]{1,65}”|«[^»\n]{1,65}»|'(?![a-zA-Z])[^'\n]{1,55}'|(?<![a-zA-ZăâîșțĂÂÎȘȚ])'[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ¿¡][^'\n]{0,55}'|\b(?:SER|ESTAR|POR|PARA|NO|NUNCA|OBLIGATORIU|ATENȚIE|VOSOTROS|USTED|USTEDES|REGULĂ|IMPORTANT|EXCEPȚIE|EXEMPLU|NU|DA|HABER|TENER|IR|GUSTAR)\b|->|→)/g;

const renderRichText = (
  text: string,
  accentClass = "text-blue-700"
): React.ReactNode => {
  if (!text) return text;
  const parts = text.split(RICH_TOKEN_REGEX);
  if (parts.length === 1) return text;

  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part === "->" || part === "→") {
      return (
        <span key={i} className="font-bold text-blue-600 mx-0.5">
          →
        </span>
      );
    }
    if (
      (part.startsWith("„") && part.endsWith("”")) ||
      (part.startsWith("«") && part.endsWith("»")) ||
      (part.startsWith("'") && part.endsWith("'") && part.length > 2)
    ) {
      return (
        <strong key={i} className={`font-bold ${accentClass}`}>
          {part}
        </strong>
      );
    }
    if (/^[A-ZĂÂÎȘȚ]{2,}$/.test(part)) {
      return (
        <strong key={i} className="font-extrabold text-slate-900">
          {part}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
};

export const LearnSection: React.FC<LearnSectionProps> = ({
  progress,
  onCompleteLesson,
  onReadLesson,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showTopicExplainer, setShowTopicExplainer] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<"content" | "quiz" | "ask">("content");

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const [aiQuestion, setAiQuestion] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<{
    explanation: string;
    memoryTrick?: string;
    peninsularExample?: string;
  } | null>(null);

  const levels: { id: "ALL" | CEFRLevel; label: string }[] = [
    { id: "ALL", label: "Toate" },
    { id: "A1", label: "A1" },
    { id: "A2", label: "A2" },
    { id: "B1", label: "B1" },
    { id: "B2", label: "B2" },
    { id: "C1", label: "C1" },
    { id: "C2", label: "C2" },
  ];

  const filteredLessons = useMemo(() => {
    return CURRICULUM.filter((lesson) => {
      const matchesLevel = selectedLevel === "ALL" || lesson.level === selectedLevel;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.category.toLowerCase().includes(q);
      return matchesLevel && matchesSearch;
    });
  }, [selectedLevel, searchQuery]);

  const activeLessonIndex = activeLesson
    ? CURRICULUM.findIndex((l) => l.id === activeLesson.id)
    : -1;
  const prevLesson = activeLessonIndex > 0 ? CURRICULUM[activeLessonIndex - 1] : null;
  const nextLesson =
    activeLessonIndex >= 0 && activeLessonIndex < CURRICULUM.length - 1
      ? CURRICULUM[activeLessonIndex + 1]
      : null;

  const completionPercent = Math.round(
    (progress.completedLessonIds.length / Math.max(1, CURRICULUM.length)) * 100
  );

  const handleSelectLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setAnswers({});
    setSubmittedQuiz(false);
    setScore(null);
    setAiExplanation(null);
    setAiQuestion("");
    setActiveSubTab("content");
    onReadLesson?.(lesson.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnswerChange = (exerciseId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [exerciseId]: value }));
  };

  const handleSubmitQuiz = (lesson: Lesson) => {
    let correctCount = 0;
    lesson.exercises.forEach((ex) => {
      const userAns = (answers[ex.id] || "").trim().toLowerCase();
      const targetAns = Array.isArray(ex.correctAnswer)
        ? ex.correctAnswer.map((a) => a.toLowerCase())
        : [ex.correctAnswer.toLowerCase()];

      if (targetAns.some((ans) => ans === userAns)) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / lesson.exercises.length) * 100);
    setScore(finalScore);
    setSubmittedQuiz(true);

    if (finalScore >= 60) {
      playChime("success");
      onCompleteLesson(lesson.id, 50 + correctCount * 15);
    } else {
      playChime("error");
    }
  };

  const handleAskOso = async (customPrompt?: string) => {
    const promptToSend = customPrompt || aiQuestion;
    if (!activeLesson || !promptToSend.trim()) return;

    setAiLoading(true);
    try {
      const res = await fetch("/api/learn/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: `${activeLesson.title} (${activeLesson.level})`,
          question: promptToSend,
          userLevel: progress.level,
        }),
      });
      const data = await res.json();
      setAiExplanation(data);
      playChime("pop");
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // ===================== VIEW 1: CLEAN BLOG READING PAGE =====================
  if (activeLesson) {
    const guide = LESSON_GUIDES[activeLesson.id];
    const accent = getLessonAccent(activeLesson);
    const theme = ACCENT_THEME[accent];
    const isCompleted = progress.completedLessonIds.includes(activeLesson.id);
    const readMinutes = guide?.readTimeMinutes || activeLesson.estimatedMinutes;

    const tocItems = [
      { id: "sec-intro", label: "Introducere" },
      ...(guide?.formulas?.length ? [{ id: "sec-formulas", label: "Formule cheie" }] : []),
      ...(guide?.chapters?.length ? [{ id: "sec-reading", label: "Explicație detaliată" }] : []),
      ...(guide?.tables?.length ? [{ id: "sec-tables", label: "Tabele comparative" }] : []),
      { id: "sec-examples", label: "Reguli și exemple" },
      ...(guide?.dialogue ? [{ id: "sec-dialogue", label: "Dialog real" }] : []),
      { id: "sec-nuances", label: "Specific Spania" },
    ];

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 animate-fadeIn">
        {/* Top Minimalist Article Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
          <button
            type="button"
            onClick={() => {
              setActiveLesson(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors self-start whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Înapoi la lecții</span>
          </button>

          <div className="flex items-center gap-1 p-1 bg-slate-200/55 rounded-2xl self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveSubTab("content")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeSubTab === "content"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Articol</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab("quiz")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeSubTab === "quiz"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Exerciții ({activeLesson.exercises.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab("ask")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeSubTab === "ask"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Întreabă</span>
            </button>
          </div>
        </div>

        {/* Main Editorial Split (Sticky TOC + Airy Blog Article) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
          {/* Desktop Left TOC Rail */}
          {activeSubTab === "content" && (
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24 space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-slate-400">
                    Pe această pagină
                  </div>
                  <nav className="space-y-1">
                    {tocItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="w-full text-left py-1.5 text-[13px] text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2"
                      >
                        <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="pt-5 border-t border-slate-200/80 space-y-2.5 text-xs text-slate-500">
                  <div className="flex items-center justify-between">
                    <span>Nivel</span>
                    <span className={`font-semibold ${theme.text}`}>{activeLesson.level}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Timp de citit</span>
                    <span className="font-medium text-slate-700 tabular-nums">{readMinutes} min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <span className={isCompleted ? "text-emerald-600 font-semibold" : "text-slate-600"}>
                      {isCompleted ? "Finalizat" : "În lectură"}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Editorial Content Column */}
          <article
            className={
              activeSubTab === "content"
                ? "lg:col-span-9 max-w-[760px]"
                : "lg:col-span-12 max-w-[780px] mx-auto w-full"
            }
          >
            {/* Article Header */}
            <header id="sec-intro" className="space-y-4 pb-8 border-b border-slate-200/70 scroll-mt-24">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold">
                <span className={theme.text}>Nivel {activeLesson.level}</span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-600 font-medium">{activeLesson.category}</span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-500 font-medium inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  {readMinutes} min de citit
                </span>
                {isCompleted && (
                  <>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span className="text-emerald-600 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      Finalizat
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-3xl sm:text-[38px] font-extrabold text-slate-900 tracking-[-0.025em] leading-[1.15] font-display">
                {activeLesson.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
                {activeLesson.subtitle}
              </p>

              {/* Soft Editorial Lead */}
              <div className={`${theme.softBg} border ${theme.softBorder} border-l-4 rounded-3xl p-6 mt-4`}>
                <p className="text-[15.5px] sm:text-[16.5px] text-slate-800 leading-[1.78]">
                  {renderRichText(guide?.lead || activeLesson.overview, theme.text)}
                </p>
              </div>
            </header>

            {/* ================= SUB-TAB: ARTICLE ================= */}
            {activeSubTab === "content" && (
              <div className="space-y-12 pt-10 animate-fadeIn">
                {/* 1. HIGHLIGHTED FORMULAS */}
                {guide?.formulas && guide.formulas.length > 0 && (
                  <section id="sec-formulas" className="space-y-5 scroll-mt-24">
                    <div className="space-y-1">
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-display">
                        Formule cheie pe scurt
                      </h2>
                      <p className="text-sm text-slate-500">
                        Tiparele vizuale care te ajută să reții regula dintr-o privire.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {guide.formulas.map((f, fIdx) => (
                        <div
                          key={fIdx}
                          className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-[0_1px_4px_rgba(15,23,42,0.03)] space-y-4"
                        >
                          <div className="text-xs font-semibold text-slate-500">
                            {f.title}
                          </div>

                          {/* Color-coded bold sans formula tokens */}
                          <div className="flex flex-wrap items-center gap-2 py-2">
                            {f.parts.map((part, pIdx) => {
                              const isOp = part.tone === "slate" && !part.label;
                              if (isOp) {
                                return (
                                  <span
                                    key={pIdx}
                                    className="font-display text-base font-extrabold text-blue-500 px-1 select-none"
                                  >
                                    {part.text}
                                  </span>
                                );
                              }
                              return (
                                <div key={pIdx} className="inline-flex flex-col items-start gap-1">
                                  <span
                                    className={`font-display text-[13.5px] sm:text-[15px] font-bold px-3.5 py-1.5 rounded-xl border shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${FORMULA_TONE[part.tone]}`}
                                  >
                                    {part.text}
                                  </span>
                                  {part.label && (
                                    <span className="text-[11px] font-medium text-slate-500 pl-1">
                                      {part.label}
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Audio-enabled example sentence */}
                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-slate-900">
                                {f.exampleEs}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {f.exampleRo}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakCastellano(f.exampleEs)}
                              className="w-9 h-9 rounded-full bg-slate-50 hover:bg-blue-50 text-blue-600 border border-slate-200/80 flex items-center justify-center transition-colors shrink-0"
                              title="Ascultă exemplul"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 2. LONG-FORM BLOG CHAPTERS */}
                {guide?.chapters && guide.chapters.length > 0 && (
                  <section id="sec-reading" className="space-y-9 scroll-mt-24">
                    {guide.chapters.map((chapter, cIdx) => (
                      <div key={cIdx} className="space-y-4">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2.5">
                          <span className={`w-1.5 h-6 rounded-full ${theme.dot} shrink-0`} aria-hidden="true" />
                          <span>{chapter.heading}</span>
                        </h2>

                        <div className="space-y-4 text-[15.5px] sm:text-[16.5px] text-slate-700 leading-[1.82]">
                          {chapter.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{renderRichText(p, theme.text)}</p>
                          ))}
                        </div>

                        {chapter.highlights && chapter.highlights.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {chapter.highlights.map((h, hIdx) => (
                              <div
                                key={hIdx}
                                className={`${theme.softBg} border ${theme.softBorder} rounded-2xl p-4 space-y-1.5`}
                              >
                                <div className={`text-xs font-extrabold uppercase tracking-wide ${theme.text}`}>
                                  {h.label}
                                </div>
                                <p className="text-sm text-slate-700 leading-relaxed">
                                  {renderRichText(h.text, theme.text)}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </section>
                )}

                {/* 3. STRUCTURED COLORFUL TABLES */}
                {guide?.tables && guide.tables.length > 0 && (
                  <section id="sec-tables" className="space-y-8 scroll-mt-24">
                    {guide.tables.map((table, tIdx) => {
                      const tTheme = ACCENT_THEME[accent];
                      return (
                        <div key={tIdx} className="space-y-3">
                          <div className="space-y-0.5">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                              {table.title}
                            </h3>
                            {table.caption && (
                              <p className="text-xs sm:text-sm text-slate-500">
                                {table.caption}
                              </p>
                            )}
                          </div>

                          <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
                            <div className="overflow-x-auto">
                              <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                  <tr className={`${tTheme.tableHead} border-b border-slate-200/80`}>
                                    {table.headers.map((header, hIdx) => (
                                      <th
                                        key={hIdx}
                                        className={`px-4 py-3 text-xs font-bold tracking-wide ${tTheme.tableHeadText} whitespace-nowrap`}
                                      >
                                        {header}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {table.rows.map((row, rIdx) => (
                                    <tr
                                      key={rIdx}
                                      className={`transition-colors ${tTheme.stripeHover}`}
                                    >
                                      {row.map((cell, cellIdx) => (
                                        <td
                                          key={cellIdx}
                                          className={`px-4 py-3 leading-snug align-top ${
                                            cellIdx === 0
                                              ? `font-bold ${tTheme.text} whitespace-nowrap`
                                              : "text-slate-700"
                                          }`}
                                        >
                                          {cellIdx === 0 ? cell : renderRichText(cell, tTheme.text)}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </section>
                )}

                {/* 4. CURATED KEY RULES & EXAMPLES WITH AUDIO */}
                <section id="sec-examples" className="space-y-6 pt-2 scroll-mt-24">
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-display">
                      Reguli esențiale și exemple audio
                    </h2>
                    <p className="text-sm text-slate-500">
                      Apasă pe butonul audio pentru a asculta pronunția din Spania.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {activeLesson.keyRules.map((rule, idx) => (
                      <div
                        key={idx}
                        className={`bg-white border border-slate-200/80 border-l-4 ${theme.softBorder} rounded-3xl p-5 sm:p-6 space-y-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`w-7 h-7 rounded-full ${theme.softBg} ${theme.text} flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 tabular-nums`}
                          >
                            {idx + 1}
                          </span>
                          <div className="space-y-1.5">
                            <h3 className={`font-extrabold text-base sm:text-lg font-display ${theme.text}`}>
                              {rule.rule}
                            </h3>
                            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                              {renderRichText(rule.description, theme.text)}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          {rule.examples.map((ex, eIdx) => (
                            <div
                              key={eIdx}
                              className="bg-slate-50/90 hover:bg-blue-50/50 rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-slate-900">
                                  {ex.es}
                                </div>
                                <div className="text-xs text-slate-600 mt-0.5">
                                  {ex.ro || ex.en}
                                </div>
                                {ex.note && (
                                  <div className={`text-[11px] font-semibold ${theme.text} mt-1.5`}>
                                    {renderRichText(ex.note, theme.text)}
                                  </div>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => speakCastellano(ex.es)}
                                className="w-9 h-9 rounded-full bg-white hover:bg-blue-50 text-blue-600 border border-slate-200/80 flex items-center justify-center transition-colors shrink-0"
                                title="Ascultă pronunția"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 5. REAL-LIFE DIALOGUE */}
                {guide?.dialogue && (
                  <section id="sec-dialogue" className="space-y-4 scroll-mt-24">
                    <div className="space-y-0.5">
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-display">
                        Dialog din viața reală: {guide.dialogue.title}
                      </h2>
                      <p className="text-sm text-slate-500">{guide.dialogue.context}</p>
                    </div>

                    <div className="bg-white border border-slate-200/80 rounded-3xl divide-y divide-slate-100 overflow-hidden">
                      {guide.dialogue.lines.map((line, lIdx) => (
                        <div
                          key={lIdx}
                          className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className={`text-xs font-bold ${lIdx % 2 === 0 ? theme.text : "text-slate-600"}`}>
                              {line.speaker}
                            </div>
                            <div className="text-[15px] font-semibold text-slate-900">
                              {line.es}
                            </div>
                            <div className="text-xs text-slate-500">{line.ro}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakCastellano(line.es)}
                            className="w-9 h-9 rounded-full bg-slate-50 hover:bg-blue-50 text-blue-600 border border-slate-200/80 flex items-center justify-center transition-colors shrink-0"
                            title="Ascultă replica"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 6. SPAIN NUANCE + COMPARISON + PITFALLS + MEMORY TIP */}
                <section id="sec-nuances" className="space-y-5 scroll-mt-24">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeLesson.castellanoNuance && (
                      <div className="bg-blue-50/75 border border-blue-200/80 rounded-3xl p-5 sm:p-6 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-blue-800">
                          <Globe className="w-3.5 h-3.5" />
                          <span>Specific Spania</span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {renderRichText(activeLesson.castellanoNuance, "text-blue-700")}
                        </p>
                      </div>
                    )}

                    {guide?.memoryTip && (
                      <div className="bg-amber-50/75 border border-amber-200/80 rounded-3xl p-5 sm:p-6 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-800">
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>Truc de memorare</span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {renderRichText(guide.memoryTip, "text-amber-800")}
                        </p>
                      </div>
                    )}
                  </div>

                  {guide?.spainVsLatam && guide.spainVsLatam.length > 0 && (
                    <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden">
                      <div className="px-5 py-3 bg-slate-50 border-b border-slate-200/70 text-xs font-bold text-slate-700">
                        Spania vs America Latină
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="border-b border-slate-100 text-xs text-slate-500">
                              <th className="px-5 py-2.5 font-semibold">Spania</th>
                              <th className="px-5 py-2.5 font-semibold">America Latină</th>
                              <th className="px-5 py-2.5 font-semibold">Explicație</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {guide.spainVsLatam.map((item, idx) => (
                              <tr key={idx}>
                                <td className="px-5 py-3 font-semibold text-blue-700 whitespace-nowrap">
                                  {item.spain}
                                </td>
                                <td className="px-5 py-3 text-slate-600 whitespace-nowrap">
                                  {item.latam}
                                </td>
                                <td className="px-5 py-3 text-slate-600">{item.explanation}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activeLesson.commonPitfalls && activeLesson.commonPitfalls.length > 0 && (
                    <div className="bg-rose-50/65 border border-rose-200/80 rounded-3xl p-5 sm:p-6 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-rose-800">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Greșeli frecvente de evitat</span>
                      </div>
                      <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                        {activeLesson.commonPitfalls.map((pit, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span className="text-rose-500 font-bold mt-0.5">×</span>
                            <span>{renderRichText(pit, "text-rose-700")}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                {/* Primary CTA + Prev/Next Navigation */}
                <div className="pt-8 border-t border-slate-200/80 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white rounded-3xl p-6">
                    <div className="space-y-1">
                      <div className="text-base font-bold font-display">
                        Gata să verifici ce ai reținut?
                      </div>
                      <div className="text-xs sm:text-sm text-slate-300">
                        Rezolvă exercițiile scurte pentru a marca lecția ca finalizată și a câștiga +50 XP.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSubTab("quiz");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-5 py-2.5 rounded-full bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Începe exercițiile</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {prevLesson ? (
                      <button
                        type="button"
                        onClick={() => handleSelectLesson(prevLesson)}
                        className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 text-left transition-colors"
                      >
                        <div className="text-[11px] text-slate-400 font-medium inline-flex items-center gap-1">
                          <ArrowLeft className="w-3 h-3" />
                          <span>Lecția anterioară</span>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 mt-1 line-clamp-1">
                          {prevLesson.title}
                        </div>
                      </button>
                    ) : (
                      <div />
                    )}

                    {nextLesson && (
                      <button
                        type="button"
                        onClick={() => handleSelectLesson(nextLesson)}
                        className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 text-left sm:text-right transition-colors"
                      >
                        <div className="text-[11px] text-slate-400 font-medium inline-flex items-center gap-1">
                          <span>Lecția următoare</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                        <div className="text-sm font-semibold text-slate-900 mt-1 line-clamp-1">
                          {nextLesson.title}
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ================= SUB-TAB: QUIZ ================= */}
            {activeSubTab === "quiz" && (
              <div className="space-y-5 pt-8 animate-fadeIn">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-3 border-b border-slate-200/70">
                  <span>Răspunde corect la cel puțin 60% pentru a finaliza lecția.</span>
                  <span className="font-semibold text-blue-600 tabular-nums">+50 XP</span>
                </div>

                <div className="space-y-4">
                  {activeLesson.exercises.map((ex, idx) => {
                    const currentVal = answers[ex.id] || "";
                    const target = Array.isArray(ex.correctAnswer)
                      ? ex.correctAnswer
                      : [ex.correctAnswer];
                    const isCorrect =
                      submittedQuiz &&
                      target.some(
                        (ans) => ans.toLowerCase() === currentVal.trim().toLowerCase()
                      );

                    return (
                      <div
                        key={ex.id}
                        className={`rounded-3xl p-5 sm:p-6 border space-y-3 transition-colors ${
                          submittedQuiz
                            ? isCorrect
                              ? "border-emerald-200 bg-emerald-50/40"
                              : "border-rose-200 bg-rose-50/40"
                            : "border-slate-200/90 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500 font-medium tabular-nums">
                            Întrebarea {idx + 1}
                          </span>
                          {submittedQuiz && (
                            <span
                              className={`font-semibold inline-flex items-center gap-1 ${
                                isCorrect ? "text-emerald-700" : "text-rose-700"
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Corect</span>
                                </>
                              ) : (
                                <>
                                  <X className="w-3.5 h-3.5" />
                                  <span>Incorect</span>
                                </>
                              )}
                            </span>
                          )}
                        </div>

                        <div className="text-sm sm:text-base font-semibold text-slate-900">
                          {ex.prompt}
                        </div>

                        {ex.options && (
                          <div className="grid grid-cols-1 gap-2 pt-1">
                            {ex.options.map((opt, oIdx) => {
                              const isSelected = currentVal === opt;
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => handleAnswerChange(ex.id, opt)}
                                  className={`text-left px-4 py-3 rounded-2xl border text-sm font-medium transition-colors ${
                                    isSelected
                                      ? "bg-blue-50 border-blue-500 text-blue-900 font-semibold"
                                      : "bg-slate-50/60 hover:bg-slate-50 border-slate-200 text-slate-700"
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {ex.type === "fill_blank" && (
                          <input
                            type="text"
                            value={currentVal}
                            onChange={(e) => handleAnswerChange(ex.id, e.target.value)}
                            placeholder="Scrie răspunsul în spaniolă..."
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />
                        )}

                        {submittedQuiz && (
                          <div className="pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            <span className="font-semibold text-slate-800">Explicație: </span>
                            {ex.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4">
                  {submittedQuiz && score !== null && (
                    <div className="text-sm font-semibold text-slate-800 tabular-nums">
                      Scor:{" "}
                      <span className={score >= 60 ? "text-emerald-600" : "text-rose-600"}>
                        {score}%
                      </span>{" "}
                      <span className="text-slate-500 font-normal">
                        {score >= 60 ? "· Lecție promovată" : "· Încearcă din nou"}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 ml-auto">
                    {submittedQuiz && (
                      <button
                        type="button"
                        onClick={() => {
                          setAnswers({});
                          setSubmittedQuiz(false);
                          setScore(null);
                        }}
                        className="btn-secondary px-4 py-2.5 text-sm font-medium rounded-full inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reia</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleSubmitQuiz(activeLesson)}
                      className="btn-primary px-6 py-2.5 text-sm font-semibold rounded-full"
                    >
                      Verifică
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ================= SUB-TAB: ASK OSO ================= */}
            {activeSubTab === "ask" && (
              <div className="space-y-5 pt-8 animate-fadeIn">
                <div className="bg-blue-50/70 border border-blue-200/70 rounded-3xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-blue-100 flex items-center justify-center shrink-0 p-1">
                    <OsoAvatar size="sm" className="w-10 h-10" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      Întreabă-l pe Oso despre această lecție
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Cere explicații suplimentare, comparații cu româna sau exemple noi.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Explică-mi pe scurt regula",
                    "Truc de memorare",
                    "Mai multe exemple din Spania",
                    "Diferența față de America Latină",
                  ].map((chip, cIdx) => (
                    <button
                      key={cIdx}
                      type="button"
                      onClick={() => {
                        setAiQuestion(chip);
                        handleAskOso(chip);
                      }}
                      className="text-xs font-medium px-4 py-2 rounded-full bg-white hover:bg-blue-50 hover:text-blue-700 border border-slate-200 hover:border-blue-200 text-slate-700 transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAskOso();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    placeholder="Scrie întrebarea ta..."
                    className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-full text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading || !aiQuestion.trim()}
                    className="btn-primary px-5 py-3 text-sm font-semibold rounded-full disabled:opacity-50 inline-flex items-center gap-1.5"
                  >
                    {aiLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Trimite</span>
                      </>
                    )}
                  </button>
                </form>

                {aiExplanation && (
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-6 space-y-4 animate-fadeIn">
                    <div className="text-slate-700 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
                      {aiExplanation.explanation}
                    </div>

                    {aiExplanation.memoryTrick && (
                      <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-4 text-xs sm:text-sm text-slate-700">
                        <div className="font-semibold text-amber-800 mb-1">
                          Sfat de memorare
                        </div>
                        {aiExplanation.memoryTrick}
                      </div>
                    )}

                    {aiExplanation.peninsularExample && (
                      <div className="bg-blue-50/60 border border-blue-200/70 rounded-2xl p-4 text-xs sm:text-sm text-slate-700">
                        <div className="font-semibold text-blue-800 mb-1 flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Exemplu din Spania</span>
                        </div>
                        <div className="italic whitespace-pre-line text-slate-700">
                          {aiExplanation.peninsularExample}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </article>
        </div>
      </div>
    );
  }

  // ===================== VIEW 1B: EPHEMERAL TOPIC EXPLAINER =====================
  if (showTopicExplainer) {
    return (
      <TopicExplainer
        userLevel={progress.level}
        onClose={() => setShowTopicExplainer(false)}
      />
    );
  }

  // ===================== VIEW 2: MINIMALIST LESSON LIBRARY =====================
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 animate-fadeIn">
      {/* Clean Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-[-0.025em] font-display">
            Lecții de spaniolă
          </h1>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            Ghiduri complete scrise ca articole clare, cu explicații în română, formule evidențiate, tabele și exemple audio din Spania.
          </p>
        </div>

        <div className="w-full md:w-56 space-y-1.5 shrink-0">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span>Progres</span>
            <span className="font-semibold text-blue-600">
              {progress.completedLessonIds.length} / {CURRICULUM.length}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-200/70 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-start justify-between gap-3 pb-3 border-b border-slate-200/70">
        <div className="flex items-center gap-1 p-1 bg-slate-200/55 rounded-2xl overflow-x-auto no-scrollbar self-start max-w-full">
          {levels.map((lvl) => {
            const isSelected = selectedLevel === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isSelected
                    ? "bg-white text-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {lvl.label}
              </button>
            );
          })}
        </div>

        <div className="w-full sm:w-64 flex flex-col gap-2">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Caută lecții..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-2xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowTopicExplainer(true)}
            className="w-full py-2 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold transition-all shadow-xs whitespace-nowrap cursor-pointer"
          >
            Explică
          </button>
        </div>
      </div>

      {/* Clean Minimalist Editorial Grid */}
      {filteredLessons.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-12 text-center text-slate-500 text-sm">
          Nicio lecție nu corespunde căutării.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredLessons.map((lesson) => {
            const accent = getLessonAccent(lesson);
            const theme = ACCENT_THEME[accent];
            const guide = LESSON_GUIDES[lesson.id];
            const isCompleted = progress.completedLessonIds.includes(lesson.id);
            const readMins = guide?.readTimeMinutes || lesson.estimatedMinutes;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleSelectLesson(lesson)}
                className={`group bg-white border border-slate-200/85 ${theme.ring} rounded-3xl p-5 sm:p-6 text-left flex flex-col justify-between gap-4 transition-all hover:shadow-[0_6px_20px_rgba(15,23,42,0.05)]`}
              >
                <div className="space-y-3">
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 font-bold ${theme.text}`}>
                        <span className={`w-2 h-2 rounded-full ${theme.dot}`} aria-hidden="true" />
                        {lesson.level}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="text-slate-500 font-medium">
                        {lesson.category}
                      </span>
                    </div>

                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        <span>Gata</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug transition-colors font-display">
                      {lesson.title}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed line-clamp-2">
                      {lesson.subtitle}
                    </p>
                  </div>
                </div>

                {/* Subtle bottom summary line */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
                  <span className="tabular-nums">
                    {readMins} min · {guide?.tables?.length || 1} tabele
                  </span>
                  <span className={`inline-flex items-center gap-1 font-semibold ${theme.text} group-hover:translate-x-0.5 transition-transform`}>
                    <span>Citește</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
