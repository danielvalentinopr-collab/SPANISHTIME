import React, { useState } from "react";
import { Loader2, Share, PlusSquare, X } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface AuthScreenProps {
  onGoogleSignIn: () => Promise<void>;
  errorMessage?: string | null;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onGoogleSignIn,
  errorMessage,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const handleLogin = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await onGoogleSignIn();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-5 py-12 relative overflow-hidden">
      {/* Subtle Repeating Blue SPANISH TIME Logo Pattern Background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="spanish-time-logo-pattern"
            width="210"
            height="116"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-12)"
          >
            {/* Row 1 mark */}
            <g transform="translate(16, 20)" opacity="0.095">
              <g fill="none" stroke="#2563EB" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9.25" strokeWidth="1.55" />
                <line x1="12" y1="3.2" x2="12" y2="4.45" strokeWidth="1.2" />
                <line x1="20.8" y1="12" x2="19.55" y2="12" strokeWidth="1.2" />
                <line x1="12" y1="20.8" x2="12" y2="19.55" strokeWidth="1.2" />
                <line x1="3.2" y1="12" x2="4.45" y2="12" strokeWidth="1.2" />
                <line x1="12" y1="12" x2="12" y2="7.35" strokeWidth="1.3" />
                <line x1="12" y1="12" x2="15.35" y2="14" strokeWidth="1.5" />
              </g>
              <circle cx="12" cy="12" r="1.05" fill="#2563EB" />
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
            </g>

            {/* Row 2 staggered mark (right half) */}
            <g transform="translate(121, 78)" opacity="0.07">
              <g fill="none" stroke="#2563EB" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9.25" strokeWidth="1.55" />
                <line x1="12" y1="3.2" x2="12" y2="4.45" strokeWidth="1.2" />
                <line x1="20.8" y1="12" x2="19.55" y2="12" strokeWidth="1.2" />
                <line x1="12" y1="20.8" x2="12" y2="19.55" strokeWidth="1.2" />
                <line x1="3.2" y1="12" x2="4.45" y2="12" strokeWidth="1.2" />
                <line x1="12" y1="12" x2="12" y2="7.35" strokeWidth="1.3" />
                <line x1="12" y1="12" x2="15.35" y2="14" strokeWidth="1.5" />
              </g>
              <circle cx="12" cy="12" r="1.05" fill="#2563EB" />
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
            </g>

            {/* Row 2 staggered mark (wrapped left half for seamless repeat) */}
            <g transform="translate(-89, 78)" opacity="0.07">
              <g fill="none" stroke="#2563EB" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9.25" strokeWidth="1.55" />
                <line x1="12" y1="3.2" x2="12" y2="4.45" strokeWidth="1.2" />
                <line x1="20.8" y1="12" x2="19.55" y2="12" strokeWidth="1.2" />
                <line x1="12" y1="20.8" x2="12" y2="19.55" strokeWidth="1.2" />
                <line x1="3.2" y1="12" x2="4.45" y2="12" strokeWidth="1.2" />
                <line x1="12" y1="12" x2="12" y2="7.35" strokeWidth="1.3" />
                <line x1="12" y1="12" x2="15.35" y2="14" strokeWidth="1.5" />
              </g>
              <circle cx="12" cy="12" r="1.05" fill="#2563EB" />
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
            </g>
          </pattern>

          <radialGradient id="auth-center-fade" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#F8FAFC" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#spanish-time-logo-pattern)" />
        <rect width="100%" height="100%" fill="url(#auth-center-fade)" />
      </svg>

      {/* Main Minimalist Frameless Login */}
      <main className="relative z-10 w-full max-w-[360px] flex flex-col items-center text-center space-y-9">
        {/* Emblem + Wordmark */}
        <div className="flex flex-col items-center space-y-5">
          <div className="w-16 h-16 rounded-[20px] bg-blue-600 flex items-center justify-center shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 text-white"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.55" />
              <line x1="12" y1="3.2" x2="12" y2="4.45" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="20.8" y1="12" x2="19.55" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="12" y1="20.8" x2="12" y2="19.55" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="3.2" y1="12" x2="4.45" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="12" y1="12" x2="12" y2="7.35" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="12" y1="12" x2="15.35" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="12" cy="12" r="1.05" fill="currentColor" />
            </svg>
          </div>

          <div className="space-y-2.5">
            <p className="text-[13px] font-extrabold tracking-[0.14em] text-slate-900 font-display uppercase">
              Spanish <span className="text-blue-600">Time</span>
            </p>
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-[-0.03em] text-slate-900 font-display leading-[1.18]">
              Spaniolă autentică, simplificată.
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              Lecții, verbe și practică vocală cu Oso.
            </p>
          </div>
        </div>

        {/* Single Primary Google Action */}
        <div className="w-full space-y-3.5">
          <button
            type="button"
            onClick={handleLogin}
            disabled={submitting}
            className="w-full h-12 px-6 rounded-2xl bg-slate-950 hover:bg-slate-800 active:scale-[0.99] disabled:bg-slate-400 text-white text-[15px] font-semibold flex items-center justify-center gap-3 transition-all cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Se conectează...</span>
              </>
            ) : (
              <>
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </span>
                <span>Continuă cu Google</span>
              </>
            )}
          </button>

          {errorMessage && (
            <p
              role="alert"
              className="text-xs text-rose-600 text-center leading-relaxed"
            >
              {errorMessage}
            </p>
          )}
        </div>
      </main>

      {/* Optional subtle install trigger for mobile/PWA */}
      {!isInstalled && (isInstallable || isIOS) && (
        <button
          type="button"
          onClick={() => {
            if (isInstallable) {
              void install();
            } else {
              setShowIOSGuide(true);
            }
          }}
          className="relative z-10 mt-6 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors"
        >
          Adaugă pe ecranul principal
        </button>
      )}

      {/* iOS Safari Add to Home Screen Guide */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-xs bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Închide"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 pr-6">
              <img
                src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
                alt="SPANISH TIME"
                className="w-11 h-11 rounded-2xl shrink-0"
              />
              <h2 className="text-sm font-bold text-slate-900 font-display">
                Adaugă pe ecranul iPhone
              </h2>
            </div>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center gap-2.5">
                <Share className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Apasă <strong>Partajează</strong> în Safari</span>
              </div>
              <div className="flex items-center gap-2.5">
                <PlusSquare className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Alege <strong>Adaugă pe ecranul principal</strong></span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
