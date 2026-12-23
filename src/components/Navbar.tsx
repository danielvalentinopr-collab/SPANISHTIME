import React from "react";
import {
  BookOpen,
  LayoutGrid,
  MessageSquare,
  Compass,
  Languages,
  Flame,
} from "lucide-react";
import { UserAccountProfile, UserProgress } from "../types";
import { Logo } from "./Logo";
import { UserAvatar } from "./UserAvatar";
import { computeEffectiveStreak, isStreakCompletedToday } from "../utils/streak";

export type NavTab = "learn" | "vocabulary" | "practice" | "verbs" | "translate";

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  progress: UserProgress;
  profile: UserAccountProfile;
  onOpenAnalytics: () => void;
  onOpenAccount: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  progress,
  profile,
  onOpenAnalytics,
  onOpenAccount,
}) => {
  const navItems = [
    { id: "learn" as NavTab, label: "Învață", icon: BookOpen },
    { id: "vocabulary" as NavTab, label: "Vocabular", icon: LayoutGrid },
    { id: "practice" as NavTab, label: "Practică", icon: MessageSquare },
    { id: "verbs" as NavTab, label: "Verbe", icon: Compass },
    { id: "translate" as NavTab, label: "Traducere", icon: Languages },
  ];

  const effectiveStreak = computeEffectiveStreak(
    progress.streakDays,
    progress.lastStreakDate
  );
  const doneToday = isStreakCompletedToday(progress.lastStreakDate);

  return (
    <>
      {/* Minimalist 3-Zone Top Header */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Minimalist Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab("learn")}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl whitespace-nowrap shrink-0"
            aria-label="SPANISH TIME acasă"
          >
            <Logo />
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-7"
            aria-label="Navigare principală"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-2 text-sm transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg ${
                    isActive
                      ? "font-semibold text-blue-600"
                      : "font-medium text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[-13px] left-0 right-0 h-[2px] rounded-full bg-blue-600"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Level/Streak Progress + Account Avatar next to Level */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAnalytics}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200/90 hover:border-blue-200 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 tabular-nums"
              title="Nivel, serie zilnică și progres"
            >
              <span className="inline-flex items-center gap-1">
                <Flame
                  className={`w-3.5 h-3.5 shrink-0 ${
                    doneToday ? "text-amber-500" : "text-slate-400"
                  }`}
                />
                <span>{effectiveStreak}</span>
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>{progress.level}</span>
              <span className="hidden lg:inline text-slate-300" aria-hidden="true">·</span>
              <span className="hidden lg:inline text-slate-500 font-medium">
                {progress.xp} XP
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 hover:opacity-90 transition-opacity shrink-0"
              title={`Cont: ${profile.displayName}`}
              aria-label="Deschide meniul contului"
            >
              <UserAvatar
                profile={profile}
                sizeClass="w-8 h-8 sm:w-9 sm:h-9"
                textSizeClass="text-xs font-bold"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Minimalist Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigare mobil"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-1 py-1.5 flex items-center justify-around"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex flex-col items-center justify-center min-w-[56px] py-1.5 px-2 rounded-2xl transition-colors whitespace-nowrap ${
                isActive
                  ? "text-blue-600 bg-blue-50/80 font-semibold"
                  : "text-slate-500 hover:text-slate-800 font-medium"
              }`}
            >
              <Icon className={`w-[19px] h-[19px] ${isActive ? "text-blue-600" : "text-slate-400"}`} />
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
