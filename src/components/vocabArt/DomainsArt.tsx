import React from "react";
import { VocabArtEntry } from "./AnimalsArt";

export const DOMAINS_ART: Record<string, VocabArtEntry> = {
  // === MEDICAL (18) ===
  hospital: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="12" width="28" height="28" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
        <rect x="18" y="8" width="12" height="6" rx="1.5" fill="#E11D48" />
        <path d="M24 17v10M19 22h10" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="20" y="31" width="8" height="9" rx="1" fill="#BAE6FD" />
      </svg>
    ),
  },
  doctor: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="15" r="7" fill="#FED7AA" />
        <path d="M12 40v-6c0-5 24-5 24 0v6Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
        <path d="M19 26v6a5 5 0 0 0 10 0v-6" stroke="#2563EB" strokeWidth="2.2" fill="none" />
        <circle cx="24" cy="35" r="2.2" fill="#2563EB" />
        <rect x="21" y="9" width="6" height="3.5" rx="0.8" fill="#E11D48" />
      </svg>
    ),
  },
  nurse: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 11l3-4h10l3 4Z" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.4" />
        <path d="M24 8v3M22.5 9.5h3" stroke="#E11D48" strokeWidth="1.6" />
        <circle cx="24" cy="18" r="7" fill="#FED7AA" />
        <path d="M12 40v-5c0-6 24-6 24 0v5Z" fill="#38BDF8" />
        <path d="M21 29h6l-3 5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  pharmacy: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="10" width="28" height="28" rx="6" fill="#16A34A" />
        <path d="M24 16v16M16 24h16" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
      </svg>
    ),
  },
  pill: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-38 24 24)">
          <rect x="9" y="17" width="15" height="14" rx="7" fill="#E11D48" />
          <rect x="24" y="17" width="15" height="14" rx="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="21" y="17" width="6" height="14" fill="#E11D48" />
        </g>
      </svg>
    ),
  },
  prescription: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="12" y="8" width="24" height="32" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
        <text x="16" y="20" fill="#2563EB" fontSize="10" fontWeight="bold">Rx</text>
        <path d="M17 26h14M17 31h14M17 36h9" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  thermometer: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="20" y="7" width="8" height="25" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
        <circle cx="24" cy="34" r="6.5" fill="#E11D48" />
        <rect x="22.3" y="17" width="3.4" height="15" rx="1.5" fill="#E11D48" />
      </svg>
    ),
  },
  bandage: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-35 24 24)">
          <rect x="6" y="17" width="36" height="14" rx="7" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" />
          <rect x="18" y="17" width="12" height="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
          <circle cx="22" cy="22" r="1" fill="#B45309" />
          <circle cx="26" cy="22" r="1" fill="#B45309" />
          <circle cx="22" cy="26" r="1" fill="#B45309" />
          <circle cx="26" cy="26" r="1" fill="#B45309" />
        </g>
      </svg>
    ),
  },
  syringe: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-45 24 24)">
          <line x1="6" y1="24" x2="14" y2="24" stroke="#475569" strokeWidth="2" />
          <rect x="14" y="19" width="18" height="10" rx="2" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="14" y="19" width="10" height="10" fill="#38BDF8" />
          <line x1="32" y1="24" x2="40" y2="24" stroke="#475569" strokeWidth="2.8" />
          <line x1="40" y1="19" x2="40" y2="29" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    ),
  },
  ambulance: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="16" width="24" height="18" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" />
        <path d="M30 20h7l5 7v7H30Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M18 20v10M13 25h10" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="20" y="12" width="5" height="4" rx="1.5" fill="#2563EB" />
        <circle cx="15" cy="35" r="4" fill="#1E293B" />
        <circle cx="35" cy="35" r="4" fill="#1E293B" />
      </svg>
    ),
  },
  vaccine: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="16" y="18" width="16" height="21" rx="3" fill="#FFFFFF" stroke="#16A34A" strokeWidth="1.8" />
        <rect x="18" y="11" width="12" height="7" rx="1.5" fill="#16A34A" />
        <rect x="16" y="25" width="16" height="9" fill="#BBF7D0" />
        <path d="M24 27v5M21.5 29.5h5" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  fever: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="25" r="14" fill="#FCA5A5" stroke="#DC2626" strokeWidth="1.6" />
        <circle cx="19" cy="22" r="1.8" fill="#1E293B" />
        <circle cx="29" cy="22" r="1.8" fill="#1E293B" />
        <path d="M18 32q6-4 12 0" stroke="#7F1D1D" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <rect x="26" y="27" width="13" height="3.2" rx="1.5" transform="rotate(-12 32 28)" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
      </svg>
    ),
  },
  cough: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="20" cy="24" r="11" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.5" />
        <circle cx="23" cy="21" r="1.7" fill="#1E293B" />
        <path d="M28 28h12M31 23l8-3M31 33l8 3" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  xray: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="9" width="28" height="30" rx="3" fill="#0F172A" />
        <path d="M24 14v20M16 19c4 0 12 0 16 0M15 24c4 1 14 1 18 0M17 29c3 1 11 1 14 0" stroke="#7DD3FC" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  stethoscope: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 11v11a8 8 0 0 0 16 0V11" stroke="#2563EB" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M21 30v4a7 7 0 0 0 14 0v-6" stroke="#2563EB" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="35" cy="24" r="4.5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2" />
      </svg>
    ),
  },
  firstaid: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="17" y="10" width="14" height="6" rx="2" fill="none" stroke="#64748B" strokeWidth="2.8" />
        <rect x="7" y="15" width="34" height="24" rx="4" fill="#E11D48" />
        <path d="M24 21v12M18 27h12" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
      </svg>
    ),
  },
  allergy: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="9" fill="#FACC15" />
        {[0,45,90,135,180,225,270,315].map((d) => (
          <line key={d} x1={24 + Math.cos(d*Math.PI/180)*11} y1={24 + Math.sin(d*Math.PI/180)*11} x2={24 + Math.cos(d*Math.PI/180)*16} y2={24 + Math.sin(d*Math.PI/180)*16} stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
        ))}
      </svg>
    ),
  },
  appointment: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="12" width="30" height="27" rx="4" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
        <rect x="9" y="12" width="30" height="8" rx="3" fill="#4F46E5" />
        <path d="M17 8v6M31 8v6" stroke="#312E81" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M19 29l4 4 7-8" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },

  // === PROFESSIONS (16) ===
  teacher: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="10" width="34" height="22" rx="2.5" fill="#065F46" stroke="#92400E" strokeWidth="2.4" />
        <path d="M13 17h12M13 23h20" stroke="#DCFCE7" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M24 32v9M16 41h16" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  engineer: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 28a14 14 0 0 1 28 0Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        <rect x="7" y="28" width="34" height="5" rx="2.5" fill="#EAB308" />
        <rect x="21" y="12" width="6" height="12" rx="2" fill="#FEF08A" />
      </svg>
    ),
  },
  architect: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="10" width="32" height="28" rx="3" fill="#2563EB" />
        <path d="M14 31L24 15l10 16Z" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
        <path d="M18 26h12M14 31h20" stroke="#BFDBFE" strokeWidth="1.6" />
      </svg>
    ),
  },
  lawyer: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 10v28M14 38h20M11 16h26" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M11 16l-4 11h8ZM37 16l-4 11h8Z" fill="#F59E0B" />
      </svg>
    ),
  },
  chef: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="16" cy="18" r="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="24" cy="14" r="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="32" cy="18" r="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="14" y="23" width="20" height="14" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="14" y="31" width="20" height="6" fill="#E2E8F0" />
      </svg>
    ),
  },
  firefighter: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 29a14 14 0 0 1 28 0l4 5H6Z" fill="#DC2626" />
        <path d="M24 11l-4 9h8Z" fill="#FACC15" />
        <rect x="19" y="20" width="10" height="8" rx="2" fill="#FDE047" />
      </svg>
    ),
  },
  police: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 8l14 6v10c0 10-7 15-14 18-7-3-14-8-14-18V14Z" fill="#1E3A8A" stroke="#FACC15" strokeWidth="2" />
        <path d="M24 17l2.5 5 5.5.8-4 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-4-3.8 5.5-.8Z" fill="#FACC15" />
      </svg>
    ),
  },
  pilot: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M7 22l17-9 17 9-5 7H12Z" fill="#1E3A8A" />
        <rect x="12" y="28" width="24" height="5" rx="2" fill="#0F172A" />
        <circle cx="24" cy="21" r="3" fill="#FACC15" />
      </svg>
    ),
  },
  journalist: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="18" y="8" width="12" height="19" rx="6" fill="#475569" />
        <path d="M13 22a11 11 0 0 0 22 0" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M24 33v7M17 40h14" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  waiter: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 31a16 14 0 0 1 32 0H8Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
        <circle cx="24" cy="14" r="2.8" fill="#475569" />
        <rect x="5" y="31" width="38" height="4" rx="2" fill="#334155" />
      </svg>
    ),
  },
  painter: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 9C14 9 8 16 8 24s6 15 16 15c3 0 5-2 5-4 0-3-3-4-2-6 1-3 5-2 8-2 3 0 5-2 5-5 0-7-7-13-16-13Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.6" />
        <circle cx="17" cy="18" r="2.8" fill="#EF4444" />
        <circle cx="25" cy="15" r="2.8" fill="#2563EB" />
        <circle cx="15" cy="27" r="2.8" fill="#22C55E" />
        <circle cx="21" cy="33" r="2.5" fill="#9333EA" />
      </svg>
    ),
  },
  musician: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M20 33V13l17-4v20" stroke="#7C3AED" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="16" cy="34" rx="5.5" ry="4" fill="#7C3AED" />
        <ellipse cx="33" cy="30" rx="5.5" ry="4" fill="#7C3AED" />
      </svg>
    ),
  },
  dentist: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 12c-5 0-7 5-6 11 1 7 3 16 7 16 2 0 3-5 4-9h6c1 4 2 9 4 9 4 0 6-9 7-16 1-6-1-11-6-11-3 0-5 2-8 2s-5-2-8-2Z" fill="#FFFFFF" stroke="#0891B2" strokeWidth="2" />
      </svg>
    ),
  },
  carpenter: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-38 24 24)">
          <rect x="21" y="16" width="6" height="26" rx="2" fill="#B45309" />
          <path d="M12 10h20l4 5-4 3H12Z" fill="#64748B" />
        </g>
      </svg>
    ),
  },
  photographer: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 15l3-4h10l3 4h6a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3Z" fill="#334155" />
        <circle cx="24" cy="26" r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />
      </svg>
    ),
  },
  farmer: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 39V10" stroke="#CA8A04" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="18" cy="18" rx="4" ry="2.2" transform="rotate(-35 18 18)" fill="#EAB308" />
        <ellipse cx="30" cy="18" rx="4" ry="2.2" transform="rotate(35 30 18)" fill="#EAB308" />
        <ellipse cx="18" cy="26" rx="4" ry="2.2" transform="rotate(-35 18 26)" fill="#EAB308" />
        <ellipse cx="30" cy="26" rx="4" ry="2.2" transform="rotate(35 30 26)" fill="#EAB308" />
      </svg>
    ),
  },

  // === TRANSPORT (16) ===
  car: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 23l5-8h14l5 8Z" fill="#FCA5A5" />
        <rect x="7" y="21" width="34" height="12" rx="4" fill="#DC2626" />
        <circle cx="15" cy="34" r="4.5" fill="#1E293B" />
        <circle cx="33" cy="34" r="4.5" fill="#1E293B" />
      </svg>
    ),
  },
  bus: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="12" width="34" height="22" rx="4" fill="#F59E0B" />
        <rect x="11" y="16" width="8" height="8" rx="1.5" fill="#E0F2FE" />
        <rect x="21" y="16" width="8" height="8" rx="1.5" fill="#E0F2FE" />
        <rect x="31" y="16" width="6" height="8" rx="1.5" fill="#E0F2FE" />
        <circle cx="15" cy="35" r="4" fill="#1E293B" />
        <circle cx="33" cy="35" r="4" fill="#1E293B" />
      </svg>
    ),
  },
  subway: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="12" y="9" width="24" height="26" rx="5" fill="#2563EB" />
        <rect x="16" y="14" width="16" height="10" rx="2" fill="#BAE6FD" />
        <circle cx="17" cy="30" r="2" fill="#FACC15" />
        <circle cx="31" cy="30" r="2" fill="#FACC15" />
        <path d="M16 35l-4 6M32 35l4 6" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  airplane: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-25 24 24)">
          <path d="M24 7c2 0 3.5 3 3.5 8v7L42 29v4l-14.5-4v7l4.5 3v3l-8-2-8 2v-3l4.5-3v-7L6 33v-4l14.5-7v-7c0-5 1.5-8 3.5-8Z" fill="#0284C7" />
        </g>
      </svg>
    ),
  },
  ship: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="19" y="11" width="10" height="8" rx="1.5" fill="#DC2626" />
        <rect x="13" y="18" width="22" height="9" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
        <path d="M8 26h32l-4 10H12Z" fill="#1D4ED8" />
        <path d="M6 39q6-3 12 0t12 0 12 0" stroke="#38BDF8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  motorcycle: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="12" cy="31" r="6.5" stroke="#1E293B" strokeWidth="2.8" fill="none" />
        <circle cx="36" cy="31" r="6.5" stroke="#1E293B" strokeWidth="2.8" fill="none" />
        <path d="M12 31l8-9h10l6 9M25 22l4-8h6" stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  taxi: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="19" y="11" width="10" height="5" rx="1.2" fill="#1E293B" />
        <path d="M12 24l5-8h14l5 8Z" fill="#FEF08A" />
        <rect x="7" y="22" width="34" height="12" rx="4" fill="#FACC15" />
        <circle cx="15" cy="35" r="4.2" fill="#1E293B" />
        <circle cx="33" cy="35" r="4.2" fill="#1E293B" />
      </svg>
    ),
  },
  tram: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M17 7h14M24 7l-4 7M24 7l4 7" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="11" y="14" width="26" height="22" rx="4" fill="#16A34A" />
        <rect x="15" y="18" width="18" height="9" rx="1.8" fill="#DCFCE7" />
        <circle cx="17" cy="32" r="2" fill="#FACC15" />
        <circle cx="31" cy="32" r="2" fill="#FACC15" />
      </svg>
    ),
  },
  helicopter: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <line x1="10" y1="12" x2="38" y2="12" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="24" y1="12" x2="24" y2="18" stroke="#1E293B" strokeWidth="3" />
        <ellipse cx="26" cy="25" rx="12" ry="8" fill="#0284C7" />
        <path d="M15 24H6l-2-5" stroke="#0284C7" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M17 36h18M21 33v3M31 33v3" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  truck: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="6" y="14" width="23" height="19" rx="2.5" fill="#2563EB" />
        <path d="M29 19h8l5 7v7H29Z" fill="#60A5FA" />
        <circle cx="15" cy="34" r="4.2" fill="#1E293B" />
        <circle cx="35" cy="34" r="4.2" fill="#1E293B" />
      </svg>
    ),
  },
  scooter: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="13" cy="35" r="4" fill="#1E293B" />
        <circle cx="34" cy="35" r="4" fill="#1E293B" />
        <path d="M13 35h21l-4-23h-6" stroke="#0D9488" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  airport: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="19" y="19" width="10" height="20" fill="#94A3B8" />
        <path d="M12 12h24l-3 9H15Z" fill="#3B82F6" />
        <rect x="15" y="14" width="18" height="4" rx="1" fill="#E0F2FE" />
        <line x1="24" y1="6" x2="24" y2="12" stroke="#1E293B" strokeWidth="2.4" />
      </svg>
    ),
  },
  suitcase: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M18 15v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" stroke="#475569" strokeWidth="2.6" fill="none" />
        <rect x="9" y="15" width="30" height="23" rx="4" fill="#D97706" />
        <line x1="17" y1="15" x2="17" y2="38" stroke="#92400E" strokeWidth="2.4" />
        <line x1="31" y1="15" x2="31" y2="38" stroke="#92400E" strokeWidth="2.4" />
      </svg>
    ),
  },
  ticket: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M7 15h34v6a3 3 0 0 0 0 6v6H7v-6a3 3 0 0 0 0-6Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.6" />
        <line x1="29" y1="16" x2="29" y2="32" stroke="#B45309" strokeWidth="1.6" strokeDasharray="3 3" />
      </svg>
    ),
  },
  passport: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="12" y="8" width="24" height="32" rx="3" fill="#1E3A8A" />
        <circle cx="24" cy="22" r="7" stroke="#FACC15" strokeWidth="1.8" fill="none" />
        <ellipse cx="24" cy="22" rx="3.2" ry="7" stroke="#FACC15" strokeWidth="1.3" fill="none" />
        <line x1="17" y1="22" x2="31" y2="22" stroke="#FACC15" strokeWidth="1.3" />
        <rect x="18" y="33" width="12" height="2" rx="1" fill="#FACC15" />
      </svg>
    ),
  },
  trafficlight: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="16" y="7" width="16" height="34" rx="5" fill="#1E293B" />
        <circle cx="24" cy="14" r="4" fill="#EF4444" />
        <circle cx="24" cy="24" r="4" fill="#FACC15" />
        <circle cx="24" cy="34" r="4" fill="#22C55E" />
      </svg>
    ),
  },

  // === SCHOOL (14) ===
  book: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="8" width="26" height="32" rx="3" fill="#2563EB" />
        <rect x="14" y="8" width="4" height="32" fill="#1D4ED8" />
        <rect x="21" y="15" width="11" height="4" rx="1" fill="#DBEAFE" />
      </svg>
    ),
  },
  notebook: {
    bg: "bg-teal-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="12" y="8" width="25" height="32" rx="3" fill="#14B8A6" />
        <path d="M10 14h5M10 20h5M10 26h5M10 32h5" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="19" y="16" width="12" height="2.5" rx="1" fill="#FFFFFF" />
        <rect x="19" y="22" width="10" height="2.5" rx="1" fill="#FFFFFF" />
      </svg>
    ),
  },
  pencil: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-40 24 24)">
          <rect x="9" y="19" width="24" height="10" rx="1" fill="#FACC15" />
          <rect x="5" y="19" width="5" height="10" rx="1.5" fill="#F472B6" />
          <path d="M33 19l9 5-9 5Z" fill="#FED7AA" />
          <path d="M39 22.3l3 1.7-3 1.7Z" fill="#1E293B" />
        </g>
      </svg>
    ),
  },
  pen: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-40 24 24)">
          <rect x="8" y="20" width="26" height="8" rx="3" fill="#2563EB" />
          <path d="M34 20l8 4-8 4Z" fill="#CBD5E1" />
          <rect x="13" y="16" width="12" height="3" rx="1" fill="#1E3A8A" />
        </g>
      </svg>
    ),
  },
  backpack: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M19 14v-3a5 5 0 0 1 10 0v3" stroke="#9F1239" strokeWidth="2.8" fill="none" />
        <rect x="11" y="14" width="26" height="25" rx="7" fill="#E11D48" />
        <rect x="15" y="25" width="18" height="10" rx="3" fill="#FB7185" />
      </svg>
    ),
  },
  board: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="7" y="11" width="34" height="24" rx="2.5" fill="#065F46" stroke="#92400E" strokeWidth="3" />
        <path d="M13 19h14M13 26h20" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      </svg>
    ),
  },
  scissors: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="15" cy="17" r="5" stroke="#2563EB" strokeWidth="2.8" fill="none" />
        <circle cx="15" cy="31" r="5" stroke="#2563EB" strokeWidth="2.8" fill="none" />
        <path d="M19 19l21 12M19 29l21-12" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  ruler: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-35 24 24)">
          <rect x="5" y="18" width="38" height="12" rx="2" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.6" />
          <path d="M11 18v5M17 18v3.5M23 18v5M29 18v3.5M35 18v5" stroke="#78350F" strokeWidth="1.8" />
        </g>
      </svg>
    ),
  },
  computer: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="9" y="11" width="30" height="20" rx="2.5" fill="#1E293B" />
        <rect x="12" y="14" width="24" height="14" rx="1" fill="#38BDF8" />
        <path d="M6 34h36l-3 4H9Z" fill="#64748B" />
      </svg>
    ),
  },
  dictionary: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="8" width="28" height="32" rx="3" fill="#6D28D9" />
        <text x="24" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">A-Z</text>
      </svg>
    ),
  },
  map: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M7 13l11-4 12 4 11-4v26l-11 4-12-4-11 4Z" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M18 9v26M30 13v26" stroke="#15803D" strokeWidth="1.4" />
        <circle cx="24" cy="21" r="3" fill="#E11D48" />
      </svg>
    ),
  },
  calculator: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="11" y="7" width="26" height="34" rx="4" fill="#334155" />
        <rect x="15" y="11" width="18" height="8" rx="1.5" fill="#A7F3D0" />
        {[[16,23],[22.5,23],[29,23],[16,29],[22.5,29],[29,29],[16,35],[22.5,35]].map(([x,y], i) => (
          <rect key={i} x={x} y={y} width="4" height="3.5" rx="0.8" fill="#E2E8F0" />
        ))}
        <rect x="29" y="35" width="4" height="3.5" rx="0.8" fill="#F97316" />
      </svg>
    ),
  },
  eraser: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-25 24 24)">
          <rect x="9" y="16" width="18" height="16" rx="2.5" fill="#F472B6" />
          <rect x="27" y="16" width="12" height="16" rx="2.5" fill="#38BDF8" />
        </g>
      </svg>
    ),
  },
  diploma: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <g transform="rotate(-20 24 24)">
          <rect x="6" y="18" width="36" height="12" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <rect x="20" y="17" width="8" height="14" fill="#E11D48" />
        </g>
        <path d="M24 30l-4 10 4-2 4 2Z" fill="#E11D48" />
      </svg>
    ),
  },
};
