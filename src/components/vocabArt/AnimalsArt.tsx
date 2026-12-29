import React from "react";

export interface VocabArtEntry {
  bg: string;
  svg: React.ReactNode;
}

export const ANIMALS_ART: Record<string, VocabArtEntry> = {
  dog: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="12" cy="21" rx="5.5" ry="9" transform="rotate(-18 12 21)" fill="#92400E" />
        <ellipse cx="36" cy="21" rx="5.5" ry="9" transform="rotate(18 36 21)" fill="#92400E" />
        <circle cx="24" cy="24" r="13" fill="#D97706" />
        <ellipse cx="24" cy="29" rx="7.5" ry="5.5" fill="#FDE68A" />
        <circle cx="19" cy="21" r="2" fill="#1E293B" />
        <circle cx="29" cy="21" r="2" fill="#1E293B" />
        <ellipse cx="24" cy="27" rx="3" ry="2.2" fill="#1E293B" />
        <path d="M21 31q3 2.5 6 0" stroke="#78350F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  cat: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 22L10 9l10 7Z" fill="#6366F1" />
        <path d="M36 22l2-13-10 7Z" fill="#6366F1" />
        <path d="M13 19l-1-7 6 4.5Z" fill="#C7D2FE" />
        <path d="M35 19l1-7-6 4.5Z" fill="#C7D2FE" />
        <ellipse cx="24" cy="26" rx="13" ry="11.5" fill="#818CF8" />
        <circle cx="19" cy="24" r="2" fill="#1E293B" />
        <circle cx="29" cy="24" r="2" fill="#1E293B" />
        <path d="M22 28l2 2 2-2Z" fill="#F472B6" />
        <path d="M9 27h7M9 30h7M32 27h7M32 30h7" stroke="#312E81" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  horse: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Flowing dark mane */}
        <path d="M19 8c-6 3-9 10-8 20l4 2c1-8 3-13 8-17Z" fill="#451A03" />
        {/* Neck */}
        <path d="M14 40c1-12 3-20 8-27h10l-3 27Z" fill="#B45309" />
        {/* Ears */}
        <path d="M22 12l2-6 4 6Z" fill="#92400E" />
        <path d="M27 12l4-5 1 7Z" fill="#78350F" />
        {/* Horse head profile */}
        <path d="M20 13c5-3 12-2 15 4l5 10c1 2.5-.5 5.5-3.2 6l-4.8.8c-2 .3-3.8-.9-4.5-2.8l-2-5.5-5.5-3.5Z" fill="#B45309" />
        {/* White blaze */}
        <path d="M29 14l4 9" stroke="#FEF3C7" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        {/* Muzzle */}
        <path d="M36 27c2 1 3.5 3.5 2 5.2-1.2 1.3-3.6 1.5-5.3.7l3.3-5.9Z" fill="#78350F" />
        <circle cx="36" cy="30.2" r="1" fill="#1C1917" />
        {/* Eye */}
        <circle cx="27.5" cy="19.5" r="1.8" fill="#1C1917" />
        <circle cx="28" cy="19" r="0.6" fill="#FFFFFF" />
      </svg>
    ),
  },
  cow: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Horns */}
        <path d="M14 14c-3-2-4-5-2-7 1 3 3 4 5 5Z" fill="#EAB308" />
        <path d="M34 14c3-2 4-5 2-7-1 3-3 4-5 5Z" fill="#EAB308" />
        {/* Ears */}
        <ellipse cx="10" cy="19" rx="5" ry="3" transform="rotate(-18 10 19)" fill="#1E293B" />
        <ellipse cx="38" cy="19" rx="5" ry="3" transform="rotate(18 38 19)" fill="#1E293B" />
        {/* Face */}
        <rect x="13" y="13" width="22" height="22" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        {/* Spots */}
        <ellipse cx="18" cy="19" rx="4.5" ry="4" fill="#1E293B" />
        <circle cx="31" cy="21" r="3" fill="#1E293B" />
        {/* Eyes */}
        <circle cx="19" cy="21" r="1.8" fill="#FFFFFF" />
        <circle cx="19" cy="21" r="1" fill="#0F172A" />
        <circle cx="29" cy="21" r="1.8" fill="#0F172A" />
        {/* Pink snout */}
        <rect x="14" y="27" width="20" height="10" rx="5" fill="#FBCFE8" />
        <ellipse cx="20" cy="32" rx="1.6" ry="2.2" fill="#9D174D" />
        <ellipse cx="28" cy="32" rx="1.6" ry="2.2" fill="#9D174D" />
      </svg>
    ),
  },
  sheep: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Fluffy wool */}
        <circle cx="17" cy="19" r="7" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <circle cx="24" cy="14" r="7.5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <circle cx="31" cy="19" r="7" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <circle cx="15" cy="27" r="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <circle cx="33" cy="27" r="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        {/* Ears */}
        <ellipse cx="13" cy="25" rx="4" ry="2.2" transform="rotate(-15 13 25)" fill="#334155" />
        <ellipse cx="35" cy="25" rx="4" ry="2.2" transform="rotate(15 35 25)" fill="#334155" />
        {/* Dark face */}
        <ellipse cx="24" cy="27" rx="9" ry="10.5" fill="#334155" />
        {/* Wool tuft */}
        <circle cx="21" cy="18" r="3.5" fill="#FFFFFF" />
        <circle cx="26" cy="17.5" r="3.8" fill="#FFFFFF" />
        <circle cx="20.5" cy="26" r="1.7" fill="#FFFFFF" />
        <circle cx="27.5" cy="26" r="1.7" fill="#FFFFFF" />
        <circle cx="20.5" cy="26" r="0.9" fill="#0F172A" />
        <circle cx="27.5" cy="26" r="0.9" fill="#0F172A" />
        <path d="M22 32l2 1.5 2-1.5" stroke="#CBD5E1" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  pig: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 18L10 9l9 5Z" fill="#EC4899" />
        <path d="M36 18l2-9-9 5Z" fill="#EC4899" />
        <circle cx="24" cy="26" r="13.5" fill="#F9A8D4" />
        <circle cx="18.5" cy="22" r="1.9" fill="#1E293B" />
        <circle cx="29.5" cy="22" r="1.9" fill="#1E293B" />
        <ellipse cx="24" cy="29.5" rx="7.5" ry="5.2" fill="#F472B6" />
        <ellipse cx="21.3" cy="29.5" rx="1.5" ry="2.2" fill="#831843" />
        <ellipse cx="26.7" cy="29.5" rx="1.5" ry="2.2" fill="#831843" />
      </svg>
    ),
  },
  hen: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Red comb */}
        <path d="M20 12c0-4 4-5 5-2 1-3 5-2 5 2 2-1 4 2 2 4H19c-2-2 0-4 1-4Z" fill="#DC2626" />
        {/* Legs */}
        <path d="M21 37v5M27 37v5M18 42h5M25 42h5" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        {/* Plump body */}
        <path d="M12 27c0-7 6-13 13-13 7 0 11 5 11 12 0 7-5 12-13 12-7 0-11-5-11-11Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
        {/* Tail feathers */}
        <path d="M12 26l-5-7 6 3-3-7 7 6Z" fill="#F59E0B" />
        {/* Wing */}
        <path d="M19 25c2 5 8 7 11 2-2-4-7-5-11-2Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
        {/* Beak */}
        <path d="M35 20l6 2.5-6 2.5Z" fill="#F97316" />
        {/* Red wattle */}
        <ellipse cx="34.5" cy="26" rx="2" ry="3" fill="#DC2626" />
        {/* Eye */}
        <circle cx="31" cy="19.5" r="1.7" fill="#1E293B" />
      </svg>
    ),
  },
  // Used for food "el pollo" — unmistakable roast chicken / poultry bird icon (NO bone!)
  chicken: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Red comb */}
        <path d="M19 11c0-4 4-5 5-2 1-3 5-2 5 2 2-1 4 2 2 4H18c-2-2 0-4 1-4Z" fill="#EF4444" />
        {/* Body */}
        <ellipse cx="24" cy="26" rx="12" ry="11.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.4" />
        {/* Wings */}
        <path d="M13 24c-3 2-3 7 0 9l3-3Z" fill="#F59E0B" />
        <path d="M35 24c3 2 3 7 0 9l-3-3Z" fill="#F59E0B" />
        {/* Eyes */}
        <circle cx="19.5" cy="23" r="1.8" fill="#1E293B" />
        <circle cx="28.5" cy="23" r="1.8" fill="#1E293B" />
        {/* Beak */}
        <path d="M21 26l3 4 3-4Z" fill="#F97316" />
        {/* Feet */}
        <path d="M19 37v4M29 37v4M16 41h6M26 41h6" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  lion: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Full mane */}
        <circle cx="24" cy="24" r="16" fill="#B45309" />
        <circle cx="13" cy="14" r="4" fill="#F59E0B" />
        <circle cx="35" cy="14" r="4" fill="#F59E0B" />
        {/* Face */}
        <circle cx="24" cy="25" r="10.5" fill="#FBBF24" />
        <ellipse cx="24" cy="29.5" rx="5.5" ry="4" fill="#FEF3C7" />
        <circle cx="19.5" cy="22.5" r="1.8" fill="#1E293B" />
        <circle cx="28.5" cy="22.5" r="1.8" fill="#1E293B" />
        <path d="M21.5 27.5h5l-2.5 2.5Z" fill="#78350F" />
        <path d="M24 30v2M21.5 31.8q2.5 1.8 5 0" stroke="#78350F" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  bear: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="13" cy="15" r="5" fill="#78350F" />
        <circle cx="35" cy="15" r="5" fill="#78350F" />
        <circle cx="13" cy="15" r="2.6" fill="#D97706" />
        <circle cx="35" cy="15" r="2.6" fill="#D97706" />
        <circle cx="24" cy="26" r="13.5" fill="#92400E" />
        <ellipse cx="24" cy="30.5" rx="6.5" ry="4.8" fill="#FDE68A" />
        <circle cx="18.8" cy="22.5" r="1.9" fill="#1E293B" />
        <circle cx="29.2" cy="22.5" r="1.9" fill="#1E293B" />
        <ellipse cx="24" cy="28.5" rx="2.8" ry="2" fill="#1E293B" />
      </svg>
    ),
  },
  wolf: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 22L10 8l11 9Z" fill="#475569" />
        <path d="M36 22l2-14-11 9Z" fill="#475569" />
        <path d="M11 26c0-8 6-13 13-13s13 5 13 13c0 7-6 13-13 14-7-1-13-7-13-14Z" fill="#64748B" />
        {/* Light cheek mask */}
        <path d="M14 27c2 7 6 11 10 12 4-1 8-5 10-12-3 2-6 1-10-3-4 4-7 5-10 3Z" fill="#E2E8F0" />
        <circle cx="19" cy="24" r="1.9" fill="#FACC15" />
        <circle cx="29" cy="24" r="1.9" fill="#FACC15" />
        <circle cx="19" cy="24" r="1" fill="#0F172A" />
        <circle cx="29" cy="24" r="1" fill="#0F172A" />
        <path d="M21 31h6l-3 3.5Z" fill="#0F172A" />
      </svg>
    ),
  },
  fox: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 22L10 8l11 9Z" fill="#EA580C" />
        <path d="M37 22l1-14-11 9Z" fill="#EA580C" />
        <path d="M13 18l-1-6 6 4.5Z" fill="#1E293B" />
        <path d="M35 18l1-6-6 4.5Z" fill="#1E293B" />
        <path d="M10 25l14-10 14 10-14 15Z" fill="#F97316" />
        <path d="M10 25c4 2 9 2 14 6 5-4 10-4 14-6L24 40Z" fill="#FFF7ED" />
        <circle cx="19" cy="25" r="1.8" fill="#1E293B" />
        <circle cx="29" cy="25" r="1.8" fill="#1E293B" />
        <circle cx="24" cy="36.5" r="2.6" fill="#1E293B" />
      </svg>
    ),
  },
  rabbit: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Long bunny ears */}
        <ellipse cx="18" cy="14" rx="4.2" ry="10.5" transform="rotate(-10 18 14)" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
        <ellipse cx="30" cy="14" rx="4.2" ry="10.5" transform="rotate(10 30 14)" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
        <ellipse cx="18" cy="14" rx="2.1" ry="7" transform="rotate(-10 18 14)" fill="#FBCFE8" />
        <ellipse cx="30" cy="14" rx="2.1" ry="7" transform="rotate(10 30 14)" fill="#FBCFE8" />
        <circle cx="24" cy="29" r="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.3" />
        <circle cx="19.5" cy="27" r="1.8" fill="#1E293B" />
        <circle cx="28.5" cy="27" r="1.8" fill="#1E293B" />
        <path d="M22 30.5h4l-2 2.2Z" fill="#F472B6" />
        <rect x="22.4" y="33.5" width="3.2" height="2.6" rx="0.6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.9" />
      </svg>
    ),
  },
  bird: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 29l-6-4 5-2Z" fill="#0284C7" />
        <ellipse cx="23" cy="26" rx="11" ry="9" fill="#38BDF8" />
        <circle cx="31" cy="20" r="6.5" fill="#0EA5E9" />
        <path d="M36 18.5l7 2.5-7 2.5Z" fill="#F59E0B" />
        <path d="M17 24c4-2 9 0 11 4-5 3-10 1-11-4Z" fill="#0284C7" />
        <circle cx="32.5" cy="19" r="1.5" fill="#0F172A" />
        <path d="M21 35v5M26 35v5" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  fish: {
    bg: "bg-blue-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M13 24l-8-8v16l8-8Z" fill="#2563EB" />
        <ellipse cx="26" cy="24" rx="14" ry="9.5" fill="#3B82F6" />
        <path d="M21 15l5-5 4 5Z" fill="#1D4ED8" />
        <path d="M24 20c2 2.5 2 5.5 0 8" stroke="#93C5FD" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="33.5" cy="22" r="2" fill="#FFFFFF" />
        <circle cx="34" cy="22" r="1" fill="#0F172A" />
      </svg>
    ),
  },
  butterfly: {
    bg: "bg-violet-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="15" cy="20" rx="9" ry="7.5" transform="rotate(-18 15 20)" fill="#8B5CF6" />
        <ellipse cx="33" cy="20" rx="9" ry="7.5" transform="rotate(18 33 20)" fill="#8B5CF6" />
        <ellipse cx="16.5" cy="30" rx="6.5" ry="5.5" transform="rotate(20 16.5 30)" fill="#F472B6" />
        <ellipse cx="31.5" cy="30" rx="6.5" ry="5.5" transform="rotate(-20 31.5 30)" fill="#F472B6" />
        <circle cx="14" cy="19" r="2.2" fill="#DDD6FE" />
        <circle cx="34" cy="19" r="2.2" fill="#DDD6FE" />
        <rect x="22" y="15" width="4" height="20" rx="2" fill="#1E293B" />
        <path d="M22.5 16l-4-6M25.5 16l4-6" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  bee: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="18" cy="17" rx="7" ry="4.5" transform="rotate(-30 18 17)" fill="#BAE6FD" opacity="0.85" />
        <ellipse cx="30" cy="17" rx="7" ry="4.5" transform="rotate(30 30 17)" fill="#BAE6FD" opacity="0.85" />
        <ellipse cx="24" cy="27" rx="12" ry="9" fill="#FACC15" />
        <rect x="17" y="18.8" width="3.5" height="16.4" fill="#1E293B" rx="1" />
        <rect x="24" y="18" width="3.5" height="18" fill="#1E293B" rx="1" />
        <circle cx="33" cy="25" r="1.5" fill="#1E293B" />
        <path d="M12 27l-4 1 4 1Z" fill="#1E293B" />
      </svg>
    ),
  },
  frog: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="16" cy="17" r="6" fill="#22C55E" />
        <circle cx="32" cy="17" r="6" fill="#22C55E" />
        <circle cx="16" cy="16.5" r="3" fill="#FFFFFF" />
        <circle cx="32" cy="16.5" r="3" fill="#FFFFFF" />
        <circle cx="16" cy="16.5" r="1.5" fill="#0F172A" />
        <circle cx="32" cy="16.5" r="1.5" fill="#0F172A" />
        <ellipse cx="24" cy="28" rx="14.5" ry="10.5" fill="#16A34A" />
        <ellipse cx="24" cy="31" rx="9" ry="5.5" fill="#BBF7D0" />
        <path d="M15 26q9 5 18 0" stroke="#14532D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  elephant: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Big flapping ears */}
        <ellipse cx="11" cy="23" rx="7.5" ry="10" fill="#94A3B8" />
        <ellipse cx="37" cy="23" rx="7.5" ry="10" fill="#94A3B8" />
        <ellipse cx="12" cy="23" rx="4.5" ry="7" fill="#CBD5E1" />
        <ellipse cx="36" cy="23" rx="4.5" ry="7" fill="#CBD5E1" />
        {/* Head */}
        <circle cx="24" cy="23" r="11" fill="#64748B" />
        {/* Tusks */}
        <path d="M19 29c-2 3-1 6 1 7l1-5Z" fill="#FEF9C3" />
        <path d="M29 29c2 3 1 6-1 7l-1-5Z" fill="#FEF9C3" />
        {/* Trunk */}
        <path d="M20.5 27h7v10c0 3 2 4 4 3v3c-5 2-11-1-11-6Z" fill="#64748B" />
        <circle cx="19.5" cy="21" r="1.8" fill="#0F172A" />
        <circle cx="28.5" cy="21" r="1.8" fill="#0F172A" />
      </svg>
    ),
  },
  tiger: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="13" cy="14" r="4.5" fill="#EA580C" />
        <circle cx="35" cy="14" r="4.5" fill="#EA580C" />
        <circle cx="24" cy="25" r="13.5" fill="#F97316" />
        {/* Stripes */}
        <path d="M21 12l3 4 3-4M11 23h5M12 27h4M32 23h5M32 27h4" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <ellipse cx="24" cy="30" rx="6.5" ry="4.5" fill="#FFF7ED" />
        <circle cx="19" cy="22.5" r="1.8" fill="#1E293B" />
        <circle cx="29" cy="22.5" r="1.8" fill="#1E293B" />
        <path d="M21.5 28h5l-2.5 2.5Z" fill="#1E293B" />
      </svg>
    ),
  },
  giraffe: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Ossicones (horns) */}
        <path d="M20 14V8M28 14V8" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="20" cy="7.5" r="2" fill="#78350F" />
        <circle cx="28" cy="7.5" r="2" fill="#78350F" />
        {/* Long neck */}
        <rect x="20" y="24" width="8" height="19" rx="3" fill="#FBBF24" />
        <circle cx="22.5" cy="31" r="1.8" fill="#B45309" />
        <circle cx="26" cy="36" r="1.6" fill="#B45309" />
        {/* Ears */}
        <ellipse cx="14" cy="17" rx="4.5" ry="2.2" transform="rotate(-15 14 17)" fill="#FBBF24" />
        <ellipse cx="34" cy="17" rx="4.5" ry="2.2" transform="rotate(15 34 17)" fill="#FBBF24" />
        {/* Head */}
        <ellipse cx="24" cy="20" rx="8.5" ry="7.5" fill="#FBBF24" />
        <ellipse cx="24" cy="24.5" rx="5.5" ry="3.8" fill="#FEF3C7" />
        <circle cx="20" cy="19" r="1.5" fill="#1E293B" />
        <circle cx="28" cy="19" r="1.5" fill="#1E293B" />
        <circle cx="22" cy="24.5" r="1" fill="#78350F" />
        <circle cx="26" cy="24.5" r="1" fill="#78350F" />
      </svg>
    ),
  },
  zebra: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Striped mane */}
        <path d="M18 9c-5 3-7 9-6 19l4 1c0-7 2-12 6-16Z" fill="#0F172A" />
        {/* Neck & head */}
        <path d="M14 40c1-12 3-20 8-26h9l-2 26Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
        <path d="M20 13c5-3 12-2 15 4l5 10c1 2.2-.5 5-3 5.5l-5 .8c-2 .2-3.5-1-4.2-2.7l-2-5L20 21Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
        {/* Zebra stripes */}
        <path d="M17 30l9-1M16 35l10-1M22 17l4 4M26 14l4 5M19 25l8-1" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
        {/* Dark muzzle */}
        <path d="M35 26c2 1 3.5 3.2 2 5-1.2 1.2-3.3 1.4-4.8.7Z" fill="#0F172A" />
        <circle cx="27" cy="19.5" r="1.6" fill="#0F172A" />
      </svg>
    ),
  },
  monkey: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="11" cy="23" r="5" fill="#78350F" />
        <circle cx="37" cy="23" r="5" fill="#78350F" />
        <circle cx="11" cy="23" r="2.8" fill="#FDE68A" />
        <circle cx="37" cy="23" r="2.8" fill="#FDE68A" />
        <circle cx="24" cy="24" r="13" fill="#92400E" />
        <path d="M15 22c0-4 4-6 9-6s9 2 9 6c2 6-2 13-9 13s-11-7-9-13Z" fill="#FDE68A" />
        <circle cx="20" cy="22" r="1.9" fill="#1E293B" />
        <circle cx="28" cy="22" r="1.9" fill="#1E293B" />
        <path d="M19 29q5 4 10 0" stroke="#78350F" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  snake: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 36h22c6 0 7-7 1-8H16c-5-1-5-8 1-8h15" stroke="#16A34A" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <ellipse cx="34" cy="20" rx="6.5" ry="5" fill="#15803D" />
        <path d="M40 20h5M44 20l2-2M44 20l2 2" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <circle cx="35.5" cy="18.2" r="1.4" fill="#FEF08A" />
        <circle cx="35.5" cy="18.2" r="0.7" fill="#0F172A" />
      </svg>
    ),
  },
  crocodile: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M6 27c5-6 13-8 23-6h13l1 5H6Z" fill="#15803D" />
        <path d="M10 30c4 3 12 4 22 3l10-2v-3H10Z" fill="#4ADE80" />
        {/* Sharp teeth */}
        <path d="M27 26l2 3 2-3M33 26l2 3 2-3" fill="#FFFFFF" />
        {/* Raised eye ridge */}
        <circle cx="22" cy="20" r="3.5" fill="#15803D" />
        <circle cx="22" cy="20" r="1.8" fill="#FEF08A" />
        <circle cx="22.4" cy="20" r="0.9" fill="#0F172A" />
        {/* Tail spikes */}
        <path d="M9 24l3-4 2 3 3-4 2 3" stroke="#14532D" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
  turtle: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Legs & head */}
        <ellipse cx="14" cy="34" rx="4" ry="3" fill="#22C55E" />
        <ellipse cx="30" cy="34" rx="4" ry="3" fill="#22C55E" />
        <ellipse cx="38" cy="25" rx="5.5" ry="4.5" fill="#22C55E" />
        <circle cx="40" cy="23.5" r="1.2" fill="#0F172A" />
        {/* Dome shell */}
        <path d="M8 31a14 14 0 0 1 28 0H8Z" fill="#15803D" />
        <path d="M15 24h14l-3 6h-8Z" fill="#4ADE80" opacity="0.55" />
        <path d="M10 31h26" stroke="#86EFAC" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  whale: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Water spout */}
        <path d="M27 14c-1-4-4-6-6-5M29 14c1-4 4-6 6-5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M10 26c0-7 8-12 18-12 8 0 12 5 12 11 0 6-6 10-16 10-8 0-12-3-14-9Z" fill="#0284C7" />
        <path d="M10 25l-5-6v12l5-6Z" fill="#0369A1" />
        <path d="M18 33c4 2 12 2 18-2-3 4-11 5-18 2Z" fill="#E0F2FE" />
        <circle cx="34" cy="24" r="1.6" fill="#0F172A" />
      </svg>
    ),
  },
  dolphin: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 33c1-11 10-18 22-17 4 0 7 2 8 5l4 2-4 2c-5 1-10 3-14 8-3 3-8 4-16 0Z" fill="#06B6D4" />
        <path d="M22 16l2-7 5 7Z" fill="#0891B2" />
        <path d="M10 33l-5 4 4-6Z" fill="#0891B2" />
        <path d="M16 32c5-4 11-6 19-6" stroke="#CFFAFE" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="34" cy="21" r="1.4" fill="#0F172A" />
      </svg>
    ),
  },
  shark: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Dorsal fin */}
        <path d="M20 19l4-10 6 10Z" fill="#475569" />
        {/* Tail */}
        <path d="M12 26l-7-8 2 8-2 8 7-8Z" fill="#475569" />
        {/* Body */}
        <path d="M10 26c5-8 20-10 33-2-5 7-20 9-33 2Z" fill="#64748B" />
        {/* Belly */}
        <path d="M16 28c7 4 17 4 25-2-6 4-17 4-25 2Z" fill="#E2E8F0" />
        {/* Gills */}
        <path d="M28 24v4M31 24v4" stroke="#1E293B" strokeWidth="1.2" />
        <circle cx="37" cy="23.5" r="1.4" fill="#0F172A" />
      </svg>
    ),
  },
  owl: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Ear tufts */}
        <path d="M13 15l2-6 6 5Z" fill="#78350F" />
        <path d="M35 15l-2-6-6 5Z" fill="#78350F" />
        {/* Body */}
        <ellipse cx="24" cy="26" rx="12" ry="14" fill="#92400E" />
        <ellipse cx="24" cy="31" rx="7.5" ry="7" fill="#FDE68A" />
        {/* Huge owl eyes */}
        <circle cx="18.5" cy="20" r="5" fill="#FFFFFF" />
        <circle cx="29.5" cy="20" r="5" fill="#FFFFFF" />
        <circle cx="18.5" cy="20" r="2.6" fill="#0F172A" />
        <circle cx="29.5" cy="20" r="2.6" fill="#0F172A" />
        {/* Beak */}
        <path d="M22 23.5l2 4 2-4Z" fill="#F59E0B" />
      </svg>
    ),
  },
  eagle: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Dark spread wings */}
        <path d="M6 20c8-6 14-3 18 5 4-8 10-11 18-5-4 8-10 12-18 11-8 1-14-3-18-11Z" fill="#78350F" />
        {/* White head */}
        <circle cx="24" cy="18" r="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        {/* Hooked yellow beak */}
        <path d="M27 17l5 2-4 3Z" fill="#F59E0B" />
        <circle cx="25.5" cy="17" r="1.1" fill="#0F172A" />
        {/* White tail */}
        <path d="M19 30h10l-2 9h-6Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
      </svg>
    ),
  },
  penguin: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="26" rx="11" ry="14.5" fill="#0F172A" />
        <ellipse cx="24" cy="29" rx="7.2" ry="10.5" fill="#FFFFFF" />
        {/* Flippers */}
        <ellipse cx="11.5" cy="27" rx="3" ry="8" transform="rotate(14 11.5 27)" fill="#1E293B" />
        <ellipse cx="36.5" cy="27" rx="3" ry="8" transform="rotate(-14 36.5 27)" fill="#1E293B" />
        {/* Eyes & beak */}
        <circle cx="20.2" cy="19" r="1.6" fill="#0F172A" />
        <circle cx="27.8" cy="19" r="1.6" fill="#0F172A" />
        <path d="M21 21.5l3 3.5 3-3.5Z" fill="#F97316" />
        {/* Feet */}
        <ellipse cx="19" cy="40.5" rx="4" ry="2.2" fill="#F97316" />
        <ellipse cx="29" cy="40.5" rx="4" ry="2.2" fill="#F97316" />
      </svg>
    ),
  },
  duck: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="21" cy="29" rx="12" ry="8.5" fill="#FACC15" />
        <circle cx="30" cy="19" r="7" fill="#FACC15" />
        <path d="M35.5 18l7 2.5-7 2.5Z" fill="#F97316" />
        <path d="M15 27c4-2 9-1 11 3-5 3-9 2-11-3Z" fill="#EAB308" />
        <circle cx="31.5" cy="17.5" r="1.5" fill="#0F172A" />
        <path d="M9 28l-3-5 6 2Z" fill="#FACC15" />
      </svg>
    ),
  },
  goat: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Curved horns */}
        <path d="M18 14c-1-5-5-7-8-5" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M30 14c1-5 5-7 8-5" stroke="#78350F" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Ears */}
        <ellipse cx="12" cy="20" rx="4.5" ry="2.2" fill="#CBD5E1" />
        <ellipse cx="36" cy="20" rx="4.5" ry="2.2" fill="#CBD5E1" />
        {/* Face */}
        <path d="M15 17c0-4 18-4 18 0l-2 14c-1 4-13 4-14 0Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
        {/* Beard */}
        <path d="M21 35l3 7 3-7Z" fill="#94A3B8" />
        <circle cx="20" cy="23" r="1.7" fill="#0F172A" />
        <circle cx="28" cy="23" r="1.7" fill="#0F172A" />
        <path d="M22 30l2 1.8 2-1.8" stroke="#64748B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  donkey: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Very long gray ears */}
        <ellipse cx="17" cy="13" rx="3.8" ry="9" transform="rotate(-12 17 13)" fill="#64748B" />
        <ellipse cx="31" cy="13" rx="3.8" ry="9" transform="rotate(12 31 13)" fill="#64748B" />
        <ellipse cx="17" cy="13" rx="1.8" ry="6" transform="rotate(-12 17 13)" fill="#CBD5E1" />
        <ellipse cx="31" cy="13" rx="1.8" ry="6" transform="rotate(12 31 13)" fill="#CBD5E1" />
        {/* Head */}
        <ellipse cx="24" cy="27" rx="10" ry="12" fill="#64748B" />
        {/* Pale muzzle */}
        <ellipse cx="24" cy="34" rx="7.5" ry="5.5" fill="#E2E8F0" />
        <circle cx="19.5" cy="24.5" r="1.8" fill="#0F172A" />
        <circle cx="28.5" cy="24.5" r="1.8" fill="#0F172A" />
        <circle cx="21.5" cy="33.5" r="1.2" fill="#334155" />
        <circle cx="26.5" cy="33.5" r="1.2" fill="#334155" />
      </svg>
    ),
  },
  octopus: {
    bg: "bg-purple-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Flowing tentacles */}
        <path d="M16 27c-3 5-8 5-8 10 0 2.5 2.5 3 4 1.5 1.5-1.5 1-4 4-6" fill="#9333EA" />
        <path d="M32 27c3 5 8 5 8 10 0 2.5-2.5 3-4 1.5-1.5-1.5-1-4-4-6" fill="#9333EA" />
        <path d="M18 29c-2 5-5 8-3 11 1.4 2 4 1 4-2 0-3 1-5 2-7" fill="#A855F7" />
        <path d="M30 29c2 5 5 8 3 11-1.4 2-4 1-4-2 0-3-1-5-2-7" fill="#A855F7" />
        <path d="M22 30c-1 4-1 9 1 11 1 1 2.5 0 2.5-2l-.5-9" fill="#C084FC" />
        <path d="M26 30c1 4 1 9-1 11-1 1-2.5 0-2.5-2l.5-9" fill="#C084FC" />
        {/* Round bulbous head */}
        <ellipse cx="24" cy="19" rx="12" ry="11.5" fill="#A855F7" />
        <path d="M16 14c2-3 5-4.5 8-4.5" stroke="#E9D5FF" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />
        {/* Eyes */}
        <circle cx="19" cy="21" r="2.6" fill="#FFFFFF" />
        <circle cx="29" cy="21" r="2.6" fill="#FFFFFF" />
        <circle cx="19.4" cy="21.2" r="1.4" fill="#1E1B4B" />
        <circle cx="29.4" cy="21.2" r="1.4" fill="#1E1B4B" />
        {/* Tiny suction dots */}
        <circle cx="11" cy="36" r="1" fill="#F3E8FF" />
        <circle cx="37" cy="36" r="1" fill="#F3E8FF" />
        <circle cx="17" cy="38" r="1" fill="#F3E8FF" />
        <circle cx="31" cy="38" r="1" fill="#F3E8FF" />
      </svg>
    ),
  },
  squid: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Side fins */}
        <path d="M24 6l-10 11 10 2 10-2Z" fill="#FB7185" />
        {/* Streamlined mantle */}
        <path d="M24 7c-6 6-7 13-6 20h12c1-7 0-14-6-20Z" fill="#F43F5E" />
        {/* Tentacles */}
        <path d="M19 27c-1 6-5 9-6 13" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M22 27c0 6-1 10-1 14" stroke="#FB7185" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M26 27c0 6 1 10 1 14" stroke="#FB7185" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M29 27c1 6 5 9 6 13" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        {/* Eyes */}
        <circle cx="20.5" cy="23.5" r="2.2" fill="#FFFFFF" />
        <circle cx="27.5" cy="23.5" r="2.2" fill="#FFFFFF" />
        <circle cx="20.5" cy="23.5" r="1.2" fill="#1E293B" />
        <circle cx="27.5" cy="23.5" r="1.2" fill="#1E293B" />
      </svg>
    ),
  },
  crab: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Legs */}
        <path d="M13 27l-5 4M14 31l-4 5M35 27l5 4M34 31l4 5" stroke="#B91C1C" strokeWidth="2.4" strokeLinecap="round" />
        {/* Claws */}
        <path d="M15 21l-5-7c-3 2-3 7 0 9l5-2Z" fill="#EF4444" />
        <path d="M33 21l5-7c3 2 3 7 0 9l-5-2Z" fill="#EF4444" />
        <path d="M10 14l2.5 3.5-2.5 1.5" stroke="#FFFFFF" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M38 14l-2.5 3.5 2.5 1.5" stroke="#FFFFFF" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Eye stalks */}
        <line x1="19" y1="22" x2="18" y2="16" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="29" y1="22" x2="30" y2="16" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="18" cy="15.5" r="2.2" fill="#1E293B" />
        <circle cx="30" cy="15.5" r="2.2" fill="#1E293B" />
        {/* Shell */}
        <ellipse cx="24" cy="28" rx="12" ry="8.5" fill="#EF4444" />
        <ellipse cx="24" cy="26.5" rx="7" ry="4" fill="#FCA5A5" opacity="0.35" />
      </svg>
    ),
  },
  lobster: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Antennae */}
        <path d="M21 15c-4-4-8-5-11-4M27 15c4-4 8-5 11-4" stroke="#991B1B" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        {/* Big claws */}
        <path d="M18 20l-6-4c-4 1-5 6-2 9 2 2 5 1 6-1l2-4Z" fill="#DC2626" />
        <path d="M30 20l6-4c4 1 5 6 2 9-2 2-5 1-6-1l-2-4Z" fill="#DC2626" />
        {/* Segmented body */}
        <ellipse cx="24" cy="21" rx="6" ry="7" fill="#EF4444" />
        <rect x="19" y="26" width="10" height="4.5" rx="2" fill="#DC2626" />
        <rect x="19.8" y="30" width="8.4" height="4" rx="1.8" fill="#EF4444" />
        {/* Tail fan */}
        <path d="M20 34l-4 6h16l-4-6Z" fill="#B91C1C" />
        <circle cx="21.5" cy="17" r="1.4" fill="#0F172A" />
        <circle cx="26.5" cy="17" r="1.4" fill="#0F172A" />
      </svg>
    ),
  },
  jellyfish: {
    bg: "bg-cyan-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Translucent trailing tentacles */}
        <path d="M16 25c-2 5 2 8-1 14" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M21 25c1 6-2 9 1 15" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M27 25c-1 6 2 9-1 15" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M32 25c2 5-2 8 1 14" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Bell dome */}
        <path d="M11 25a13 14 0 0 1 26 0c-3 2-6 1-9 2s-5-2-8-1-6 1-9-1Z" fill="#22D3EE" />
        <path d="M15 20a9 9 0 0 1 13-6" stroke="#CFFAFE" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.85" />
        <circle cx="20" cy="21" r="1.2" fill="#0E7490" />
        <circle cx="28" cy="21" r="1.2" fill="#0E7490" />
      </svg>
    ),
  },
  starfish: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path
          d="M24 7l5 11 12 1.2-9 8.2 2.4 11.8L24 33l-10.4 6.2L16 27.4l-9-8.2 12-1.2L24 7Z"
          fill="#F97316"
          stroke="#EA580C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="2.2" fill="#FED7AA" />
        <circle cx="24" cy="15" r="1.2" fill="#FFEDD5" />
        <circle cx="33" cy="21" r="1.2" fill="#FFEDD5" />
        <circle cx="15" cy="21" r="1.2" fill="#FFEDD5" />
        <circle cx="29.5" cy="32" r="1.2" fill="#FFEDD5" />
        <circle cx="18.5" cy="32" r="1.2" fill="#FFEDD5" />
      </svg>
    ),
  },
  seahorse: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Back fin */}
        <path d="M18 22l-6-3v8l6-2Z" fill="#FBBF24" />
        {/* Curved body & snout */}
        <path
          d="M22 10c6 0 10 4 9 9l4 1c1 0 1 2 0 2l-5 .5c0 4 2 7 1 11-1 4-5 7-9 7-4 0-6-3-5-5 1-2 4-2 4 0 0 1 2 1 3-1 2-3-2-6-3-10-1-4 0-7 2-9-2-2-2-5 0-5Z"
          fill="#F59E0B"
          stroke="#D97706"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M23 19c2 1 2.5 5 1 8" stroke="#FEF3C7" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <circle cx="27" cy="15.5" r="1.6" fill="#1E293B" />
      </svg>
    ),
  },
  seal: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 35c0-10 7-18 15-18 8 0 13 6 13 13 0 4-3 6-8 6H12c-1 0-2-.5-2-1Z" fill="#64748B" />
        <ellipse cx="26" cy="24" rx="9" ry="8" fill="#94A3B8" />
        <ellipse cx="27" cy="26.5" rx="5.2" ry="3.6" fill="#E2E8F0" />
        <circle cx="22.5" cy="21.5" r="1.6" fill="#0F172A" />
        <circle cx="30" cy="21.5" r="1.6" fill="#0F172A" />
        <ellipse cx="27" cy="25.2" rx="1.8" ry="1.3" fill="#1E293B" />
        <path d="M17 26.5h4M17 28.5h4M33 26.5h4M33 28.5h4" stroke="#334155" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M10 35l-4-5 3 7 4-1" fill="#475569" />
      </svg>
    ),
  },
  panda: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="14" cy="14" r="5" fill="#1E293B" />
        <circle cx="34" cy="14" r="5" fill="#1E293B" />
        <ellipse cx="24" cy="25" rx="14" ry="12.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <ellipse cx="18" cy="23" rx="4.2" ry="5" transform="rotate(18 18 23)" fill="#1E293B" />
        <ellipse cx="30" cy="23" rx="4.2" ry="5" transform="rotate(-18 30 23)" fill="#1E293B" />
        <circle cx="18.6" cy="22.5" r="1.7" fill="#FFFFFF" />
        <circle cx="29.4" cy="22.5" r="1.7" fill="#FFFFFF" />
        <circle cx="18.6" cy="22.5" r="0.8" fill="#0F172A" />
        <circle cx="29.4" cy="22.5" r="0.8" fill="#0F172A" />
        <ellipse cx="24" cy="29" rx="2.6" ry="1.9" fill="#0F172A" />
        <path d="M21 32.5q3 2.2 6 0" stroke="#334155" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  kangaroo: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Tail */}
        <path d="M16 34c-5 2-8 2-10 0" stroke="#B45309" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Long ears */}
        <ellipse cx="26" cy="10" rx="2.6" ry="6" transform="rotate(-14 26 10)" fill="#D97706" />
        <ellipse cx="31" cy="11" rx="2.4" ry="5.5" transform="rotate(12 31 11)" fill="#B45309" />
        {/* Body */}
        <ellipse cx="22" cy="28" rx="8" ry="11" fill="#D97706" />
        {/* Belly pouch */}
        <path d="M19 29c1 5 6 6 9 2" fill="#FDE68A" />
        {/* Head */}
        <ellipse cx="30" cy="17" rx="6.5" ry="4.5" transform="rotate(-10 30 17)" fill="#D97706" />
        <circle cx="31" cy="16" r="1.3" fill="#1E293B" />
        <circle cx="36" cy="17.2" r="1.2" fill="#78350F" />
        {/* Hind foot */}
        <rect x="19" y="38" width="11" height="3.2" rx="1.6" fill="#92400E" />
      </svg>
    ),
  },
  koala: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Big fluffy round ears */}
        <circle cx="12" cy="18" r="7.5" fill="#94A3B8" />
        <circle cx="36" cy="18" r="7.5" fill="#94A3B8" />
        <circle cx="12.5" cy="18.5" r="4.5" fill="#E2E8F0" />
        <circle cx="35.5" cy="18.5" r="4.5" fill="#E2E8F0" />
        {/* Face */}
        <ellipse cx="24" cy="25" rx="12" ry="11" fill="#94A3B8" />
        {/* Big oval dark nose */}
        <ellipse cx="24" cy="27" rx="4" ry="5.5" fill="#334155" />
        <circle cx="18.5" cy="22.5" r="1.8" fill="#0F172A" />
        <circle cx="29.5" cy="22.5" r="1.8" fill="#0F172A" />
        <path d="M22.5 24.5c0-1 1-1.6 1.5-1.6" stroke="#64748B" strokeWidth="1" fill="none" />
      </svg>
    ),
  },
  hippo: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="16" cy="14" r="3.4" fill="#6366F1" />
        <circle cx="32" cy="14" r="3.4" fill="#6366F1" />
        <ellipse cx="24" cy="21" rx="10" ry="9" fill="#818CF8" />
        {/* Broad snout */}
        <rect x="10" y="23" width="28" height="14" rx="7" fill="#A5B4FC" />
        <circle cx="18" cy="28" r="2" fill="#312E81" />
        <circle cx="30" cy="28" r="2" fill="#312E81" />
        <circle cx="19" cy="19.5" r="1.7" fill="#0F172A" />
        <circle cx="29" cy="19.5" r="1.7" fill="#0F172A" />
        {/* Cute tiny teeth */}
        <rect x="17" y="34" width="3" height="2.6" rx="0.8" fill="#FFFFFF" />
        <rect x="28" y="34" width="3" height="2.6" rx="0.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  rhino: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Horn */}
        <path d="M31 20l7-11 2 14Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" strokeLinejoin="round" />
        {/* Ears */}
        <ellipse cx="16" cy="15" rx="3" ry="5" transform="rotate(-18 16 15)" fill="#64748B" />
        {/* Head */}
        <path d="M10 24c0-7 6-11 13-11h6c6 0 11 5 11 11v6c0 4-3 7-7 7H17c-4 0-7-3-7-7v-6Z" fill="#64748B" />
        <path d="M15 26c4-2 9-2 13 0" stroke="#475569" strokeWidth="1.4" fill="none" />
        <circle cx="22" cy="22" r="1.8" fill="#0F172A" />
        <circle cx="34" cy="30" r="1.3" fill="#1E293B" />
      </svg>
    ),
  },
  camel: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Humps */}
        <path d="M10 29c0-8 5-12 9-12s6 5 9 5 5-5 8-5c3 0 5 5 5 12H10Z" fill="#D97706" />
        {/* Neck & head */}
        <path d="M10 29c-2-5-2-11 2-15h5l-2 15Z" fill="#B45309" />
        <ellipse cx="12" cy="14" rx="5.5" ry="3.2" fill="#D97706" />
        <circle cx="11" cy="13.2" r="1" fill="#1E293B" />
        {/* Legs */}
        <path d="M16 29v11M22 29v11M31 29v11M36 29v11" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  squirrel: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Big fluffy curled tail */}
        <path d="M18 35C8 34 6 20 13 13c5-5 12-3 12 4 0 5-5 6-5 11 0 3 2 5 4 7Z" fill="#EA580C" />
        {/* Body */}
        <ellipse cx="27" cy="31" rx="8" ry="9" fill="#F97316" />
        <ellipse cx="30" cy="32" rx="4" ry="6" fill="#FFEDD5" />
        {/* Head & ears */}
        <path d="M25 17l1-5 4 4Z" fill="#C2410C" />
        <circle cx="30" cy="19" r="6.5" fill="#F97316" />
        <circle cx="32" cy="18" r="1.4" fill="#1E293B" />
        <circle cx="36" cy="20" r="1.2" fill="#7C2D12" />
        {/* Tiny acorn */}
        <circle cx="36" cy="30" r="2.8" fill="#92400E" />
      </svg>
    ),
  },
  hedgehog: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Spiky back */}
        <path d="M8 31l3-7-1-5 6 1 3-6 5 3 5-3 3 6 6-1-1 5 3 7H8Z" fill="#78350F" />
        {/* Soft belly/face */}
        <path d="M14 31c0-6 5-10 12-10 6 0 11 4 13 10-3 4-7 6-13 6s-9-2-12-6Z" fill="#FDE68A" />
        <circle cx="31" cy="27" r="1.6" fill="#1E293B" />
        <circle cx="38.5" cy="29.5" r="2" fill="#1E293B" />
      </svg>
    ),
  },
  bat: {
    bg: "bg-indigo-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Scalloped wings */}
        <path d="M24 22c-6-6-13-7-18-3 4 4 4 8 2 12 4-2 7-1 10 2 2-3 4-4 6-3 2-1 4 0 6 3 3-3 6-4 10-2-2-4-2-8 2-12-5-4-12-3-18 3Z" fill="#312E81" />
        {/* Ears */}
        <path d="M20 19l-1-6 4 4Z" fill="#4338CA" />
        <path d="M28 19l1-6-4 4Z" fill="#4338CA" />
        {/* Body */}
        <ellipse cx="24" cy="23" rx="5.5" ry="7" fill="#4338CA" />
        <circle cx="22" cy="21" r="1.3" fill="#FDE047" />
        <circle cx="26" cy="21" r="1.3" fill="#FDE047" />
      </svg>
    ),
  },
  snail: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        {/* Soft body */}
        <path d="M8 34c3-2 7-2 12-2h14c3 0 6-3 6-7 0-2-2-3-3-1-1 3-3 4-5 4H12c-3 0-5 2-4 6Z" fill="#A3E635" />
        {/* Eye stalks */}
        <line x1="36" y1="26" x2="38" y2="17" stroke="#65A30D" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="39" y1="27" x2="42" y2="19" stroke="#65A30D" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="38" cy="16.5" r="1.6" fill="#1E293B" />
        <circle cx="42" cy="18.5" r="1.6" fill="#1E293B" />
        {/* Spiral shell */}
        <circle cx="21" cy="24" r="10" fill="#D97706" />
        <circle cx="21" cy="24" r="6.5" fill="none" stroke="#FDE68A" strokeWidth="2" />
        <circle cx="21" cy="24" r="2.6" fill="none" stroke="#FDE68A" strokeWidth="2" />
      </svg>
    ),
  },
};
