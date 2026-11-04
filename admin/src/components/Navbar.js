import React from "react";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const Navbar = ({ setToken }) => {
  const handleLogout = () => {
    try {
      localStorage.removeItem("adminToken");
      if (typeof setToken === "function") {
        setToken("");
      }
      window.dispatchEvent(new Event("storage"));
      toast.success("Logged out successfully");
    } catch (error) {
      console.error("Logout error:", error);
      if (typeof setToken === "function") {
        setToken("");
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-xs shadow-sky-500/5">
      {/* ── Light Blue Gradient Top Accent Bar ── */}
      <div className="h-[3px] w-full bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-400" />

      {/* ── Main Navbar Content ── */}
      <nav className="w-full px-3 sm:px-6 lg:px-8 py-2 sm:py-3 flex items-center justify-between gap-3">
        {/* Brand & Admin Badge */}
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          <div className="flex items-center p-1 sm:p-2 rounded-xl bg-sky-50/80 border border-sky-100 shadow-2xs shrink-0">
            <img
              className="h-7 sm:h-9 w-auto max-w-[100px] sm:max-w-[120px] object-contain"
              src={assets.logo}
              alt="Forever Logo"
            />
          </div>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-xs sm:text-sm font-bold tracking-tight text-slate-800 truncate">
                Admin Panel
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.2 sm:py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>
            <span className="hidden sm:inline-block text-[11px] text-slate-400 font-medium truncate">
              Forever Store Management WebApp
            </span>
          </div>
        </div>

        {/* Center / System Status (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50/60 border border-sky-100/90 text-xs text-sky-800 font-medium">
          <svg
            className="w-4 h-4 text-sky-500 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <span className="text-slate-600">Status:</span>
          <span className="font-semibold text-sky-700">Online & Synchronized</span>
        </div>

        {/* Right Section: User Profile Chip & Logout */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Admin Avatar Pill (Tablet & Desktop) */}
          <div className="hidden md:flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl bg-white border border-sky-100 shadow-2xs">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              A
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-700 leading-tight">
                Administrator
              </span>
              <span className="text-[9px] text-slate-400 font-medium leading-tight">
                Superuser
              </span>
            </div>
          </div>

          {/* Professional Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 hover:text-rose-800 border border-rose-200 transition-all duration-200 cursor-pointer shadow-2xs active:scale-95 group"
            title="Sign out of Admin Panel"
          >
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-600 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
