import React from "react";

// Minimalist crisp SVG flags for all countries in "Around the World" (zero emojis)
export const FlagSvg: React.FC<{ code: string; className?: string }> = ({
  code,
  className = "w-full h-full",
}) => {
  switch (code) {
    case "es":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#C60B1E" />
          <rect y="6" width="36" height="12" fill="#FFC400" />
          <circle cx="11" cy="12" r="2.2" fill="#C60B1E" opacity="0.8" />
        </svg>
      );
    case "ro":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="12" height="24" fill="#002B7F" />
          <rect x="12" width="12" height="24" fill="#FCD116" />
          <rect x="24" width="12" height="24" fill="#CE1126" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="12" height="24" fill="#0055A4" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#EF4135" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="8" fill="#111827" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      );
    case "it":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="12" height="24" fill="#009246" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#CE2B37" />
        </svg>
      );
    case "gb":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0l36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.5" />
          <path d="M0 0l36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
          <rect x="14" width="8" height="24" fill="#FFFFFF" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect x="15.5" width="5" height="24" fill="#C8102E" />
          <rect y="9.5" width="36" height="5" fill="#C8102E" />
        </svg>
      );
    case "pt":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="14" height="24" fill="#006600" />
          <rect x="14" width="22" height="24" fill="#FF0000" />
          <circle cx="14" cy="12" r="4.2" fill="#FFCC00" />
          <circle cx="14" cy="12" r="2.2" fill="#FFFFFF" stroke="#003399" strokeWidth="0.9" />
        </svg>
      );
    case "gr":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#0D5EAF" />
          <rect y="2.6" width="36" height="2.6" fill="#FFFFFF" />
          <rect y="8" width="36" height="2.6" fill="#FFFFFF" />
          <rect y="13.4" width="36" height="2.6" fill="#FFFFFF" />
          <rect y="18.8" width="36" height="2.6" fill="#FFFFFF" />
          <rect width="13.5" height="13.4" fill="#0D5EAF" />
          <rect x="5.4" width="2.7" height="13.4" fill="#FFFFFF" />
          <rect y="5.3" width="13.5" height="2.7" fill="#FFFFFF" />
        </svg>
      );
    case "nl":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="8" fill="#AE1C28" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#21468B" />
        </svg>
      );
    case "ch":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#D52B1E" />
          <rect x="15.5" y="4.5" width="5" height="15" fill="#FFFFFF" />
          <rect x="10.5" y="9.5" width="15" height="5" fill="#FFFFFF" />
        </svg>
      );
    case "at":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="8" fill="#ED2939" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#ED2939" />
        </svg>
      );
    case "ru":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="8" fill="#FFFFFF" />
          <rect y="8" width="36" height="8" fill="#0039A6" />
          <rect y="16" width="36" height="8" fill="#D52B1E" />
        </svg>
      );
    case "tr":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#E30A17" />
          <circle cx="15" cy="12" r="6" fill="#FFFFFF" />
          <circle cx="16.8" cy="12" r="4.8" fill="#E30A17" />
          <polygon points="23.5,9.5 24.4,11.6 26.6,11.7 24.9,13 25.4,15.1 23.5,13.9 21.6,15.1 22.1,13 20.4,11.7 22.6,11.6" fill="#FFFFFF" />
        </svg>
      );
    case "se":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#006AA7" />
          <rect x="10" width="4.5" height="24" fill="#FECC00" />
          <rect y="9.8" width="36" height="4.5" fill="#FECC00" />
        </svg>
      );
    case "no":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#BA0C2F" />
          <rect x="9.5" width="6" height="24" fill="#FFFFFF" />
          <rect y="9" width="36" height="6" fill="#FFFFFF" />
          <rect x="11" width="3" height="24" fill="#00205B" />
          <rect y="10.5" width="36" height="3" fill="#00205B" />
        </svg>
      );
    case "ie":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="12" height="24" fill="#169B62" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#FF883E" />
        </svg>
      );
    case "pl":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="12" fill="#FFFFFF" />
          <rect y="12" width="36" height="12" fill="#DC143C" />
        </svg>
      );
    case "us":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#B22234" />
          <rect y="3.4" width="36" height="2.4" fill="#FFFFFF" />
          <rect y="8.2" width="36" height="2.4" fill="#FFFFFF" />
          <rect y="13" width="36" height="2.4" fill="#FFFFFF" />
          <rect y="17.8" width="36" height="2.4" fill="#FFFFFF" />
          <rect width="16" height="13" fill="#3C3B6E" />
          {[3, 7, 11, 14].map((x) =>
            [3, 6.5, 10].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.85" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );
    case "ca":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="9" height="24" fill="#FF0000" />
          <rect x="9" width="18" height="24" fill="#FFFFFF" />
          <rect x="27" width="9" height="24" fill="#FF0000" />
          <polygon points="18,6 20,10 23,9 21.5,13 24,14 19,15 19,18 17,18 17,15 12,14 14.5,13 13,9 16,10" fill="#FF0000" />
        </svg>
      );
    case "mx":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="12" height="24" fill="#006847" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#CE1126" />
          <circle cx="18" cy="12" r="2.8" fill="#8B5A2B" />
        </svg>
      );
    case "br":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#009739" />
          <polygon points="18,3 32,12 18,21 4,12" fill="#FEDD00" />
          <circle cx="18" cy="12" r="5" fill="#012169" />
          <path d="M13.5 11.2c3-.8 6.5-.2 9 1.6" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
        </svg>
      );
    case "ar":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="8" fill="#74ACDF" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#74ACDF" />
          <circle cx="18" cy="12" r="2.5" fill="#F6B40E" />
        </svg>
      );
    case "pe":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="12" height="24" fill="#D91023" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#D91023" />
        </svg>
      );
    case "cl":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="12" fill="#FFFFFF" />
          <rect y="12" width="36" height="12" fill="#D52B1E" />
          <rect width="12" height="12" fill="#0039A6" />
          <circle cx="6" cy="6" r="2" fill="#FFFFFF" />
        </svg>
      );
    case "co":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="12" fill="#FCD116" />
          <rect y="12" width="36" height="6" fill="#003893" />
          <rect y="18" width="36" height="6" fill="#CE1126" />
        </svg>
      );
    case "eg":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="8" fill="#CE1126" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#111827" />
          <rect x="16.5" y="10" width="3" height="4" rx="0.5" fill="#C09300" />
        </svg>
      );
    case "ma":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#C1272D" />
          <polygon points="18,7 19.6,11.6 24.4,11.6 20.5,14.3 22,18.8 18,16 14,18.8 15.5,14.3 11.6,11.6 16.4,11.6" fill="none" stroke="#006233" strokeWidth="1.5" />
        </svg>
      );
    case "za":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="12" fill="#DE3831" />
          <rect y="12" width="36" height="12" fill="#002395" />
          <path d="M0 0l14 12L0 24" fill="#111827" />
          <path d="M0 0l15 12L0 24M15 12h21" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M0 0l15 12L0 24M15 12h21" fill="none" stroke="#007A4D" strokeWidth="3.8" />
        </svg>
      );
    case "in":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="2.6" fill="none" stroke="#000080" strokeWidth="1.1" />
          <circle cx="18" cy="12" r="0.8" fill="#000080" />
        </svg>
      );
    case "cn":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#DE2910" />
          <circle cx="7" cy="7" r="2.5" fill="#FFDE00" />
          <circle cx="12.5" cy="4.2" r="0.9" fill="#FFDE00" />
          <circle cx="14.2" cy="7" r="0.9" fill="#FFDE00" />
          <circle cx="13.8" cy="10" r="0.9" fill="#FFDE00" />
          <circle cx="11.5" cy="12" r="0.9" fill="#FFDE00" />
        </svg>
      );
    case "jp":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6" fill="#BC002D" />
        </svg>
      );
    case "kr":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="5" fill="#CD2E3A" />
          <path d="M13 12a5 5 0 0 0 10 0Z" fill="#0047A0" />
          <path d="M6 5l3 3M27 8l3-3M6 19l3-3M27 16l3 3" stroke="#111827" strokeWidth="1.5" />
        </svg>
      );
    case "th":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#A51931" />
          <rect y="4" width="36" height="16" fill="#F4F5F8" />
          <rect y="8" width="36" height="8" fill="#2D2A4A" />
        </svg>
      );
    case "au":
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#00008B" />
          <rect width="16" height="11" fill="#012169" />
          <path d="M0 0l16 11M16 0L0 11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M0 0l16 11M16 0L0 11" stroke="#C8102E" strokeWidth="1" />
          <rect x="6.5" width="3" height="11" fill="#FFFFFF" />
          <rect y="4" width="16" height="3" fill="#FFFFFF" />
          <rect x="7.2" width="1.6" height="11" fill="#C8102E" />
          <rect y="4.7" width="16" height="1.6" fill="#C8102E" />
          <circle cx="9" cy="17.5" r="1.6" fill="#FFFFFF" />
          <circle cx="26" cy="7" r="1.1" fill="#FFFFFF" />
          <circle cx="30" cy="11" r="1.1" fill="#FFFFFF" />
          <circle cx="27" cy="16" r="1.2" fill="#FFFFFF" />
          <circle cx="22" cy="12" r="1" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 24" className={className}>
          <rect width="36" height="24" fill="#E0F2FE" />
          <circle cx="18" cy="12" r="7" fill="none" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M11 12h14M18 5v14" stroke="#0284C7" strokeWidth="1" />
        </svg>
      );
  }
};
