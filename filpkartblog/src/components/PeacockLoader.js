import React, { useEffect, useRef, useState, useCallback } from "react";
import "./PeacockLoader.css";

const REVEAL_AT = 6.0;
const FAN_OPEN = 7.0;
const VIDEO_URL = "https://thinkingods.com/demos/peacock-hero/hero.mp4";
const FALLBACK_BG = "#E2E8E1";
const FALLBACK_GHOST = "#AEB7AD";

const PeacockLoader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const exitTimerRef = useRef(null);
  const hardTimeoutRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isFanned, setIsFanned] = useState(false);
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
    setIsFanned(true);

    exitTimerRef.current = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 650);
    }, 850);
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
      const sy = Math.floor(video.videoHeight * 0.12);
      const sw = Math.max(1, Math.floor(video.videoWidth * 0.04));
      const sh = Math.max(1, Math.floor(video.videoHeight * 0.04));
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, 1, 1);
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      const toHex = (n) =>
        Math.max(0, Math.min(255, Math.round(n)))
          .toString(16)
          .padStart(2, "0");
      const bgHex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
      const ghostHex = `#${toHex(r * 0.8)}${toHex(g * 0.8)}${toHex(b * 0.8)}`;
      root.style.setProperty("--bg", bgHex);
      root.style.setProperty("--ghost", ghostHex);
    } catch {
      root.style.setProperty("--bg", FALLBACK_BG);
      root.style.setProperty("--ghost", FALLBACK_GHOST);
    }
  }, []);

  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    setIsPlaying(true);
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => setAutoplayBlocked(false))
        .catch(() => setAutoplayBlocked(true));
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleLoadedData = () => {
      sampleBackdrop();
      if (reducedMotion) {
        if (video && isFinite(video.duration) && video.duration > 0) {
          video.currentTime = Math.max(0, video.duration - 0.05);
        }
        if (video) video.pause();
        setIsPlaying(true);
        setIsFanned(true);
        setIsRevealed(true);
        finishLoader();
      } else {
        startPlayback();
      }
    };

    const handleTimeUpdate = () => {
      if (!video) return;
      if (video.duration && isFinite(video.duration)) {
        setProgress(Math.min(100, Math.round((video.currentTime / video.duration) * 100)));
      }
      if (video.currentTime >= REVEAL_AT) setIsRevealed(true);
      if (video.currentTime >= FAN_OPEN) setIsFanned(true);
    };

    const handleEnded = () => {
      setIsFanned(true);
      setIsRevealed(true);
      finishLoader();
    };

    const handleError = () => {
      setVideoFailed(true);
      setIsPlaying(true);
      setIsRevealed(true);
      setProgress(100);
      setTimeout(() => {
        finishLoader();
      }, 1800);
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
      setIsRevealed(true);
      finishLoader();
    }, 12000);

    return () => {
      if (video) {
        video.removeEventListener("loadeddata", handleLoadedData);
        video.removeEventListener("timeupdate", handleTimeUpdate);
        video.removeEventListener("ended", handleEnded);
        video.removeEventListener("error", handleError);
      }
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      if (hardTimeoutRef.current) clearTimeout(hardTimeoutRef.current);
    };
  }, [sampleBackdrop, startPlayback, finishLoader]);

  const containerClasses = [
    "peacock-loader",
    isPlaying ? "is-playing" : "",
    isRevealed ? "is-revealed" : "",
    isFanned ? "is-fanned" : "",
    isExiting ? "is-exiting" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={loaderRef} className={containerClasses} role="status" aria-live="polite">
      {!videoFailed ? (
        <video
          ref={videoRef}
          className="peacock-video"
          src={VIDEO_URL}
          muted
          autoPlay
          playsInline
          preload="auto"
          crossOrigin="anonymous"
        />
      ) : (
        <div className="peacock-fallback-bg" aria-hidden="true" />
      )}

      <h2 className="peacock-ghost-word" aria-hidden="true">
        FOREVER
      </h2>

      <div className="peacock-scrim" aria-hidden="true" />

      {autoplayBlocked && !videoFailed && (
        <button
          type="button"
          onClick={() => {
            setAutoplayBlocked(false);
            startPlayback();
          }}
          className="peacock-pill peacock-play-btn"
        >
          Play intro
        </button>
      )}

      <div className="peacock-ui">
        {/* Top bar */}
        <div className="peacock-top peacock-rv" style={{ "--d": 0 }}>
          <div className="peacock-brand">
            <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true">
              <line x1="12" y1="27" x2="12" y2="17" stroke="#10201F" strokeWidth="1.6" strokeLinecap="round" />
              <ellipse cx="12" cy="11" rx="9" ry="10" fill="#B8862A" opacity="0.92" />
              <ellipse cx="12" cy="11.5" rx="6.2" ry="7" fill="#0E7A5F" />
              <ellipse cx="12" cy="12" rx="3.4" ry="4" fill="#1F55A8" />
            </svg>
            <span className="peacock-brand-name">FOREVER</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="peacock-bottom peacock-rv" style={{ "--d": 1 }}>
          <div className="peacock-progress-track">
            <div className="peacock-progress-fill" style={{ width: `${progress}%` }} />
            {!isCompleted && <div className="peacock-progress-glint" />}
          </div>

          <div className="peacock-bottom-row">
            <div className="peacock-status-left">
              <span className="peacock-mono-label">
                {isCompleted ? "EXPERIENCE READY" : "PREPARING YOUR EXPERIENCE"}
              </span>
              <span className="peacock-sub-label">
                {isCompleted ? "ENTERING STOREFRONT" : "PLEASE WAIT"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeacockLoader;
