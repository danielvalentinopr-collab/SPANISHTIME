import React from "react";
import { VocabArtEntry } from "./AnimalsArt";

/**
 * Custom 48x48 flat-vector SVG pictograms for:
 * 1) Extended human body parts & internal organs
 * 2) Planets & solar system
 * 3) Dental medicine (Odontología)
 */
export const SPECIAL_ART: Record<string, VocabArtEntry> = {
  // ==================== BODY PARTS & ORGANS ====================
  neck: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 40c2-6 5-9 12-9s10 3 12 9H12Z" fill="#0D9488" />
        <rect x="19" y="21" width="10" height="13" rx="3" fill="#FDBA74" />
        <rect x="19" y="24" width="10" height="5" fill="#F97316" opacity="0.2" />
        <ellipse cx="24" cy="15" rx="9" ry="8" fill="#FED7AA" />
        <path d="M15 27h-4M37 27h-4" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  throat: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M17 10c0 6 3 8 3 16v12h8V26c0-8 3-10 3-16H17Z" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.2" />
        <path d="M22 14c0 6 1 10 1 17v7h2v-7c0-7 1-11 1-17h-4Z" fill="#F43F5E" />
        <circle cx="24" cy="23" r="4" fill="#FB7185" opacity="0.55" />
      </svg>
    ),
  },
  belly: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M15 10h18l2 14c1 6-2 14-11 14s-12-8-11-14l2-14Z" fill="#FDBA74" />
        <path d="M17 14c2 6 12 6 14 0" stroke="#EA580C" strokeWidth="1.4" fill="none" opacity="0.35" />
        <ellipse cx="24" cy="27" rx="8.5" ry="7.5" fill="#FED7AA" />
        <circle cx="24" cy="28" r="1.8" fill="#C2410C" opacity="0.65" />
      </svg>
    ),
  },
  chest: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 18c0-4 5-7 13-7s13 3 13 7l-2 19H13l-2-19Z" fill="#FED7AA" stroke="#D97706" strokeWidth="1.2" />
        <path d="M24 14v20" stroke="#EA580C" strokeWidth="1.4" opacity="0.35" />
        <path d="M15 21q4.5 4 9 0q4.5 4 9 0" stroke="#EA580C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  shoulder: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 38V22c0-7 6-11 14-11s14 4 14 11v16H10Z" fill="#0EA5E9" />
        <rect x="19" y="7" width="10" height="8" rx="3" fill="#FED7AA" />
        <circle cx="13" cy="19" r="5" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.5" />
        <path d="M8 15l2 2M15 11l1 2.5" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  elbow: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M14 10v17c0 3 2 5 5 5h17" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="16.5" cy="30.5" r="4.5" fill="#F97316" opacity="0.4" />
        <path d="M10 33l-2 2M13 38l-1 2.5" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  wrist: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="18" y="23" width="12" height="17" rx="4" fill="#FDBA74" />
        <path d="M17 24v-9a2 2 0 1 1 4 0v6m0-8a2 2 0 1 1 4 0v8m0-7a2 2 0 1 1 4 0v7m0-5a2 2 0 1 1 4 0v10c0 5-3 8-8 8s-8-3-8-8Z" fill="#FED7AA" />
        <rect x="16.5" y="27" width="15" height="5" rx="2.5" fill="#0D9488" />
      </svg>
    ),
  },
  ankle: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M20 9v21l14 4c3 1 3 5-1 5H17c-2 0-4-2-4-4V9h7Z" fill="#FDBA74" />
        <circle cx="18" cy="30" r="3.8" fill="#0284C7" opacity="0.45" />
        <path d="M13 30h10" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 2" />
      </svg>
    ),
  },
  foot: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M21 10h9v18c0 4 4 6 8 7 3 .8 3 5-1 5H15c-4 0-6-3-5-7 1-4 4-6 8-7l3-16Z" fill="#FDBA74" />
        <circle cx="38" cy="34" r="2.2" fill="#FED7AA" />
        <circle cx="34.5" cy="32" r="1.8" fill="#FED7AA" />
        <circle cx="31.5" cy="31" r="1.5" fill="#FED7AA" />
      </svg>
    ),
  },
  tooth: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path
          d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z"
          fill="#FFFFFF"
          stroke="#0EA5E9"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M16 16c-1.5 2-1.5 5-.5 8" stroke="#BAE6FD" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  tongue: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 18c8-4 24-4 32 0-2 8-7 12-16 12s-14-4-16-12Z" fill="#9F1239" />
        <path d="M16 20h16v10a8 8 0 0 1-16 0V20Z" fill="#FB7185" />
        <line x1="24" y1="21" x2="24" y2="33" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  lip: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M7 24c5-6 11-8 14-5 2 2 4 2 6 0 3-3 9-1 14 5-5 1-9 0-17 0s-12 1-17 0Z" fill="#F43F5E" />
        <path d="M7 24c6 9 11 12 17 12s11-3 17-12c-5 2-10 2-17 2s-12 0-17-2Z" fill="#FB7185" />
        <path d="M17 30c3 1.5 7 2 11 1" stroke="#FFE4E6" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
      </svg>
    ),
  },
  forehead: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="25" r="14" fill="#FED7AA" />
        <path d="M11 21a13 13 0 0 1 26 0c-3-4-7-5-13-5s-10 1-13 5Z" fill="#92400E" />
        <rect x="15" y="17" width="18" height="7" rx="3" fill="#F59E0B" opacity="0.35" />
        <circle cx="19" cy="27" r="1.6" fill="#1E293B" />
        <circle cx="29" cy="27" r="1.6" fill="#1E293B" />
        <path d="M20 33q4 2.5 8 0" stroke="#9A3412" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  eyebrow: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 19c6-7 20-8 28-1" stroke="#451A03" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M11 30c5-6 21-6 26 0-5 6-21 6-26 0Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" />
        <circle cx="24" cy="30" r="4.8" fill="#4F46E5" />
        <circle cx="24" cy="30" r="2.3" fill="#0F172A" />
      </svg>
    ),
  },
  waist: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 10h22l-4 14 4 14H13l4-14-4-14Z" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.2" />
        <rect x="15" y="21.5" width="18" height="5" rx="2.5" fill="#7C3AED" />
        <path d="M7 24h5M36 24h5" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  skin: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="14" width="32" height="8" rx="2" fill="#FED7AA" />
        <rect x="8" y="22" width="32" height="9" rx="1" fill="#FDBA74" />
        <rect x="8" y="31" width="32" height="7" rx="2" fill="#FDE047" opacity="0.65" />
        <path d="M16 14c-1-4-3-6-5-7M28 14c1-4 3-6 5-7" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="20" cy="26" r="1.4" fill="#EA580C" />
        <circle cx="31" cy="27" r="1.2" fill="#EA580C" />
      </svg>
    ),
  },
  stomach: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M21 8v8c-8 1-11 8-9 15 2 8 10 10 17 6 8-4 11-12 7-19-2-3-5-4-8-3-1-2-1-4-1-7h-6Z" fill="#FB7185" stroke="#E11D48" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M17 24c-2 4 0 9 5 9" stroke="#FFE4E6" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.75" />
      </svg>
    ),
  },
  lung: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Trachea */}
        <path d="M24 8v12M24 19l-5 4M24 19l5 4" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Left & right lungs */}
        <path d="M20 18c-5-2-11 3-12 11-1 7 2 11 7 10 4-.8 6-4 6-9V20c0-1-.4-1.7-1-2Z" fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.4" />
        <path d="M28 18c5-2 11 3 12 11 1 7-2 11-7 10-4-.8-6-4-6-9V20c0-1 .4-1.7 1-2Z" fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.4" />
      </svg>
    ),
  },
  liver: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M9 22c0-7 8-10 18-9 8 1 13 4 12 10-1 7-11 11-22 14-5 1-8-6-8-15Z" fill="#9F1239" />
        <path d="M24 13c-1 8-2 14-3 22" stroke="#FDA4AF" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
        <path d="M14 20c3-2 7-3 12-3" stroke="#FB7185" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55" />
      </svg>
    ),
  },
  kidney: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M17 12c-5 0-8 5-8 12s3 12 8 12c4 0 6-3 6-7 0-2-2-3-2-5s2-3 2-5c0-4-2-7-6-7Z" fill="#BE123C" />
        <path d="M31 12c5 0 8 5 8 12s-3 12-8 12c-4 0-6-3-6-7 0-2 2-3 2-5s-2-3-2-5c0-4 2-7 6-7Z" fill="#E11D48" />
        <path d="M21 24l1 15M27 24l-1 15" stroke="#FDA4AF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  brain_organ: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M23 12c-5-2-9 2-9 6-4 1-6 6-3 10-2 4 1 9 6 9h6V12Z" fill="#F472B6" stroke="#DB2777" strokeWidth="1.4" />
        <path d="M25 12c5-2 9 2 9 6 4 1 6 6 3 10 2 4-1 9-6 9h-6V12Z" fill="#F472B6" stroke="#DB2777" strokeWidth="1.4" />
        <path d="M17 22q3 2 5 0M31 22q-3 2-5 0M16 30q3-2 6 0M32 30q-3-2-6 0" stroke="#9D174D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  intestine: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path
          d="M12 14h24a4 4 0 0 1 0 8H14a4 4 0 0 0 0 8h20a4 4 0 0 1 0 8H18"
          fill="none"
          stroke="#FB7185"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 14h24a4 4 0 0 1 0 8H14a4 4 0 0 0 0 8h20a4 4 0 0 1 0 8H18"
          fill="none"
          stroke="#FECDD3"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  pancreas: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 30c-1-5 3-10 9-9 8 1 16-4 20-8 2-2 4 1 2 4-4 7-12 13-22 15-5 1-8 1-9-2Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
        <path d="M15 26c7-1 14-5 21-10" stroke="#FEF3C7" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  spleen: {
    bg: "bg-purple-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M15 16c4-7 14-7 18-1 4 7 4 16-1 22-4 5-12 4-15-2-3-6-5-13-2-19Z" fill="#7E22CE" />
        <path d="M21 15c-2 5-2 11 0 16" stroke="#D8B4FE" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.6" />
      </svg>
    ),
  },
  gallbladder: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M28 9c-2 4-4 6-6 9" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M22 18c-6 4-10 10-7 16 2 5 8 7 13 4 5-3 6-10 1-16-2-2-4-3-7-4Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.5" />
        <ellipse cx="20" cy="29" rx="2.5" ry="4" transform="rotate(-20 20 29)" fill="#BBF7D0" opacity="0.65" />
      </svg>
    ),
  },
  skeleton: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="14" r="6.5" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
        <circle cx="21.5" cy="13.5" r="1.4" fill="#1E293B" />
        <circle cx="26.5" cy="13.5" r="1.4" fill="#1E293B" />
        <path d="M24 21v12M16 25h16M17 29h14M18 33h12M20 33l-2 9M28 33l2 9" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  bone: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-40 24 24)">
          <rect x="13" y="20" width="22" height="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <circle cx="12" cy="19.5" r="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <circle cx="12" cy="28.5" r="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <circle cx="36" cy="19.5" r="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <circle cx="36" cy="28.5" r="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <rect x="11" y="20.8" width="26" height="6.4" fill="#FFFFFF" />
        </g>
      </svg>
    ),
  },
  muscle: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 32c0-7 5-10 10-8 1-6 6-11 12-9 2 1 3 3 2 6l-5 1c1 6-3 14-11 15-5 1-8-1-8-5Z" fill="#E11D48" />
        <path d="M17 29c2-3 5-3 7 0" stroke="#FDA4AF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  blood: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 8c7 9 12 16 12 22a12 12 0 1 1-24 0c0-6 5-13 12-22Z" fill="#DC2626" />
        <path d="M19 30a5.5 5.5 0 0 0 4 5.5" stroke="#FCA5A5" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  spine: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <line x1="24" y1="8" x2="24" y2="40" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        {[11, 17, 23, 29, 35].map((y) => (
          <rect key={y} x="16" y={y} width="16" height="4.2" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
        ))}
      </svg>
    ),
  },

  // ==================== PLANETS & SOLAR SYSTEM ====================
  planet_generic: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="24" rx="19" ry="6" transform="rotate(-22 24 24)" fill="none" stroke="#818CF8" strokeWidth="3" />
        <circle cx="24" cy="24" r="10.5" fill="#4F46E5" />
        <path d="M15 27a19 6 -22 0 0 18-7" fill="none" stroke="#A5B4FC" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  planet_mercury: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14" fill="#94A3B8" />
        <path d="M18 12a14 14 0 0 1 18 18 14 14 0 0 1-18-18Z" fill="#64748B" opacity="0.35" />
        <circle cx="19" cy="19" r="3.2" fill="#64748B" opacity="0.6" />
        <circle cx="29" cy="22" r="2.2" fill="#64748B" opacity="0.55" />
        <circle cx="22" cy="30" r="2.8" fill="#64748B" opacity="0.55" />
        <circle cx="30" cy="31" r="1.4" fill="#475569" opacity="0.55" />
      </svg>
    ),
  },
  planet_venus: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <defs>
          <clipPath id="venusClip"><circle cx="24" cy="24" r="14.5" /></clipPath>
        </defs>
        <circle cx="24" cy="24" r="14.5" fill="#F59E0B" />
        <g clipPath="url(#venusClip)">
          <path d="M8 17c8-3 24 3 32-1" stroke="#FDE68A" strokeWidth="4" fill="none" opacity="0.7" />
          <path d="M8 25c9 4 22-4 32 1" stroke="#D97706" strokeWidth="3.5" fill="none" opacity="0.55" />
          <path d="M8 33c10-3 22 2 32-2" stroke="#FEF3C7" strokeWidth="3" fill="none" opacity="0.6" />
        </g>
      </svg>
    ),
  },
  planet_earth: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14.5" fill="#0284C7" />
        <path d="M16 14c3 1 4 4 2 7-2 2 2 4 1 8-1 3-5 4-7 1-3-4-2-12 4-16Z" fill="#22C55E" />
        <path d="M27 12c5 1 9 5 9 9-2 1-5-1-6 2 0 3 4 4 3 8-2 4-7 5-8 2-1-4 1-7-1-10-2-3-1-8 3-11Z" fill="#16A34A" />
        <path d="M15 17h7M29 29h6" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
      </svg>
    ),
  },
  planet_mars: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <defs>
          <clipPath id="marsClip"><circle cx="24" cy="24" r="14.5" /></clipPath>
        </defs>
        <circle cx="24" cy="24" r="14.5" fill="#EA580C" />
        <g clipPath="url(#marsClip)">
          <ellipse cx="24" cy="10" rx="8" ry="3.2" fill="#FFF7ED" opacity="0.88" />
          <path d="M12 24c4-2 8 2 14 0s8 0 11 2" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.55" />
          <circle cx="19" cy="30" r="2.8" fill="#C2410C" />
          <circle cx="30" cy="19" r="2.2" fill="#FDBA74" opacity="0.45" />
        </g>
      </svg>
    ),
  },
  planet_jupiter: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <defs>
          <clipPath id="jupClip"><circle cx="24" cy="24" r="15.5" /></clipPath>
        </defs>
        <circle cx="24" cy="24" r="15.5" fill="#FDE68A" />
        <g clipPath="url(#jupClip)">
          <rect x="6" y="12" width="36" height="4.2" fill="#D97706" />
          <rect x="6" y="19" width="36" height="3.5" fill="#EA580C" />
          <rect x="6" y="25" width="36" height="4" fill="#B45309" />
          <rect x="6" y="32" width="36" height="3.2" fill="#D97706" />
          {/* Great Red Spot */}
          <ellipse cx="28" cy="27" rx="4.5" ry="2.6" fill="#DC2626" />
        </g>
      </svg>
    ),
  },
  planet_saturn: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Back ring */}
        <ellipse cx="24" cy="24" rx="20" ry="6" transform="rotate(-20 24 24)" fill="none" stroke="#D97706" strokeWidth="3.2" opacity="0.65" />
        <ellipse cx="24" cy="24" rx="16.5" ry="4.5" transform="rotate(-20 24 24)" fill="none" stroke="#FEF08A" strokeWidth="1.6" opacity="0.7" />
        {/* Golden planet */}
        <circle cx="24" cy="24" r="10.5" fill="#F59E0B" />
        <path d="M14 21h20M14 26h20" stroke="#FDE68A" strokeWidth="2.2" opacity="0.55" />
        {/* Front ring sweep */}
        <path d="M5.5 30.8 A20 6 -20 0 0 42.5 17.2" fill="none" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    ),
  },
  planet_uranus: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Vertical tilted ring (Uranus rotates on its side!) */}
        <ellipse cx="24" cy="24" rx="5" ry="18.5" transform="rotate(20 24 24)" fill="none" stroke="#67E8F9" strokeWidth="2.4" opacity="0.85" />
        <circle cx="24" cy="24" r="11.5" fill="#22D3EE" />
        <path d="M16 20c3-3 11-4 15-1" stroke="#CFFAFE" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75" />
        <path d="M17.5 41.2 A5 18.5 20 0 0 30.5 6.8" fill="none" stroke="#A5F3FC" strokeWidth="2" opacity="0.9" />
      </svg>
    ),
  },
  planet_neptune: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <defs>
          <clipPath id="nepClip"><circle cx="24" cy="24" r="14.5" /></clipPath>
        </defs>
        <circle cx="24" cy="24" r="14.5" fill="#1D4ED8" />
        <g clipPath="url(#nepClip)">
          <path d="M8 18c8-2 22 2 32-1" stroke="#60A5FA" strokeWidth="3" fill="none" opacity="0.7" />
          <path d="M8 26c10 3 22-2 32 1" stroke="#3B82F6" strokeWidth="3.5" fill="none" opacity="0.75" />
          <ellipse cx="21" cy="28" rx="4" ry="2.2" fill="#1E3A8A" opacity="0.75" />
          <path d="M27 16h7" stroke="#DBEAFE" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </g>
      </svg>
    ),
  },
  planet_pluto: {
    bg: "bg-stone-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="12" fill="#A8A29E" />
        {/* Signature pale heart-shaped Tombaugh Regio */}
        <path d="M24 27c-3-2-5-4-4-6 1-1.5 3-1 4 .8 1-1.8 3-2.3 4-.8 1 2-1 4-4 6Z" fill="#F5F5F4" opacity="0.9" />
        <circle cx="17" cy="19" r="2" fill="#78716C" opacity="0.6" />
        <circle cx="30" cy="29" r="1.8" fill="#78716C" opacity="0.55" />
      </svg>
    ),
  },
  solar_system: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="24" rx="19" ry="12" fill="none" stroke="#94A3B8" strokeWidth="1.2" opacity="0.55" />
        <ellipse cx="24" cy="24" rx="12" ry="7.5" fill="none" stroke="#94A3B8" strokeWidth="1.2" opacity="0.65" />
        <circle cx="24" cy="24" r="5.5" fill="#F59E0B" />
        <circle cx="35.5" cy="21.5" r="2.2" fill="#0EA5E9" />
        <circle cx="10" cy="16" r="2.8" fill="#EA580C" />
        <circle cx="40" cy="31" r="3" fill="#D97706" />
      </svg>
    ),
  },
  asteroid: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 18l8-7 13 3 6 11-5 12-14 4-10-8 2-15Z" fill="#78716C" />
        <circle cx="21" cy="21" r="3" fill="#57534E" />
        <circle cx="30" cy="28" r="2.4" fill="#57534E" />
        <circle cx="28" cy="18" r="1.6" fill="#A8A29E" />
      </svg>
    ),
  },

  // ==================== DENTAL MEDICINE / ODONTOLOGÍA ====================
  dental_clinic: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="13" width="30" height="27" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
        <rect x="17" y="8" width="14" height="6" rx="2" fill="#0284C7" />
        <path d="M20 20c-2 0-3 2-2.5 5 .4 2.5 1.2 4 1.8 6.5.3 1 1.5 1 2 0l1-2.5a1.8 1.8 0 0 1 3.4 0l1 2.5c.5 1 1.7 1 2 0 .6-2.5 1.4-4 1.8-6.5.5-3-.5-5-2.5-5-1.5 0-2.5 1-4 1s-2.5-1-4-1Z" fill="#38BDF8" />
      </svg>
    ),
  },
  dental_doctor: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="15" r="7" fill="#FED7AA" />
        <rect x="18" y="16" width="12" height="5" rx="2.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
        <path d="M12 40v-5c0-6 24-6 24 0v5Z" fill="#0284C7" />
        <path d="M21 28h6l-3 5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  dental_chair: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="18" y="34" width="14" height="4" rx="2" fill="#64748B" />
        <rect x="23" y="27" width="4" height="8" fill="#94A3B8" />
        <path d="M12 14l6 13h17l4 4" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="10" y="9" width="6" height="5" rx="2" transform="rotate(-15 13 11.5)" fill="#38BDF8" />
      </svg>
    ),
  },
  molar: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M14 11c-4 0-7 3.5-6 10 1 5 3 8 3.5 15 .4 3 3.2 3.4 4.5 1l2.8-6 2.5 5c1 2 4.4 2 5.4 0l2.5-5 2.8 6c1.3 2.4 4.1 2 4.5-1 .5-7 2.5-10 3.5-15 1-6.5-2-10-6-10-3 0-4.5 2-6.5 2s-2.5-1.5-3.5-1.5-1.5 1.5-3.5 1.5-3.5-2-6.5-2Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M15 16c2 2 5 2 7 0M26 16c2 2 5 2 7 0" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  incisor: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10h16c1.5 0 2.5 1 2.5 3v9c0 5-4 8-6.5 15-.7 2-2.5 3-4 3s-3.3-1-4-3c-2.5-7-6.5-10-6.5-15v-9c0-2 1-3 2.5-3Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2" />
        <line x1="17" y1="15" x2="31" y2="15" stroke="#BAE6FD" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  canine_tooth: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 8l10 12c0 6-4 10-6.5 18-.5 2-2.2 3-3.5 3s-3-1-3.5-3c-2.5-8-6.5-12-6.5-18L24 8Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
        <path d="M21 15l3-3.5" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  wisdom_tooth: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 16c-4 0-6 4-5 9 .7 4 2.5 7 3.5 12 .4 2.5 3 2.8 4 .8l2-4.8a3.2 3.2 0 0 1 6 0l2 4.8c1 2 3.6 1.7 4-.8 1-5 2.8-8 3.5-12 1-5-1-9-5-9-3 0-4.5 1.8-7.5 1.8S19 16 16 16Z" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.9" />
        <path d="M35 10l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2L35 10Z" fill="#F59E0B" />
      </svg>
    ),
  },
  gum: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="21" width="32" height="16" rx="7" fill="#FB7185" />
        <path d="M12 22V13a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v9M26 22V13a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v9" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.6" />
        <path d="M10 23c4 3 10-1 14 2 4-3 10 1 14-2" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  enamel: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#E0F2FE" stroke="#06B6D4" strokeWidth="2.6" />
        <path d="M16 15l3 4M32 13l-3 5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  dentin: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" />
        <path d="M17.5 14c-3.5 0-5.5 3-4.8 7.8.5 3.5 2 6 2.8 10.5.3 1.5 2 1.8 2.8.5l2.5-5.2a3 3 0 0 1 6.4 0l2.5 5.2c.8 1.3 2.5 1 2.8-.5.8-4.5 2.3-7 2.8-10.5.7-4.8-1.3-7.8-4.8-7.8-2.5 0-4 1.5-6.5 1.5s-4-1.5-6.5-1.5Z" fill="#FDE68A" />
      </svg>
    ),
  },
  tooth_nerve: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
        <path d="M24 20c-3 0-4.5 2.5-3.5 6l-2.5 10M24 20c3 0 4.5 2.5 3.5 6l2.5 10M24 20v6" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  tooth_root: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11h30c1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" />
        <path d="M11 21l2 16c.5 3 3.5 3.5 4.8 1l3-7h6.4l3 7c1.3 2.5 4.3 2 4.8-1l2-16H11Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  jaw: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M9 17v11c0 7 7 12 15 12s15-5 15-12V17" fill="none" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="14" y="20" width="4.5" height="6.5" rx="1" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.2" />
        <rect x="19.5" y="21" width="4.5" height="6.5" rx="1" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.2" />
        <rect x="24" y="21" width="4.5" height="6.5" rx="1" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.2" />
        <rect x="29.5" y="20" width="4.5" height="6.5" rx="1" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.2" />
      </svg>
    ),
  },
  palate: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 34a14 19 0 0 1 28 0Z" fill="#FB7185" />
        <path d="M14 34a10 14 0 0 1 20 0Z" fill="#FFE4E6" opacity="0.55" />
        <path d="M18 22q6 2 12 0M17 27q7 2 14 0" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  cavity: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
        <circle cx="29" cy="19" r="5" fill="#451A03" />
        <circle cx="27.5" cy="18" r="1.4" fill="#92400E" />
      </svg>
    ),
  },
  filling: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
        <path d="M19 11c2 5 8 5 10 0" fill="#14B8A6" stroke="#0F766E" strokeWidth="1.2" />
      </svg>
    ),
  },
  root_canal: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.8" />
        <path d="M21 15l-4 20M27 15l4 20" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="24" cy="14" r="2.2" fill="#8B5CF6" />
      </svg>
    ),
  },
  extraction: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M18 19c-3 0-5 3-4.5 7 .5 3.5 2 6 2.5 10 .3 2 2.4 2.2 3.2.6l2-4.6a2.4 2.4 0 0 1 4.6 0l2 4.6c.8 1.6 2.9 1.4 3.2-.6.5-4 2-6.5 2.5-10 .5-4-1.5-7-4.5-7-2 0-3.5 1.3-5 1.3S20 19 18 19Z" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.8" />
        <path d="M24 14V7M20 10l4-4 4 4" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  dental_crown: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 22l5-10 8 7 8-7 5 10H11Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M13 24h22v8c0 5-4 8-11 8s-11-3-11-8v-8Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.8" />
      </svg>
    ),
  },
  dental_implant: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 9c-3 0-5 2.5-4.5 6.5l1 5.5h23l1-5.5C37 11.5 35 9 32 9c-3 0-5 1.8-8 1.8S19 9 16 9Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
        <path d="M19 21h10l-2 19h-6l-2-19Z" fill="#64748B" />
        <path d="M19 26h10M19.5 31h9M20 36h8" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  braces_ortho: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="16" width="8" height="16" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
        <rect x="20" y="16" width="8" height="16" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
        <rect x="32" y="16" width="8" height="16" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
        <line x1="6" y1="24" x2="42" y2="24" stroke="#4F46E5" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="10" y="21.5" width="4" height="5" rx="1" fill="#4F46E5" />
        <rect x="22" y="21.5" width="4" height="5" rx="1" fill="#4F46E5" />
        <rect x="34" y="21.5" width="4" height="5" rx="1" fill="#4F46E5" />
      </svg>
    ),
  },
  dental_braces: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 24c4-9 28-9 32 0-4 9-28 9-32 0Z" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
        <line x1="10" y1="24" x2="38" y2="24" stroke="#64748B" strokeWidth="1.8" />
        <rect x="14" y="21.5" width="4.5" height="5" rx="1" fill="#2563EB" />
        <rect x="21.8" y="21.5" width="4.5" height="5" rx="1" fill="#38BDF8" />
        <rect x="29.5" y="21.5" width="4.5" height="5" rx="1" fill="#2563EB" />
      </svg>
    ),
  },
  dental_cleaning: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 11c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="1.9" />
        <path d="M36 9l1.4 3.6L41 14l-3.6 1.4L36 19l-1.4-3.6L31 14l3.6-1.4L36 9Z" fill="#22D3EE" />
        <circle cx="12" cy="11" r="2.2" fill="#38BDF8" />
      </svg>
    ),
  },
  whitening: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 11c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.6" />
        <path d="M14 10l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2L14 10Z" fill="#FACC15" />
        <path d="M36 11l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1 1-2.4Z" fill="#38BDF8" />
      </svg>
    ),
  },
  local_anesthesia: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-42 24 24)">
          <line x1="6" y1="24" x2="15" y2="24" stroke="#475569" strokeWidth="2.2" />
          <rect x="15" y="19.5" width="18" height="9" rx="2" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.8" />
          <rect x="15" y="19.5" width="10" height="9" fill="#2DD4BF" />
          <line x1="33" y1="24" x2="40" y2="24" stroke="#475569" strokeWidth="2.6" />
          <circle cx="41.5" cy="24" r="2.2" fill="none" stroke="#475569" strokeWidth="2" />
        </g>
      </svg>
    ),
  },
  dental_xray: {
    bg: "bg-slate-800",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="11" width="32" height="26" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
        <path d="M12 22c6-4 18-4 24 0" stroke="#7DD3FC" strokeWidth="1.6" fill="none" opacity="0.5" />
        <rect x="14" y="18" width="4" height="10" rx="1.5" fill="#E0F2FE" opacity="0.85" />
        <rect x="19.5" y="17" width="4" height="11" rx="1.5" fill="#E0F2FE" opacity="0.95" />
        <rect x="24.5" y="17" width="4" height="11" rx="1.5" fill="#E0F2FE" opacity="0.95" />
        <rect x="30" y="18" width="4" height="10" rx="1.5" fill="#E0F2FE" opacity="0.85" />
      </svg>
    ),
  },
  dental_mirror: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <line x1="11" y1="39" x2="29" y2="21" stroke="#64748B" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="33" cy="16" r="7.5" fill="#BAE6FD" stroke="#475569" strokeWidth="2.4" />
        <path d="M29.5 13.5l5 5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      </svg>
    ),
  },
  dental_probe: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <line x1="11" y1="39" x2="28" y2="22" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M28 22l4-4c3-3 3-7 0-9l-2 2" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  dental_drill: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-30 24 24)">
          <rect x="8" y="21" width="22" height="6" rx="3" fill="#64748B" />
          <rect x="28" y="19" width="8" height="10" rx="2" fill="#0284C7" />
          <path d="M36 22l5 2-5 2V22Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
        </g>
      </svg>
    ),
  },
  toothbrush: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-38 24 24)">
          <rect x="6" y="24" width="36" height="5" rx="2.5" fill="#2563EB" />
          <rect x="8" y="17" width="12" height="7" rx="2" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.4" />
          <line x1="11" y1="17.5" x2="11" y2="23.5" stroke="#60A5FA" strokeWidth="1.4" />
          <line x1="14" y1="17.5" x2="14" y2="23.5" stroke="#60A5FA" strokeWidth="1.4" />
          <line x1="17" y1="17.5" x2="17" y2="23.5" stroke="#60A5FA" strokeWidth="1.4" />
        </g>
      </svg>
    ),
  },
  toothpaste: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-30 24 24)">
          <path d="M9 19h22l4 5-4 5H9V19Z" fill="#06B6D4" />
          <rect x="13" y="21.5" width="15" height="5" rx="1" fill="#FFFFFF" />
          <rect x="35" y="21.5" width="4.5" height="5" rx="1" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
        </g>
      </svg>
    ),
  },
  dental_floss: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="13" y="16" width="22" height="22" rx="6" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
        <rect x="18" y="11" width="12" height="6" rx="2" fill="#10B981" />
        <path d="M29 14c7-1 10 4 8 10s-1 9 2 12" stroke="#10B981" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="24" cy="27" r="5" fill="#D1FAE5" />
      </svg>
    ),
  },
  mouthwash: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="19" y="8" width="10" height="6" rx="1.5" fill="#0D9488" />
        <rect x="15" y="14" width="18" height="26" rx="5" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.8" />
        <rect x="15" y="22" width="18" height="14" fill="#2DD4BF" />
        <rect x="18" y="25" width="12" height="7" rx="1.5" fill="#FFFFFF" opacity="0.85" />
      </svg>
    ),
  },
  tartar: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10c-5 0-8 4-7 11 .8 6 3 9 4 16 .5 3 3.5 3.5 4.8 1l2.8-6.5a3.7 3.7 0 0 1 6.8 0l2.8 6.5c1.3 2.5 4.3 2 4.8-1 1-7 3.2-10 4-16 1-7-2-11-7-11-3.5 0-5.5 2-8 2s-4.5-2-8-2Z" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.8" />
        <path d="M13 24c4 3 18 3 22 0-2 4-5 5-11 5s-9-1-11-5Z" fill="#D97706" />
      </svg>
    ),
  },
  gingivitis: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="22" width="30" height="15" rx="6" fill="#EF4444" />
        <path d="M13 23V13a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v10M25 23V13a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v10" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
        <path d="M12 24q6 4 12 0q6 4 12 0" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  denture: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M9 22a15 10 0 0 1 30 0v5a15 11 0 0 1-30 0v-5Z" fill="#FB7185" />
        <rect x="13" y="20" width="5" height="9" rx="1.5" fill="#FFFFFF" />
        <rect x="18.7" y="20" width="5" height="9.5" rx="1.5" fill="#FFFFFF" />
        <rect x="24.3" y="20" width="5" height="9.5" rx="1.5" fill="#FFFFFF" />
        <rect x="30" y="20" width="5" height="9" rx="1.5" fill="#FFFFFF" />
      </svg>
    ),
  },
};
