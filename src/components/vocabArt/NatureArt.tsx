import React from "react";
import { VocabArtEntry } from "./AnimalsArt";

export const NATURE_ART: Record<string, VocabArtEntry> = {
  sun: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1={24 + Math.cos((deg * Math.PI) / 180) * 13}
            y1={24 + Math.sin((deg * Math.PI) / 180) * 13}
            x2={24 + Math.cos((deg * Math.PI) / 180) * 18}
            y2={24 + Math.sin((deg * Math.PI) / 180) * 18}
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
        <circle cx="24" cy="24" r="9.5" fill="#FACC15" />
      </svg>
    ),
  },
  moon: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M29 10a14 14 0 1 0 9 22 11 11 0 1 1-9-22Z" fill="#6366F1" />
        <circle cx="33" cy="14" r="1.8" fill="#FACC15" />
        <circle cx="38" cy="20" r="1.2" fill="#FACC15" />
      </svg>
    ),
  },
  star: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 8l4.8 9.8 10.7 1.6-7.7 7.5 1.8 10.7L24 32.5l-9.6 5.1 1.8-10.7-7.7-7.5 10.7-1.6Z" fill="#FACC15" stroke="#EAB308" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  cloud: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M14 34h21a7 7 0 0 0 1-14 9 9 0 0 0-17.2-2.2A6.5 6.5 0 0 0 14 34Z" fill="#93C5FD" />
      </svg>
    ),
  },
  rain: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 27h22a6.5 6.5 0 0 0 1-13 8.5 8.5 0 0 0-16.4-2A6 6 0 0 0 13 27Z" fill="#64748B" />
        <path d="M16 32l-2 6M24 32l-2 6M32 32l-2 6" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  snow: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1={24 + Math.cos((deg * Math.PI) / 180) * 14}
            y1={24 + Math.sin((deg * Math.PI) / 180) * 14}
            x2={24 - Math.cos((deg * Math.PI) / 180) * 14}
            y2={24 - Math.sin((deg * Math.PI) / 180) * 14}
            stroke="#06B6D4"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ))}
        <circle cx="24" cy="24" r="4" fill="#A5F3FC" />
      </svg>
    ),
  },
  wind: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 19h22a4 4 0 1 0-4-4" stroke="#0D9488" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M6 26h30a4 4 0 1 1-4 4" stroke="#14B8A6" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M10 33h16" stroke="#5EEAD4" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  mountain: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M6 38L20 12l10 16 6-8 6 18H6Z" fill="#64748B" />
        <path d="M15.5 20L20 12l4.5 7.5-3-1.5-1.5 2-2-2-2.5 2Z" fill="#F8FAFC" />
      </svg>
    ),
  },
  sea: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M6 20q6-5 12 0t12 0 12 0" stroke="#0284C7" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M6 28q6-5 12 0t12 0 12 0" stroke="#2563EB" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M6 36q6-5 12 0t12 0 12 0" stroke="#60A5FA" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  river: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="8" width="36" height="32" rx="6" fill="#BBF7D0" />
        <path d="M22 8c0 8-8 8-8 16s16 8 16 16H19c0-8-14-8-14-16s8-8 8-16Z" fill="#0EA5E9" />
      </svg>
    ),
  },
  tree: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="21" y="29" width="6" height="12" rx="1.5" fill="#78350F" />
        <circle cx="24" cy="21" r="10" fill="#16A34A" />
        <circle cx="17" cy="23" r="6" fill="#22C55E" />
        <circle cx="31" cy="23" r="6" fill="#22C55E" />
      </svg>
    ),
  },
  flower: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <line x1="24" y1="26" x2="24" y2="41" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        {[0, 72, 144, 216, 288].map((deg) => (
          <circle
            key={deg}
            cx={24 + Math.cos((deg * Math.PI) / 180) * 7.5}
            cy={18 + Math.sin((deg * Math.PI) / 180) * 7.5}
            r="5.2"
            fill="#F472B6"
          />
        ))}
        <circle cx="24" cy="18" r="4.2" fill="#FACC15" />
      </svg>
    ),
  },
  leaf: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 36C12 18 24 10 38 10c0 14-8 26-26 26Z" fill="#22C55E" />
        <path d="M12 36L30 18" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  rainbow: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 34a16 16 0 0 1 32 0" stroke="#EF4444" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M12 34a12 12 0 0 1 24 0" stroke="#FACC15" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M16 34a8 8 0 0 1 16 0" stroke="#22C55E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M20 34a4 4 0 0 1 8 0" stroke="#3B82F6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  forest: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="31" width="3.5" height="9" fill="#78350F" />
        <rect x="22" y="32" width="4" height="9" fill="#78350F" />
        <rect x="33.5" y="31" width="3.5" height="9" fill="#78350F" />
        <path d="M12.7 13L6 32h13.5Z" fill="#15803D" />
        <path d="M35.2 14L28.5 32H42Z" fill="#15803D" />
        <path d="M24 8L15 33h18Z" fill="#16A34A" />
      </svg>
    ),
  },
  lake: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M6 25l8-10 8 10Z" fill="#15803D" />
        <path d="M29 25l7-11 7 11Z" fill="#16A34A" />
        <ellipse cx="24" cy="31" rx="18" ry="8" fill="#0EA5E9" />
        <path d="M14 31h10M24 34h8" stroke="#BAE6FD" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  waterfall: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="10" width="12" height="25" rx="3" fill="#64748B" />
        <rect x="28" y="10" width="12" height="25" rx="3" fill="#64748B" />
        <rect x="19" y="12" width="10" height="24" fill="#38BDF8" />
        <path d="M22 14v18M26 16v16" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="24" cy="37" rx="16" ry="4.5" fill="#0EA5E9" />
      </svg>
    ),
  },
  island: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="32" width="36" height="8" rx="4" fill="#0EA5E9" />
        <path d="M11 33a13 8 0 0 1 26 0H11Z" fill="#FDE68A" />
        <path d="M24 26c-1-6 0-11 3-14" stroke="#92400E" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M27 12c-5-2-9 0-11 4M27 12c5-2 9 1 10 5M27 12c-1-5 3-7 6-5" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  beach: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="35" cy="12" r="5" fill="#FACC15" />
        <path d="M6 25h36v8H6Z" fill="#38BDF8" />
        <path d="M6 31c12-4 24 0 36 0v9H6Z" fill="#FCD34D" />
        {/* Beach umbrella */}
        <path d="M14 27c2-7 12-7 14 0H14Z" fill="#EF4444" />
        <line x1="21" y1="27" x2="21" y2="36" stroke="#78350F" strokeWidth="2" />
      </svg>
    ),
  },
  desert: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="34" cy="13" r="5" fill="#F59E0B" />
        <path d="M6 34q12-10 22 0t14-2v8H6Z" fill="#FBBF24" />
        {/* Cactus */}
        <path d="M17 34V18M17 26h-4v-5M17 24h4v-4" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  rock: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 35l5-14 11-7 11 5 5 16H8Z" fill="#64748B" />
        <path d="M13 21l11-7 6 11-10 10H8l5-14Z" fill="#94A3B8" opacity="0.65" />
      </svg>
    ),
  },
  hill: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M4 38c8-18 18-18 26 0Z" fill="#84CC16" />
        <path d="M18 38c8-15 18-15 26 0Z" fill="#22C55E" />
      </svg>
    ),
  },
  grass: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M14 38c-1-8-4-14-6-17M20 38c0-10-1-17-2-22M26 38c1-11 3-17 5-22M33 38c1-7 4-12 7-16M10 38h28" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  root: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="20" y="7" width="8" height="14" rx="2" fill="#92400E" />
        <path d="M8 21h32" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        <path d="M22 21c-2 8-7 13-12 16M26 21c2 8 7 13 12 16M24 21v18M20 30l-3 9M28 30l3 9" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  cave: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M6 38L14 14l10-4 10 4 8 24H6Z" fill="#64748B" />
        <path d="M16 38a8 12 0 0 1 16 0H16Z" fill="#0F172A" />
      </svg>
    ),
  },
  storm: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 26h22a6.5 6.5 0 0 0 1-13 8.5 8.5 0 0 0-16.4-2A6 6 0 0 0 13 26Z" fill="#334155" />
        <path d="M25 25l-6 9h5l-2 7 8-10h-5Z" fill="#FACC15" />
      </svg>
    ),
  },
};
