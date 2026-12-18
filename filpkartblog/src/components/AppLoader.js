import React, { useEffect, useRef, useState, useCallback } from "react";
import { assets } from "../assets/assets";
import "./AppLoader.css";

const FALLBACK_BG = "#0F172A";
const HARD_TIMEOUT_MS = 12000;
const EXIT_DELAY_MS = 450;
const FADE_DURATION_MS = 550;

const AppLoader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const sampledMidRef = useRef(false);
  const exitTimerRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const hardTimeoutRef = useRef(null);
  const errorTimerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  const finishLoader = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsCompleted(true);
    setProgress(100);
    setIsRevealed(true);

    exitTimerRef.current = setTimeout(() => {
      setIsExiting(true);
      fadeTimerRef.current = setTimeout(() => {
        if (onComplete) onComplete();
      }, FADE_DURATION_MS);
    }, EXIT_DELAY_MS);
  }, [onComplete]);

  const sampleBackdrop = useCallback(() => {
    const video = videoRef.current;
    const root = loaderRef.current;
    if (!video || !root || !video.videoWidth || !video.videoHeight) return;

    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const sx = Math.floor(video.videoWidth * 0.94);
      const sy = Math.floor(video.videoHeight * 0.08);
      const sw = Math.max(1, Math.floor(video.videoWidth * 0.04));
      const sh = Math.max(1, Math.floor(video.videoHeight * 0.04));
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, 1, 1);
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      const toHex = (n) =>
        Math.max(0, Math.min(255, Math.round(n)))
          .toString(16)
          .padStart(2, "0");

      const bgHex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      root.style.setProperty("--loader-bg", bgHex);
      root.dataset.tone = luminance < 0.52 ? "dark" : "light";
    } catch {
      root.style.setProperty("--loader-bg", FALLBACK_BG);
      root.dataset.tone = "dark";
    }
  }, []);

  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    setIsPlaying(true);
    setIsRevealed(true);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => setAutoplayBlocked(false))
        .catch(() => setAutoplayBlocked(true));
    }
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealTimer = setTimeout(() => {
      setIsRevealed(true);
    }, 100);

    const handleLoadedData = () => {
      sampleBackdrop();
      if (reducedMotion) {
        if (video && isFinite(video.duration) && video.duration > 0) {
          video.currentTime = Math.max(0, video.duration - 0.05);
        }
        if (video) video.pause();
        setIsPlaying(true);
        setIsRevealed(true);
        finishLoader();
      } else {
        startPlayback();
      }
    };

    const handleTimeUpdate = () => {
      if (!video) return;
      if (!sampledMidRef.current && video.currentTime > 0.15) {
        sampledMidRef.current = true;
        sampleBackdrop();
      }
      if (video.duration && isFinite(video.duration)) {
        const pct = Math.min(100, Math.round((video.currentTime / video.duration) * 100));
        setProgress(pct);
      }
    };

    const handleEnded = () => {
      finishLoader();
    };

    const handleError = () => {
      setVideoFailed(true);
      setIsPlaying(true);
      setIsRevealed(true);
      setProgress(100);
      errorTimerRef.current = setTimeout(() => {
        finishLoader();
      }, 1200);
    };

    if (video) {
      video.addEventListener("loadeddata", handleLoadedData);
      video.addEventListener("timeupdate", handleTimeUpdate);
      video.addEventListener("ended", handleEnded);
      video.addEventListener("error", handleError);
      if (video.readyState >= 2) {
        handleLoadedData();
      }
    }

    hardTimeoutRef.current = setTimeout(() => {
      finishLoader();
    }, HARD_TIMEOUT_MS);

    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(revealTimer);
      if (video) {
        video.removeEventListener("loadeddata", handleLoadedData);
        video.removeEventListener("timeupdate", handleTimeUpdate);
        video.removeEventListener("ended", handleEnded);
        video.removeEventListener("error", handleError);
      }
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (hardTimeoutRef.current) clearTimeout(hardTimeoutRef.current);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, [sampleBackdrop, startPlayback, finishLoader]);

  const containerClasses = [
    "app-loader",
    isPlaying ? "is-playing" : "",
    isRevealed ? "is-revealed" : "",
    isCompleted ? "is-completed" : "",
    isExiting ? "is-exiting" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={loaderRef}
      className={containerClasses}
      data-tone="dark"
      role="status"
      aria-live="polite"
      aria-label="Loading storefront"
    >
      {videoFailed && <div className="app-loader-fallback" aria-hidden="true" />}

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
          {!videoFailed && (
            <video
              ref={videoRef}
              className="app-loader-video"
              src={assets.loader_video}
              muted
              autoPlay
              playsInline
              preload="auto"
            />
          )}

          {autoplayBlocked && !videoFailed && (
            <button
              type="button"
              onClick={() => {
                setAutoplayBlocked(false);
                startPlayback();
              }}
              className="app-loader-pill app-loader-play-btn"
            >
              Tap to continue
            </button>
          )}
        </main>

        <footer className="app-loader-bottom app-loader-rv" style={{ "--d": 1 }}>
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
                {isCompleted ? "ENTERING STOREFRONT" : "LOADING ASSETS & CATALOG"}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AppLoader;
