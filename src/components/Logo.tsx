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
      {/* Minimalist borderless clock icon matching the exact blue color of "TIME" */}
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
          strokeWidth="1.9"
        />
        <line
          x1="12"
          y1="4.7"
          x2="12"
          y2="6.1"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="19.3"
          y1="12"
          x2="17.9"
          y2="12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="12"
          y1="19.3"
          x2="12"
          y2="17.9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="4.7"
          y1="12"
          x2="6.1"
          y2="12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12 7.8V12L15.2 14.1"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>

      {!compact && (
        <span className="text-[17px] sm:text-[18px] font-extrabold tracking-[0.02em] text-slate-900 font-display whitespace-nowrap">
          SPANISH <span className="text-blue-600">TIME</span>
        </span>
      )}
    </div>
  );
};
