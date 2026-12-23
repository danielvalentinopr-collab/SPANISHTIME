import React, { useEffect, useState } from "react";
import {
  X,
  Check,
  Flame,
  LogOut,
  TrendingUp,
  Smartphone,
  Share,
  PlusSquare,
  Loader2,
} from "lucide-react";
import { UserAccountProfile, UserProgress } from "../types";
import {
  AVATAR_PRESET_COLORS,
  ColorAvatarPreset,
  normalizeColorPreset,
  UserAvatar,
} from "./UserAvatar";
import { computeEffectiveStreak, isStreakCompletedToday } from "../utils/streak";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserAccountProfile;
  progress: UserProgress;
  onSaveProfile: (updates: {
    displayName: string;
    avatarPreset: ColorAvatarPreset;
  }) => Promise<void>;
  onOpenAnalytics: () => void;
  onSignOut: () => Promise<void>;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  profile,
  progress,
  onSaveProfile,
  onOpenAnalytics,
  onSignOut,
}) => {
  const [nameInput, setNameInput] = useState(profile.displayName);
  const [selectedColor, setSelectedColor] = useState<ColorAvatarPreset>(
    normalizeColorPreset(profile.avatarPreset)
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  useEffect(() => {
    if (isOpen) {
      setNameInput(profile.displayName);
      setSelectedColor(normalizeColorPreset(profile.avatarPreset));
      setErrorMsg(null);
      setSavedNotice(false);
      setConfirmLogout(false);
      setShowIOSGuide(false);
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const effectiveStreak = computeEffectiveStreak(progress.streakDays, progress.lastStreakDate);
  const activeToday = isStreakCompletedToday(progress.lastStreakDate);

  const handleSave = async () => {
    const trimmed = nameInput.trim();
    if (trimmed.length < 1 || trimmed.length > 80) {
      setErrorMsg("Introdu un nume valid.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      await onSaveProfile({
        displayName: trimmed,
        avatarPreset: selectedColor,
      });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 1800);
    } catch {
      setErrorMsg("Nu s-a putut salva. Încearcă din nou.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await onSignOut();
      onClose();
    } finally {
      setLoggingOut(false);
    }
  };

  const colorKeys = Object.keys(AVATAR_PRESET_COLORS) as ColorAvatarPreset[];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          aria-label="Închide"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Initials Avatar + Name Header */}
        <div className="flex flex-col items-center text-center space-y-3 pt-1">
          <UserAvatar
            profile={{
              displayName: nameInput.trim() || profile.displayName,
              avatarPreset: selectedColor,
            }}
            sizeClass="w-16 h-16"
            textSizeClass="text-xl"
          />
          <p className="text-xs text-slate-500 truncate max-w-full">{profile.email}</p>

          {/* Minimalist Color Swatches */}
          <div className="flex items-center justify-center gap-2.5 pt-1">
            {colorKeys.map((ck) => {
              const isActive = selectedColor === ck;
              return (
                <button
                  key={ck}
                  type="button"
                  onClick={() => setSelectedColor(ck)}
                  title={AVATAR_PRESET_COLORS[ck].label}
                  aria-label={`Culoare ${AVATAR_PRESET_COLORS[ck].label}`}
                  className={`w-6 h-6 rounded-full ${AVATAR_PRESET_COLORS[ck].bg} transition-transform flex items-center justify-center ${
                    isActive ? "ring-2 ring-offset-2 ring-slate-900 scale-110" : "hover:scale-105 opacity-85 hover:opacity-100"
                  }`}
                >
                  {isActive && <Check className="w-3.5 h-3.5 text-white" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Name */}
        <div className="space-y-2">
          <label
            htmlFor="account-display-name"
            className="block text-xs font-semibold text-slate-600"
          >
            Nume
          </label>
          <div className="flex items-center gap-2">
            <input
              id="account-display-name"
              type="text"
              maxLength={80}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Numele tău"
              className="flex-1 min-w-0 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="btn-primary px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : savedNotice ? (
                <Check className="w-3.5 h-3.5" />
              ) : null}
              <span>{savedNotice ? "Salvat" : "Salvează"}</span>
            </button>
          </div>
          {errorMsg && <p className="text-xs text-rose-600">{errorMsg}</p>}
        </div>

        {/* Minimal Streak Row */}
        <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-slate-50">
          <div className="flex items-center gap-2.5 tabular-nums">
            <Flame className={`w-4 h-4 ${activeToday ? "text-amber-500" : "text-slate-400"}`} />
            <span className="text-sm font-semibold text-slate-800">
              {effectiveStreak} {effectiveStreak === 1 ? "zi" : "zile"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAnalytics();
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Progres</span>
          </button>
        </div>

        {/* Install App Option (only when not installed) */}
        {!isInstalled && (isInstallable || isIOS) && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                if (isInstallable) {
                  void install();
                } else {
                  setShowIOSGuide((v) => !v);
                }
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-blue-600" />
              <span>Adaugă pe ecranul principal</span>
            </button>

            {showIOSGuide && (
              <div className="p-3 rounded-xl bg-blue-50/70 space-y-1.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Share className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Apasă <strong>Partajează</strong> în Safari</span>
                </div>
                <div className="flex items-center gap-2">
                  <PlusSquare className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Alege <strong>Adaugă pe ecranul principal</strong></span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Minimalist Logout Confirmation */}
        <div className="pt-3 border-t border-slate-100">
          {!confirmLogout ? (
            <button
              type="button"
              onClick={() => setConfirmLogout(true)}
              className="w-full py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Deconectare</span>
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-slate-700 pl-1">Te deloghezi?</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmLogout(false)}
                  disabled={loggingOut}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                >
                  Nu
                </button>
                <button
                  type="button"
                  onClick={handleConfirmLogout}
                  disabled={loggingOut}
                  className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors disabled:opacity-60"
                >
                  {loggingOut && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Da</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
