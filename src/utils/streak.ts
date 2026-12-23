import { UserProgress } from "../types";

export type StreakActionType =
  | "lesson_read"
  | "lesson_quiz"
  | "flashcards"
  | "translate"
  | "verb"
  | "practice";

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
