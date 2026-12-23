import React from "react";
import {
  X,
  Award,
  Flame,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { UserProgress, CEFRLevel } from "../types";

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onChangeLevel: (newLevel: CEFRLevel) => void;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  isOpen,
  onClose,
  progress,
  onChangeLevel,
}) => {
  if (!isOpen) return null;

  const allLevels: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const currentIdx = allLevels.indexOf(progress.level);
  const todayKey = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  })();
  const yesterdayKey = (() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  })();
  const effectiveStreak =
    progress.lastStreakDate && (progress.lastStreakDate === todayKey || progress.lastStreakDate === yesterdayKey)
      ? progress.streakDays
      : 0;
  const activeToday = progress.lastStreakDate === todayKey;

  const skills = [
    { label: "Gramatică și forma vosotros", score: progress.skillBreakdown.grammar },
    { label: "Vocabular peninsular", score: progress.skillBreakdown.vocabulary },
    { label: "Pronunție și fonetică", score: progress.skillBreakdown.pronunciation },
    { label: "Expresii uzuale din Spania", score: progress.skillBreakdown.peninsularIdioms },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/35 backdrop-blur-[2px] animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          aria-label="Închide"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1 pr-8">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display tracking-tight">
            Progresul tău
          </h3>
          <p className="text-sm text-slate-500">
            Nivelul selectat ajustează automat dificultatea conversațiilor cu Oso.
          </p>
        </div>

        {/* CEFR Level Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Nivel CEFR activ</span>
            <span className="font-semibold text-blue-600">Nivel {progress.level}</span>
          </div>

          <div className="grid grid-cols-6 gap-2">
            {allLevels.map((lvl, idx) => {
              const isCurrent = idx === currentIdx;
              const isPassed = idx < currentIdx;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeLevel(lvl)}
                  className={`py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-colors ${
                    isCurrent
                      ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                      : isPassed
                      ? "bg-blue-50/70 border-blue-200/80 text-blue-700 hover:bg-blue-100/70"
                      : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 tabular-nums">
          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Flame className={`w-3.5 h-3.5 ${activeToday ? "text-amber-500" : "text-slate-400"}`} />
              <span>Serie zilnică</span>
            </div>
            <div className="text-xl font-bold text-slate-900">{effectiveStreak}</div>
            <div className="text-[11px] text-slate-500">
              {activeToday ? "Activ azi" : `Record: ${progress.longestStreak || effectiveStreak}`}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-blue-500" />
              <span>Experiență</span>
            </div>
            <div className="text-xl font-bold text-slate-900">{progress.xp} XP</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
              <span>Acuratețe</span>
            </div>
            <div className="text-xl font-bold text-slate-900">{progress.accuracyRate}%</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
              <span>Lecții</span>
            </div>
            <div className="text-xl font-bold text-slate-900">
              {progress.completedLessonIds.length}
            </div>
          </div>
        </div>

        {/* Competency Progress Bars */}
        <div className="space-y-3.5 pt-2 border-t border-slate-100">
          <div className="text-xs font-semibold text-slate-700">Competențe</div>

          <div className="space-y-3 tabular-nums">
            {skills.map((skill, sIdx) => (
              <div key={sIdx} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-600 font-medium">{skill.label}</span>
                  <span className="font-semibold text-slate-900">{skill.score}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${skill.score}%` }}
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary px-5 py-2.5 rounded-full text-sm font-semibold"
          >
            Gata
          </button>
        </div>
      </div>
    </div>
  );
};
