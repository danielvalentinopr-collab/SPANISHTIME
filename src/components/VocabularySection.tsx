import React, { useMemo, useState, useEffect } from "react";
import {
  Search,
  Volume2,
  LayoutGrid,
  Table2,
  Check,
  ArrowLeft,
  ArrowRight,
  Info,
  Layers,
  Globe,
  Languages,
} from "lucide-react";
import {
  VOCAB_CATEGORIES,
  TOTAL_VOCAB_WORDS,
} from "../data/vocabularyData";
import { LessonAccentColor, VocabCategory, VocabWord } from "../types";
import { VocabIllustration } from "./VocabIllustration";
import { VocabFlashcards } from "./VocabFlashcards";
import { FlagSvg } from "./vocabArt/FlagIcon";
import { speakCastellano, playChime } from "../utils/speech";

interface VocabularySectionProps {
  onLearnWords?: (count: number) => void;
  onFlashcardPractice?: () => void;
}

const ACCENT_MAP: Record<
  LessonAccentColor,
  { text: string; bg: string; border: string; head: string; headText: string; hover: string }
> = {
  blue: {
    text: "text-blue-700",
    bg: "bg-blue-50/70",
    border: "border-blue-200/70",
    head: "bg-blue-50/90",
    headText: "text-blue-900",
    hover: "hover:border-blue-300",
  },
  emerald: {
    text: "text-emerald-700",
    bg: "bg-emerald-50/70",
    border: "border-emerald-200/70",
    head: "bg-emerald-50/90",
    headText: "text-emerald-900",
    hover: "hover:border-emerald-300",
  },
  indigo: {
    text: "text-indigo-700",
    bg: "bg-indigo-50/70",
    border: "border-indigo-200/70",
    head: "bg-indigo-50/90",
    headText: "text-indigo-900",
    hover: "hover:border-indigo-300",
  },
  amber: {
    text: "text-amber-700",
    bg: "bg-amber-50/70",
    border: "border-amber-200/80",
    head: "bg-amber-50/90",
    headText: "text-amber-950",
    hover: "hover:border-amber-300",
  },
  rose: {
    text: "text-rose-700",
    bg: "bg-rose-50/70",
    border: "border-rose-200/70",
    head: "bg-rose-50/90",
    headText: "text-rose-900",
    hover: "hover:border-rose-300",
  },
  teal: {
    text: "text-teal-700",
    bg: "bg-teal-50/70",
    border: "border-teal-200/70",
    head: "bg-teal-50/90",
    headText: "text-teal-900",
    hover: "hover:border-teal-300",
  },
  violet: {
    text: "text-violet-700",
    bg: "bg-violet-50/70",
    border: "border-violet-200/70",
    head: "bg-violet-50/90",
    headText: "text-violet-900",
    hover: "hover:border-violet-300",
  },
};

