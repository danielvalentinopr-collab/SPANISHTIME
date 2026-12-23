import React from "react";
import { VocabArtEntry } from "./AnimalsArt";

// Custom flat-vector SVG illustrations for home additions, kitchen utensils, travel/city, and shopping/money
export const MORE_ART: Record<string, VocabArtEntry> = {
  // === HOME ADDITIONS (12) ===
  blanket: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="13" width="32" height="22" rx="6" fill="#6366F1" />
        <rect x="8" y="19" width="32" height="6" fill="#A5B4FC" />
        <path d="M10 35v3M16 35v3M22 35v3M28 35v3M34 35v3M38 35v3" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />
        <rect x="12" y="15" width="24" height="3" rx="1.5" fill="#818CF8" opacity="0.7" />
      </svg>
    ),
  },
  wardrobe: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="7" width="26" height="33" rx="3" fill="#B45309" />
        <rect x="13" y="9" width="10.5" height="29" rx="1" fill="#D97706" />
        <rect x="24.5" y="9" width="10.5" height="29" rx="1" fill="#D97706" />
        <circle cx="21" cy="23" r="1.4" fill="#FEF3C7" />
        <circle cx="27" cy="23" r="1.4" fill="#FEF3C7" />
        <path d="M14 40v3M34 40v3" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  desk: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="19" width="34" height="4.5" rx="1.5" fill="#B45309" />
        <rect x="9" y="23.5" width="3.5" height="16" rx="1" fill="#78350F" />
        <rect x="27" y="23.5" width="12" height="11" rx="1.5" fill="#D97706" />
        <rect x="29" y="26" width="8" height="2.5" rx="1" fill="#FDE68A" />
        <rect x="29" y="30" width="8" height="2.5" rx="1" fill="#FDE68A" />
        <rect x="35.5" y="34" width="3.5" height="5.5" rx="1" fill="#78350F" />
        <rect x="14" y="11" width="12" height="8" rx="1.2" fill="#334155" />
        <rect x="15.5" y="12.5" width="9" height="5" rx="0.5" fill="#93C5FD" />
      </svg>
    ),
  },
  curtain: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="9" width="36" height="2.8" rx="1.4" fill="#64748B" />
        <rect x="10" y="12" width="28" height="25" rx="1" fill="#DBEAFE" />
        <path d="M9 12h12c-1 10-4 17-7 27H9V12Z" fill="#E11D48" />
        <path d="M39 12H27c1 10 4 17 7 27h5V12Z" fill="#E11D48" />
        <path d="M13 12v27M35 12v27" stroke="#FDA4AF" strokeWidth="1.5" opacity="0.6" />
        <circle cx="7" cy="10.4" r="2" fill="#475569" />
        <circle cx="41" cy="10.4" r="2" fill="#475569" />
      </svg>
    ),
  },
  carpet: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="13" width="32" height="22" rx="2" fill="#DC2626" />
        <rect x="12" y="17" width="24" height="14" rx="1" fill="#FEF2F2" stroke="#F59E0B" strokeWidth="1.8" />
        <polygon points="24,18.5 30,24 24,29.5 18,24" fill="#2563EB" />
        <circle cx="24" cy="24" r="2.2" fill="#FDE047" />
        <path d="M8 16h-2.5M8 20h-2.5M8 24h-2.5M8 28h-2.5M8 32h-2.5M40 16h2.5M40 20h2.5M40 24h2.5M40 28h2.5M40 32h2.5" stroke="#991B1B" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  shelf: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="21" width="32" height="3.5" rx="1.2" fill="#92400E" />
        <rect x="8" y="34" width="32" height="3.5" rx="1.2" fill="#92400E" />
        <rect x="12" y="11" width="4.5" height="10" rx="1" fill="#2563EB" />
        <rect x="17.5" y="13" width="4" height="8" rx="1" fill="#EF4444" />
        <rect x="22.5" y="10" width="4.5" height="11" rx="1" fill="#10B981" />
        <circle cx="33" cy="17" r="4" fill="#F59E0B" />
        <rect x="13" y="25" width="7" height="9" rx="1" fill="#6366F1" />
        <rect x="25" y="27" width="10" height="7" rx="1" fill="#14B8A6" />
      </svg>
    ),
  },
  fridge: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="13" y="7" width="22" height="34" rx="3.5" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.8" />
        <line x1="13" y1="19" x2="35" y2="19" stroke="#64748B" strokeWidth="1.8" />
        <rect x="16.5" y="12" width="2.2" height="4.5" rx="1" fill="#0284C7" />
        <rect x="16.5" y="23" width="2.2" height="8" rx="1" fill="#0284C7" />
        <rect x="16" y="41" width="3" height="2" rx="0.8" fill="#475569" />
        <rect x="29" y="41" width="3" height="2" rx="0.8" fill="#475569" />
      </svg>
    ),
  },
  washer: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="7" width="26" height="34" rx="3.5" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
        <line x1="11" y1="14.5" x2="37" y2="14.5" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="16.5" cy="11" r="1.5" fill="#94A3B8" />
        <circle cx="31.5" cy="11" r="1.8" fill="#2563EB" />
        <circle cx="24" cy="27.5" r="8.5" fill="#334155" />
        <circle cx="24" cy="27.5" r="6.2" fill="#38BDF8" />
        <path d="M18.2 28c2 1.8 4-1.8 6 0s4 1.8 5.6 0v3.5a6.2 6.2 0 0 1-11.6 0V28Z" fill="#0284C7" />
      </svg>
    ),
  },
  microwave: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="13" width="36" height="22" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.8" />
        <rect x="10" y="17" width="22" height="14" rx="2" fill="#1E293B" />
        <rect x="12" y="19" width="18" height="10" rx="1" fill="#334155" />
        <circle cx="36.5" cy="19.5" r="1.8" fill="#475569" />
        <circle cx="36.5" cy="25" r="1.8" fill="#2563EB" />
        <rect x="34.5" y="29" width="4" height="2" rx="0.8" fill="#64748B" />
        <rect x="10" y="35" width="4" height="2" rx="0.5" fill="#475569" />
        <rect x="34" y="35" width="4" height="2" rx="0.5" fill="#475569" />
      </svg>
    ),
  },
  oven: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="8" width="28" height="32" rx="3" fill="#475569" />
        <rect x="10" y="8" width="28" height="7" rx="2" fill="#334155" />
        <circle cx="15.5" cy="11.5" r="1.6" fill="#CBD5E1" />
        <circle cx="21" cy="11.5" r="1.6" fill="#CBD5E1" />
        <circle cx="27" cy="11.5" r="1.6" fill="#CBD5E1" />
        <circle cx="32.5" cy="11.5" r="1.6" fill="#F97316" />
        <rect x="14" y="19" width="20" height="16" rx="2" fill="#1E293B" />
        <rect x="16" y="21.5" width="16" height="11" rx="1" fill="#F97316" opacity="0.85" />
        <rect x="16" y="16.5" width="16" height="1.8" rx="0.9" fill="#E2E8F0" />
      </svg>
    ),
  },
  towel: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="9" width="32" height="3" rx="1.5" fill="#64748B" />
        <rect x="14" y="10.5" width="20" height="27" rx="2.5" fill="#2DD4BF" />
        <rect x="14" y="28" width="20" height="4" fill="#CCFBF1" />
        <rect x="14" y="10.5" width="20" height="4" rx="2" fill="#0D9488" />
        <path d="M16 37.5v3M20 37.5v3M24 37.5v3M28 37.5v3M32 37.5v3" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  stairs: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 38V31h8v-7h8v-7h8v-7h8v28H8Z" fill="#64748B" />
        <path d="M8 31h8v3H8zM16 24h8v3h-8zM24 17h8v3h-8zM32 10h8v3h-8z" fill="#94A3B8" />
        <path d="M9 26l26-19" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },

  // === KITCHEN UTENSILS (16) ===
  plate: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="24" cy="24" r="11" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="14" fill="none" stroke="#3B82F6" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.6" />
      </svg>
    ),
  },
  fork: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M18 9v10a6 6 0 0 0 12 0V9" fill="none" stroke="#64748B" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="22" y1="9" x2="22" y2="19" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="26" y1="9" x2="26" y2="19" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="22" y="24" width="4" height="16" rx="2" fill="#475569" />
      </svg>
    ),
  },
  knife: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 37l10-10 3 3-10 10a2.1 2.1 0 0 1-3-3Z" fill="#78350F" />
        <path d="M22 27L36 9c2 4 1 11-5 17l-6 4-3-3Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  spoon: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="15" rx="6.5" ry="8" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5" />
        <ellipse cx="22.5" cy="13.5" rx="2.5" ry="3.5" fill="#E2E8F0" />
        <rect x="22" y="22.5" width="4" height="17" rx="2" fill="#64748B" />
      </svg>
    ),
  },
  teaspoon: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="19" rx="4.6" ry="5.6" fill="#94A3B8" stroke="#64748B" strokeWidth="1.4" />
        <ellipse cx="23" cy="18" rx="1.6" ry="2.4" fill="#F1F5F9" />
        <rect x="22.4" y="24" width="3.2" height="13" rx="1.6" fill="#475569" />
        <circle cx="35" cy="13" r="3" fill="#F59E0B" />
        <path d="M32 13h6M35 10v6" stroke="#FEF3C7" strokeWidth="1.2" />
      </svg>
    ),
  },
  glass: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="14,10 34,10 31,38 17,38" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="16,21 32,21 30.2,36 17.8,36" fill="#38BDF8" opacity="0.85" />
        <line x1="18" y1="14" x2="20" y2="33" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      </svg>
    ),
  },
  cup: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 18h20v12a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9V18Z" fill="#F59E0B" />
        <path d="M31 20h4a4.5 4.5 0 0 1 0 9h-4" fill="none" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        <path d="M16 14c0-2 2-3 2-5M22 14c0-2 2-3 2-5M28 14c0-2 2-3 2-5" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  pot: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="12" y="19" width="24" height="17" rx="3.5" fill="#DC2626" />
        <rect x="7" y="21" width="5" height="3.2" rx="1.5" fill="#334155" />
        <rect x="36" y="21" width="5" height="3.2" rx="1.5" fill="#334155" />
        <path d="M10 19h28a14 6 0 0 0-28 0Z" fill="#991B1B" />
        <rect x="20" y="10" width="8" height="3" rx="1.5" fill="#334155" />
        <path d="M16 24v8" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  pan: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="20" cy="24" r="12" fill="#334155" />
        <circle cx="20" cy="24" r="9.5" fill="#475569" />
        <rect x="31" y="22" width="12" height="4" rx="2" fill="#1E293B" />
        <circle cx="19" cy="24" r="5" fill="#FFFFFF" />
        <circle cx="20" cy="23.5" r="2.5" fill="#FACC15" />
      </svg>
    ),
  },
  bowl: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 21h32a16 15 0 0 1-32 0Z" fill="#0D9488" />
        <rect x="17" y="35" width="14" height="3" rx="1.5" fill="#115E59" />
        <ellipse cx="24" cy="21" rx="16" ry="3.2" fill="#99F6E4" />
        <circle cx="20" cy="21" r="2" fill="#F59E0B" />
        <circle cx="27" cy="20.5" r="1.8" fill="#EF4444" />
      </svg>
    ),
  },
  ladle: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M35 10L20 30" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M10 29h14a7 7 0 0 1-14 0Z" fill="#64748B" />
        <ellipse cx="17" cy="29" rx="7" ry="2.2" fill="#F97316" />
        <circle cx="35" cy="10" r="2.2" fill="#334155" />
      </svg>
    ),
  },
  cuttingboard: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="13" width="26" height="22" rx="3" fill="#D97706" />
        <path d="M34 20h6a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-6v-8Z" fill="#B45309" />
        <circle cx="38" cy="24" r="1.6" fill="#FEF3C7" />
        <path d="M12 18h18M12 24h18M12 30h18" stroke="#FDE68A" strokeWidth="1.4" opacity="0.5" />
      </svg>
    ),
  },
  napkin: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="10,36 24,10 38,36" fill="#FB7185" />
        <polygon points="24,10 38,36 24,36" fill="#E11D48" />
        <path d="M16 32h16" stroke="#FFE4E6" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    ),
  },
  tablecloth: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 14h32l2 20H6l2-20Z" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
        <path d="M10 20h28M8 26h32" stroke="#93C5FD" strokeWidth="3.5" />
        <path d="M16 14v20M24 14v20M32 14v20" stroke="#BFDBFE" strokeWidth="3.5" />
        <rect x="6" y="33" width="36" height="3.5" rx="1.2" fill="#2563EB" />
      </svg>
    ),
  },
  kettle: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M15 21a9 9 0 0 1 18 0" fill="none" stroke="#334155" strokeWidth="3" />
        <path d="M12 36l3-15h18l3 15a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2Z" fill="#4F46E5" />
        <path d="M13 26l-5-4" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
        <rect x="19" y="18" width="10" height="3" rx="1.5" fill="#1E293B" />
        <path d="M18 25v8" stroke="#A5B4FC" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  blender: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="15,12 33,12 29,30 19,30" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.8" />
        <polygon points="16.5,18 31.5,18 29,29 19,29" fill="#34D399" />
        <rect x="14" y="9" width="20" height="3.5" rx="1.5" fill="#334155" />
        <path d="M17 30h14l2 9H15l2-9Z" fill="#475569" />
        <circle cx="24" cy="34.5" r="2.2" fill="#FDE047" />
      </svg>
    ),
  },

  // === TRAVEL & CITY (18) ===
  luggage: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M19 13V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4" fill="none" stroke="#334155" strokeWidth="2.8" />
        <rect x="12" y="13" width="24" height="24" rx="4" fill="#2563EB" />
        <line x1="18" y1="13" x2="18" y2="37" stroke="#60A5FA" strokeWidth="2" />
        <line x1="30" y1="13" x2="30" y2="37" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="16" cy="39" r="2.4" fill="#1E293B" />
        <circle cx="32" cy="39" r="2.4" fill="#1E293B" />
      </svg>
    ),
  },
  station: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 22L24 10l16 12v17H8V22Z" fill="#E0E7FF" stroke="#4338CA" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="24" cy="20" r="4.5" fill="#FFFFFF" stroke="#4338CA" strokeWidth="1.6" />
        <path d="M24 17.5V20l2 1.2" stroke="#4338CA" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <rect x="18" y="28" width="12" height="11" rx="5" fill="#4338CA" />
        <rect x="11" y="28" width="4" height="5" rx="1" fill="#818CF8" />
        <rect x="33" y="28" width="4" height="5" rx="1" fill="#818CF8" />
      </svg>
    ),
  },
  street: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="18,9 30,9 42,39 6,39" fill="#475569" />
        <line x1="24" y1="12" x2="24" y2="17" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="24" y1="21" x2="24" y2="27" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="24" y1="31" x2="24" y2="37" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  avenue: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="17,12 31,12 40,39 8,39" fill="#475569" />
        <line x1="24" y1="15" x2="24" y2="36" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="10" cy="18" r="5" fill="#16A34A" />
        <rect x="9" y="22" width="2" height="6" fill="#78350F" />
        <circle cx="38" cy="18" r="5" fill="#16A34A" />
        <rect x="37" y="22" width="2" height="6" fill="#78350F" />
      </svg>
    ),
  },
  square: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="31" rx="16" ry="7" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
        <ellipse cx="24" cy="30" rx="10" ry="4.5" fill="#38BDF8" />
        <rect x="22" y="18" width="4" height="12" rx="1" fill="#64748B" />
        <path d="M24 18c-5-4-8 0-8 7M24 18c5-4 8 0 8 7" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  bridge: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="33" width="36" height="7" rx="2" fill="#0EA5E9" />
        <path d="M6 27h36" stroke="#475569" strokeWidth="4" />
        <path d="M10 33a7 7 0 0 1 14 0M24 33a7 7 0 0 1 14 0" fill="none" stroke="#D97706" strokeWidth="3.5" />
        <line x1="14" y1="25" x2="14" y2="18" stroke="#D97706" strokeWidth="2.4" />
        <line x1="34" y1="25" x2="34" y2="18" stroke="#D97706" strokeWidth="2.4" />
        <path d="M6 22q8-7 18 0t18 0" fill="none" stroke="#B45309" strokeWidth="1.8" />
      </svg>
    ),
  },
  hotel: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="9" width="26" height="31" rx="2.5" fill="#1D4ED8" />
        <rect x="15" y="13" width="4" height="4" rx="0.8" fill="#FEF08A" />
        <rect x="22" y="13" width="4" height="4" rx="0.8" fill="#FEF08A" />
        <rect x="29" y="13" width="4" height="4" rx="0.8" fill="#FEF08A" />
        <rect x="15" y="20" width="4" height="4" rx="0.8" fill="#BFDBFE" />
        <rect x="22" y="20" width="4" height="4" rx="0.8" fill="#FEF08A" />
        <rect x="29" y="20" width="4" height="4" rx="0.8" fill="#BFDBFE" />
        <rect x="20" y="30" width="8" height="10" rx="1.5" fill="#93C5FD" />
      </svg>
    ),
  },
  reception: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 31a14 14 0 0 1 28 0H10Z" fill="#F59E0B" />
        <rect x="7" y="31" width="34" height="4" rx="2" fill="#78350F" />
        <circle cx="24" cy="14" r="2.6" fill="#B45309" />
        <rect x="22" y="16" width="4" height="2" fill="#78350F" />
        <path d="M15 27a9 9 0 0 1 6-6" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  platform: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="29" width="34" height="9" rx="2" fill="#64748B" />
        <rect x="7" y="29" width="34" height="2.6" fill="#FACC15" />
        <rect x="11" y="10" width="26" height="6" rx="1.5" fill="#2563EB" />
        <rect x="16" y="16" width="2.4" height="13" fill="#334155" />
        <rect x="29.6" y="16" width="2.4" height="13" fill="#334155" />
        <text x="24" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold">1</text>
      </svg>
    ),
  },
  busstop: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="22.5" y="21" width="3" height="19" fill="#475569" />
        <rect x="16" y="38" width="16" height="3" rx="1.5" fill="#334155" />
        <rect x="14" y="8" width="20" height="15" rx="3" fill="#059669" />
        <rect x="18" y="11" width="12" height="7" rx="1.5" fill="#FFFFFF" />
        <circle cx="20.5" cy="20" r="1.2" fill="#FEF08A" />
        <circle cx="27.5" cy="20" r="1.2" fill="#FEF08A" />
      </svg>
    ),
  },
  crosswalk: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="12" width="34" height="24" rx="3" fill="#334155" />
        <rect x="11" y="15" width="4.2" height="18" rx="1" fill="#FFFFFF" />
        <rect x="18.2" y="15" width="4.2" height="18" rx="1" fill="#FFFFFF" />
        <rect x="25.5" y="15" width="4.2" height="18" rx="1" fill="#FFFFFF" />
        <rect x="32.8" y="15" width="4.2" height="18" rx="1" fill="#FFFFFF" />
      </svg>
    ),
  },
  address: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 7c-7.5 0-13 5.5-13 13 0 9.5 13 21 13 21s13-11.5 13-21c0-7.5-5.5-13-13-13Z" fill="#E11D48" />
        <circle cx="24" cy="20" r="5" fill="#FFFFFF" />
      </svg>
    ),
  },
  corner: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 38V14h10v14h18v10H10Z" fill="#475569" />
        <path d="M15 33V19" stroke="#FACC15" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M15 33h18" stroke="#FACC15" strokeWidth="2" strokeDasharray="3 3" />
        <polygon points="28,11 38,16 28,21" fill="#2563EB" />
      </svg>
    ),
  },
  customs: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="9" width="26" height="30" rx="3" fill="#1E3A8A" />
        <circle cx="24" cy="22" r="7" fill="none" stroke="#FDE047" strokeWidth="1.8" />
        <path d="M17 22h14M24 15v14" stroke="#FDE047" strokeWidth="1.2" />
        <rect x="16" y="32" width="16" height="2.4" rx="1.2" fill="#FDE047" />
      </svg>
    ),
  },
  guide: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="8,13 18,10 30,14 40,11 40,35 30,38 18,34 8,37" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="18" y1="10" x2="18" y2="34" stroke="#0D9488" strokeWidth="1.5" />
        <line x1="30" y1="14" x2="30" y2="38" stroke="#0D9488" strokeWidth="1.5" />
        <circle cx="24" cy="23" r="3" fill="#E11D48" />
      </svg>
    ),
  },
  hotelroom: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="23" width="34" height="11" rx="2.5" fill="#4F46E5" />
        <rect x="9" y="16" width="11" height="7" rx="2" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="1.5" />
        <rect x="21" y="16" width="11" height="7" rx="2" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="1.5" />
        <rect x="7" y="27" width="34" height="7" rx="1" fill="#818CF8" />
        <path d="M9 34v5M39 34v5" stroke="#312E81" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="38" cy="13" r="4" fill="#FDE047" />
      </svg>
    ),
  },
  reservation: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="12" width="30" height="27" rx="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
        <rect x="9" y="12" width="30" height="8" rx="3" fill="#059669" />
        <line x1="16" y1="8" x2="16" y2="14" stroke="#047857" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="32" y1="8" x2="32" y2="14" stroke="#047857" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M18 28l4 4 8-8" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  museum: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="8,19 24,9 40,19" fill="#B45309" />
        <rect x="10" y="19" width="28" height="3" fill="#D97706" />
        <rect x="12" y="22" width="4" height="12" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
        <rect x="22" y="22" width="4" height="12" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
        <rect x="32" y="22" width="4" height="12" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
        <rect x="8" y="34" width="32" height="4.5" rx="1" fill="#92400E" />
      </svg>
    ),
  },

  // === SHOPPING & MONEY (14) ===
  shop: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="19" width="28" height="20" rx="2" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <path d="M7 19l4-8h26l4 8a5 5 0 0 1-8.5 2 5 5 0 0 1-8.5 0 5 5 0 0 1-8.5 0A5 5 0 0 1 7 19Z" fill="#EF4444" />
        <rect x="20" y="27" width="8" height="12" rx="1" fill="#2563EB" />
      </svg>
    ),
  },
  market: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 18l3-7h26l3 7H8Z" fill="#F97316" />
        <rect x="11" y="18" width="3" height="20" fill="#78350F" />
        <rect x="34" y="18" width="3" height="20" fill="#78350F" />
        <rect x="9" y="29" width="30" height="9" rx="2" fill="#D97706" />
        <circle cx="17" cy="26.5" r="3" fill="#EF4444" />
        <circle cx="24" cy="26.5" r="3" fill="#22C55E" />
        <circle cx="31" cy="26.5" r="3" fill="#FACC15" />
      </svg>
    ),
  },
  pricetag: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 22V11h11l16 16-11 11L11 22Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="17.5" cy="17.5" r="2.6" fill="#FFFFFF" />
        <path d="M23 26l6-6" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  money: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="14" width="34" height="20" rx="3" fill="#10B981" stroke="#047857" strokeWidth="1.6" />
        <circle cx="24" cy="24" r="6" fill="#D1FAE5" />
        <text x="24" y="27.2" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="bold">€</text>
        <circle cx="12" cy="19" r="1.5" fill="#A7F3D0" />
        <circle cx="36" cy="29" r="1.5" fill="#A7F3D0" />
      </svg>
    ),
  },
  card: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="13" width="36" height="22" rx="4" fill="#2563EB" />
        <rect x="6" y="18" width="36" height="4.5" fill="#1E3A8A" />
        <rect x="11" y="26.5" width="7" height="4.5" rx="1" fill="#FACC15" />
        <rect x="23" y="28" width="13" height="2.2" rx="1" fill="#93C5FD" />
      </svg>
    ),
  },
  coin: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="10" fill="none" stroke="#EAB308" strokeWidth="1.5" />
        <text x="24" y="29" textAnchor="middle" fill="#854D0E" fontSize="14" fontWeight="bold">€</text>
      </svg>
    ),
  },
  receipt: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 8h22v32l-3.5-2.5L28 40l-4-2.5L20 40l-3.5-2.5L13 40V8Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="18" y1="15" x2="30" y2="15" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="21" x2="28" y2="21" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="18" y1="27" x2="25" y2="27" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="18" y1="32" x2="30" y2="32" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  discount: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14" fill="#E11D48" />
        <line x1="17" y1="31" x2="31" y2="17" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <circle cx="18.5" cy="18.5" r="3" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
        <circle cx="29.5" cy="29.5" r="3" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
      </svg>
    ),
  },
  basket: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M15 21l5-10M33 21l-5-10" stroke="#B45309" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="8,21 40,21 36,38 12,38" fill="#F59E0B" />
        <line x1="16" y1="25" x2="17" y2="34" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="25" x2="24" y2="34" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="25" x2="31" y2="34" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  bag: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M18 18v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#BE185D" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="11" y="17" width="26" height="22" rx="3" fill="#EC4899" />
        <path d="M11 23h26" stroke="#F9A8D4" strokeWidth="2" />
      </svg>
    ),
  },
  wallet: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="13" width="30" height="22" rx="4" fill="#92400E" />
        <rect x="26" y="20" width="14" height="9" rx="2.5" fill="#B45309" stroke="#78350F" strokeWidth="1.2" />
        <circle cx="31" cy="24.5" r="2" fill="#FDE047" />
        <path d="M10 15h24" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    ),
  },
  bank: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <polygon points="8,19 24,9 40,19" fill="#1E40AF" />
        <rect x="10" y="19" width="28" height="3" fill="#2563EB" />
        <rect x="13" y="22" width="3.5" height="12" fill="#93C5FD" />
        <rect x="22.2" y="22" width="3.5" height="12" fill="#93C5FD" />
        <rect x="31.5" y="22" width="3.5" height="12" fill="#93C5FD" />
        <rect x="8" y="34" width="32" height="4.5" rx="1" fill="#1E3A8A" />
      </svg>
    ),
  },
  atm: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="8" width="28" height="32" rx="3" fill="#334155" />
        <rect x="14" y="12" width="20" height="12" rx="2" fill="#38BDF8" />
        <rect x="14" y="27" width="9" height="4" rx="1" fill="#94A3B8" />
        <rect x="25" y="27" width="9" height="2.4" rx="1" fill="#10B981" />
        <rect x="27" y="29" width="5" height="7" rx="0.8" fill="#6EE7B7" />
      </svg>
    ),
  },
  bill: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="16" width="30" height="18" rx="3" fill="#059669" />
        <rect x="11" y="12" width="26" height="4" rx="1" fill="#34D399" />
        <circle cx="24" cy="25" r="5" fill="#D1FAE5" />
        <text x="24" y="28" textAnchor="middle" fill="#065F46" fontSize="8" fontWeight="bold">50</text>
      </svg>
    ),
  },
};
