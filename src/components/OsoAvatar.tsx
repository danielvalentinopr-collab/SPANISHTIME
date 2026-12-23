import React, { useEffect, useState } from "react";
import { OsoEmotion } from "../types";

interface OsoAvatarProps {
  emotion?: OsoEmotion;
  isSpeaking?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const OsoAvatar: React.FC<OsoAvatarProps> = ({
  emotion = "calm",
  isSpeaking = false,
  size = "md",
  className = "",
}) => {
  const [mouthOpen, setMouthOpen] = useState(false);
  const [blink, setBlink] = useState(false);

  // Animate mouth when speaking
  useEffect(() => {
    if (!isSpeaking) {
      setMouthOpen(false);
      return;
    }

    const interval = setInterval(() => {
      setMouthOpen((prev) => !prev);
    }, 170);

    return () => clearInterval(interval);
  }, [isSpeaking]);

  // Natural blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 4200);

    return () => clearInterval(blinkInterval);
  }, []);

  const sizeMap = {
    sm: "w-10 h-10",
    md: "w-16 h-16",
    lg: "w-28 h-28",
    xl: "w-44 h-44 sm:w-56 sm:h-56",
  };

  return (
    <div className={`relative flex items-center justify-center select-none ${sizeMap[size]} ${className}`}>
      {/* Emotion indicator badge */}
      {emotion === "annoyed" && (
        <span className="absolute -top-1 -right-1 z-20 text-xs px-1.5 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-600 font-bold animate-bounce shadow-sm">
          ¡Madre mía!
        </span>
      )}
      {emotion === "proud" && (
        <span className="absolute -top-1 -right-1 z-20 text-xs px-1.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-600 font-bold animate-bounce shadow-sm">
          ¡Olé!
        </span>
      )}

      {/* Main Bear SVG */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-xl overflow-visible transition-transform duration-300"
      >
        <defs>
          {/* Bear Fur Gradients */}
          <radialGradient id="furGradient" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#8d5b38" />
            <stop offset="60%" stopColor="#6e3f22" />
            <stop offset="100%" stopColor="#4f2b15" />
          </radialGradient>
          <radialGradient id="snoutGradient" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#d9a066" />
            <stop offset="100%" stopColor="#b27a44" />
          </radialGradient>
          <linearGradient id="boinaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2c3038" />
            <stop offset="100%" stopColor="#12141a" />
          </linearGradient>
        </defs>

        {/* Ears */}
        {/* Left Ear */}
        <circle cx="50" cy="54" r="26" fill="url(#furGradient)" stroke="#432210" strokeWidth="3" />
        <circle cx="50" cy="54" r="14" fill="#d9a066" opacity="0.8" />

        {/* Right Ear */}
        <circle cx="150" cy="54" r="26" fill="url(#furGradient)" stroke="#432210" strokeWidth="3" />
        <circle cx="150" cy="54" r="14" fill="#d9a066" opacity="0.8" />

        {/* Head */}
        <circle cx="100" cy="106" r="68" fill="url(#furGradient)" stroke="#3e1e0d" strokeWidth="4" />

        {/* Spanish Boina (Beret) */}
        <g id="boina-espanola" className="transition-transform duration-300">
          <ellipse
            cx="98"
            cy="46"
            rx="56"
            ry="24"
            fill="url(#boinaGradient)"
            transform="rotate(-8 98 46)"
            stroke="#0a0b0e"
            strokeWidth="3"
          />
          {/* Boina Stem (Rabillo) */}
          <path
            d="M 94 22 C 95 14, 102 14, 104 20"
            stroke="#12141a"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Spanish Flag Pin on Beret */}
          <circle cx="128" cy="46" r="6" fill="#c62828" stroke="#12141a" strokeWidth="1" />
          <circle cx="128" cy="46" r="4" fill="#fbc02d" />
          <circle cx="128" cy="46" r="2" fill="#c62828" />
        </g>

        {/* Cheeks Blush when Proud */}
        {emotion === "proud" && (
          <>
            <ellipse cx="64" cy="120" rx="10" ry="6" fill="#f43f5e" opacity="0.4" />
            <ellipse cx="136" cy="120" rx="10" ry="6" fill="#f43f5e" opacity="0.4" />
          </>
        )}

        {/* Eyebrows based on emotion */}
        {emotion === "annoyed" ? (
          <g stroke="#3a1c0d" strokeWidth="5" strokeLinecap="round">
            {/* Furrowed angry/annoyed brows */}
            <line x1="62" y1="80" x2="86" y2="88" />
            <line x1="138" y1="80" x2="114" y2="88" />
          </g>
        ) : emotion === "thinking" ? (
          <g stroke="#3a1c0d" strokeWidth="5" strokeLinecap="round">
            <line x1="62" y1="78" x2="86" y2="84" />
            <line x1="114" y1="74" x2="138" y2="70" />
          </g>
        ) : emotion === "proud" ? (
          <g stroke="#3a1c0d" strokeWidth="4.5" strokeLinecap="round" fill="none">
            {/* Joyful arched brows */}
            <path d="M 64 82 Q 74 72 86 80" />
            <path d="M 114 80 Q 126 72 136 82" />
          </g>
        ) : (
          <g stroke="#3a1c0d" strokeWidth="4.5" strokeLinecap="round" fill="none">
            {/* Calm dignified teacher brows */}
            <path d="M 66 82 Q 76 77 86 82" />
            <path d="M 114 82 Q 124 77 134 82" />
          </g>
        )}

        {/* Eyes */}
        {blink || emotion === "laughing" ? (
          <g stroke="#1a0c05" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M 68 94 Q 76 100 84 94" />
            <path d="M 116 94 Q 124 100 132 94" />
          </g>
        ) : (
          <g>
            {/* Left Eye */}
            <circle cx="76" cy="94" r="7" fill="#140804" />
            <circle cx="74" cy="92" r="2.5" fill="#ffffff" />
            {/* Right Eye */}
            <circle cx="124" cy="94" r="7" fill="#140804" />
            <circle cx="122" cy="92" r="2.5" fill="#ffffff" />
          </g>
        )}

        {/* Golden Teacher Glasses */}
        <g stroke="#f59e0b" strokeWidth="3" fill="none">
          <circle cx="76" cy="94" r="15" fill="#fef3c7" fillOpacity="0.15" />
          <circle cx="124" cy="94" r="15" fill="#fef3c7" fillOpacity="0.15" />
          {/* Bridge */}
          <path d="M 91 93 Q 100 88 109 93" />
          {/* Temples */}
          <line x1="61" y1="92" x2="48" y2="88" strokeWidth="2.5" />
          <line x1="139" y1="92" x2="152" y2="88" strokeWidth="2.5" />
        </g>

        {/* Snout Muzzle */}
        <ellipse cx="100" cy="128" rx="34" ry="24" fill="url(#snoutGradient)" stroke="#44210d" strokeWidth="2.5" />

        {/* Nose */}
        <path
          d="M 90 118 C 90 114, 110 114, 110 118 C 110 125, 90 125, 90 118 Z"
          fill="#1c0b05"
        />

        {/* Mouth & Tongue */}
        {mouthOpen ? (
          <g>
            {/* Open Speaking Mouth */}
            <path
              d="M 90 132 Q 100 148 110 132 Z"
              fill="#7f1d1d"
              stroke="#300d04"
              strokeWidth="2.5"
            />
            {/* Tongue */}
            <path d="M 94 142 Q 100 146 106 142" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : emotion === "proud" ? (
          /* Wide Warm Grin */
          <path
            d="M 86 130 Q 100 144 114 130"
            stroke="#2e1307"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : emotion === "annoyed" ? (
          /* Comical Sarcastic Flat / Wavy Mouth */
          <path
            d="M 88 135 Q 98 130 112 136"
            stroke="#2e1307"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          /* Calm Teacher Smile */
          <path
            d="M 90 132 Q 100 139 110 132"
            stroke="#2e1307"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Whiskers */}
        <g stroke="#3a1b0c" strokeWidth="1.5" opacity="0.6" strokeLinecap="round">
          <line x1="56" y1="126" x2="38" y2="124" />
          <line x1="56" y1="132" x2="36" y2="134" />
          <line x1="144" y1="126" x2="162" y2="124" />
          <line x1="144" y1="132" x2="164" y2="134" />
        </g>
      </svg>
    </div>
  );
};
