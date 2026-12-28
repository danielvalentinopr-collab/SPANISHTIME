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
      {/* Rounded blue clock emblem matching the sister app icon */}
      <svg
        viewBox="0 0 40 40"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[22px] h-[22px] shrink-0"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="11" fill="#2563EB" />
        <circle cx="20" cy="20" r="12" stroke="white" strokeWidth="2.8" fill="none" />
        <path d="M20 12.5V20L25.2 23.2" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="20" cy="20" r="1.6" fill="white" />
      </svg>

      {!compact && (
        <span className="text-[17px] sm:text-[18px] font-extrabold tracking-[0.02em] text-slate-900 font-display whitespace-nowrap">
          SPANISH <span className="text-blue-600">TIME</span>
        </span>
      )}
    </div>
  );
};
