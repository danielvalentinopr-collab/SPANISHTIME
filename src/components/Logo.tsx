import React from "react";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ compact = false, className = "" }) => {
  return (
    <div
      className={`inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      {/* Minimalist Swiss-style clock icon matching the exact blue color of "TIME" */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[22px] h-[22px] text-blue-600 shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9.25"
          stroke="currentColor"
          strokeWidth="1.55"
        />
        <line x1="12" y1="3.2" x2="12" y2="4.45" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="20.8" y1="12" x2="19.55" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="12" y1="20.8" x2="12" y2="19.55" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="3.2" y1="12" x2="4.45" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="12" y1="12" x2="12" y2="7.35" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="12" y1="12" x2="15.35" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.05" fill="currentColor" />
      </svg>

      {!compact && (
        <span className="text-[17px] sm:text-[18px] font-extrabold tracking-[0.02em] text-slate-900 font-display whitespace-nowrap">
          SPANISH <span className="text-blue-600">TIME</span>
        </span>
      )}
    </div>
  );
};
