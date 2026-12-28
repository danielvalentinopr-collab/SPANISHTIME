import React, { useMemo, useRef, useState } from "react";
import {
  Search,
  BookOpen,
  Volume2,
  CheckCircle,
  Flame,
  Target,
  Info,
  X,
  RotateCcw,
} from "lucide-react";
import { VerbEntry, UserProgress } from "../types";
import { VERBS_DATA } from "../data/verbsData";
import {
  ALL_SPANISH_TENSES,
  VerbMoodGroup,
  VerbTenseGuideEntry,
} from "../data/verbTensesGuide";
import { speakCastellano, playChime } from "../utils/speech";
import { apiUrl } from "../utils/api";
import {
  splitGerund,
  splitInfinitiveParts,
  splitParticipleParts,
  splitVerbEndingParts,
  VerbEndingPart,
} from "../utils/verbEndings";

interface VerbsSectionProps {
  progress: UserProgress;
  onPracticeVerb: (xpEarned: number) => void;
}

type GroupFilter = "ALL" | "-ar" | "-er" | "-ir";

const normalizeText = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const EndingText: React.FC<{ parts: VerbEndingPart[]; className?: string }> = ({
  parts,
  className = "",
}) => (
  <span className={className}>
    {parts.map((part, idx) =>
      part.isSeparator ? (
        <span key={idx} className="text-slate-400 font-normal">
          {part.text}
        </span>
      ) : part.isIrregular ? (
        <span key={idx} className="text-rose-600 font-bold">
          {part.text}
        </span>
      ) : part.isReflexive ? (
        <span key={idx} className="text-emerald-600 font-bold">
          {part.text}
        </span>
      ) : part.isEnding ? (
        <span key={idx} className="text-blue-600 font-bold">
          {part.text}
        </span>
      ) : (
        <span key={idx} className="text-slate-900">
          {part.text}
        </span>
      )
    )}
  </span>
);

const MOOD_META: Record<
  VerbMoodGroup,
  {
    title: string;
    subtitle: string;
    dot: string;
    formulaBg: string;
    formulaBorder: string;
    formulaLabel: string;
    tokenBorder: string;
    badge: string;
  }
> = {
  indicativo: {
    title: "Indicativ",
    subtitle: "Fapte reale, prezent, trecut, viitor și condițional",
    dot: "bg-blue-600",
    formulaBg: "bg-gradient-to-r from-blue-50/90 to-sky-50/60",
    formulaBorder: "border-blue-200/80",
    formulaLabel: "text-blue-700",
    tokenBorder: "border-blue-200/90 text-blue-950",
    badge: "bg-blue-50 text-blue-700 border border-blue-100",
  },
  subjuntivo: {
    title: "Subjonctiv",
    subtitle: "Dorințe, îndoieli, emoții și situații ipotetice",
    dot: "bg-indigo-600",
    formulaBg: "bg-gradient-to-r from-indigo-50/90 to-blue-50/50",
    formulaBorder: "border-indigo-200/80",
    formulaLabel: "text-indigo-700",
    tokenBorder: "border-indigo-200/90 text-indigo-950",
    badge: "bg-indigo-50 text-indigo-700 border border-indigo-100",
  },
  imperativo: {
    title: "Imperativ",
    subtitle: "Indicații directe, sfaturi și rugăminți",
    dot: "bg-amber-500",
    formulaBg: "bg-gradient-to-r from-amber-50/90 to-orange-50/40",
    formulaBorder: "border-amber-200/90",
    formulaLabel: "text-amber-800",
    tokenBorder: "border-amber-200/90 text-amber-950",
    badge: "bg-amber-50 text-amber-800 border border-amber-200/70",
  },
  formas: {
    title: "Forme nepersonale",
    subtitle: "Infinitiv, gerunziu și participiu",
    dot: "bg-emerald-600",
    formulaBg: "bg-gradient-to-r from-emerald-50/90 to-teal-50/50",
    formulaBorder: "border-emerald-200/80",
    formulaLabel: "text-emerald-700",
    tokenBorder: "border-emerald-200/90 text-emerald-950",
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  },
};

