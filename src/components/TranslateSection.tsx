import React, { useState } from "react";
import {
  Languages,
  Volume2,
  Copy,
  Check,
  ArrowLeftRight,
  Clock,
  Edit3,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { TranslationBreakdown, AlignmentPair } from "../types";
import { speakCastellano, playChime } from "../utils/speech";
import { apiUrl } from "../utils/api";

interface TranslateSectionProps {
  onTranslateSuccess?: () => void;
}

export const TranslateSection: React.FC<TranslateSectionProps> = ({
  onTranslateSuccess,
}) => {
  const [direction, setDirection] = useState<"es_to_ro" | "ro_to_es">("ro_to_es");
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [breakdown, setBreakdown] = useState<TranslationBreakdown | null>(null);
  const [activeTokenId, setActiveTokenId] = useState<number | null>(null);
  const [hoveredTokenId, setHoveredTokenId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [isEditingSource, setIsEditingSource] = useState(true);

  const handleSwapDirection = () => {
    playChime("pop");
    const newDir = direction === "es_to_ro" ? "ro_to_es" : "es_to_ro";
    setDirection(newDir);
    setActiveTokenId(null);
    setHoveredTokenId(null);
    setErrorMsg(null);

    if (breakdown?.translatedText) {
      setInputText(breakdown.translatedText);
    }
    setBreakdown(null);
    setIsEditingSource(true);
  };

  const handleClear = () => {
    setInputText("");
    setBreakdown(null);
    setActiveTokenId(null);
    setHoveredTokenId(null);
    setErrorMsg(null);
    setIsEditingSource(true);
  };

  const handleTranslate = async () => {
    const textToRun = inputText.trim();
    if (!textToRun || loading) return;

    setLoading(true);
    setErrorMsg(null);
    setActiveTokenId(null);
    setHoveredTokenId(null);

    const sourceLang = direction === "es_to_ro" ? "es" : "ro";
    const targetLang = direction === "es_to_ro" ? "ro" : "es";

    const executeRequest = async (): Promise<{ ok: boolean; status: number; data: any }> => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 55000);
      try {
        const response = await fetch(apiUrl("/api/translate/breakdown"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: textToRun,
            sourceLang,
            targetLang,
          }),
          signal: ctrl.signal,
        });
        const raw = await response.text();
        let data: any = null;
        try {
          data = raw ? JSON.parse(raw) : null;
        } catch {
          data = null;
        }
        return { ok: response.ok, status: response.status, data };
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      let attempt = await executeRequest();

      // Automatic single retry on transient server hiccups (502/503/504 or malformed empty body)
      if (
        (!attempt.ok && [502, 503, 504].includes(attempt.status)) ||
        (attempt.ok && !attempt.data?.translatedText)
      ) {
        await new Promise((r) => setTimeout(r, 650));
        attempt = await executeRequest();
      }

      if (!attempt.ok || !attempt.data?.translatedText || attempt.data?.error) {
        setErrorMsg(
          attempt.data?.error ||
            "Nu am putut realiza traducerea acum. Te rugăm să încerci din nou."
        );
        playChime("error");
        return;
      }

      setBreakdown(attempt.data as TranslationBreakdown);
      setIsEditingSource(false);
      playChime("pop");
      onTranslateSuccess?.();
    } catch (error) {
      console.error("Error translating breakdown:", error);
      setErrorMsg("Eroare de conexiune sau timp expirat. Reîncearcă în câteva secunde.");
      playChime("error");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightedTokenId = hoveredTokenId ?? activeTokenId;

  const activeToken: AlignmentPair | undefined = breakdown?.alignmentPairs?.find(
    (p) => p.id === activeTokenId
  );

  const targetSortedPairs: AlignmentPair[] = breakdown?.alignmentPairs
    ? [...breakdown.alignmentPairs].sort((a, b) => (a.targetOrder ?? a.id) - (b.targetOrder ?? b.id))
    : [];

  const spanishText = breakdown
    ? breakdown.sourceLanguage === "es"
      ? breakdown.sourceText
      : breakdown.sourceLanguage === "ro"
      ? breakdown.translatedText
      : direction === "es_to_ro"
      ? breakdown.sourceText
      : breakdown.translatedText
    : "";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6 animate-fadeIn">
      {/* Header & Language Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Traducere și analiză
          </h1>
          <p className="text-sm text-slate-500">
            Traducere fidelă în spaniola standard din Spania (Castellano), cu explicație pe cuvinte și timpuri verbale.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200/90 p-1 rounded-full self-start sm:self-auto shadow-2xs">
          <span className="px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap">
            {direction === "es_to_ro" ? "Spaniolă" : "Română"}
          </span>

          <button
            type="button"
            onClick={handleSwapDirection}
            className="p-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
            title="Inversează direcția"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>

          <span className="px-3 py-1.5 text-xs font-semibold text-blue-600 whitespace-nowrap">
            {direction === "es_to_ro" ? "Română" : "Spaniolă"}
          </span>
        </div>
      </div>

      {/* Two-Column Translator — strict horizontal symmetry on iPad / PC */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* Source */}
        <div className="bg-white border border-slate-200/85 rounded-3xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col h-full">
          <div className="flex items-center justify-between h-10 pb-3 border-b border-slate-100 shrink-0">
            <span className="text-xs font-semibold text-slate-500">
              {direction === "es_to_ro" ? "Spaniolă" : "Română"}
            </span>

            <div className="flex items-center gap-2">
              {breakdown && !isEditingSource && (
                <button
                  type="button"
                  onClick={() => setIsEditingSource(true)}
                  className="inline-flex items-center gap-1 h-7 px-2 rounded-full text-xs font-medium text-blue-600 hover:bg-blue-50 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Editează</span>
                </button>
              )}
              {(inputText || breakdown) && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 h-7 px-2 rounded-full text-xs font-medium text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  title="Șterge textul"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Șterge</span>
                </button>
              )}
            </div>
          </div>

          <div className="pt-4 flex-1 flex flex-col">
            {breakdown && !isEditingSource ? (
              <div className="flex-1 flex flex-col gap-4">
                <p className="text-base sm:text-[17px] font-medium text-slate-900 leading-relaxed flex-1">
                  {breakdown.sourceText}
                </p>
                {breakdown.alignmentPairs?.length > 0 && (
                  <div className="mt-auto pt-3 border-t border-slate-100 flex flex-wrap items-start content-start gap-1.5">
                    {breakdown.alignmentPairs.map((pair) => {
                      const isHighlighted = highlightedTokenId === pair.id;
                      const isDimmed = highlightedTokenId !== null && !isHighlighted;
                      return (
                        <button
                          key={`src-${pair.id}`}
                          type="button"
                          onClick={() => setActiveTokenId((prev) => (prev === pair.id ? null : pair.id))}
                          onMouseEnter={() => setHoveredTokenId(pair.id)}
                          onMouseLeave={() => setHoveredTokenId(null)}
                          style={{
                            backgroundColor: isHighlighted ? pair.color : `${pair.color}16`,
                            borderColor: isHighlighted ? pair.color : `${pair.color}48`,
                            color: isHighlighted ? "#FFFFFF" : "#0F172A",
                            boxShadow: isHighlighted ? `0 0 0 2px ${pair.color}38` : undefined,
                          }}
                          className={`px-2.5 py-1 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-150 ${
                            isDimmed ? "opacity-45" : "opacity-100 hover:scale-[1.02]"
                          }`}
                        >
                          {pair.sourceToken}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    e.preventDefault();
                    handleTranslate();
                  }
                }}
                placeholder={
                  direction === "es_to_ro"
                    ? "Scrie sau lipește un text în spaniolă..."
                    : "Scrie sau lipește un text în română..."
                }
                rows={5}
                className="w-full min-h-[140px] flex-1 bg-transparent text-base sm:text-[17px] text-slate-900 placeholder:text-slate-400 focus:outline-none resize-none leading-relaxed"
              />
            )}
          </div>

          <div className="pt-4 mt-2 flex items-center justify-between gap-3 min-h-[56px] shrink-0">
            <button
              type="button"
              onClick={handleTranslate}
              disabled={loading || !inputText.trim()}
              className="btn-primary px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Languages className="w-4 h-4" />
              )}
              <span>{loading ? "Se traduce..." : "Traduce"}</span>
            </button>
            <span className="text-[11px] text-slate-400 hidden sm:inline">
              Ctrl + Enter
            </span>
          </div>
        </div>

        {/* Target */}
        <div className="bg-white border border-slate-200/85 rounded-3xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] flex flex-col h-full">
          <div className="flex items-center justify-between h-10 pb-3 border-b border-slate-100 shrink-0">
            <span className="text-xs font-semibold text-blue-600">
              {direction === "es_to_ro" ? "Română" : "Spaniolă (Castellano)"}
            </span>

            {breakdown && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => speakCastellano(spanishText)}
                  className="w-7 h-7 rounded-full hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors flex items-center justify-center"
                  title="Ascultă pronunția în spaniolă"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(breakdown.translatedText)}
                  className="w-7 h-7 rounded-full hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors flex items-center justify-center"
                  title="Copiază traducerea"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="pt-4 flex-1 flex flex-col">
            {errorMsg ? (
              <div className="min-h-[140px] flex-1 flex flex-col items-start justify-center gap-3 text-rose-700 bg-rose-50/70 border border-rose-200 rounded-2xl p-4 text-sm">
                <div className="flex items-center gap-2 font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Traducerea nu a reușit</span>
                </div>
                <p className="text-xs text-rose-600 leading-relaxed">{errorMsg}</p>
                <button
                  type="button"
                  onClick={handleTranslate}
                  disabled={loading || !inputText.trim()}
                  className="px-4 py-1.5 rounded-full bg-white border border-rose-200 hover:bg-rose-50 text-xs font-semibold text-rose-700 transition-colors"
                >
                  Reîncearcă
                </button>
              </div>
            ) : loading ? (
              <div className="min-h-[140px] flex-1 flex items-center gap-2 text-sm text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span>Se verifică gramatica și traducerile...</span>
              </div>
            ) : breakdown ? (
              <div className="flex-1 flex flex-col gap-4">
                {/* Full crystal-clear translated text — aligned with source text */}
                <p className="text-base sm:text-[17px] font-semibold text-slate-900 leading-relaxed flex-1">
                  {breakdown.translatedText}
                </p>

                {/* Interactive aligned words — sorted in natural target sentence order */}
                {targetSortedPairs.length > 0 && (
                  <div className="mt-auto pt-3 border-t border-slate-100 flex flex-wrap items-start content-start gap-1.5">
                    {targetSortedPairs.map((pair) => {
                      const isHighlighted = highlightedTokenId === pair.id;
                      const isDimmed = highlightedTokenId !== null && !isHighlighted;
                      return (
                        <button
                          key={`tgt-${pair.id}`}
                          type="button"
                          onClick={() => setActiveTokenId((prev) => (prev === pair.id ? null : pair.id))}
                          onMouseEnter={() => setHoveredTokenId(pair.id)}
                          onMouseLeave={() => setHoveredTokenId(null)}
                          style={{
                            backgroundColor: isHighlighted ? pair.color : `${pair.color}16`,
                            borderColor: isHighlighted ? pair.color : `${pair.color}48`,
                            color: isHighlighted ? "#FFFFFF" : "#0F172A",
                            boxShadow: isHighlighted ? `0 0 0 2px ${pair.color}38` : undefined,
                          }}
                          className={`px-2.5 py-1 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-150 ${
                            isDimmed ? "opacity-45" : "opacity-100 hover:scale-[1.02]"
                          }`}
                        >
                          {pair.targetToken}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="min-h-[140px] flex-1 text-base sm:text-[17px] text-slate-400 leading-relaxed">
                Traducerea corectă și analiza pe cuvinte vor apărea aici.
              </div>
            )}
          </div>

          <div className="pt-4 mt-2 flex items-center justify-end min-h-[56px] shrink-0">
            {breakdown?.alignmentPairs?.length ? (
              <span className="text-[11px] text-slate-400">
                Apasă pe un cuvânt pentru explicație
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Selected Word Explanation */}
      {activeToken && (
        <div className="bg-blue-50/70 border border-blue-200/80 rounded-3xl p-5 space-y-2 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-blue-100">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: activeToken.color }}
              />
              <span className="text-base font-bold text-slate-900">
                {activeToken.sourceToken}
                <span className="text-slate-400 mx-1.5 font-normal">→</span>
                {activeToken.targetToken}
              </span>
              <button
                type="button"
                onClick={() =>
                  speakCastellano(
                    breakdown?.sourceLanguage === "es"
                      ? activeToken.sourceToken
                      : activeToken.targetToken
                  )
                }
                className="p-1.5 rounded-full bg-white hover:bg-blue-100 text-blue-600 transition-colors"
                title="Ascultă"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-xs text-slate-600">
              <span className="font-semibold text-blue-700">{activeToken.role}</span>
              {activeToken.lemma && (
                <span>
                  {" "}
                  · Bază: <strong className="text-slate-800">{activeToken.lemma}</strong>
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            {activeToken.explanation}
          </p>

          {activeToken.contextNote && (
            <p className="text-xs sm:text-sm text-blue-900 bg-white/80 border border-blue-200/70 rounded-xl px-3.5 py-2 leading-relaxed">
              <span className="font-semibold text-blue-700">Sens în context: </span>
              {activeToken.contextNote}
            </p>
          )}
        </div>
      )}

      {/* Tense Breakdown */}
      {breakdown && (
        <div className="bg-white border border-slate-200/85 rounded-3xl p-5 sm:p-7 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] animate-fadeIn">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <Clock className="w-4 h-4 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900 font-display">
              Timpuri verbale detectate
            </h3>
          </div>

          {breakdown.tenseDetails && breakdown.tenseDetails.length > 0 ? (
            <div className="space-y-3">
              {breakdown.tenseDetails.map((detail, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-bold text-blue-700">{detail.tenseName}</span>
                    {detail.verbForm && (
                      <span className="text-slate-500">
                        · „<strong className="text-slate-900">{detail.verbForm}</strong>”
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {detail.explanation}
                  </p>

                  {detail.timeMarkers && detail.timeMarkers.length > 0 && (
                    <div className="text-xs text-slate-500 pt-1">
                      Indicatori: {detail.timeMarkers.join(" · ")}
                    </div>
                  )}

                  {detail.whyInSpain && (
                    <div className="text-xs sm:text-sm text-blue-800 bg-blue-50/70 px-3.5 py-2.5 rounded-xl">
                      {detail.whyInSpain}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Nu a fost detectat un verb conjugat principal.
            </p>
          )}

          {breakdown.castellanoAdvice && (
            <div className="pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
              <span className="font-semibold text-blue-700">Notă de limbă: </span>
              {breakdown.castellanoAdvice}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
