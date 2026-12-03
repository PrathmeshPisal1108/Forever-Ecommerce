import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const NAV_ITEMS = [
  {
    to: "/",
    label: "Dashboard",
    emoji: "📊",
    description: "Sales & revenue",
  },
  {
    to: "/add",
    label: "Add Product",
    icon: assets.add_icon,
    emoji: "➕",
    description: "Create new item",
  },
  {
    to: "/list",
    label: "Products",
    icon: assets.order_icon,
    emoji: "📋",
    description: "Edit & manage catalog",
  },
  {
    to: "/categories",
    label: "Categories",
    emoji: "🏷️",
    description: "Men, Women & Kids",
  },
  {
    to: "/orders",
    label: "Orders",
    icon: assets.order_icon,
    emoji: "📦",
    description: "Manage order status",
  },
  {
    to: "/customers",
    label: "Customers",
    emoji: "👥",
    description: "Registered buyers",
  },
  {
    to: "/coupons",
    label: "Coupons",
    emoji: "🎟️",
    description: "Discounts & offers",
  },
  {
    to: "/reviews",
    label: "Reviews",
    emoji: "⭐",
    description: "Customer feedback",
  },
  {
    to: "/analytics",
    label: "Analytics",
    emoji: "📈",
    description: "Charts & popular items",
  },
];

const Sidebar = () => {
  return (
    <>
      {/* ── 1. DESKTOP & TABLET VERTICAL SIDEBAR ── */}
      <aside className="hidden md:flex w-[220px] lg:w-[240px] shrink-0 min-h-[calc(100vh-65px)] border-r border-sky-100 bg-white flex-col">
        {/* Top Label */}
        <div className="flex items-center gap-2 px-5 pt-6 pb-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-sky-400 select-none">
            Store Navigation
          </span>
        </div>

        {/* Vertical Navigation Links */}
        <nav className="flex flex-col gap-1.5 px-3 flex-1">
          {NAV_ITEMS.map(({ to, label, icon, emoji, description }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-200 text-[#2874f0] shadow-2xs font-bold"
                    : "text-slate-600 hover:bg-sky-50/60 hover:text-sky-800 border border-transparent hover:border-sky-100 font-medium"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Icon */}
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-lg shrink-0 transition-all duration-200 ${
                      isActive
                        ? "bg-sky-100 text-[#2874f0] shadow-xs"
                        : "bg-slate-100 text-slate-500 group-hover:bg-sky-100 group-hover:text-sky-700"
                    }`}
                  >
                    {icon ? (
                      <img
                        className="w-4 h-4 object-contain"
                        src={icon}
                        alt={label}
                      />
                    ) : (
                      <span className="text-sm">{emoji}</span>
                    )}
                  </div>

                  {/* Label + Description */}
                  <div className="flex flex-col min-w-0 leading-tight">
                    <span className="text-xs sm:text-sm truncate">
                      {label}
                    </span>
                    <span
                      className={`text-[10px] truncate transition-colors ${
                        isActive ? "text-sky-500 font-normal" : "text-slate-400"
                      }`}
                    >
                      {description}
                    </span>
                  </div>

                  {/* Active Indicator Bar */}
                  {isActive && (
                    <span className="ml-auto w-1 h-5 rounded-full bg-[#2874f0] shrink-0" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer Badge */}
        <div className="flex items-center gap-2 px-4 py-4 border-t border-sky-100 mt-4">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="text-[10px] text-slate-400 font-medium truncate">
            Admin WebApp Online
          </span>
        </div>
      </aside>

      {/* ── 2. MOBILE BOTTOM NAVIGATION BAR (PWA / Smartphone Optimized) ── */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-sky-100 px-2 py-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none shadow-lg"
        style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      >
        {NAV_ITEMS.map(({ to, label, emoji }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all active:scale-95 min-w-[70px] ${
                isActive
                  ? "text-[#2874f0] font-black"
                  : "text-slate-500 font-semibold hover:text-slate-800"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`text-lg transition-transform ${isActive ? "scale-110" : ""}`}>
                  {emoji}
                </span>
                <span className="text-[10px] tracking-tight mt-0.5 whitespace-nowrap">
                  {label}
                </span>
                {isActive && (
                  <span className="w-4 h-0.5 rounded-full bg-[#2874f0] mt-0.5" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
