import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { Flame, Loader2 } from "lucide-react";
import { Navbar, NavTab } from "./components/Navbar";
import { LearnSection } from "./components/LearnSection";
import { VocabularySection } from "./components/VocabularySection";
import { PracticeSection } from "./components/PracticeSection";
import { VerbsSection } from "./components/VerbsSection";
import { TranslateSection } from "./components/TranslateSection";
import { AnalyticsModal } from "./components/AnalyticsModal";
import { AccountModal } from "./components/AccountModal";
import { AuthScreen } from "./components/AuthScreen";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { LogoPatternBackground } from "./components/LogoPatternBackground";
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from "./firebase";
import {
  AvatarPreset,
  CEFRLevel,
  UserAccountProfile,
  UserProgress,
} from "./types";
import {
  applyDailyActivity,
  applyMissedDayPenalty,
  createEmptyProgress,
  StreakActionType,
} from "./utils/streak";

function clampInt(val: number, min: number, max: number): number {
  const n = Number.isFinite(val) ? Math.round(val) : min;
  return Math.max(min, Math.min(max, n));
}

function sanitizeLevel(lvl: unknown): CEFRLevel {
  const valid: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
  return typeof lvl === "string" && valid.includes(lvl as CEFRLevel)
    ? (lvl as CEFRLevel)
    : "A1";
}

function sanitizeAvatarPreset(val: unknown): AvatarPreset {
  const valid: AvatarPreset[] = [
    "blue",
    "indigo",
    "emerald",
    "amber",
    "rose",
    "violet",
  ];
  if (typeof val === "string" && valid.includes(val as AvatarPreset)) {
    return val as AvatarPreset;
  }
  return "blue";
}

function sanitizeStringArray(arr: unknown, maxLen: number): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((item): item is string => typeof item === "string" && item.length > 0 && item.length <= 128)
    .slice(0, maxLen);
}

function toFirestoreProgressPayload(progress: UserProgress) {
  return {
    level: sanitizeLevel(progress.level),
    xp: clampInt(progress.xp, 0, 10000000),
    streakDays: clampInt(progress.streakDays, 0, 100000),
    longestStreak: clampInt(progress.longestStreak || 0, 0, 100000),
    lastStreakDate: (progress.lastStreakDate || "").slice(0, 10),
    lastActiveDate: (progress.lastActiveDate || "").slice(0, 40),
    todayActionDate: (progress.todayActionDate || "").slice(0, 10),
    todayActionsCount: clampInt(progress.todayActionsCount || 0, 0, 10000),
    completedLessonIds: sanitizeStringArray(progress.completedLessonIds, 100),
    messagesCount: clampInt(progress.messagesCount, 0, 1000000),
    voiceCallsCount: clampInt(progress.voiceCallsCount, 0, 100000),
    verbsPracticedCount: clampInt(progress.verbsPracticedCount, 0, 1000000),
    wordsLearnedCount: clampInt(progress.wordsLearnedCount, 0, 1000000),
    accuracyRate: clampInt(progress.accuracyRate, 0, 100),
    favoriteVerbIds: sanitizeStringArray(progress.favoriteVerbIds, 300),
    skillBreakdown: {
      grammar: clampInt(progress.skillBreakdown?.grammar || 0, 0, 100),
      vocabulary: clampInt(progress.skillBreakdown?.vocabulary || 0, 0, 100),
      pronunciation: clampInt(progress.skillBreakdown?.pronunciation || 0, 0, 100),
      peninsularIdioms: clampInt(progress.skillBreakdown?.peninsularIdioms || 0, 0, 100),
    },
  };
}