export const VerbsSection: React.FC<VerbsSectionProps> = ({
  onPracticeVerb,
}) => {
  const [subTab, setSubTab] = useState<"browser" | "guide" | "trainer">("browser");
  const [searchQuery, setSearchQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("ALL");
  const [irregularOnly, setIrregularOnly] = useState(false);

  const [selectedVerb, setSelectedVerb] = useState<VerbEntry>(VERBS_DATA[0]);
  const [aiLoading, setAiLoading] = useState(false);
  const [customVerbsList, setCustomVerbsList] = useState<VerbEntry[]>([]);
  const [activeTenseTab, setActiveTenseTab] = useState<string>("presente");
  const [guideMoodFilter, setGuideMoodFilter] = useState<"ALL" | VerbMoodGroup>("ALL");

  const [trainerVerb, setTrainerVerb] = useState<VerbEntry>(VERBS_DATA[0]);
  const [trainerTenseKey, setTrainerTenseKey] = useState<string>("presente");
  const [trainerPerson, setTrainerPerson] = useState<
    "yo" | "tú" | "él" | "nosotros" | "vosotros" | "ellos"
  >("vosotros");
  const [trainerInput, setTrainerInput] = useState("");
  const [trainerResult, setTrainerResult] = useState<"correct" | "wrong" | null>(null);
  const [trainerStreak, setTrainerStreak] = useState(0);

  const detailCardRef = useRef<HTMLDivElement | null>(null);

  const allVerbs = useMemo(
    () => [...customVerbsList, ...VERBS_DATA],
    [customVerbsList]
  );

  const normalizedQuery = normalizeText(searchQuery);

  const filteredVerbs = useMemo(() => {
    return allVerbs.filter((v) => {
      const matchesQ =
        !normalizedQuery ||
        normalizeText(v.infinitive).includes(normalizedQuery) ||
        normalizeText(v.translation).includes(normalizedQuery);
      const matchesGroup = groupFilter === "ALL" || v.group === groupFilter;
      const matchesIrreg = !irregularOnly || v.isIrregular;
      return matchesQ && matchesGroup && matchesIrreg;
    });
  }, [allVerbs, normalizedQuery, groupFilter, irregularOnly]);

  const handleSelectVerb = (verb: VerbEntry) => {
    setSelectedVerb(verb);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        detailCardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  };

  const applyFilter = (nextGroup: GroupFilter, nextIrreg: boolean) => {
    setGroupFilter(nextGroup);
    setIrregularOnly(nextIrreg);
    const nextList = allVerbs.filter((v) => {
      const matchesQ =
        !normalizedQuery ||
        normalizeText(v.infinitive).includes(normalizedQuery) ||
        normalizeText(v.translation).includes(normalizedQuery);
      const matchesGroup = nextGroup === "ALL" || v.group === nextGroup;
      const matchesIrreg = !nextIrreg || v.isIrregular;
      return matchesQ && matchesGroup && matchesIrreg;
    });
    if (
      nextList.length > 0 &&
      !nextList.some((v) => v.infinitive === selectedVerb.infinitive)
    ) {
      setSelectedVerb(nextList[0]);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setGroupFilter("ALL");
    setIrregularOnly(false);
  };

  const handleLookupCustomVerb = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const existing = allVerbs.find(
      (v) => normalizeText(v.infinitive) === normalizeText(query) ||
        normalizeText(v.translation) === normalizeText(query)
    );
    if (existing) {
      handleSelectVerb(existing);
      return;
    }

    setAiLoading(true);
    try {
      const res = await fetch(apiUrl("/api/verbs/conjugate"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ verb: query, query }),
      });
      const data: VerbEntry = await res.json();
      if (data && data.infinitive) {
        setCustomVerbsList((prev) => [data, ...prev]);
        setGroupFilter("ALL");
        setIrregularOnly(false);
        handleSelectVerb(data);
        playChime("success");
      }
    } catch (err) {
      console.error(err);
      playChime("error");
    } finally {
      setAiLoading(false);
    }
  };

  const nextTrainerQuestion = () => {
    const randomVerb = allVerbs[Math.floor(Math.random() * allVerbs.length)];
    const tenses = [
      "presente",
      "preteritoIndefinido",
      "preteritoImperfecto",
      "futuroSimple",
      "presenteSubjuntivo",
    ];
    const randomTense = tenses[Math.floor(Math.random() * tenses.length)];
    const persons: ("yo" | "tú" | "él" | "nosotros" | "vosotros" | "ellos")[] = [
      "yo",
      "tú",
      "él",
      "nosotros",
      "vosotros",
      "ellos",
    ];
    const randomPerson = persons[Math.floor(Math.random() * persons.length)];

    setTrainerVerb(randomVerb);
    setTrainerTenseKey(randomTense);
    setTrainerPerson(randomPerson);
    setTrainerInput("");
    setTrainerResult(null);
  };

  const handleCheckTrainer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trainerVerb.tenses[trainerTenseKey]) return;

    const correctForm = (
      trainerVerb.tenses[trainerTenseKey]?.conjugation[trainerPerson] || ""
    )
      .trim()
      .toLowerCase();

    const userAns = trainerInput.trim().toLowerCase();

    if (userAns === correctForm) {
      setTrainerResult("correct");
      setTrainerStreak((prev) => prev + 1);
      playChime("success");
      onPracticeVerb(20);
    } else {
      setTrainerResult("wrong");
      setTrainerStreak(0);
      playChime("error");
    }
  };

  const tenseKeys = [
    { key: "presente", label: "Prezent" },
    { key: "preteritoPerfectoCompuesto", label: "Perfecto" },
    { key: "preteritoIndefinido", label: "Indefinido" },
    { key: "preteritoImperfecto", label: "Imperfecto" },
    { key: "futuroSimple", label: "Viitor" },
    { key: "condicionalSimple", label: "Condițional" },
    { key: "presenteSubjuntivo", label: "Subjonctiv" },
    { key: "imperfectoSubjuntivo", label: "Subj. Imp." },
    { key: "imperativoAfirmativo", label: "Imperativ" },
  ];

  const tenseLabelByKey = useMemo(
    () => Object.fromEntries(tenseKeys.map((t) => [t.key, t.label])),
    []
  );

  const personLabels: Record<string, { label: string; ro: string }> = {
    yo: { label: "yo", ro: "eu" },
    tú: { label: "tú", ro: "tu" },
    él: { label: "él / ella / usted", ro: "el / ea / dvs." },
    nosotros: { label: "nosotros / nosotras", ro: "noi" },
    vosotros: { label: "vosotros / vosotras", ro: "voi · Spania" },
    ellos: { label: "ellos / ellas / ustedes", ro: "ei / ele / dvs." },
  };

  const moodTabs: { id: "ALL" | VerbMoodGroup; label: string }[] = [
    { id: "ALL", label: "Toate" },
    { id: "indicativo", label: "Indicativ" },
    { id: "subjuntivo", label: "Subjonctiv" },
    { id: "imperativo", label: "Imperativ" },
    { id: "formas", label: "Forme nepersonale" },
  ];

  const groupedTenses = useMemo(() => {
    const order: VerbMoodGroup[] = ["indicativo", "subjuntivo", "imperativo", "formas"];
    const activeOrder = guideMoodFilter === "ALL" ? order : [guideMoodFilter];
    return activeOrder
      .map((mood) => ({
        mood,
        items: ALL_SPANISH_TENSES.filter((t) => t.mood === mood),
      }))
      .filter((g) => g.items.length > 0);
  }, [guideMoodFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
      {/* Minimalist Header & Sub-Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-1">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Verbe
          </h1>
          <p className="text-sm text-slate-500">
            {allVerbs.length} verbe cu terminații evidențiate și ghidul timpurilor.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-200/50 p-1 rounded-2xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSubTab("browser")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
              subTab === "browser"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Conjugări</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("guide")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
              subTab === "guide"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Ghid timpuri</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab("trainer");
              nextTrainerQuestion();
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
              subTab === "trainer"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Antrenor</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Conjugation Browser */}
      {subTab === "browser" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Clean Search + Single Filter Row + Natural Scroll List */}
          <div className="order-2 lg:order-1 lg:col-span-4 space-y-3">
            {/* Simplified Search Bar */}
            <form onSubmit={handleLookupCustomVerb} className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Caută în română sau spaniolă..."
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-full text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Șterge căutarea"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            {/* Single Minimalist Filter Row */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              {(["ALL", "-ar", "-er", "-ir"] as const).map((grp) => {
                const isActive = groupFilter === grp;
                return (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => applyFilter(grp, irregularOnly)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {grp === "ALL" ? "Toate" : grp}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => applyFilter(groupFilter, !irregularOnly)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  irregularOnly
                    ? "bg-slate-900 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Neregulate
              </button>
            </div>

            {/* Natural Scrollable Verb List (no scroll trap!) */}
            {filteredVerbs.length > 0 ? (
              <div className="bg-white border border-slate-200/80 rounded-3xl p-2 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-medium text-slate-400">
                  <span className="tabular-nums">{filteredVerbs.length} verbe</span>
                  {(groupFilter !== "ALL" || irregularOnly || searchQuery.trim()) && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Resetează</span>
                    </button>
                  )}
                </div>

                <div className="space-y-1 max-h-[420px] lg:max-h-[620px] overflow-y-auto px-1 pb-1">
                  {filteredVerbs.map((v) => {
                    const isSelected = selectedVerb.infinitive === v.infinitive;
                    return (
                      <button
                        key={v.infinitive}
                        type="button"
                        onClick={() => handleSelectVerb(v)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-2xl transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? "bg-blue-50 text-blue-900"
                            : "hover:bg-slate-50 text-slate-800"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">
                            {v.infinitive}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {v.translation}
                          </div>
                        </div>

                        <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                          {v.group}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-6 text-center space-y-3">
                <p className="text-sm text-slate-500">
                  Niciun verb găsit în listă.
                </p>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                  >
                    Resetează
                  </button>
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => handleLookupCustomVerb()}
                      disabled={aiLoading}
                      className="px-3.5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors disabled:opacity-50"
                    >
                      {aiLoading ? "Se caută și se conjugă..." : `Caută și conjugă „${searchQuery.trim()}”`}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Conjugation Card (Top on mobile, sticky on desktop) */}
          <div
            ref={detailCardRef}
            className="order-1 lg:order-2 lg:col-span-8 lg:sticky lg:top-20 scroll-mt-20 bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)] space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display tracking-tight">
                    <EndingText
                      parts={splitInfinitiveParts(selectedVerb.infinitive)}
                      className="font-bold"
                    />
                  </h2>
                  <button
                    type="button"
                    onClick={() => speakCastellano(selectedVerb.infinitive)}
                    className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                    title="Pronunță verbul"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-sm text-slate-500">
                  {selectedVerb.translation} ·{" "}
                  <span
                    className={
                      selectedVerb.isIrregular
                        ? "text-rose-600 font-medium"
                        : "text-emerald-600 font-medium"
                    }
                  >
                    {selectedVerb.isIrregular ? "Neregulat" : "Regulat"}
                  </span>{" "}
                  · {selectedVerb.group}
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500">
                <div>
                  <span className="block text-slate-400">Gerunziu</span>
                  <EndingText
                    parts={splitGerund(
                      selectedVerb.gerund,
                      selectedVerb.infinitive,
                      selectedVerb.group
                    )}
                    className="font-semibold text-sm"
                  />
                </div>
                <div className="w-px h-7 bg-slate-200" aria-hidden="true" />
                <div>
                  <span className="block text-slate-400">Participiu</span>
                  <EndingText
                    parts={splitParticipleParts(
                      selectedVerb.participle,
                      selectedVerb.infinitive,
                      selectedVerb.group
                    )}
                    className="font-semibold text-sm"
                  />
                </div>
              </div>
            </div>

            {selectedVerb.isIrregular && selectedVerb.irregularityType && (
              <div className="border-l-2 border-rose-400 bg-rose-50/40 rounded-r-2xl px-4 py-3 text-sm text-slate-700">
                {selectedVerb.irregularityType}
              </div>
            )}

            {/* Tense Selector */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {tenseKeys.map((tk) => {
                  const isSelected = activeTenseTab === tk.key;
                  const available = Boolean(selectedVerb.tenses?.[tk.key]);
                  if (!available) return null;
                  return (
                    <button
                      key={tk.key}
                      type="button"
                      onClick={() => setActiveTenseTab(tk.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 hover:bg-slate-200/80 text-slate-600"
                      }`}
                    >
                      {tk.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400">
                Terminațiile regulate sunt marcate cu{" "}
                <span className="font-semibold text-blue-600">albastru</span>, iar formele
                neregulate cu{" "}
                <span className="font-semibold text-rose-600">roșu</span>.
              </p>
            </div>

            {selectedVerb.tenses && selectedVerb.tenses[activeTenseTab] && (
              <div className="space-y-4">
                <div className="bg-slate-50/80 rounded-2xl px-4 py-3 text-sm text-slate-600 leading-relaxed flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <span>{selectedVerb.tenses[activeTenseTab]?.whenToUse}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.entries(personLabels).map(([personKey, info]) => {
                    const conjugatedForm =
                      selectedVerb.tenses[activeTenseTab]?.conjugation[
                        personKey as keyof VerbEntry["tenses"]["presente"]["conjugation"]
                      ] || "—";
                    const canSpeak =
                      conjugatedForm !== "—" && conjugatedForm !== "-";
                    const endingParts = splitVerbEndingParts(
                      conjugatedForm,
                      selectedVerb.group,
                      activeTenseTab,
                      selectedVerb.infinitive,
                      personKey
                    );

                    return (
                      <div
                        key={personKey}
                        className="px-4 py-3.5 rounded-2xl border border-slate-200/80 bg-white flex items-center justify-between"
                      >
                        <div>
                          <div className="text-xs font-semibold text-slate-600">
                            {info.label}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {info.ro}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <EndingText
                            parts={endingParts}
                            className="text-base font-semibold tracking-tight"
                          />

                          {canSpeak && (
                            <button
                              type="button"
                              onClick={() => speakCastellano(conjugatedForm)}
                              className="p-1.5 rounded-full hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors"
                              title="Ascultă pronunția"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedVerb.peninsularIdioms &&
              selectedVerb.peninsularIdioms.length > 0 && (
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                    Expresii uzuale
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedVerb.peninsularIdioms.map((idm, iIdx) => (
                      <div
                        key={iIdx}
                        className="bg-slate-50/70 rounded-2xl px-4 py-3 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {idm.phrase}
                          </div>
                          <div className="text-xs text-slate-500">
                            {idm.meaning}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakCastellano(idm.phrase)}
                          className="p-1.5 rounded-full hover:bg-white text-blue-600 transition-colors shrink-0"
                          title="Ascultă expresia"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      )}

      {/* TAB 2: Redesigned Clean Tense Guide */}
      {subTab === "guide" && (
        <div className="space-y-9">
          {/* Calm Mood Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {moodTabs.map((mt) => {
              const active = guideMoodFilter === mt.id;
              return (
                <button
                  key={mt.id}
                  type="button"
                  onClick={() => setGuideMoodFilter(mt.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {mt.label}
                </button>
              );
            })}
          </div>

          {groupedTenses.map(({ mood, items }) => {
            const meta = MOOD_META[mood];
            return (
              <section key={mood} className="space-y-5">
                {/* Clean Section Header */}
                <div className="flex items-end justify-between gap-4 pb-2.5 border-b border-slate-200/80">
                  <div className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${meta.dot}`} aria-hidden="true" />
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display leading-tight tracking-tight">
                        {meta.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{meta.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                    {items.length} {items.length === 1 ? "timp" : "timpuri"}
                  </span>
                </div>

                {/* Clean 2-Column Tense Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {items.map((guide: VerbTenseGuideEntry) => (
                    <article
                      key={guide.id}
                      className="bg-white border border-slate-200/80 hover:border-blue-200 rounded-3xl p-6 flex flex-col gap-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.06)] transition-all"
                    >
                      {/* Big Bold Blue Tense Name */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <h3 className="text-2xl sm:text-[26px] font-extrabold text-blue-600 font-display tracking-[-0.02em] leading-tight">
                            {guide.name}
                          </h3>
                          <p className="text-sm font-medium text-slate-500">
                            {guide.roEquivalent}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${meta.badge}`}
                        >
                          {guide.level}
                        </span>
                      </div>

                      {/* Explicitly Labeled & Highlighted Formula */}
                      <div
                        className={`${meta.formulaBg} border ${meta.formulaBorder} rounded-2xl p-4 space-y-2.5`}
                      >
                        <div className={`text-[11px] font-bold uppercase tracking-wider ${meta.formulaLabel}`}>
                          Formulă
                        </div>
                        <div className="flex flex-wrap items-start gap-x-2 gap-y-2.5">
                          {guide.formulaParts.map((part, pIdx) => {
                            if (part.text === "+" || part.text === "|") {
                              return (
                                <span
                                  key={pIdx}
                                  className={`text-sm font-extrabold ${meta.formulaLabel} self-center px-0.5 select-none`}
                                >
                                  {part.text}
                                </span>
                              );
                            }
                            return (
                              <div key={pIdx} className="inline-flex flex-col items-start gap-1">
                                <span
                                  className={`bg-white border ${meta.tokenBorder} rounded-xl px-3 py-1.5 text-[13.5px] sm:text-sm font-bold font-display leading-snug shadow-[0_1px_2px_rgba(15,23,42,0.04)]`}
                                >
                                  {part.text}
                                </span>
                                {part.label && (
                                  <span className="text-[11px] font-medium text-slate-500 pl-1 leading-tight">
                                    {part.label}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Essentials Only: Usage + Markers */}
                      <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                        <p className="font-medium text-slate-800">{guide.shortUse}</p>
                        <p className="text-xs sm:text-[13px] text-slate-500">
                          <span className="font-bold text-blue-700">Repere: </span>
                          <span className="italic">{guide.markers}</span>
                        </p>
                      </div>

                      {/* Compact Irregulars */}
                      {guide.irregulars.length > 0 && (
                        <div className="text-xs sm:text-[13px] text-slate-700 bg-slate-50/90 border border-slate-100 rounded-2xl px-4 py-3 leading-relaxed">
                          <span className="font-bold text-slate-900 mr-1.5">
                            Neregulate:
                          </span>
                          {guide.irregulars.map((irr, iIdx) => (
                            <span key={irr.verb}>
                              <span className="font-bold text-slate-900">{irr.verb}</span>{" "}
                              <span className="font-semibold text-blue-600">
                                ({irr.sample})
                              </span>
                              {iIdx < guide.irregulars.length - 1 && (
                                <span className="text-slate-300 mx-1.5">·</span>
                              )}
                            </span>
                          ))}
                        </div>
                      )}

                      {guide.spainNote && (
                        <p className="border-l-2 border-blue-500 pl-3.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          <span className="font-bold text-blue-700">În Spania: </span>
                          {guide.spainNote}
                        </p>
                      )}

                      {/* Clean Examples */}
                      <div className="pt-3.5 border-t border-slate-100 mt-auto space-y-2.5">
                        {guide.examples.map((ex, eIdx) => (
                          <div
                            key={eIdx}
                            className="flex items-center justify-between gap-3 bg-slate-50/60 hover:bg-blue-50/50 rounded-2xl px-3.5 py-2.5 transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 leading-snug">
                                {ex.es}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {ex.ro}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakCastellano(ex.es)}
                              className="w-8 h-8 rounded-full bg-white border border-slate-200/80 hover:border-blue-300 text-blue-600 flex items-center justify-center transition-colors shrink-0"
                              title="Ascultă"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 3: Trainer */}
      {subTab === "trainer" && (
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)] max-w-lg mx-auto space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Antrenament rapid
              </h3>
              <p className="text-xs text-slate-500">
                Scrie forma conjugată corectă.
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 tabular-nums">
              <Flame className="w-4 h-4" />
              <span>{trainerStreak}</span>
            </div>
          </div>

          <div className="bg-slate-50/80 rounded-2xl p-6 text-center space-y-1.5">
            <div className="text-3xl font-bold text-slate-900 font-display">
              {trainerVerb.infinitive}
            </div>
            <div className="text-sm text-slate-500">
              {trainerVerb.translation}
            </div>
            <div className="pt-3 text-xs font-medium text-blue-700">
              {tenseLabelByKey[trainerTenseKey] || trainerTenseKey} ·{" "}
              {trainerPerson} ({personLabels[trainerPerson]?.ro})
            </div>
          </div>

          <form onSubmit={handleCheckTrainer} className="space-y-4">
            <input
              type="text"
              value={trainerInput}
              onChange={(e) => setTrainerInput(e.target.value)}
              placeholder="Scrie forma conjugată..."
              className="w-full text-center text-base font-semibold py-3 px-4 bg-white border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              autoFocus
            />

            {trainerResult === "correct" && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold p-3 rounded-2xl text-center flex items-center justify-center gap-1.5">
                <CheckCircle className="w-4 h-4" />
                <span>Corect (+20 XP)</span>
              </div>
            )}

            {trainerResult === "wrong" && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium p-3 rounded-2xl text-center">
                Forma corectă:{" "}
                <strong className="font-bold">
                  {trainerVerb.tenses[trainerTenseKey]?.conjugation[
                    trainerPerson
                  ]}
                </strong>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={nextTrainerQuestion}
                className="btn-secondary flex-1 py-3 rounded-full text-sm font-medium"
              >
                Următorul
              </button>

              <button
                type="submit"
                className="btn-primary flex-1 py-3 rounded-full text-sm font-semibold"
              >
                Verifică
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
