import React from "react";

interface LogoPatternBackgroundProps {
  intensity?: "auth" | "app";
}

export const LogoPatternBackground: React.FC<LogoPatternBackgroundProps> = ({
  intensity = "app",
}) => {
  const isAuth = intensity === "auth";
  const patternId = isAuth ? "spanish-time-pattern-auth" : "spanish-time-pattern-app";
  const fadeId = isAuth ? "spanish-time-fade-auth" : "spanish-time-fade-app";
  const primaryOpacity = isAuth ? 0.095 : 0.042;
  const secondaryOpacity = isAuth ? 0.07 : 0.03;

  const renderMark = () => (
    <>
      <rect x="0" y="0" width="24" height="24" rx="6.6" fill="#2563EB" />
      <circle cx="12" cy="12" r="7.2" stroke="white" strokeWidth="1.68" fill="none" />
      <path d="M12 7.5V12L15.12 13.92" stroke="white" strokeWidth="1.68" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="12" cy="12" r="0.96" fill="white" />
      <text
        x="30"
        y="16.5"
        fill="#2563EB"
        fontFamily="Manrope, Plus Jakarta Sans, sans-serif"
        fontSize="13"
        fontWeight="800"
        letterSpacing="0.06em"
      >
        SPANISH TIME
      </text>
    </>
  );

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 w-full h-full z-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          width="210"
          height="116"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-12)"
        >
          <g transform="translate(16, 20)" opacity={primaryOpacity}>
            {renderMark()}
          </g>
          <g transform="translate(121, 78)" opacity={secondaryOpacity}>
            {renderMark()}
          </g>
          <g transform="translate(-89, 78)" opacity={secondaryOpacity}>
            {renderMark()}
          </g>
        </pattern>

        <radialGradient id={fadeId} cx="50%" cy={isAuth ? "50%" : "42%"} r={isAuth ? "52%" : "72%"}>
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isAuth ? "0.82" : "0.28"} />
          <stop offset="62%" stopColor="#F8FAFC" stopOpacity={isAuth ? "0.22" : "0.1"} />
          <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      <rect width="100%" height="100%" fill={`url(#${fadeId})`} />
    </svg>
  );
};
