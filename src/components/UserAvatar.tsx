import React from "react";
import { AvatarPreset, UserAccountProfile } from "../types";

export const AVATAR_PRESET_COLORS: Record<
  Exclude<AvatarPreset, "google" | "custom">,
  { label: string; bg: string; text: string }
> = {
  blue: { label: "Albastru", bg: "bg-blue-600", text: "text-white" },
  indigo: { label: "Indigo", bg: "bg-indigo-600", text: "text-white" },
  emerald: { label: "Smarald", bg: "bg-emerald-600", text: "text-white" },
  amber: { label: "Chihlimbar", bg: "bg-amber-500", text: "text-white" },
  rose: { label: "Trandafir", bg: "bg-rose-600", text: "text-white" },
  violet: { label: "Violet", bg: "bg-violet-600", text: "text-white" },
};

export type ColorAvatarPreset = Exclude<AvatarPreset, "google" | "custom">;

export function normalizeColorPreset(preset: AvatarPreset | string | undefined): ColorAvatarPreset {
  if (preset && preset in AVATAR_PRESET_COLORS) {
    return preset as ColorAvatarPreset;
  }
  return "blue";
}

interface UserAvatarProps {
  profile: Pick<UserAccountProfile, "displayName" | "avatarPreset">;
  sizeClass?: string;
  textSizeClass?: string;
  className?: string;
}

export function getAccountInitials(name: string): string {
  const cleaned = (name || "").trim();
  if (!cleaned) return "S";
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  profile,
  sizeClass = "w-8 h-8",
  textSizeClass = "text-xs",
  className = "",
}) => {
  const presetKey = normalizeColorPreset(profile.avatarPreset);
  const colorStyle = AVATAR_PRESET_COLORS[presetKey];

  return (
    <span
      aria-label={profile.displayName || "Profil"}
      className={`${sizeClass} ${colorStyle.bg} ${colorStyle.text} ${textSizeClass} rounded-full inline-flex items-center justify-center font-bold select-none shrink-0 tracking-tight ${className}`}
    >
      {getAccountInitials(profile.displayName)}
    </span>
  );
};
