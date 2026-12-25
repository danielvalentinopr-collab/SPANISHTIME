import { UserProgress } from "../types";

export type StreakActionType =
  | "lesson_read"
  | "lesson_quiz"
  | "flashcards"
  | "translate"
  | "verb"
  | "practice";

export const MISSED_DAY_XP_PENALTY = 50;

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateKey(date: Date = new Date()): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
  return getLocalDateKey(d);
}

function parseDateKeyToUtcDays(key: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMs = Date.UTC(year, month - 1, day);
  if (!Number.isFinite(utcMs)) return null;
  return Math.floor(utcMs / 86400000);
}

export function getMissedDaysCount(
  lastStreakDate?: string,
  now: Date = new Date()
): number {
  if (!lastStreakDate) return 0;
  const lastDay = parseDateKeyToUtcDays(lastStreakDate);
  const todayDay = parseDateKeyToUtcDays(getLocalDateKey(now));
  if (lastDay === null || todayDay === null) return 0;
  // diff === 0 means active today, diff === 1 means active yesterday (streak alive).
  // diff >= 2 means at least 1 full calendar day passed with zero actions.
  const diff = todayDay - lastDay;
  return diff >= 2 ? diff - 1 : 0;
}

/**
 * Returns the true active daily streak for display.
 * A streak stays alive only if the user completed a real action today or yesterday.
 */
export function computeEffectiveStreak(
  streakDays: number,
  lastStreakDate?: string,
  now: Date = new Date()
): number {
  if (!lastStreakDate || streakDays <= 0) return 0;
  const today = getLocalDateKey(now);
  const yesterday = getYesterdayDateKey(now);
  if (lastStreakDate === today || lastStreakDate === yesterday) {
    return streakDays;
  }
  return 0;
}

export function isStreakCompletedToday(
  lastStreakDate?: string,
  now: Date = new Date()
): boolean {
  if (!lastStreakDate) return false;
  return lastStreakDate === getLocalDateKey(now);
}

export interface MissedDayPenaltyResult {
  nextProgress: UserProgress;
  didApply: boolean;
  missedDays: number;
  xpLost: number;
  streakWasReset: boolean;
}

/**
 * Checks whether 1+ full calendar days have elapsed with no learning action.
 * Resets streakDays to 0 and deducts MISSED_DAY_XP_PENALTY per missed day (floored at 0 XP).
 * Advances lastStreakDate to yesterday so the penalty runs strictly ONCE per missed day
 * (and leaves level, lessons, words, accuracy, messages, calls, verbs, favorites & skills untouched).
 */
export function applyMissedDayPenalty(
  prev: UserProgress,
  now: Date = new Date()
): MissedDayPenaltyResult {
  const missedDays = getMissedDaysCount(prev.lastStreakDate, now);
  if (missedDays <= 0) {
    return {
      nextProgress: prev,
      didApply: false,
      missedDays: 0,
      xpLost: 0,
      streakWasReset: false,
    };
  }

  const yesterday = getYesterdayDateKey(now);
  const rawPenalty = missedDays * MISSED_DAY_XP_PENALTY;
  const prevXp = Math.max(0, prev.xp || 0);
  const nextXp = Math.max(0, prevXp - rawPenalty);
  const xpLost = prevXp - nextXp;
  const streakWasReset = (prev.streakDays || 0) > 0;

  return {
    didApply: true,
    missedDays,
    xpLost,
    streakWasReset,
    nextProgress: {
      ...prev,
      streakDays: 0,
      xp: nextXp,
      lastStreakDate: yesterday,
    },
  };
}

export interface StreakUpdateResult {
  nextProgress: UserProgress;
  streakIncreasedToday: boolean;
  newStreak: number;
}

/**
 * Updates daily streak strictly when the user performs a real learning action
 * (reading a lesson, completing a quiz, practicing flashcards, translating, conjugating, or chatting).
 */
export function applyDailyActivity(
  prev: UserProgress,
  now: Date = new Date()
): StreakUpdateResult {
  const today = getLocalDateKey(now);
  const yesterday = getYesterdayDateKey(now);

  let newStreak = prev.streakDays || 0;
  let streakIncreasedToday = false;

  if (prev.lastStreakDate === today) {
    newStreak = Math.max(1, prev.streakDays || 1);
  } else if (prev.lastStreakDate === yesterday) {
    newStreak = (prev.streakDays || 0) + 1;
    streakIncreasedToday = true;
  } else {
    newStreak = 1;
    streakIncreasedToday = true;
  }

  const longestStreak = Math.max(prev.longestStreak || 0, newStreak);
  const todayActionsCount =
    prev.todayActionDate === today ? (prev.todayActionsCount || 0) + 1 : 1;

  return {
    streakIncreasedToday,
    newStreak,
    nextProgress: {
      ...prev,
      streakDays: newStreak,
      longestStreak,
      lastStreakDate: today,
      lastActiveDate: now.toISOString(),
      todayActionDate: today,
      todayActionsCount,
    },
  };
}

export function createEmptyProgress(): UserProgress {
  return {
    level: "A1",
    xp: 0,
    streakDays: 0,
    longestStreak: 0,
    lastStreakDate: "",
    lastActiveDate: "",
    todayActionDate: "",
    todayActionsCount: 0,
    completedLessonIds: [],
    messagesCount: 0,
    voiceCallsCount: 0,
    verbsPracticedCount: 0,
    wordsLearnedCount: 0,
    accuracyRate: 0,
    favoriteVerbIds: [],
    skillBreakdown: {
      grammar: 0,
      vocabulary: 0,
      pronunciation: 0,
      peninsularIdioms: 0,
    },
  };
}
