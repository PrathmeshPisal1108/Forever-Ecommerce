import React, { useEffect, useRef, useState, useCallback } from "react";
import { assets } from "../assets/assets";
import "./AppLoader.css";

const FALLBACK_BG = "#0F172A";
const HARD_TIMEOUT_MS = 12000;
const EXIT_DELAY_MS = 350;
const FADE_DURATION_MS = 500;

const AppLoader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const sampledCountRef = useRef(0);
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
      canvas.width = 2;
      canvas.height = 2;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const w = video.videoWidth;
      const h = video.videoHeight;

      // Sample 4 corners to get an accurate ambient edge color
      ctx.drawImage(video, Math.floor(w * 0.04), Math.floor(h * 0.04), 2, 2, 0, 0, 1, 1);
      ctx.drawImage(video, Math.floor(w * 0.94), Math.floor(h * 0.04), 2, 2, 1, 0, 1, 1);
      ctx.drawImage(video, Math.floor(w * 0.04), Math.floor(h * 0.94), 2, 2, 0, 1, 1, 1);
      ctx.drawImage(video, Math.floor(w * 0.94), Math.floor(h * 0.94), 2, 2, 1, 1, 1, 1);

      const data = ctx.getImageData(0, 0, 2, 2).data;
      let r = 0;
      let g = 0;
      let b = 0;
      for (let i = 0; i < 16; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
      }
      r = Math.round(r / 4);
      g = Math.round(g / 4);
      b = Math.round(b / 4);

      const toHex = (n) =>
        Math.max(0, Math.min(255, n))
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
    video.defaultMuted = true;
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
    }, 80);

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
      if (sampledCountRef.current < 2 && video.currentTime > 0.1) {
        sampledCountRef.current += 1;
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
      video.addEventListener("playing", sampleBackdrop);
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
        video.removeEventListener("playing", sampleBackdrop);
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
      {!videoFailed ? (
        <div className="app-loader-media">
          <video
            ref={videoRef}
            className="app-loader-video"
            src={assets.loader_video}
            muted
            autoPlay
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
          />
        </div>
      ) : (
        <div className="app-loader-fallback" aria-hidden="true" />
      )}

      <div className="app-loader-scrim" aria-hidden="true" />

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
