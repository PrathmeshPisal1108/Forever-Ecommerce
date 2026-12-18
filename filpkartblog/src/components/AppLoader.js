import React, { useEffect, useRef, useState, useCallback } from "react";
import { assets } from "../assets/assets";
import "./AppLoader.css";

const LOADER_DURATION_MS = 2200;
const EXIT_DELAY_MS = 380;
const FADE_DURATION_MS = 500;

const AppLoader = ({ onComplete }) => {
  const completedRef = useRef(false);
  const rafRef = useRef(null);
  const exitTimerRef = useRef(null);
  const fadeTimerRef = useRef(null);

  const [isRevealed, setIsRevealed] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const finishLoader = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsCompleted(true);
    setProgress(100);

    exitTimerRef.current = setTimeout(() => {
      setIsExiting(true);
      fadeTimerRef.current = setTimeout(() => {
        if (onComplete) onComplete();
      }, FADE_DURATION_MS);
    }, EXIT_DELAY_MS);
  }, [onComplete]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealTimer = setTimeout(() => {
      setIsRevealed(true);
    }, 60);

    if (reducedMotion) {
      setIsRevealed(true);
      finishLoader();
      return () => {
        document.body.style.overflow = previousOverflow;
        clearTimeout(revealTimer);
        if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      };
    }

    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / LOADER_DURATION_MS);
      // Smooth cubic ease-out progress curve
      const eased = 1 - Math.pow(1 - linear, 3);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (linear < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        finishLoader();
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(revealTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [finishLoader]);

  const containerClasses = [
    "app-loader",
    isRevealed ? "is-revealed" : "",
    isCompleted ? "is-completed" : "",
    isExiting ? "is-exiting" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={containerClasses}
      role="status"
      aria-live="polite"
      aria-label="Loading storefront"
    >
      <div className="app-loader-backdrop" aria-hidden="true" />
      <div className="app-loader-grid" aria-hidden="true" />

      <div className="app-loader-shell">
        <header className="app-loader-top app-loader-rv" style={{ "--d": 0 }}>
          <div className="app-loader-brand">
            {assets.logo && (
              <img
                src={assets.logo}
                alt="Forever"
                className="app-loader-logo"
              />
            )}
            <span className="app-loader-badge">STOREFRONT</span>
          </div>
          <span className="app-loader-percent">{progress}%</span>
        </header>

        <main className="app-loader-stage">
          <div className="app-loader-emblem app-loader-rv" style={{ "--d": 1 }}>
            <div className="app-loader-glow" aria-hidden="true" />

            <svg
              className="app-loader-ring app-loader-ring-outer"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="56"
                stroke="url(#loaderRingGrad)"
                strokeWidth="1.5"
                strokeDasharray="110 40 24 40"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="loaderRingGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="55%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
            </svg>

            <svg
              className="app-loader-ring app-loader-ring-inner"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="46"
                stroke="rgba(248, 250, 252, 0.22)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
            </svg>

            <div className="app-loader-core">
              {assets.logo ? (
                <img
                  src={assets.logo}
                  alt="Forever"
                  className="app-loader-core-logo"
                />
              ) : (
                <span className="app-loader-core-text">FOREVER</span>
              )}
            </div>
          </div>

          <div className="app-loader-caption app-loader-rv" style={{ "--d": 2 }}>
            <p className="app-loader-tagline">
              {isCompleted ? "READY TO EXPLORE" : "CURATING YOUR EXPERIENCE"}
            </p>
            <div className="app-loader-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </main>

        <footer className="app-loader-bottom app-loader-rv" style={{ "--d": 2 }}>
          <div className="app-loader-progress-track">
            <div
              className="app-loader-progress-fill"
              style={{ width: `${progress}%` }}
            />
            {!isCompleted && <div className="app-loader-progress-glint" />}
          </div>

          <div className="app-loader-bottom-row">
            <div className="app-loader-status">
              <span className="app-loader-status-title">
                {isCompleted ? "EXPERIENCE READY" : "PREPARING YOUR EXPERIENCE"}
              </span>
              <span className="app-loader-status-sub">
                {isCompleted ? "ENTERING STOREFRONT" : "INITIALIZING STOREFRONT & CATALOG"}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AppLoader;