export const VocabularySection: React.FC<VocabularySectionProps> = ({
  onLearnWords,
  onFlashcardPractice,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "table" | "flashcards">("grid");
  const [globalFlashcardsOpen, setGlobalFlashcardsOpen] = useState(false);
  const [flashcardScopes, setFlashcardScopes] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [learnedIds, setLearnedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("spanish_time_vocab_learned");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("spanish_time_vocab_learned", JSON.stringify(learnedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [learnedIds]);

  const activeCategory: VocabCategory | undefined = VOCAB_CATEGORIES.find(
    (c) => c.id === selectedCategoryId
  );

  // Open a category directly at its vocabulary, without leaving the user
  // at the category hub or making them scroll past unrelated content.
  useEffect(() => {
    if (!activeCategory) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("vocab-category-words")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeCategory?.id]);

  const toggleLearned = (wordId: string) => {
    setLearnedIds((prev) => {
      if (prev.includes(wordId)) {
        return prev.filter((id) => id !== wordId);
      }
      playChime("pop");
      if (onLearnWords) onLearnWords(1);
      return [...prev, wordId];
    });
  };

  // Search across all categories when no specific category is open
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { word: VocabWord; category: VocabCategory }[] = [];
    VOCAB_CATEGORIES.forEach((cat) => {
      cat.words.forEach((word) => {
        if (
          word.es.toLowerCase().includes(q) ||
          word.ro.toLowerCase().includes(q) ||
          cat.titleRo.toLowerCase().includes(q) ||
          (word.nationality && word.nationality.toLowerCase().includes(q)) ||
          (word.language && word.language.toLowerCase().includes(q)) ||
          (word.group && word.group.toLowerCase().includes(q))
        ) {
          results.push({ word, category: cat });
        }
      });
    });
    return results;
  }, [searchQuery]);

  // Inside active category, filter by local search query
  const categoryWords = useMemo(() => {
    if (!activeCategory) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeCategory.words;
    return activeCategory.words.filter(
      (w) =>
        w.es.toLowerCase().includes(q) ||
        w.ro.toLowerCase().includes(q) ||
        (w.plural && w.plural.toLowerCase().includes(q)) ||
        (w.nationality && w.nationality.toLowerCase().includes(q)) ||
        (w.language && w.language.toLowerCase().includes(q)) ||
        (w.group && w.group.toLowerCase().includes(q))
    );
  }, [activeCategory, searchQuery]);

  const allWordsWithCategory = useMemo(() => {
    const map = new Map<string, string>();
    const list: VocabWord[] = [];
    VOCAB_CATEGORIES.forEach((cat) => {
      cat.words.forEach((w) => {
        map.set(w.id, cat.titleRo);
        list.push(w);
      });
    });
    return { list, map };
  }, []);

  const globalFlashcardWords = useMemo(
    () =>
      VOCAB_CATEGORIES
        .filter((cat) => flashcardScopes.includes(cat.id))
        .flatMap((cat) => cat.words),
    [flashcardScopes]
  );

  const speakWord = (word: VocabWord) => {
    const text = word.article ? `${word.article} ${word.es}` : word.es;
    speakCastellano(text);
  };

  // ================= VIEW 0: GLOBAL FLASHCARDS SECTION =================
  if (globalFlashcardsOpen) {
    const selectedScopeCats = VOCAB_CATEGORIES.filter((cat) =>
      flashcardScopes.includes(cat.id)
    );
    const allScopesSelected = flashcardScopes.length === VOCAB_CATEGORIES.length;
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 animate-fadeIn">
        {/* Select one or several word families */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Alege categoriile pentru test
            </span>
            <span className="text-xs font-semibold text-blue-600 tabular-nums">
              {selectedScopeCats.length} / {VOCAB_CATEGORIES.length} selectate
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={allScopesSelected}
              onClick={() => setFlashcardScopes((prev) => prev.length === VOCAB_CATEGORIES.length ? [] : VOCAB_CATEGORIES.map((cat) => cat.id))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                allScopesSelected
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
              }`}
            >
              {allScopesSelected ? "Deselectează toate" : "Selectează toate"}
            </button>
            {VOCAB_CATEGORIES.map((cat) => {
              const selected = flashcardScopes.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setFlashcardScopes((prev) =>
                      selected ? prev.filter((id) => id !== cat.id) : [...prev, cat.id]
                    )
                  }
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    selected
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                  }`}
                >
                  {cat.titleRo} ({cat.words.length})
                </button>
              );
            })}
          </div>
        </div>

        {selectedScopeCats.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Selectează cel puțin o categorie pentru a începe testul.
          </div>
        ) : (
          <VocabFlashcards
            key={flashcardScopes.join("|")}
            words={globalFlashcardWords}
            learnedIds={learnedIds}
            onToggleLearned={toggleLearned}
            onPractice={onFlashcardPractice}
            title={
              allScopesSelected
                ? "Flashcarduri — Tot vocabularul"
                : selectedScopeCats.length === 1
                  ? `Flashcarduri — ${selectedScopeCats[0].titleRo}`
                  : `Flashcarduri — ${selectedScopeCats.length} categorii selectate`
            }
            subtitle={
              allScopesSelected
                ? `Exersează toate cele ${TOTAL_VOCAB_WORDS} de cuvinte din cele ${VOCAB_CATEGORIES.length} familii.`
                : `Exersează ${globalFlashcardWords.length} de cuvinte din ${selectedScopeCats.length} categorii selectate.`
            }
            onClose={() => {
              setGlobalFlashcardsOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            wordCategoryLabel={(word) => allWordsWithCategory.map.get(word.id)}
          />
        )}
      </div>
    );
  }

  // ================= VIEW 1: INSIDE A WORD FAMILY =================
  if (activeCategory) {
    const theme = ACCENT_MAP[activeCategory.accent];
    const learnedInCat = activeCategory.words.filter((w) =>
      learnedIds.includes(w.id)
    ).length;

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 animate-fadeIn">
        {/* Back button */}
        <button
          type="button"
          onClick={() => {
            setSelectedCategoryId(null);
            setViewMode("grid");
            setSearchQuery("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Toate familiile de cuvinte</span>
        </button>

        {/* Hero Banner Card */}
        <div className="bg-white border border-slate-200/85 rounded-3xl overflow-hidden shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
          {activeCategory.bannerImage && (
            <div className="relative h-44 sm:h-56 w-full overflow-hidden bg-slate-100">
              <img
                src={activeCategory.bannerImage}
                alt={`${activeCategory.titleRo} — ${activeCategory.titleEs}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-white/80">
                    {activeCategory.titleEs}
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-display">
                    {activeCategory.titleRo}
                  </h1>
                </div>
                <div className="text-xs sm:text-sm text-white/90 font-medium tabular-nums">
                  {learnedInCat} / {activeCategory.words.length} învățate
                </div>
              </div>
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-4">
            {!activeCategory.bannerImage && (
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <div className={`text-xs font-bold ${theme.text}`}>
                    {activeCategory.titleEs}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                    {activeCategory.titleRo}
                  </h1>
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium tabular-nums">
                  {learnedInCat} / {activeCategory.words.length} învățate
                </div>
              </div>
            )}

            <p className="text-sm text-slate-600">{activeCategory.description}</p>

            {/* Soft grammar tip */}
            <div className={`${theme.bg} border ${theme.border} rounded-2xl p-4 flex items-start gap-2.5`}>
              <Info className={`w-4 h-4 ${theme.text} shrink-0 mt-0.5`} />
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeCategory.grammarTip}
              </p>
            </div>
          </div>
        </div>

        {/* Toolbar: Search + Carduri / Tabel toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Caută în ${activeCategory.titleRo.toLowerCase()}...`}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-2xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/55 rounded-2xl self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                viewMode === "grid"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Carduri cu imagini</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                viewMode === "table"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Tabel complet</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("flashcards")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                viewMode === "flashcards"
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Flashcarduri</span>
            </button>
          </div>
        </div>

        {/* CONTENT: FLASHCARDS / GRID / TABLE VIEW */}
        <div id="vocab-category-words" className="scroll-mt-5">
        {viewMode === "flashcards" ? (
          <VocabFlashcards
            key={activeCategory.id}
            words={categoryWords.length > 0 ? categoryWords : activeCategory.words}
            learnedIds={learnedIds}
            onToggleLearned={toggleLearned}
            onPractice={onFlashcardPractice}
          />
        ) : viewMode === "grid" ? (() => {
          const hasGroups = categoryWords.some((w) => Boolean(w.group));

          const renderCard = (word: VocabWord) => {
            const isLearned = learnedIds.includes(word.id);
            return (
              <div
                key={word.id}
                className={`bg-white border rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all ${
                  isLearned
                    ? "border-emerald-200 bg-emerald-50/15"
                    : word.nationality
                      ? "border-blue-200/90 bg-blue-50/15 hover:border-blue-300"
                      : "border-slate-200/85 hover:border-blue-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <VocabIllustration
                    iconKey={word.iconKey}
                    colorHex={word.colorHex}
                    size="md"
                    label={word.ro}
                    flagCode={word.flagCode}
                    isAttraction={word.isAttraction}
                    badgeText={word.badgeText}
                  />

                  <div className="min-w-0 flex-1 space-y-0.5">
                    {word.isAttraction && (
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                        Atracție turistică
                      </div>
                    )}
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      {word.article && (
                        <span className="text-xs font-medium text-slate-400">
                          {word.article}
                        </span>
                      )}
                      <h3 className="text-lg font-bold text-slate-900 leading-tight font-display">
                        {word.es}
                      </h3>
                    </div>
                    <div className={`text-sm font-semibold ${theme.text}`}>
                      {word.ro}
                    </div>
                    <div className="text-[11px] font-medium text-slate-400">
                      /{word.pronunciation}/
                      {word.plural && (
                        <span className="text-slate-400"> · {word.plural}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Country nationality & language directly underneath */}
                {(word.nationality || word.language) && (
                  <div className="bg-blue-50/75 border border-blue-200/60 rounded-2xl px-3.5 py-2.5 space-y-1 text-xs">
                    {word.nationality && (
                      <div className="flex items-start gap-2 text-slate-700">
                        <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-slate-900">Locuitori:</strong>{" "}
                          {word.nationality}
                        </span>
                      </div>
                    )}
                    {word.language && (
                      <div className="flex items-start gap-2 text-slate-700">
                        <Languages className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-slate-900">Limbă:</strong>{" "}
                          {word.language}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Example sentence */}
                <div className="bg-slate-50/80 rounded-2xl p-3 space-y-0.5">
                  <div className="text-xs font-semibold text-slate-800">
                    {word.exampleEs}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {word.exampleRo}
                  </div>
                </div>

                {/* Bottom controls */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => speakWord(word)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-blue-50 text-blue-600 border border-slate-200/80 text-xs font-semibold transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Ascultă</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLearned(word.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      isLearned
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-white hover:bg-slate-50 text-slate-500 border border-slate-200"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isLearned ? "Învățat" : "Marchează"}</span>
                  </button>
                </div>
              </div>
            );
          };

          if (hasGroups) {
            const grouped: { key: string; flagCode?: string; items: VocabWord[] }[] = [];
            const groupMap = new Map<string, { key: string; flagCode?: string; items: VocabWord[] }>();

            categoryWords.forEach((word) => {
              const g = word.group || "Altele";
              let bucket = groupMap.get(g);
              if (!bucket) {
                bucket = { key: g, flagCode: word.flagCode, items: [] };
                groupMap.set(g, bucket);
                grouped.push(bucket);
              }
              if (!bucket.flagCode && word.flagCode) bucket.flagCode = word.flagCode;
              bucket.items.push(word);
            });

            return (
              <div className="space-y-8">
                {grouped.map((group) => {
                  const mainCountry = group.items.find((w) => !w.isAttraction && w.flagCode);
                  return (
                    <section key={group.key} className="space-y-3.5">
                      <div className="flex items-center gap-3 pb-2 border-b border-slate-200/80">
                        {group.flagCode && (
                          <div className="w-7 h-5 rounded-[4px] overflow-hidden border border-black/10 shrink-0 shadow-xs">
                            <FlagSvg code={group.flagCode} />
                          </div>
                        )}
                        <h2 className="text-lg font-extrabold text-slate-900 font-display">
                          {mainCountry ? `${mainCountry.ro} — ${mainCountry.es}` : group.key}
                        </h2>
                        <span className="text-xs text-slate-400 font-medium tabular-nums ml-auto">
                          {group.items.length} {group.items.length === 1 ? "element" : "elemente"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {group.items.map(renderCard)}
                      </div>
                    </section>
                  );
                })}
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryWords.map(renderCard)}
            </div>
          );
        })() : (
          /* CONTENT: TABLE VIEW */
          <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className={`${theme.head} border-b border-slate-200/80`}>
                    <th className={`px-4 py-3 text-xs font-bold ${theme.headText}`}>Imagine</th>
                    <th className={`px-4 py-3 text-xs font-bold ${theme.headText}`}>Spaniolă</th>
                    <th className={`px-4 py-3 text-xs font-bold ${theme.headText}`}>Plural</th>
                    <th className={`px-4 py-3 text-xs font-bold ${theme.headText}`}>Română</th>
                    <th className={`px-4 py-3 text-xs font-bold ${theme.headText}`}>Pronunție</th>
                    <th className={`px-4 py-3 text-xs font-bold ${theme.headText}`}>Exemplu</th>
                    <th className={`px-4 py-3 text-xs font-bold ${theme.headText} text-right`}>Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {categoryWords.map((word) => {
                    const isLearned = learnedIds.includes(word.id);
                    return (
                      <tr
                        key={word.id}
                        className={`hover:bg-slate-50/70 transition-colors ${
                          word.nationality ? "bg-blue-50/25" : ""
                        }`}
                      >
                        <td className="px-4 py-2.5">
                          <VocabIllustration
                            iconKey={word.iconKey}
                            colorHex={word.colorHex}
                            size="sm"
                            label={word.ro}
                            flagCode={word.flagCode}
                            isAttraction={word.isAttraction}
                            badgeText={word.badgeText}
                          />
                        </td>
                        <td className="px-4 py-3 min-w-[180px]">
                          <div className="whitespace-nowrap">
                            {word.article && (
                              <span className="text-slate-400 font-normal mr-1">{word.article}</span>
                            )}
                            <span className="font-bold text-slate-900">{word.es}</span>
                          </div>
                          {(word.nationality || word.language) && (
                            <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                              {word.nationality && <span>{word.nationality}</span>}
                              {word.nationality && word.language && <span> · </span>}
                              {word.language && <span className="text-blue-700 font-medium">{word.language}</span>}
                            </div>
                          )}
                          {word.isAttraction && word.group && (
                            <div className="text-[10px] font-semibold text-amber-700 mt-0.5">
                              Atracție · {word.group}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                          {word.plural || "—"}
                        </td>
                        <td className={`px-4 py-3 font-semibold ${theme.text} whitespace-nowrap`}>
                          {word.ro}
                        </td>
                        <td className="px-4 py-3 text-xs font-medium text-slate-500 whitespace-nowrap">
                          /{word.pronunciation}/
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 min-w-[220px]">
                          <div className="font-medium text-slate-800">{word.exampleEs}</div>
                          <div className="text-slate-500">{word.exampleRo}</div>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => speakWord(word)}
                              className="w-8 h-8 rounded-full bg-slate-50 hover:bg-blue-50 text-blue-600 border border-slate-200 flex items-center justify-center transition-colors"
                              title="Ascultă"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleLearned(word.id)}
                              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                                isLearned
                                  ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                  : "bg-white border-slate-200 text-slate-300 hover:text-slate-600"
                              }`}
                              title={isLearned ? "Învățat" : "Marchează ca învățat"}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
        </div>
      </div>
    );
  }

  // ================= VIEW 2: VOCABULARY FAMILIES HUB =================
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-[-0.025em] font-display">
            Vocabular pe familii
          </h1>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            {TOTAL_VOCAB_WORDS} de cuvinte ilustrate, organizate în {VOCAB_CATEGORIES.length} categorii clare — cu imagini, pronunție, exemple audio și tabele ușor de parcurs.
          </p>
        </div>

        <div className="text-xs sm:text-sm text-slate-500 font-medium tabular-nums shrink-0">
          <span className="font-bold text-blue-600">{learnedIds.length}</span> din{" "}
          {TOTAL_VOCAB_WORDS} cuvinte învățate
        </div>
      </div>

      {/* Global Search + Flashcards launcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Caută orice cuvânt în română sau spaniolă..."
            className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setGlobalFlashcardsOpen(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-colors shrink-0"
        >
          <Layers className="w-4 h-4" />
          <span>Flashcarduri</span>
        </button>
      </div>

      {/* Live Search Results */}
      {searchQuery.trim() ? (
        <div className="space-y-4">
          <div className="text-xs font-medium text-slate-500">
            {searchResults.length} rezultate pentru „{searchQuery}”
          </div>
          {searchResults.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-10 text-center text-sm text-slate-500">
              Nu am găsit niciun cuvânt. Încearcă alt termen.
            </div>
          ) : (
            <div className="bg-white border border-slate-200/85 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/70 text-xs text-slate-600">
                      <th className="px-4 py-3 font-semibold">Imagine</th>
                      <th className="px-4 py-3 font-semibold">Spaniolă</th>
                      <th className="px-4 py-3 font-semibold">Română</th>
                      <th className="px-4 py-3 font-semibold">Familie</th>
                      <th className="px-4 py-3 font-semibold">Pronunție</th>
                      <th className="px-4 py-3 font-semibold text-right">Audio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {searchResults.map(({ word, category }) => (
                      <tr key={word.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-2.5">
                          <VocabIllustration
                            iconKey={word.iconKey}
                            colorHex={word.colorHex}
                            size="sm"
                            label={word.ro}
                            flagCode={word.flagCode}
                            isAttraction={word.isAttraction}
                            badgeText={word.badgeText}
                          />
                        </td>
                        <td className="px-4 py-3 min-w-[160px]">
                          <div className="font-bold text-slate-900 whitespace-nowrap">
                            {word.article && (
                              <span className="text-slate-400 font-normal mr-1">{word.article}</span>
                            )}
                            {word.es}
                          </div>
                          {(word.nationality || word.language) && (
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              {word.nationality}
                              {word.nationality && word.language ? " · " : ""}
                              {word.language && <span className="text-blue-700">{word.language}</span>}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-blue-700 font-semibold whitespace-nowrap">
                          {word.ro}
                        </td>
                        <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                          {category.titleRo}
                        </td>
                        <td className="px-4 py-3 text-xs font-medium text-slate-500 whitespace-nowrap">
                          /{word.pronunciation}/
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => speakWord(word)}
                            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-blue-50 text-blue-600 border border-slate-200 inline-flex items-center justify-center"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Category Showcase Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {VOCAB_CATEGORIES.map((cat) => {
            const theme = ACCENT_MAP[cat.accent];
            const learnedCount = cat.words.filter((w) => learnedIds.includes(w.id)).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategoryId(cat.id);
                  setSearchQuery("");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`group bg-white border border-slate-200/85 ${theme.hover} rounded-3xl overflow-hidden text-left transition-all hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] flex flex-col`}
              >
                {/* Visual Top Slot: Generated photo for core 6, curated illustrated strip for the rest */}
                {cat.bannerImage ? (
                  <div className="h-40 w-full overflow-hidden bg-slate-100">
                    <img
                      src={cat.bannerImage}
                      alt={`${cat.titleRo} (${cat.titleEs})`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className={`h-32 w-full ${theme.bg} px-5 flex items-center justify-center gap-3 border-b border-slate-100`}>
                    {cat.words.slice(0, 4).map((sample) => (
                      <VocabIllustration
                        key={sample.id}
                        iconKey={sample.iconKey}
                        colorHex={sample.colorHex}
                        size="sm"
                        label={sample.ro}
                      />
                    ))}
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-bold ${theme.text}`}>{cat.titleEs}</span>
                      <span className="text-slate-400 tabular-nums">
                        {cat.words.length} cuvinte
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors font-display">
                      {cat.titleRo}
                    </h2>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 tabular-nums">
                      {learnedCount} / {cat.words.length} învățate
                    </span>
                    <span className={`inline-flex items-center gap-1 font-semibold ${theme.text} group-hover:translate-x-0.5 transition-transform`}>
                      <span>Deschide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