// Manual level selection is always preserved; XP never overrides the user's chosen CEFR level.

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<NavTab>("learn");
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const [profile, setProfile] = useState<UserAccountProfile | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => createEmptyProgress());
  const [streakToast, setStreakToast] = useState<string | null>(null);

  const saveTimerRef = useRef<number | null>(null);
  const latestProgressRef = useRef<UserProgress>(progress);
  const uidRef = useRef<string | null>(null);
  const streakToastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    latestProgressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    uidRef.current = firebaseUser?.uid || null;
  }, [firebaseUser]);

  const showStreakToast = useCallback((message: string) => {
    setStreakToast(message);
    if (streakToastTimerRef.current) {
      window.clearTimeout(streakToastTimerRef.current);
    }
    streakToastTimerRef.current = window.setTimeout(() => {
      setStreakToast(null);
    }, 3800);
  }, []);

  const persistProgress = useCallback(async (uid: string, next: UserProgress) => {
    const path = `users/${uid}`;
    try {
      await updateDoc(doc(db, "users", uid), {
        ...toFirestoreProgressPayload(next),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }, []);

  const checkAndApplyMissedPenalty = useCallback(
    (base: UserProgress, uid: string | null): UserProgress => {
      const penalty = applyMissedDayPenalty(base);
      if (!penalty.didApply) return base;
      if (uid) {
        void persistProgress(uid, penalty.nextProgress).catch((err) => {
          console.warn("Missed-day penalty sync error:", err);
        });
      }
      if (penalty.streakWasReset || penalty.xpLost > 0) {
        const dayWord = penalty.missedDays === 1 ? "zi" : "zile";
        const xpPart = penalty.xpLost > 0 ? ` și -${penalty.xpLost} XP` : "";
        showStreakToast(
          `Ai lipsit ${penalty.missedDays} ${dayWord}: seria s-a resetat${xpPart}`
        );
      }
      return penalty.nextProgress;
    },
    [persistProgress, showStreakToast]
  );

  const schedulePersistProgress = useCallback(
    (_next?: UserProgress) => {
      const uid = uidRef.current;
      if (!uid) return;
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
      saveTimerRef.current = window.setTimeout(() => {
        saveTimerRef.current = null;
        void persistProgress(uid, latestProgressRef.current).catch((err) => {
          console.warn("Progress sync error:", err);
        });
      }, 900);
    },
    [persistProgress]
  );

  // Flush pending progress save on tab hide / unload
  useEffect(() => {
    const flush = () => {
      if (saveTimerRef.current && uidRef.current) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
        void persistProgress(uidRef.current, latestProgressRef.current).catch(() => {});
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === "visible" && uidRef.current) {
        const checked = checkAndApplyMissedPenalty(
          latestProgressRef.current,
          uidRef.current
        );
        if (checked !== latestProgressRef.current) {
          latestProgressRef.current = checked;
          setProgress(checked);
        }
      }
    };
    window.addEventListener("beforeunload", flush);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("beforeunload", flush);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      if (streakToastTimerRef.current) window.clearTimeout(streakToastTimerRef.current);
    };
  }, [persistProgress, checkAndApplyMissedPenalty]);

  // Persistent Auth State Listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthError(null);

      if (!user) {
        if (saveTimerRef.current) {
          window.clearTimeout(saveTimerRef.current);
          saveTimerRef.current = null;
        }
        setProfile(null);
        setProgress(createEmptyProgress());
        setAuthReady(true);
        setProfileLoading(false);
        return;
      }

      setProfileLoading(true);
      const userPath = `users/${user.uid}`;

      try {
        const userRef = doc(db, "users", user.uid);
        const snap = await getDoc(userRef);

        if (!snap.exists()) {
          const empty = createEmptyProgress();
          const defaultName = (user.displayName || user.email?.split("@")[0] || "Elev").slice(0, 80);
          const defaultPreset: AvatarPreset = "blue";

          await setDoc(userRef, {
            uid: user.uid,
            displayName: defaultName,
            email: (user.email || "").slice(0, 254),
            photoURL: "",
            avatarPreset: defaultPreset,
            ...toFirestoreProgressPayload(empty),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          setProfile({
            uid: user.uid,
            displayName: defaultName,
            email: user.email || "",
            photoURL: "",
            avatarPreset: defaultPreset,
          });
          setProgress(empty);
        } else {
          const data = snap.data();
          const loadedPreset = sanitizeAvatarPreset(data.avatarPreset);

          setProfile({
            uid: user.uid,
            displayName:
              typeof data.displayName === "string" && data.displayName.trim()
                ? data.displayName.trim()
                : user.displayName || "Elev",
            email: typeof data.email === "string" ? data.email : user.email || "",
            photoURL: "",
            avatarPreset: loadedPreset,
          });

          const loadedProgress: UserProgress = {
            level: sanitizeLevel(data.level),
            xp: typeof data.xp === "number" ? data.xp : 0,
            streakDays: typeof data.streakDays === "number" ? data.streakDays : 0,
            longestStreak: typeof data.longestStreak === "number" ? data.longestStreak : 0,
            lastStreakDate: typeof data.lastStreakDate === "string" ? data.lastStreakDate : "",
            lastActiveDate: typeof data.lastActiveDate === "string" ? data.lastActiveDate : "",
            todayActionDate: typeof data.todayActionDate === "string" ? data.todayActionDate : "",
            todayActionsCount: typeof data.todayActionsCount === "number" ? data.todayActionsCount : 0,
            completedLessonIds: sanitizeStringArray(data.completedLessonIds, 100),
            messagesCount: typeof data.messagesCount === "number" ? data.messagesCount : 0,
            voiceCallsCount: typeof data.voiceCallsCount === "number" ? data.voiceCallsCount : 0,
            verbsPracticedCount: typeof data.verbsPracticedCount === "number" ? data.verbsPracticedCount : 0,
            wordsLearnedCount: typeof data.wordsLearnedCount === "number" ? data.wordsLearnedCount : 0,
            accuracyRate: typeof data.accuracyRate === "number" ? data.accuracyRate : 0,
            favoriteVerbIds: sanitizeStringArray(data.favoriteVerbIds, 300),
            skillBreakdown: {
              grammar: clampInt(Number(data.skillBreakdown?.grammar || 0), 0, 100),
              vocabulary: clampInt(Number(data.skillBreakdown?.vocabulary || 0), 0, 100),
              pronunciation: clampInt(Number(data.skillBreakdown?.pronunciation || 0), 0, 100),
              peninsularIdioms: clampInt(Number(data.skillBreakdown?.peninsularIdioms || 0), 0, 100),
            },
          };
          const penalized = checkAndApplyMissedPenalty(loadedProgress, user.uid);
          latestProgressRef.current = penalized;
          setProgress(penalized);
        }
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.GET, userPath);
        } catch (wrapped) {
          console.error(wrapped);
          setAuthError("Nu am putut încărca datele contului. Verifică conexiunea și reîncearcă.");
        }
      } finally {
        setProfileLoading(false);
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || "";
      console.warn("Google Sign-In error code:", code);
      if (code === "auth/popup-closed-by-user") {
        setAuthError("Conectarea a fost anulată.");
      } else if (code === "auth/popup-blocked") {
        setAuthError("Permite ferestrele pop-up pentru acest site și încearcă din nou.");
      } else if (code === "auth/network-request-failed") {
        setAuthError("Verifică conexiunea la internet și încearcă din nou.");
      } else if (code === "auth/unauthorized-domain") {
        setAuthError("Acest domeniu nu este autorizat încă în setările de autentificare.");
      } else {
        setAuthError("Conectarea cu Google nu a reușit. Încearcă din nou.");
      }
    }
  };

  const handleSignOut = async () => {
    if (saveTimerRef.current && uidRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
      await persistProgress(uidRef.current, latestProgressRef.current).catch(() => {});
    }
    await signOut(auth);
  };

  const handleSaveProfile = async (updates: {
    displayName: string;
    avatarPreset: Exclude<AvatarPreset, "google" | "custom">;
  }) => {
    if (!firebaseUser || !profile) return;
    const cleanName = updates.displayName.trim().slice(0, 80);
    if (!cleanName) return;

    const uid = firebaseUser.uid;
    const userPath = `users/${uid}`;

    try {
      await updateDoc(doc(db, "users", uid), {
        displayName: cleanName,
        photoURL: "",
        avatarPreset: updates.avatarPreset,
        updatedAt: serverTimestamp(),
      });

      await updateProfile(firebaseUser, { displayName: cleanName }).catch(() => {});

      setProfile((prev) =>
        prev
          ? {
              ...prev,
              displayName: cleanName,
              photoURL: "",
              avatarPreset: updates.avatarPreset,
            }
          : prev
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  };

  // Unified real activity updater (reads lesson, quiz, flashcards, translate, verbs, practice)
  const mutateProgressWithActivity = useCallback(
    (_action: StreakActionType, updater: (prev: UserProgress) => UserProgress) => {
      const penalized = applyMissedDayPenalty(latestProgressRef.current);
      const withActivity = applyDailyActivity(penalized.nextProgress);
      const next = updater(withActivity.nextProgress);
      latestProgressRef.current = next;
      setProgress(next);
      if (penalized.didApply && (penalized.streakWasReset || penalized.xpLost > 0)) {
        const dayWord = penalized.missedDays === 1 ? "zi" : "zile";
        const xpPart = penalized.xpLost > 0 ? ` și -${penalized.xpLost} XP` : "";
        showStreakToast(
          `Ai lipsit ${penalized.missedDays} ${dayWord}: seria s-a resetat${xpPart}`
        );
      } else if (withActivity.streakIncreasedToday) {
        showStreakToast(
          `Serie zilnică activă: ${withActivity.newStreak} ${
            withActivity.newStreak === 1 ? "zi" : "zile"
          }`
        );
      }
      schedulePersistProgress(next);
    },
    [schedulePersistProgress, showStreakToast]
  );

  const handleReadLesson = useCallback(() => {
    mutateProgressWithActivity("lesson_read", (prev) => prev);
  }, [mutateProgressWithActivity]);

  const handleFlashcardPractice = useCallback(() => {
    mutateProgressWithActivity("flashcards", (prev) => prev);
  }, [mutateProgressWithActivity]);

  const handleCompleteLesson = (lessonId: string, xpEarned: number) => {
    mutateProgressWithActivity("lesson_quiz", (prev) => {
      const alreadyDone = prev.completedLessonIds.includes(lessonId);
      const newDone = alreadyDone
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lessonId].slice(0, 100);
      const newXp = prev.xp + xpEarned;
      return {
        ...prev,
        xp: newXp,
        completedLessonIds: newDone,
        skillBreakdown: {
          ...prev.skillBreakdown,
          grammar: Math.min(100, prev.skillBreakdown.grammar + 3),
          vocabulary: Math.min(100, prev.skillBreakdown.vocabulary + 4),
        },
      };
    });
  };

  const handlePracticeVerb = (xpEarned: number) => {
    mutateProgressWithActivity("verb", (prev) => {
      const newXp = prev.xp + xpEarned;
      return {
        ...prev,
        xp: newXp,
        verbsPracticedCount: prev.verbsPracticedCount + 1,
        skillBreakdown: {
          ...prev.skillBreakdown,
          grammar: Math.min(100, prev.skillBreakdown.grammar + 2),
        },
      };
    });
  };

  const handleUpdateStats = (newWords: number, accuracy: number) => {
    mutateProgressWithActivity("practice", (prev) => {
      const newXp = prev.xp + 15;
      const updatedAccuracy =
        prev.messagesCount === 0
          ? Math.round(accuracy)
          : Math.round((prev.accuracyRate + accuracy) / 2);
      return {
        ...prev,
        xp: newXp,
        messagesCount: prev.messagesCount + 1,
        wordsLearnedCount: prev.wordsLearnedCount + newWords,
        accuracyRate: updatedAccuracy,
        skillBreakdown: {
          ...prev.skillBreakdown,
          peninsularIdioms: Math.min(100, prev.skillBreakdown.peninsularIdioms + 2),
          pronunciation: Math.min(100, prev.skillBreakdown.pronunciation + 2),
        },
      };
    });
  };

  const handleLearnWords = (count: number) => {
    mutateProgressWithActivity("flashcards", (prev) => {
      const newXp = prev.xp + Math.min(30, count * 5);
      return {
        ...prev,
        xp: newXp,
        wordsLearnedCount: prev.wordsLearnedCount + count,
        skillBreakdown: {
          ...prev.skillBreakdown,
          vocabulary: Math.min(100, prev.skillBreakdown.vocabulary + 2),
        },
      };
    });
  };

  const handleTranslateSuccess = () => {
    mutateProgressWithActivity("translate", (prev) => ({
      ...prev,
      xp: prev.xp + 5,
    }));
  };

  const handleChangeLevel = (newLevel: CEFRLevel) => {
    const safeLevel = sanitizeLevel(newLevel);
    const next = { ...latestProgressRef.current, level: safeLevel };
    latestProgressRef.current = next;
    setProgress(next);
    if (uidRef.current) {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      void updateDoc(doc(db, "users", uidRef.current), {
        level: safeLevel,
        updatedAt: serverTimestamp(),
      }).catch((error) => {
        console.warn("Level save error:", error);
      });
    }
  };

  // Loading state while checking persisted login session
  if (!authReady || profileLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 relative overflow-hidden">
        <LogoPatternBackground intensity="auth" />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
          <span className="text-sm font-medium text-slate-500">Se încarcă SPANISH TIME...</span>
        </div>
      </div>
    );
  }

  // Minimalist Login / Sign-Up Gate when signed out
  if (!firebaseUser || !profile) {
    return <AuthScreen onGoogleSignIn={handleGoogleSignIn} errorMessage={authError} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900 relative overflow-x-clip">
      {/* Subtle Repeating Blue SPANISH TIME Logo Background */}
      <LogoPatternBackground intensity="app" />

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        progress={progress}
        profile={profile}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      {/* Main Content Areas */}
      <main className="relative z-10 flex-1 pb-24 md:pb-16 pt-6 sm:pt-8">
        {activeTab === "learn" && (
          <LearnSection
            progress={progress}
            onCompleteLesson={handleCompleteLesson}
            onReadLesson={handleReadLesson}
          />
        )}

        {activeTab === "vocabulary" && (
          <VocabularySection
            onLearnWords={handleLearnWords}
            onFlashcardPractice={handleFlashcardPractice}
          />
        )}

        {activeTab === "practice" && (
          <PracticeSection
            progress={progress}
            onUpdateStats={handleUpdateStats}
            onChangeLevel={handleChangeLevel}
          />
        )}

        {activeTab === "verbs" && (
          <VerbsSection
            progress={progress}
            onPracticeVerb={handlePracticeVerb}
          />
        )}

        {activeTab === "translate" && (
          <TranslateSection onTranslateSuccess={handleTranslateSuccess} />
        )}
      </main>

      {/* Progress & Level Modal */}
      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        progress={progress}
        onChangeLevel={handleChangeLevel}
      />

      {/* Account Profile, Avatar, Install & Logout Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        profile={profile}
        progress={progress}
        onSaveProfile={handleSaveProfile}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        onSignOut={handleSignOut}
      />

      {/* Subtle Real Daily Streak Toast */}
      {streakToast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2 text-xs sm:text-sm font-semibold animate-fadeIn"
        >
          <Flame className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{streakToast}</span>
        </div>
      )}

      {/* Offline Connectivity Notice */}
      <OfflineIndicator />

      {/* Minimalist Footer */}
      <footer className="relative z-10 border-t border-slate-200/70 bg-white/75 backdrop-blur-xs py-5 px-4 hidden md:block">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">SpanishTime</span>
            <span aria-hidden="true">·</span>
            <span>Spaniolă peninsulară cu explicații în română</span>
          </div>

          <button
            type="button"
            onClick={() => setIsAnalyticsOpen(true)}
            className="hover:text-blue-600 transition-colors tabular-nums"
          >
            Nivel {progress.level} · {progress.xp} XP
          </button>
        </div>
      </footer>
    </div>
  );
}
