import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import logo from "../assets/logo.png";

// Backend URL: Bulletproof resolver - NEVER uses localhost on live/mobile domains
const resolveBackendUrl = () => {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    const isLocalhost =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.");

    if (!isLocalhost) {
      if (
        process.env.REACT_APP_BACKEND_URL &&
        !process.env.REACT_APP_BACKEND_URL.includes("localhost")
      ) {
        return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
      }
      return "https://forever-ecommerce-kl7z.onrender.com";
    }

    if (process.env.REACT_APP_BACKEND_URL) {
      return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
    }
    return "http://localhost:5000";
  }

  return "https://forever-ecommerce-kl7z.onrender.com";
};

const backendUrl = resolveBackendUrl();

// ─── SVG Icons ────────────────────────────────────────────────────────────────
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className="w-4 h-4">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className="w-4 h-4">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className="w-4 h-4 text-[#2874f0]">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className="w-4 h-4 text-[#2874f0]">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className="w-4 h-4 text-[#2874f0]">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    className="w-4 h-4 shrink-0">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className="w-4 h-4 shrink-0">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const Spinner = () => (
  <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
);

const Login = () => {
  const navigate = useNavigate();

  const [currentState, setCurrentState] = useState("Login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [focusedField, setFocusedField] = useState("");

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [serverWaking, setServerWaking] = useState(false);

  // Proactively ping cloud backend on mount to wake Render free tier instance if asleep
  useEffect(() => {
    let active = true;
    const pingServer = async () => {
      try {
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Server cold start")), 4000)
        );
        await Promise.race([
          axios.get(`${backendUrl}/`, { timeout: 3500 }),
          timeoutPromise,
        ]);
        if (active) setServerWaking(false);
      } catch {
        // If slow, it means Render is waking up from sleep
        if (active && backendUrl.includes("onrender.com")) {
          setServerWaking(true);
          // Ping again until awake
          setTimeout(() => {
            if (active) {
              axios.get(`${backendUrl}/`).then(() => {
                if (active) setServerWaking(false);
              }).catch(() => {});
            }
          }, 8000);
        }
      }
    };
    pingServer();
    return () => {
      active = false;
    };
  }, []);

  // ── Input class helper (text-base on mobile to avoid iOS Safari zoom, text-sm on sm+) ─────────────────────
  const inputClass = (field) =>
    [
      "w-full pl-10 pr-4 py-3 rounded-xl border text-base sm:text-sm text-gray-800",
      "outline-none transition-all duration-200 bg-white placeholder:text-gray-400",
      focusedField === field
        ? "border-[#2874f0] ring-3 ring-blue-500/15 shadow-xs"
        : "border-gray-200 hover:border-blue-300",
    ].join(" ");

  // =========================
  // HANDLE INPUT
  // =========================
  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMessage("");
    setSuccessMessage("");
  };

  // =========================
  // LOGIN / REGISTER
  // =========================
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      // =========================
      // LOGIN
      // =========================
      if (currentState === "Login") {
        const response = await axios.post(`${backendUrl}/api/user/login`, {
          email: formData.email.trim(),
          password: formData.password,
        });

        if (response.data.success) {
          localStorage.setItem("userToken", response.data.token);

          if (response.data.user) {
            localStorage.setItem("user", JSON.stringify(response.data.user));
          }

          setSuccessMessage(response.data.message || "Login successful!");

          window.dispatchEvent(new Event("authChange"));

          setTimeout(() => {
            navigate("/");
          }, 400);
        } else {
          setErrorMessage(response.data.message || "Invalid email or password");
        }
      }

      // =========================
      // REGISTER
      // =========================
      else {
        const response = await axios.post(`${backendUrl}/api/user/register`, {
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
        });

        if (response.data.success) {
          localStorage.setItem("userToken", response.data.token);

          if (response.data.user) {
            localStorage.setItem("user", JSON.stringify(response.data.user));
          }

          setSuccessMessage(
            response.data.message || "Account created successfully!",
          );

          window.dispatchEvent(new Event("authChange"));

          setTimeout(() => {
            navigate("/");
          }, 400);
        } else {
          setErrorMessage(response.data.message || "Registration failed");
        }
      }
    } catch (error) {
      console.error("Authentication Error:", error);

      if (error.response) {
        setErrorMessage(
          error.response.data?.message ||
            "Invalid credentials. Please verify and try again.",
        );
      } else if (error.request) {
        setErrorMessage(
          `Cannot reach server. Connecting to ${backendUrl} failed. If using Render free tier, please wait 30 seconds for the backend service to wake up and try again.`
        );
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // SWITCH LOGIN / SIGN UP
  // =========================
  const switchState = () => {
    setCurrentState((prev) => (prev === "Login" ? "Sign Up" : "Login"));
    setFormData({ name: "", email: "", password: "" });
    setErrorMessage("");
    setSuccessMessage("");
    setShowPassword(false);
    setFocusedField("");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-2.5 sm:px-6 py-6 sm:py-12">
      {/* ── Main Professional Auth Card ── */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-blue-500/5 border border-blue-100 overflow-hidden transition-all duration-300">
        
        {/* Top Brand Accent Stripe */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0f3460] via-[#2874f0] to-blue-400" />

        <div className="px-5 sm:px-8 pt-6 sm:pt-7 pb-8 sm:pb-9">
          
          {/* ── Adjusted Professional Logo & Brand Header ── */}
          <div className="flex flex-col items-center mb-5 sm:mb-6">
            <Link
              to="/"
              className="group inline-flex items-center justify-center px-5 sm:px-6 py-2 sm:py-2.5 rounded-2xl bg-gradient-to-b from-[#f8fbff] to-white border border-blue-100/90 shadow-xs hover:shadow-md hover:border-[#2874f0]/40 transition-all duration-200 mb-2.5"
            >
              <img
                src={logo}
                alt="Forever"
                className="h-7 sm:h-9 w-auto max-w-[150px] sm:max-w-[170px] object-contain group-hover:scale-[1.02] transition-transform duration-200"
              />
            </Link>

            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#2874f0] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
                ★ Forever Assured
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-gray-900 mt-1">
              {currentState === "Login" ? "Welcome Back" : "Create an Account"}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 text-center max-w-xs font-medium">
              {currentState === "Login"
                ? "Sign in to access your orders, cart & wishlist"
                : "Join millions of happy shoppers on Forever today"}
            </p>
          </div>

          {/* ── Tab Switcher (Modern Pill Style) ── */}
          <div className="flex rounded-2xl bg-[#f0f7ff] p-1 mb-5 sm:mb-6 border border-blue-100/70">
            {["Login", "Sign Up"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => currentState !== tab && switchState()}
                className={`flex-1 py-2 sm:py-2.5 text-xs font-black rounded-xl uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  currentState === tab
                    ? "bg-white text-[#2874f0] shadow-xs border border-blue-100/80"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ── Form ── */}
          <form onSubmit={onSubmitHandler} noValidate>
            {/* Server Waking Up Notice */}
            {serverWaking && !errorMessage && (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs text-sky-800 animate-fadeIn">
                <Spinner />
                <span className="font-semibold leading-relaxed">
                  Connecting to cloud server... Render free tier takes ~30s on first load.
                </span>
              </div>
            )}

            {/* Error Banner */}
            {errorMessage && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50/90 p-3.5 text-xs text-red-700 animate-fadeIn">
                <div className="flex items-start gap-2.5">
                  <AlertIcon />
                  <div className="flex-1">
                    <span className="font-semibold leading-relaxed">{errorMessage}</span>
                    {errorMessage.includes("Cannot reach server") && (
                      <button
                        type="button"
                        onClick={onSubmitHandler}
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition active:scale-95 cursor-pointer"
                      >
                        🔄 Retry Connection
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Success Banner */}
            {successMessage && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2.5 text-xs text-emerald-800 animate-fadeIn">
                <CheckIcon />
                <span className="font-semibold leading-relaxed">{successMessage}</span>
              </div>
            )}

            {/* ── Name (Sign Up only) ── */}
            {currentState === "Sign Up" && (
              <div className="mb-3.5 sm:mb-4">
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-[11px] sm:text-xs font-bold text-gray-700 uppercase tracking-wide"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <UserIcon />
                  </span>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={onChangeHandler}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField("")}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    minLength={2}
                    className={inputClass("name")}
                  />
                </div>
              </div>
            )}

            {/* ── Email ── */}
            <div className="mb-3.5 sm:mb-4">
              <label
                htmlFor="email"
                className="mb-1.5 block text-[11px] sm:text-xs font-bold text-gray-700 uppercase tracking-wide"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <MailIcon />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={onChangeHandler}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField("")}
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                  className={inputClass("email")}
                />
              </div>
            </div>

            {/* ── Password ── */}
            <div className="mb-3.5 sm:mb-4">
              <label
                htmlFor="password"
                className="mb-1.5 block text-[11px] sm:text-xs font-bold text-gray-700 uppercase tracking-wide"
              >
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <LockIcon />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={onChangeHandler}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField("")}
                  placeholder={currentState === "Login" ? "Enter your password" : "Min. 8 characters"}
                  autoComplete={currentState === "Login" ? "current-password" : "new-password"}
                  required
                  minLength={8}
                  className={`${inputClass("password")} !pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#2874f0] transition-colors cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* ── Quick Help Row ── */}
            <div className="mb-4 sm:mb-5 flex items-center justify-between text-xs">
              {currentState === "Login" ? (
                <button
                  type="button"
                  onClick={() => alert("To reset password, please verify with your registered email or contact support at forever@gmail.com.")}
                  className="text-[#2874f0] hover:underline font-semibold transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              ) : (
                <span className="text-gray-400 text-[10px] sm:text-[11px]">8+ characters recommended</span>
              )}
              <button
                type="button"
                onClick={switchState}
                className="text-[#2874f0] hover:underline font-bold transition-colors cursor-pointer"
              >
                {currentState === "Login" ? "Create Account →" : "Sign In Instead"}
              </button>
            </div>

            {/* ── Primary Submit Button ── */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl py-3 sm:py-3.5 text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-[#2874f0] to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md shadow-blue-500/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 transition-all cursor-pointer"
            >
              {loading && <Spinner />}
              <span>
                {loading
                  ? "Please wait…"
                  : currentState === "Login"
                  ? "Sign In to Forever"
                  : "Create Your Account"}
              </span>
              {!loading && <span>→</span>}
            </button>

            {/* ── Divider ── */}
            <div className="my-4 sm:my-5 flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200/80" />
              <span className="text-[10px] sm:text-[11px] text-gray-400 uppercase tracking-widest font-bold">100% Secure Checkout</span>
              <div className="flex-1 h-px bg-gray-200/80" />
            </div>

            {/* ── Security / Trust Badges ── */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {[
                { icon: "🔒", title: "SSL Encrypted", sub: "256-Bit" },
                { icon: "🛡️", title: "Forever Assured", sub: "100% Genuine" },
                { icon: "⚡", title: "Fast Checkout", sub: "Instant Access" },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center p-2 rounded-xl bg-blue-50/40 border border-blue-100/60 text-center"
                >
                  <span className="text-sm sm:text-base mb-0.5">{badge.icon}</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-gray-800 leading-tight">{badge.title}</span>
                  <span className="text-[8px] sm:text-[9px] text-gray-400 font-medium">{badge.sub}</span>
                </div>
              ))}
            </div>

            {/* ── Privacy & Terms Notice ── */}
            <p className="mt-4 sm:mt-5 text-center text-[10px] sm:text-[11px] leading-relaxed text-gray-500">
              By proceeding, you agree to Forever's{" "}
              <Link to="/about" className="text-[#2874f0] hover:underline font-semibold">
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link to="/about" className="text-[#2874f0] hover:underline font-semibold">
                Privacy Policy
              </Link>.
            </p>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;
