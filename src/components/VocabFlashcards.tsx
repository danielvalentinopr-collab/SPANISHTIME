import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Check,
  Volume2,
  ArrowLeft,
  Layers,
  Filter,
  Globe,
  Languages,
} from "lucide-react";
import { VocabWord } from "../types";
import { VocabIllustration } from "./VocabIllustration";
import { speakCastellano } from "../utils/speech";

interface VocabFlashcardsProps {
  words: VocabWord[];
  learnedIds: string[];
  onToggleLearned: (wordId: string) => void;
  title?: string;
  subtitle?: string;
  onClose?: () => void;
  wordCategoryLabel?: (word: VocabWord) => string | undefined;
  onPractice?: () => void;
}

function shuffleWordIds(items: VocabWord[]): string[] {
  const ids = items.map((w) => w.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

export const VocabFlashcards: React.FC<VocabFlashcardsProps> = ({
  words,
  learnedIds,
  onToggleLearned,
  title,
  subtitle,
  onClose,
  wordCategoryLabel,
  onPractice,
}) => {
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);
  const [shuffleOrder, setShuffleOrder] = useState<string[]>(() =>
    shuffleWordIds(words)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Guard against repeated IDs in source data so one word creates one card.
  const uniqueWords = useMemo(
    () => Array.from(new Map(words.map((word) => [word.id, word])).values()),
    [words]
  );

  const wordsSignature = useMemo(
    () => uniqueWords.map((w) => w.id).join("|"),
    [uniqueWords]
  );

  // Always reshuffle whenever the active word set changes (opening flashcards, switching category, filtering)
  useEffect(() => {
    setShuffleOrder(shuffleWordIds(uniqueWords));
    setCurrentIndex(0);
    setIsFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsSignature]);

  const deck = useMemo(() => {
    const filtered = onlyUnlearned
      ? uniqueWords.filter((w) => !learnedIds.includes(w.id))
      : uniqueWords;

    const indexMap = new Map<string, number>(
      shuffleOrder.map((id, idx) => [id, idx])
    );
    return [...filtered].sort((a, b) => {
      const ia = indexMap.get(a.id) ?? 9999;
      const ib = indexMap.get(b.id) ?? 9999;
      return ia - ib;
    });
  }, [uniqueWords, learnedIds, onlyUnlearned, shuffleOrder]);

  const safeIndex = deck.length === 0 ? 0 : Math.min(currentIndex, deck.length - 1);
  const currentWord = deck[safeIndex];

  const handleShuffle = useCallback(() => {
    setShuffleOrder(shuffleWordIds(uniqueWords));
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [uniqueWords]);

  const handleNext = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    if (safeIndex + 1 >= deck.length && deck.length > 1) {
      // Fresh random order every time a pass finishes
      setShuffleOrder(shuffleWordIds(uniqueWords));
      setCurrentIndex(0);
    } else {
      setCurrentIndex((prev) => (prev + 1) % deck.length);
    }
  }, [deck.length, safeIndex, uniqueWords]);

  const handlePrev = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleFlip = useCallback(() => {
    const flippingToBack = !isFlipped;
    setIsFlipped(flippingToBack);
    if (flippingToBack) {
      onPractice?.();
    }
  }, [isFlipped, onPractice]);

  const speakWord = useCallback((word: VocabWord) => {
    const text = word.article ? `${word.article} ${word.es}` : word.es;
    speakCastellano(text);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        handleFlip();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleFlip, handleNext, handlePrev]);

  const learnedInSource = uniqueWords.filter((w) => learnedIds.includes(w.id)).length;
  const progressPct =
    deck.length > 0 ? Math.round(((safeIndex + 1) / deck.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Optional header when opened globally from Hub */}
      {(onClose || title) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Înapoi la vocabular</span>
              </button>
            )}
            {title && (
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-[-0.02em] font-display">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-sm text-slate-500">{subtitle}</p>
            )}
          </div>

          <div className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums shrink-0">
            <span className="font-bold text-blue-600">{learnedInSource}</span> /{" "}
            {uniqueWords.length} învățate
          </div>
        </div>
      )}

      {/* Controls bar — strictly Romanian → Spanish */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200/85 rounded-2xl p-3 sm:px-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/70 px-3 py-1.5 rounded-xl">
            Română → Spaniolă
          </span>

          <button
            type="button"
            onClick={() => {
              setOnlyUnlearned((prev) => !prev);
              setShuffleOrder(shuffleWordIds(words));
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              onlyUnlearned
                ? "bg-blue-50 text-blue-700 border-blue-200"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>{onlyUnlearned ? "Doar neînvățate" : "Toate cuvintele"}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          disabled={deck.length < 2}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200/80 disabled:opacity-40 transition-colors"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Amestecă</span>
        </button>
      </div>

      {/* Empty state if all learned */}
      {deck.length === 0 ? (
        <div className="bg-white border border-slate-200/85 rounded-3xl p-10 sm:p-14 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Check className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Toate cuvintele din acest set sunt învățate
            </h3>
            <p className="text-sm text-slate-500">
              Poți reveni la toate cardurile pentru recapitulare rapidă.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setOnlyUnlearned(false);
              setShuffleOrder(shuffleWordIds(words));
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
          >
            <Layers className="w-4 h-4" />
            <span>Arată toate cuvintele</span>
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-5">
          {/* Progress header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 tabular-nums">
              <span>
                Card {safeIndex + 1} din {deck.length}
              </span>
              <span>{progressPct}% parcurs</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200/80 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* 3D Flip Card — strictly RO front -> ES back */}
          {currentWord && (() => {
            const isLearned = learnedIds.includes(currentWord.id);
            const categoryLabel = wordCategoryLabel?.(currentWord);

            return (
              <div className="[perspective:1200px]">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={handleFlip}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleFlip();
                    }
                  }}
                  aria-label="Apasă pentru a vedea traducerea în spaniolă"
                  className={`relative w-full min-h-[360px] sm:min-h-[410px] cursor-pointer transition-transform duration-500 [transform-style:preserve-3d] focus:outline-none ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* FRONT FACE: ROMANIAN ONLY */}
                  <div
                    className={`absolute inset-0 bg-white border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_6px_28px_rgba(15,23,42,0.05)] [backface-visibility:hidden] ${
                      isLearned ? "border-emerald-200" : "border-slate-200/90"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="text-slate-400">
                        {categoryLabel || "Română"}
                      </span>
                      <span className={isLearned ? "text-emerald-600 inline-flex items-center gap-1" : "text-slate-400"}>
                        {isLearned ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Învățat</span>
                          </>
                        ) : currentWord.isAttraction ? (
                          "Atracție turistică"
                        ) : currentWord.nationality ? (
                          "Țară"
                        ) : (
                          "RO → ES"
                        )}
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 py-4">
                      <VocabIllustration
                        iconKey={currentWord.iconKey}
                        colorHex={currentWord.colorHex}
                        size="lg"
                        label={currentWord.ro}
                        flagCode={currentWord.flagCode}
                        isAttraction={currentWord.isAttraction}
                        badgeText={currentWord.badgeText}
                      />

                      <div className="space-y-1.5">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
                          {currentWord.ro}
                        </h2>
                        <div className="text-xs text-slate-400">
                          {currentWord.nationality
                            ? "Cum se spune țara, poporul și limba în spaniolă?"
                            : currentWord.isAttraction && currentWord.group
                              ? `Atracție celebră din ${currentWord.group} — cum se spune în spaniolă?`
                              : "Cum se spune în spaniolă?"}
                        </div>
                      </div>
                    </div>

                    <div className="text-center text-xs text-slate-400 inline-flex items-center justify-center gap-1.5">
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Apasă pe card sau tasta Space pentru răspunsul în spaniolă</span>
                    </div>
                  </div>

                  {/* BACK FACE: SPANISH ANSWER + DETAILS */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br from-blue-50/75 via-white to-slate-50 border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_6px_28px_rgba(37,99,235,0.08)] [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                      isLearned ? "border-emerald-200" : "border-blue-200/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="text-blue-600">
                        {categoryLabel || "Răspuns în spaniolă"}
                      </span>
                      <span className="text-slate-400">ES</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center text-center gap-3.5 py-2">
                      <div className="space-y-1">
                        <div className="flex items-baseline justify-center gap-2 flex-wrap">
                          {currentWord.article && (
                            <span className="text-lg font-medium text-slate-400">
                              {currentWord.article}
                            </span>
                          )}
                          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                            {currentWord.es}
                          </h2>
                        </div>
                        <div className="text-sm font-semibold text-blue-700">
                          {currentWord.ro}
                        </div>
                        <div className="text-xs font-medium text-slate-500">
                          /{currentWord.pronunciation}/
                          {currentWord.plural && (
                            <span className="text-slate-400">
                              {" "}· pl. {currentWord.plural}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Country extra details: Nationality & Language */}
                      {(currentWord.nationality || currentWord.language) && (
                        <div className="w-full max-w-md bg-blue-50/80 border border-blue-200/70 rounded-2xl px-4 py-2.5 text-left space-y-1 text-xs">
                          {currentWord.nationality && (
                            <div className="flex items-start gap-2 text-slate-700">
                              <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                              <span>
                                <strong className="text-slate-900">Locuitori:</strong>{" "}
                                {currentWord.nationality}
                              </span>
                            </div>
                          )}
                          {currentWord.language && (
                            <div className="flex items-start gap-2 text-slate-700">
                              <Languages className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                              <span>
                                <strong className="text-slate-900">Limbă:</strong>{" "}
                                {currentWord.language}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="w-full max-w-md bg-white/90 border border-slate-200/80 rounded-2xl p-3.5 space-y-1 text-left">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-semibold text-slate-800">
                            {currentWord.exampleEs}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakCastellano(currentWord.exampleEs);
                            }}
                            className="w-7 h-7 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 transition-colors"
                            title="Ascultă exemplul"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-xs text-slate-500">
                          {currentWord.exampleRo}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(currentWord);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Ascultă pronunția</span>
                      </button>
                    </div>

                    <div className="text-center text-xs text-slate-400 inline-flex items-center justify-center gap-1.5">
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Apasă pentru a reveni la română</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Navigation + Mark Learned Row */}
          {currentWord && (() => {
            const isLearned = learnedIds.includes(currentWord.id);
            return (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-700 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Înapoi</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleFlip}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-sm font-semibold text-slate-700 transition-colors"
                  >
                    <RotateCw className="w-4 h-4" />
                    <span>Întoarce</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleLearned(currentWord.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                      isLearned
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                        : "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{isLearned ? "Învățat" : "Marchează învățat"}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-700 transition-colors"
                >
                  <span>Următorul</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })()}

          <div className="text-center text-[11px] text-slate-400">
            Scurtături tastatură: Space = întoarce · Săgeți stânga / dreapta = navigare
          </div>
        </div>
      )}
    </div>
  );
};
