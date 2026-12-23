import React from "react";
import { VocabArtEntry } from "./AnimalsArt";

export const EVERYDAY_ART: Record<string, VocabArtEntry> = {
  // === REMAINING FRUITS, VEGGIES & FOOD ===
  grapes: {
    bg: "bg-purple-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 12V7" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="28" cy="9" rx="4.5" ry="2.5" transform="rotate(-18 28 9)" fill="#16A34A" />
        {[[18,19],[24,19],[30,19],[21,25],[27,25],[24,31],[24,36]].map(([cx,cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.3" fill="#7E22CE" />
        ))}
      </svg>
    ),
  },
  cherry: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M17 29C17 17 24 11 26 9M31 29c0-11-4-17-5-20" stroke="#15803D" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="16.5" cy="31" r="7" fill="#DC2626" />
        <circle cx="31.5" cy="31" r="7" fill="#BE123C" />
        <circle cx="14.5" cy="28.5" r="1.8" fill="#FCA5A5" opacity="0.8" />
        <circle cx="29.5" cy="28.5" r="1.8" fill="#FCA5A5" opacity="0.8" />
      </svg>
    ),
  },
  lettuce: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="18" cy="24" r="9" fill="#4ADE80" />
        <circle cx="30" cy="24" r="9" fill="#4ADE80" />
        <circle cx="24" cy="18" r="9" fill="#22C55E" />
        <circle cx="24" cy="28" r="10" fill="#16A34A" />
        <path d="M24 37V22M24 31l-6-4M24 31l6-4" stroke="#DCFCE7" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  zucchini: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M35 12l4-3" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
        <rect x="8" y="21" width="32" height="10" rx="5" transform="rotate(-32 24 26)" fill="#15803D" />
        <path d="M14 31l17-11" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
  cabbage: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="25" r="14" fill="#4ADE80" stroke="#16A34A" strokeWidth="1.5" />
        <path d="M15 24c4-6 14-6 18 0M17 30c4-4 10-4 14 0M24 12c-5 5-5 19 0 25" stroke="#DCFCE7" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  spinach: {
    bg: "bg-green-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M20 39c0-8-9-11-9-20 0-6 5-10 9-10s9 4 9 10c0 9-9 12-9 20Z" fill="#15803D" />
        <path d="M29 39c0-7 8-10 8-17 0-5-4-8-8-8s-6 3-6 8" fill="#16A34A" />
        <path d="M20 13v26" stroke="#86EFAC" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  peas: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M9 32c3-14 17-22 30-19-3 14-17 22-30 19Z" fill="#16A34A" />
        <circle cx="18" cy="26" r="4" fill="#A3E635" />
        <circle cx="25" cy="22" r="4" fill="#A3E635" />
        <circle cx="32" cy="18" r="3.6" fill="#A3E635" />
      </svg>
    ),
  },
  radish: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 16c-2-5-7-7-9-5M24 16c2-5 7-7 9-5M24 16V7" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <circle cx="24" cy="27" r="10.5" fill="#E11D48" />
        <path d="M16 32c4 5 12 5 16 0-3 2-13 2-16 0Z" fill="#FFE4E6" />
        <path d="M24 37l-1 4" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  leek: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M20 24L13 8l9 13M28 24l7-16-9 13M24 24V7" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="19" y="21" width="10" height="20" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
        <rect x="19" y="21" width="10" height="7" rx="2" fill="#86EFAC" />
      </svg>
    ),
  },
  egg: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 9c-7 0-12 11-12 19a12 12 0 0 0 24 0c0-8-5-19-12-19Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <ellipse cx="19" cy="22" rx="2.2" ry="4.5" transform="rotate(15 19 22)" fill="#FFFFFF" opacity="0.8" />
      </svg>
    ),
  },
  milk: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 14l4-6h8l4 6v26H16Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="16" y="22" width="16" height="10" fill="#38BDF8" />
        <rect x="20" y="7" width="8" height="3" rx="1" fill="#0284C7" />
      </svg>
    ),
  },
  coffee: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 19h22v10a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9Z" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
        <path d="M33 22h3a4 4 0 0 1 0 8h-3" stroke="#78350F" strokeWidth="2.2" fill="none" />
        <ellipse cx="22" cy="19" rx="10" ry="2.2" fill="#78350F" />
        <path d="M18 14c-1-3 1-4 0-6M25 14c-1-3 1-4 0-6" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  juice: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M14 14h20l-2 26H16Z" fill="#FFFFFF" stroke="#FB923C" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M15.2 21h17.6l-1.5 18H16.7Z" fill="#FB923C" />
        <path d="M27 20l4-12h5" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  soup: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 23a16 14 0 0 0 32 0H8Z" fill="#EA580C" />
        <ellipse cx="24" cy="23" rx="16" ry="3.5" fill="#FBBF24" />
        <path d="M18 15c-1-2.5 1-3.5 0-5.5M24 14c-1-2.5 1-3.5 0-5.5M30 15c-1-2.5 1-3.5 0-5.5" stroke="#FB923C" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <rect x="16" y="36" width="16" height="3" rx="1.5" fill="#9A3412" />
      </svg>
    ),
  },
  rice: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 25a13 10 0 0 1 26 0Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
        <path d="M8 25a16 13 0 0 0 32 0H8Z" fill="#2563EB" />
        <rect x="16" y="37" width="16" height="3" rx="1.5" fill="#1D4ED8" />
        <circle cx="20" cy="20" r="1.2" fill="#CBD5E1" />
        <circle cx="26" cy="18" r="1.2" fill="#CBD5E1" />
        <circle cx="29" cy="22" r="1.2" fill="#CBD5E1" />
      </svg>
    ),
  },
  pasta: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 28h32l-4 10H12Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M12 28c0-7 24-7 24 0" fill="#FACC15" />
        <path d="M14 27q5-5 10 0t10 0" stroke="#CA8A04" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <circle cx="24" cy="21" r="4" fill="#DC2626" />
        <ellipse cx="29" cy="22" rx="3" ry="1.8" transform="rotate(-25 29 22)" fill="#16A34A" />
      </svg>
    ),
  },
  fishfood: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="26" rx="18" ry="10" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.4" />
        <path d="M14 25l-4-4v8l4-4Z" fill="#0284C7" />
        <ellipse cx="25" cy="25" rx="11" ry="6" fill="#0EA5E9" />
        <circle cx="32" cy="24" r="1.4" fill="#0F172A" />
        <path d="M19 23v4M24 22v6" stroke="#7DD3FC" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  ham: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 28c2-11 16-14 26-8 6 4 6 12-2 15-10 4-26 2-24-7Z" fill="#E11D48" stroke="#9F1239" strokeWidth="1.6" />
        <path d="M14 27c2-7 13-9 20-5" stroke="#FFE4E6" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M18 32c5 1 11 0 15-3" stroke="#FDA4AF" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  oil: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="20" y="7" width="8" height="4" rx="1.2" fill="#78350F" />
        <path d="M20 11h8l1 7c4 2 6 6 6 12v8a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3v-8c0-6 2-10 6-12Z" fill="#EAB308" stroke="#A16207" strokeWidth="1.5" />
        <rect x="17" y="26" width="14" height="8" rx="2" fill="#FEF9C3" />
        <circle cx="24" cy="30" r="2.2" fill="#16A34A" />
      </svg>
    ),
  },
  yogurt: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 18h22l-3 22H16Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cx="24" cy="18" rx="11" ry="3.2" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="1.5" />
        <path d="M29 18l5-10" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="16" y="26" width="16" height="7" rx="1.5" fill="#E0F2FE" />
      </svg>
    ),
  },
  salt: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 17h16l2 22H14Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="16" y="24" width="16" height="14" fill="#F1F5F9" />
        <path d="M16 17a8 8 0 0 1 16 0Z" fill="#94A3B8" />
        <circle cx="21" cy="13" r="1" fill="#0F172A" />
        <circle cx="24" cy="12" r="1" fill="#0F172A" />
        <circle cx="27" cy="13" r="1" fill="#0F172A" />
      </svg>
    ),
  },

  // === TOYS (14) ===
  ball: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M24 18l5.5 4-2.1 6.5h-6.8l-2.1-6.5Z" fill="#1E293B" />
        <path d="M24 10v8M29.5 22l7.5-3M27.4 28.5l4.5 6.5M20.6 28.5l-4.5 6.5M18.5 22L11 19" stroke="#1E293B" strokeWidth="1.6" />
      </svg>
    ),
  },
  doll: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="15" cy="16" r="4.5" fill="#92400E" />
        <circle cx="33" cy="16" r="4.5" fill="#92400E" />
        <circle cx="24" cy="16" r="7.5" fill="#FED7AA" />
        <circle cx="21.5" cy="15.5" r="1.1" fill="#1E293B" />
        <circle cx="26.5" cy="15.5" r="1.1" fill="#1E293B" />
        <path d="M22 19q2 1.8 4 0" stroke="#9A3412" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M19 24h10l6 15H13Z" fill="#EC4899" />
        <path d="M17 25l-6 6M31 25l6 6" stroke="#FED7AA" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  toycar: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 24l5-9h14l5 9Z" fill="#38BDF8" />
        <rect x="7" y="22" width="34" height="11" rx="4" fill="#2563EB" />
        <circle cx="15" cy="34" r="4.5" fill="#1E293B" />
        <circle cx="33" cy="34" r="4.5" fill="#1E293B" />
        <circle cx="15" cy="34" r="2" fill="#CBD5E1" />
        <circle cx="33" cy="34" r="2" fill="#CBD5E1" />
      </svg>
    ),
  },
  train: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="29" y="10" width="6" height="9" rx="1" fill="#334155" />
        <rect x="10" y="15" width="14" height="18" rx="2" fill="#EF4444" />
        <rect x="22" y="19" width="17" height="14" rx="2" fill="#2563EB" />
        <rect x="13" y="18" width="7" height="6" rx="1" fill="#BAE6FD" />
        <circle cx="16" cy="35" r="4" fill="#1E293B" />
        <circle cx="28" cy="35" r="4" fill="#1E293B" />
        <circle cx="36" cy="35" r="4" fill="#1E293B" />
      </svg>
    ),
  },
  teddy: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="15" cy="13" r="4.2" fill="#B45309" />
        <circle cx="33" cy="13" r="4.2" fill="#B45309" />
        <ellipse cx="24" cy="32" rx="9" ry="9" fill="#D97706" />
        <ellipse cx="24" cy="32" rx="5" ry="5.5" fill="#FDE68A" />
        <circle cx="24" cy="19" r="8.5" fill="#D97706" />
        <ellipse cx="24" cy="21.5" rx="4" ry="3" fill="#FDE68A" />
        <circle cx="21" cy="17.5" r="1.4" fill="#1E293B" />
        <circle cx="27" cy="17.5" r="1.4" fill="#1E293B" />
        <circle cx="24" cy="20.5" r="1.3" fill="#1E293B" />
        <path d="M13 27c-3 2-3 7 0 8M35 27c3 2 3 7 0 8" stroke="#B45309" strokeWidth="4" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  puzzle: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 18h7a3.5 3.5 0 1 1 7 0h7v7a3.5 3.5 0 1 1 0 7v7H13v-7a3.5 3.5 0 1 0 0-7Z" fill="#8B5CF6" />
        <path d="M13 18h7a3.5 3.5 0 1 1 7 0h7" stroke="#C4B5FD" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  blocks: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="25" width="14" height="14" rx="2.5" fill="#EF4444" />
        <rect x="25" y="25" width="14" height="14" rx="2.5" fill="#2563EB" />
        <rect x="17" y="10" width="14" height="14" rx="2.5" fill="#FACC15" />
        <text x="16" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">A</text>
        <text x="32" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">B</text>
        <text x="24" y="20" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="bold">C</text>
      </svg>
    ),
  },
  bike: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="13" cy="31" r="7" stroke="#1E293B" strokeWidth="2.6" fill="none" />
        <circle cx="35" cy="31" r="7" stroke="#1E293B" strokeWidth="2.6" fill="none" />
        <path d="M13 31l9-12h10l3 12M22 19l-2-5h-4M32 19l-1-5h4M13 31h12l7-12" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  kite: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 7l12 14-12 14-12-14Z" fill="#0EA5E9" />
        <path d="M24 7l12 14H24Z" fill="#FACC15" />
        <path d="M24 7v28M12 21h24" stroke="#FFFFFF" strokeWidth="1.6" />
        <path d="M24 35c-4 3 4 5-2 8" stroke="#EF4444" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  robot: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <line x1="24" y1="7" x2="24" y2="14" stroke="#475569" strokeWidth="2.4" />
        <circle cx="24" cy="7" r="2.5" fill="#EF4444" />
        <rect x="11" y="14" width="26" height="22" rx="5" fill="#64748B" />
        <rect x="15" y="19" width="18" height="8" rx="3" fill="#0F172A" />
        <circle cx="20" cy="23" r="2.1" fill="#38BDF8" />
        <circle cx="28" cy="23" r="2.1" fill="#38BDF8" />
        <rect x="19" y="30" width="10" height="2.5" rx="1" fill="#CBD5E1" />
        <rect x="7" y="21" width="4" height="8" rx="1.5" fill="#475569" />
        <rect x="37" y="21" width="4" height="8" rx="1.5" fill="#475569" />
      </svg>
    ),
  },
  cards: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="12" width="18" height="25" rx="3" transform="rotate(-10 19 24)" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.4" />
        <rect x="19" y="11" width="19" height="26" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
        <path d="M28.5 18l4.5 6-4.5 6-4.5-6Z" fill="#DC2626" />
      </svg>
    ),
  },
  slide: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 38V14M12 19h5M12 26h5M12 33h5" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 14h6l19 22h-6L15 18Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  swing: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 38L16 10h16l8 28" stroke="#0F766E" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="20" y1="10" x2="20" y2="30" stroke="#475569" strokeWidth="1.6" />
        <line x1="28" y1="10" x2="28" y2="30" stroke="#475569" strokeWidth="1.6" />
        <rect x="17" y="30" width="14" height="4" rx="2" fill="#F97316" />
      </svg>
    ),
  },
  drum: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="19" width="26" height="17" rx="3" fill="#E11D48" />
        <path d="M13 21l5 13 6-13 6 13 5-13" stroke="#FEF08A" strokeWidth="1.8" fill="none" />
        <ellipse cx="24" cy="19" rx="13" ry="4.5" fill="#FEF3C7" stroke="#9F1239" strokeWidth="1.5" />
        <path d="M14 10l12 9M34 10l-9 8" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },

  // === HOME (14) ===
  table: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="16" width="34" height="6" rx="2" fill="#B45309" />
        <rect x="11" y="22" width="4" height="16" rx="1" fill="#78350F" />
        <rect x="33" y="22" width="4" height="16" rx="1" fill="#78350F" />
      </svg>
    ),
  },
  chair: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="14" y="10" width="4" height="29" rx="1.5" fill="#78350F" />
        <rect x="14" y="10" width="20" height="6" rx="2" fill="#B45309" />
        <rect x="14" y="25" width="21" height="4.5" rx="1.5" fill="#B45309" />
        <rect x="30" y="29" width="4" height="10" rx="1.2" fill="#78350F" />
      </svg>
    ),
  },
  bed: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="15" width="4" height="22" rx="1.5" fill="#475569" />
        <rect x="37" y="22" width="4" height="15" rx="1.5" fill="#475569" />
        <rect x="11" y="23" width="26" height="10" rx="2" fill="#6366F1" />
        <rect x="12" y="18" width="9" height="5" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="10" y="30" width="28" height="4" rx="1" fill="#475569" />
      </svg>
    ),
  },
  door: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="13" y="8" width="22" height="32" rx="2" fill="#B45309" />
        <rect x="17" y="12" width="14" height="11" rx="1.2" fill="#D97706" />
        <rect x="17" y="26" width="14" height="10" rx="1.2" fill="#D97706" />
        <circle cx="30.5" cy="25" r="2" fill="#FACC15" />
      </svg>
    ),
  },
  window: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="10" width="30" height="28" rx="2.5" fill="#7DD3FC" stroke="#475569" strokeWidth="2.5" />
        <line x1="24" y1="10" x2="24" y2="38" stroke="#475569" strokeWidth="2.4" />
        <line x1="9" y1="24" x2="39" y2="24" stroke="#475569" strokeWidth="2.4" />
      </svg>
    ),
  },
  kitchen: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="12" width="28" height="27" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.6" />
        <rect x="14" y="23" width="20" height="12" rx="2" fill="#334155" />
        <circle cx="17" cy="17" r="2.2" fill="#0F172A" />
        <circle cx="24" cy="17" r="2.2" fill="#0F172A" />
        <circle cx="31" cy="17" r="2.2" fill="#0F172A" />
      </svg>
    ),
  },
  bath: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 23h26v6a8 8 0 0 1-8 8H19a8 8 0 0 1-8-8Z" fill="#FFFFFF" stroke="#0891B2" strokeWidth="2" />
        <path d="M14 23v-8a4 4 0 0 1 8 0" stroke="#64748B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="28" cy="19" r="2.5" fill="#A5F3FC" />
        <circle cx="33" cy="16" r="1.8" fill="#A5F3FC" />
      </svg>
    ),
  },
  bedroom: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="22" width="28" height="14" rx="2.5" fill="#8B5CF6" />
        <rect x="10" y="18" width="10" height="5" rx="2" fill="#FFFFFF" />
        <circle cx="39" cy="14" r="3" fill="#FACC15" />
        <line x1="39" y1="17" x2="39" y2="26" stroke="#475569" strokeWidth="2" />
        <rect x="36" y="26" width="6" height="9" rx="1" fill="#A78BFA" />
      </svg>
    ),
  },
  sofa: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="15" width="28" height="14" rx="4" fill="#2563EB" />
        <rect x="7" y="22" width="34" height="11" rx="3.5" fill="#3B82F6" />
        <rect x="11" y="33" width="4" height="4" rx="1" fill="#1E293B" />
        <rect x="33" y="33" width="4" height="4" rx="1" fill="#1E293B" />
      </svg>
    ),
  },
  lamp: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 11h16l5 13H11Z" fill="#FBBF24" />
        <line x1="24" y1="24" x2="24" y2="36" stroke="#475569" strokeWidth="3" />
        <ellipse cx="24" cy="37" rx="9" ry="3" fill="#334155" />
      </svg>
    ),
  },
  mirror: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="24" rx="12" ry="16" fill="#BAE6FD" stroke="#92400E" strokeWidth="3" />
        <path d="M18 17l10 10M16 23l8 8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      </svg>
    ),
  },
  key: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="16" cy="24" r="7.5" fill="none" stroke="#D97706" strokeWidth="4" />
        <path d="M23 24h16M33 24v5M37 24v4" stroke="#D97706" strokeWidth="3.6" strokeLinecap="round" />
      </svg>
    ),
  },
  pillow: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M9 17c5-2 25-2 30 0 2 5 2 10 0 15-5 2-25 2-30 0-2-5-2-10 0-15Z" fill="#E0E7FF" stroke="#6366F1" strokeWidth="2" />
        <path d="M17 24q7 3 14 0" stroke="#818CF8" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  clock: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
        <path d="M24 15v9l6 4" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <circle cx="24" cy="24" r="1.8" fill="#1D4ED8" />
      </svg>
    ),
  },

  // === CLOTHES (14) ===
  tshirt: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 12l8 4 8-4 8 6-4 7-4-2v16H16V23l-4 2-4-7Z" fill="#0EA5E9" />
      </svg>
    ),
  },
  shirt: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 11l8 5 8-5 8 7-4 6-4-2v17H16V22l-4 2-4-6Z" fill="#2563EB" />
        <path d="M24 16v23" stroke="#BFDBFE" strokeWidth="1.8" />
        <path d="M18 11l6 5 6-5" stroke="#FFFFFF" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  pants: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M14 10h20l3 29h-9l-4-17-4 17h-9Z" fill="#334155" />
        <rect x="14" y="10" width="20" height="4" fill="#1E293B" />
      </svg>
    ),
  },
  dress: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M18 10h4l2 4 2-4h4l-1 10 9 19H10l9-19Z" fill="#EC4899" />
        <rect x="18" y="19" width="12" height="2.5" fill="#FBCFE8" />
      </svg>
    ),
  },
  skirt: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M15 14h18l6 24H9Z" fill="#F43F5E" />
        <rect x="15" y="14" width="18" height="3.5" fill="#9F1239" />
        <path d="M20 18l-2 19M28 18l2 19" stroke="#FDA4AF" strokeWidth="1.5" />
      </svg>
    ),
  },
  jacket: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 11h16l8 9-5 6-3-3v15H16V23l-3 3-5-6Z" fill="#4338CA" />
        <line x1="24" y1="11" x2="24" y2="38" stroke="#E0E7FF" strokeWidth="2.2" />
      </svg>
    ),
  },
  coat: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M17 9h14l7 10-4 5-2-2v18H16V22l-2 2-4-5Z" fill="#92400E" />
        <path d="M21 9l3 9 3-9" fill="#D97706" />
        <circle cx="24" cy="24" r="1.4" fill="#FDE68A" />
        <circle cx="24" cy="30" r="1.4" fill="#FDE68A" />
      </svg>
    ),
  },
  shoe: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 31h32v4a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2Z" fill="#E2E8F0" />
        <path d="M9 21l7-4 8 7c5 2 14 2 15 7H9Z" fill="#B45309" />
      </svg>
    ),
  },
  sock: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M19 10h11v17c0 3 2 5 6 7 3 2 2 7-3 7-7 0-14-4-14-12Z" fill="#14B8A6" />
        <rect x="19" y="10" width="11" height="4.5" fill="#0F766E" />
      </svg>
    ),
  },
  hat: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="30" rx="18" ry="4.5" fill="#D97706" />
        <path d="M14 29c0-11 4-15 10-15s10 4 10 15Z" fill="#F59E0B" />
        <rect x="14" y="25" width="20" height="4" fill="#78350F" />
      </svg>
    ),
  },
  scarf: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="14" width="30" height="9" rx="4.5" fill="#E11D48" />
        <rect x="26" y="20" width="9" height="19" rx="2.5" fill="#BE123C" />
        <path d="M27 38v4M30.5 38v4M34 38v4" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  glove: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 32V18a2 2 0 1 1 4 0v6-9a2 2 0 1 1 4 0v9-10a2 2 0 1 1 4 0v11-7a2 2 0 1 1 4 0v14c0 6-4 9-8 9s-8-3-8-9Z" fill="#2563EB" />
        <path d="M16 29l-5-4a2 2 0 0 1 3-2.5l4 4" fill="#2563EB" />
      </svg>
    ),
  },
  belt: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="5" y="20" width="38" height="8" rx="2" fill="#78350F" />
        <rect x="19" y="17" width="10" height="14" rx="2.5" fill="none" stroke="#F59E0B" strokeWidth="3.2" />
        <line x1="23" y1="24" x2="29" y2="24" stroke="#F59E0B" strokeWidth="2.4" />
      </svg>
    ),
  },
  glasses: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="15" cy="25" r="7.5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2.8" />
        <circle cx="33" cy="25" r="7.5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2.8" />
        <path d="M22.5 25q1.5-2 3 0M7.5 23l-2-3M40.5 23l2-3" stroke="#1E293B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },

  // === BODY (14) ===
  head: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 39v-5a12 12 0 1 1 16 0v5Z" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.5" />
        <path d="M14 21c0-9 20-11 20 0-3-4-17-4-20 0Z" fill="#78350F" />
      </svg>
    ),
  },
  face: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.4" />
        <circle cx="19" cy="21" r="1.8" fill="#1E293B" />
        <circle cx="29" cy="21" r="1.8" fill="#1E293B" />
        <path d="M24 22v4" stroke="#C2410C" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M19 30q5 4 10 0" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  eye: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M6 24c5-9 12-12 18-12s13 3 18 12c-5 9-12 12-18 12S11 33 6 24Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="24" cy="24" r="7" fill="#2563EB" />
        <circle cx="24" cy="24" r="3.2" fill="#0F172A" />
        <circle cx="21.5" cy="21.5" r="1.6" fill="#FFFFFF" />
      </svg>
    ),
  },
  ear: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M17 18c0-8 15-9 15 2 0 7-4 10-4 15a5 5 0 0 1-9 2" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
        <path d="M22 20c0-4 6-4 6 1s-4 5-4 9" fill="none" stroke="#FDBA74" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  nose: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 11c0 8-1 14-5 19-3 3.5-1 8 5 8s8-4.5 5-8" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="21" cy="34" r="1.4" fill="#9A3412" />
        <circle cx="27" cy="34" r="1.4" fill="#9A3412" />
      </svg>
    ),
  },
  mouth: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 24c4-5 10-6 16-2 6-4 12-3 16 2-5 9-11 12-16 12S13 33 8 24Z" fill="#E11D48" />
        <path d="M11 24h26" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  hand: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 32V16a2.2 2.2 0 1 1 4.4 0v8-12a2.2 2.2 0 1 1 4.4 0v11-11a2.2 2.2 0 1 1 4.4 0v12-8a2.2 2.2 0 1 1 4.4 0v16c0 6-4 10-9 10s-8.6-4-8.6-10Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.4" />
        <path d="M16 28l-5-4a2 2 0 1 1 2.8-2.8l3.5 3.5" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.4" />
      </svg>
    ),
  },
  finger: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M20 38V14a4 4 0 1 1 8 0v24Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.6" />
        <rect x="21.5" y="12" width="5" height="6" rx="2.5" fill="#FFEDD5" />
        <path d="M20 26h8" stroke="#C2410C" strokeWidth="1.5" />
      </svg>
    ),
  },
  arm: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 32c0-7 6-9 13-9h9l-4-10a3.5 3.5 0 1 1 6.5-2.5l6 14c1.5 3.5-1 8-5 8H19c-4 0-7-2-7-6Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.5" />
      </svg>
    ),
  },
  leg: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M19 9h9l-2 25h8a3.5 3.5 0 0 1 0 7H19a3 3 0 0 1-3-3Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  knee: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 10l12 12-10 17" stroke="#FDBA74" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="29" cy="22" r="5" fill="#EF4444" opacity="0.25" stroke="#EF4444" strokeWidth="1.6" />
      </svg>
    ),
  },
  heart: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 39S9 29 9 18a8.5 8.5 0 0 1 15-5.3A8.5 8.5 0 0 1 39 18c0 11-15 21-15 21Z" fill="#E11D48" />
        <path d="M15 16c-1.5 2-1.5 4.5 0 6" stroke="#FDA4AF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  back: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="11" r="5" fill="#94A3B8" />
        <path d="M12 22c0-5 24-5 24 0l-3 18H15Z" fill="#6366F1" />
        <path d="M24 19v19M19 25h10M20 31h8" stroke="#E0E7FF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  hair: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 38c-2-10-1-27 11-27s13 17 11 27c-3-4-5-16-11-16s-8 12-11 16Z" fill="#78350F" />
        <path d="M18 17c3 2 9 2 12 0" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },

  // === EMOTIONS (14 clean minimalist vector faces — NO emojis) ===
  emo_happy: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.6" />
        <circle cx="18.5" cy="20.5" r="2" fill="#1E293B" />
        <circle cx="29.5" cy="20.5" r="2" fill="#1E293B" />
        <path d="M16 28q8 8 16 0" stroke="#78350F" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_sad: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.6" />
        <circle cx="18.5" cy="20.5" r="2" fill="#1E293B" />
        <circle cx="29.5" cy="20.5" r="2" fill="#1E293B" />
        <path d="M17 32q7-6 14 0" stroke="#1E3A8A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M31 24l1.5 4.5a1.5 1.5 0 0 1-3 0Z" fill="#2563EB" />
      </svg>
    ),
  },
  emo_angry: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#FCA5A5" stroke="#DC2626" strokeWidth="1.6" />
        <path d="M15 18l6 3M33 18l-6 3" stroke="#7F1D1D" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="19" cy="22.5" r="1.9" fill="#1E293B" />
        <circle cx="29" cy="22.5" r="1.9" fill="#1E293B" />
        <path d="M17 32q7-5 14 0" stroke="#7F1D1D" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_surprised: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1.6" />
        <path d="M15 16q3-3 6 0M27 16q3-3 6 0" stroke="#4C1D95" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="19" cy="21" r="2.2" fill="#1E293B" />
        <circle cx="29" cy="21" r="2.2" fill="#1E293B" />
        <ellipse cx="24" cy="31" rx="3.8" ry="4.5" fill="#4C1D95" />
      </svg>
    ),
  },
  emo_scared: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#C7D2FE" stroke="#4338CA" strokeWidth="1.6" />
        <circle cx="18.5" cy="20.5" r="3" fill="#FFFFFF" />
        <circle cx="29.5" cy="20.5" r="3" fill="#FFFFFF" />
        <circle cx="18.5" cy="20.5" r="1.4" fill="#0F172A" />
        <circle cx="29.5" cy="20.5" r="1.4" fill="#0F172A" />
        <path d="M17 31q3.5-3 7 0t7 0" stroke="#312E81" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_tired: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.6" />
        <path d="M15 21q3.5 3 7 0M26 21q3.5 3 7 0" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <ellipse cx="24" cy="31" rx="4.5" ry="3" fill="#475569" />
      </svg>
    ),
  },
  emo_calm: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#BBF7D0" stroke="#16A34A" strokeWidth="1.6" />
        <path d="M15.5 21q3-2.5 6 0M26.5 21q3-2.5 6 0" stroke="#14532D" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M18 29q6 4 12 0" stroke="#14532D" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_nervous: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" />
        <circle cx="18.5" cy="20.5" r="2" fill="#1E293B" />
        <circle cx="29.5" cy="20.5" r="2" fill="#1E293B" />
        <path d="M16 31l3-2 3 2 3-2 3 2 3-2" stroke="#92400E" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M35 12l2 5a2 2 0 0 1-4 0Z" fill="#38BDF8" />
      </svg>
    ),
  },
  emo_proud: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.6" />
        <path d="M15 21l3-3 3 3M27 21l3-3 3 3" stroke="#78350F" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 28q8 7 16 0" stroke="#78350F" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_bored: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
        <line x1="15" y1="21" x2="21.5" y2="21" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="26.5" y1="21" x2="33" y2="21" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="18" y1="30" x2="30" y2="30" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_worried: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
        <path d="M15 19l5-2M33 19l-5-2" stroke="#0C4A6E" strokeWidth="2" strokeLinecap="round" />
        <circle cx="19" cy="22.5" r="1.9" fill="#1E293B" />
        <circle cx="29" cy="22.5" r="1.9" fill="#1E293B" />
        <path d="M18 32q6-4 12 0" stroke="#0C4A6E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_love: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.6" />
        <path d="M18.5 23s-4-2.8-4-5.5a2.3 2.3 0 0 1 4-1.5 2.3 2.3 0 0 1 4 1.5c0 2.7-4 5.5-4 5.5Z" fill="#E11D48" />
        <path d="M29.5 23s-4-2.8-4-5.5a2.3 2.3 0 0 1 4-1.5 2.3 2.3 0 0 1 4 1.5c0 2.7-4 5.5-4 5.5Z" fill="#E11D48" />
        <path d="M18 29q6 5 12 0" stroke="#9D174D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_confused: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#99F6E4" stroke="#0D9488" strokeWidth="1.6" />
        <circle cx="18.5" cy="21" r="2" fill="#1E293B" />
        <circle cx="29.5" cy="19.5" r="2" fill="#1E293B" />
        <path d="M17 31l14-2" stroke="#134E4A" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M27 16h5" stroke="#134E4A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  emo_grateful: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="15" fill="#A7F3D0" stroke="#059669" strokeWidth="1.6" />
        <path d="M15.5 21q3-3 6 0M26.5 21q3-3 6 0" stroke="#064E3B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M17 28q7 7 14 0" stroke="#064E3B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="14.5" cy="26" r="2.2" fill="#FDA4AF" opacity="0.8" />
        <circle cx="33.5" cy="26" r="2.2" fill="#FDA4AF" opacity="0.8" />
      </svg>
    ),
  },
};
