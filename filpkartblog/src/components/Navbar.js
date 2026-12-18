import React, { useContext, useEffect, useState, useRef, useCallback } from "react";
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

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

// ─── SVG Icon Components (crisp, consistent 24×24 viewBox) ─────────────────
const SearchIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const LocationIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd"
      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
      clipRule="evenodd" />
  </svg>
);

const CartIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const ChevronDownIcon = ({ className = "w-3 h-3" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
  </svg>
);

const MenuIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const UserIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

// ─── Category Strip Data ───────────────────────────────────────────────────
const categoryStrip = [
  {
    id: "for-you", name: "For You", query: "",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke="#1f2937" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 13.5c1 1.6 4 1.6 6 0" stroke="#eab308" strokeWidth="2.8" strokeLinecap="round" fill="#ffd814" />
      </svg>
    ),
  },
  {
    id: "fashion", name: "Fashion", query: "Fashion",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M4 6l3.5-3h9L20 6l-2.5 4-2-1v11H8.5V9L6.5 10 4 6z" stroke="#1f2937" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 17h7v3h-7v-3z" fill="#ffd814" stroke="#1f2937" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "mobiles", name: "Mobiles", query: "Mobiles",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="2.5" width="10" height="19" rx="2" stroke="#1f2937" strokeWidth="1.8" />
        <path d="M7 16.5h10v3a2 2 0 01-2 2H9a2 2 0 01-2-2v-3z" fill="#ffd814" stroke="#1f2937" strokeWidth="1" />
        <line x1="11" y1="5" x2="13" y2="5" stroke="#1f2937" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "electronics", name: "Electronics", query: "Electronics",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="4" width="14" height="11" rx="1.5" stroke="#1f2937" strokeWidth="1.8" />
        <path d="M2.5 18h19l-2 2.5H4.5L2.5 18z" stroke="#1f2937" strokeWidth="1.5" fill="#ffd814" />
      </svg>
    ),
  },
  {
    id: "beauty", name: "Beauty", query: "Beauty",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="8" y="11" width="8" height="10" rx="1" stroke="#1f2937" strokeWidth="1.8" />
        <path d="M9.5 11V6.5l5-3.5v8H9.5z" fill="#ffd814" stroke="#1f2937" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "home", name: "Home", query: "Furniture",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M7 11.5l2-7h6l2 7H7z" stroke="#1f2937" strokeWidth="1.8" fill="#ffd814" />
        <line x1="12" y1="11.5" x2="12" y2="19.5" stroke="#1f2937" strokeWidth="1.8" />
        <line x1="8.5" y1="19.5" x2="15.5" y2="19.5" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "appliances", name: "Appliances", query: "Appliances",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="13" rx="1.5" stroke="#1f2937" strokeWidth="1.8" />
        <line x1="3" y1="14.5" x2="21" y2="14.5" stroke="#ffd814" strokeWidth="2.5" />
        <path d="M10 20l2-3 2 3" stroke="#1f2937" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "toys", name: "Toys, ba...", query: "Toys",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="14" r="6" stroke="#1f2937" strokeWidth="1.8" />
        <circle cx="12" cy="14" r="2.8" fill="#ffd814" />
        <circle cx="12" cy="6.5" r="3.5" stroke="#1f2937" strokeWidth="1.6" />
        <circle cx="8" cy="4" r="1.5" stroke="#1f2937" strokeWidth="1.4" fill="#ffd814" />
        <circle cx="16" cy="4" r="1.5" stroke="#1f2937" strokeWidth="1.4" fill="#ffd814" />
      </svg>
    ),
  },
  {
    id: "food", name: "Food & H...", query: "Food & Health",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="7" width="10" height="14" rx="2" stroke="#1f2937" strokeWidth="1.8" />
        <rect x="9" y="3" width="6" height="4" rx="1" stroke="#1f2937" strokeWidth="1.6" />
        <rect x="7" y="11" width="10" height="5" fill="#ffd814" stroke="#1f2937" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "auto", name: "Auto Acc...", query: "Auto Accessories",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M4 14a8 8 0 1116 0c0 4-3 7-8 7s-8-3-8-7z" stroke="#1f2937" strokeWidth="1.8" />
        <path d="M11 11.5h8.5c0 3-2 5-5.5 5H11v-5z" fill="#ffd814" stroke="#1f2937" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "sports", name: "Sports & ...", query: "Sports",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M17.5 3.5l3 3-9 9-2 2-3-1 1-3 2-2 8-8z" stroke="#1f2937" strokeWidth="1.8" />
        <line x1="18.5" y1="4.5" x2="20.5" y2="6.5" stroke="#1f2937" strokeWidth="2" />
        <circle cx="6" cy="18" r="3" fill="#ffd814" stroke="#1f2937" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "furniture", name: "Furniture", query: "Furniture",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M4 10v7h16v-7" stroke="#1f2937" strokeWidth="1.8" />
        <rect x="6" y="12" width="12" height="4" rx="1" fill="#ffd814" stroke="#1f2937" strokeWidth="1.2" />
        <path d="M4 14H2.5v4H4v-4zM21.5 14H20v4h1.5v-4z" stroke="#1f2937" strokeWidth="1.4" />
        <line x1="6" y1="18" x2="6" y2="21" stroke="#1f2937" strokeWidth="2" />
        <line x1="18" y1="18" x2="18" y2="21" stroke="#1f2937" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "books", name: "Books", query: "Books",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="6" y="3" width="12" height="18" rx="1.5" stroke="#1f2937" strokeWidth="1.8" />
        <line x1="9" y1="3" x2="9" y2="21" stroke="#1f2937" strokeWidth="1.5" />
        <rect x="11" y="6" width="3" height="6" fill="#ffd814" stroke="#1f2937" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "twowheeler", name: "2 Wheele...", query: "2 Wheelers",
    renderIcon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <circle cx="6" cy="18" r="2.5" fill="#ffd814" stroke="#1f2937" strokeWidth="1.6" />
        <circle cx="18" cy="18" r="2.5" fill="#ffd814" stroke="#1f2937" strokeWidth="1.6" />
        <path d="M6 18h4l3-6h4" stroke="#1f2937" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="17" y1="12" x2="16" y2="8" stroke="#1f2937" strokeWidth="1.8" />
        <line x1="14" y1="8" x2="18" y2="8" stroke="#1f2937" strokeWidth="1.8" />
      </svg>
    ),
  },
];

// ─── Popular Cities for Location Modal ─────────────────────────────────────
const popularCities = [
  { city: "Vadodara", pin: "390019" },
  { city: "Ahmedabad", pin: "380001" },
  { city: "Surat", pin: "395001" },
  { city: "Mumbai", pin: "400001" },
  { city: "New Delhi", pin: "110001" },
  { city: "Bengaluru", pin: "560001" },
  { city: "Pune", pin: "411001" },
  { city: "Hyderabad", pin: "500001" },
];

// ─── Mobile Drawer Nav Items ───────────────────────────────────────────────
const drawerCategories = [
  { icon: "📱", label: "Mobiles & Smartphones", query: "Mobiles", highlight: true },
  { icon: "💻", label: "Laptops & Electronics", query: "Electronics", highlight: true },
  { icon: "📺", label: "TV & Appliances", query: "Appliances" },
  { icon: "⚽", label: "Sports & Fitness", query: "Sports" },
  { icon: "🧸", label: "Toys & Games", query: "Toys" },
  { icon: "🛋️", label: "Home Furniture", query: "Furniture" },
];

// ═══════════════════════════════════════════════════════════════════════════
//  NAVBAR COMPONENT
// ═══════════════════════════════════════════════════════════════════════════
const Navbar = () => {
  const { setShowSearch, setSearch, search, getCartCount } = useContext(ShopContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const activeCategoryParam = searchParams.get("category");
  const categoryStripRef = useRef(null);

  // ── State ──────────────────────────────────────────────────────────────
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() =>
    Boolean(
      localStorage.getItem("userToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("auth_token")
    )
  );
  const [userData, setUserData] = useState(() => {
    try {
      const userStr = localStorage.getItem("user");
      return userStr ? JSON.parse(userStr) : null;
    } catch { return null; }
  });
  const [selectedCity, setSelectedCity] = useState(() => {
    try {
      const saved = localStorage.getItem("forever_delivery_location");
      return saved && saved.trim() ? saved.trim() : "Vadodara 390019";
    } catch { return "Vadodara 390019"; }
  });
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [pincodeInput, setPincodeInput] = useState("");
  const [locationStatus, setLocationStatus] = useState("");
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // ── Scroll detection ───────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Auth sync ──────────────────────────────────────────────────────────
  const checkLoginStatus = useCallback(() => {
    const token =
      localStorage.getItem("userToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("auth_token");
    setIsLoggedIn(Boolean(token));
    try {
      const userStr = localStorage.getItem("user");
      setUserData(userStr ? JSON.parse(userStr) : null);
    } catch { setUserData(null); }
  }, []);

  useEffect(() => {
    checkLoginStatus();
    window.addEventListener("authChange", checkLoginStatus);
    window.addEventListener("storage", checkLoginStatus);
    return () => {
      window.removeEventListener("authChange", checkLoginStatus);
      window.removeEventListener("storage", checkLoginStatus);
    };
  }, [checkLoginStatus, location.pathname]);

  // ── Sync search input with context ─────────────────────────────────────
  useEffect(() => {
    if (search) setSearchInput(search);
  }, [search]);

  // ── Lock body scroll when drawer or modal is open ──────────────────────
  useEffect(() => {
    document.body.style.overflow = visible || showLocationModal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [visible, showLocationModal]);

  // ── Handlers ───────────────────────────────────────────────────────────
  const updateLocation = (newLoc) => {
    if (newLoc && newLoc.trim()) {
      const cleanLoc = newLoc.trim();
      setSelectedCity(cleanLoc);
      try { localStorage.setItem("forever_delivery_location", cleanLoc); } catch (_) {}
    }
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchInput.trim()) {
      setSearch(searchInput.trim());
      setShowSearch(true);
      navigate(`/collection?search=${encodeURIComponent(searchInput.trim())}`);
    } else {
      navigate("/collection");
    }
    setSearchFocused(false);
  };

  const handleCategoryClick = (categoryQuery) => {
    if (categoryQuery) {
      navigate(`/collection?category=${encodeURIComponent(categoryQuery)}`);
    } else {
      navigate("/");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("userToken");
      localStorage.removeItem("user");
      setIsLoggedIn(false);
      setUserData(null);
      setVisible(false);
      setProfileDropdownOpen(false);
      window.dispatchEvent(new Event("authChange"));
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleOrders = () => {
    setVisible(false);
    setProfileDropdownOpen(false);
    if (!isLoggedIn) { navigate("/login"); return; }
    navigate("/orders");
  };

  const openLocationModal = () => {
    setPincodeInput("");
    setLocationStatus("");
    setShowLocationModal(true);
  };

  // ── Auto-redirect to login ────────────────────────────────────────────
  useEffect(() => {
    if (!isLoggedIn && location.pathname !== "/login") {
      navigate("/login");
    }
  }, [isLoggedIn, location.pathname, navigate]);

  if (!isLoggedIn) return null;

  const cartCount = getCartCount ? getCartCount() : 0;
  const userInitial = userData?.name ? userData.name.charAt(0).toUpperCase() : "U";

  // ═════════════════════════════════════════════════════════════════════════
  //  RENDER
  // ═════════════════════════════════════════════════════════════════════════
  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled
          ? "shadow-lg shadow-blue-100/40 border-b border-blue-100/80"
          : "shadow-sm border-b border-gray-100/60"
      }`}
    >
      {/* ── Top accent gradient line ── */}
      <div
        className="h-[2px] w-full"
        style={{ background: "linear-gradient(90deg,#0f3460,#2874f0,#60a5fa,#2874f0,#0f3460)" }}
      />

      {/* ═══════════════════════════════════════════════════════════════════
          TOP ROW: Logo · Search · Location · Account · Cart
      ═══════════════════════════════════════════════════════════════════ */}
      <div className="w-full px-2 sm:px-4 lg:px-6 xl:px-8 py-1.5 sm:py-2.5">
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">

          {/* ── Brand Logo ── */}
          <Link
            to="/"
            className="flex items-center shrink-0 group active:scale-95 transition-transform"
          >
            <img
              src={assets.logo}
              className="w-20 sm:w-28 md:w-32 lg:w-36 h-auto object-contain"
              alt="Forever"
            />
          </Link>

          {/* ── Desktop/Tablet Search Bar ── */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden sm:flex flex-1 min-w-0 mx-1 md:mx-3 lg:mx-4"
          >
            <div
              className={`w-full flex items-center rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5
                transition-all duration-200 border ${
                searchFocused
                  ? "bg-white ring-2 ring-[#2874f0]/60 border-[#2874f0] shadow-md shadow-blue-100/40"
                  : "bg-[#f0f5ff] border-blue-200/70 hover:border-blue-300 hover:bg-[#e9f0fc]"
              }`}
            >
              <SearchIcon className="w-4 h-4 text-[#2874f0] mr-2 sm:mr-2.5 shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search products, brands, categories..."
                className="w-full bg-transparent text-xs sm:text-sm text-gray-800 placeholder-gray-400
                  font-medium outline-none truncate"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => { setSearchInput(""); setSearch(""); }}
                  className="ml-1.5 w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300
                    text-gray-500 hover:text-gray-700 text-[10px] font-bold
                    flex items-center justify-center shrink-0 transition-colors active:scale-90"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
              <button
                type="submit"
                className="ml-2 hidden md:flex items-center gap-1.5 px-3 lg:px-4 py-1.5
                  rounded-lg lg:rounded-xl text-white text-xs font-bold shrink-0
                  transition-all active:scale-95 hover:shadow-md"
                style={{ background: "linear-gradient(135deg,#1d4ed8,#3b82f6)" }}
              >
                Search
              </button>
            </div>
          </form>

          {/* ── Right Controls ── */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-3 shrink-0 ml-auto sm:ml-0">

            {/* Location Pill */}
            <button
              type="button"
              onClick={openLocationModal}
              className="hidden xs:flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-1 sm:py-1.5
                rounded-lg sm:rounded-xl bg-[#f0f5ff] hover:bg-blue-100/70 border border-blue-100/80
                hover:border-blue-200 transition-all text-left cursor-pointer group"
              title="Change delivery location"
            >
              <LocationIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2874f0] shrink-0 group-hover:scale-110 transition-transform" />
              <div className="leading-none min-w-0">
                <span className="text-[8px] sm:text-[9px] text-gray-400 block font-medium">Deliver to</span>
                <span className="text-[10px] sm:text-xs font-bold text-gray-800 truncate block max-w-[55px] sm:max-w-[100px] lg:max-w-[130px]">
                  {selectedCity}
                </span>
              </div>
              <ChevronDownIcon className="w-2.5 h-2.5 text-gray-400 shrink-0" />
            </button>

            {/* Account / Profile Dropdown (Works on mobile tap & desktop click/hover) */}
            <div className="relative group" ref={profileDropdownRef}>
              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl
                    hover:bg-blue-50 text-xs sm:text-sm font-bold text-gray-800
                    transition-all border border-transparent hover:border-blue-100 cursor-pointer active:scale-95"
                  aria-expanded={profileDropdownOpen}
                  aria-label="Account menu"
                >
                  <div
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-full text-white flex items-center justify-center
                      text-[10px] sm:text-xs font-bold shrink-0 shadow-sm"
                    style={{ background: "linear-gradient(135deg,#1d4ed8,#3b82f6)" }}
                  >
                    {userInitial}
                  </div>
                  <span className="hidden lg:inline truncate max-w-[80px]">
                    {userData?.name || "Account"}
                  </span>
                  <ChevronDownIcon className={`w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-400 transition-transform duration-200 ${
                    profileDropdownOpen ? "rotate-180" : ""
                  }`} />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 bg-white border border-[#2874f0] text-[#2874f0]
                    hover:bg-[#2874f0] hover:text-white px-3 sm:px-4 py-1.5
                    rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold shadow-2xs
                    transition-all active:scale-95"
                >
                  <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Login</span>
                </Link>
              )}

              {/* Dropdown Menu (Open on mobile click OR desktop group-hover) */}
              <div
                className={`absolute right-0 top-full pt-2 z-50 transition-all duration-200 ${
                  profileDropdownOpen
                    ? "opacity-100 pointer-events-auto block"
                    : "opacity-0 pointer-events-none hidden sm:group-hover:block sm:group-hover:opacity-100 sm:group-hover:pointer-events-auto"
                }`}
              >
                <div
                  className="w-60 bg-white rounded-2xl shadow-2xl border border-blue-100/60
                    overflow-hidden text-xs"
                  style={{ boxShadow: "0 8px 32px rgba(29,78,216,0.16)" }}
                >
                  {isLoggedIn ? (
                    <>
                      {/* User header */}
                      <div
                        className="px-4 py-3 flex items-center gap-3"
                        style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)" }}
                      >
                        {userData?.profileImage ? (
                          <img
                            src={
                              userData.profileImage.startsWith("data:") ||
                              userData.profileImage.startsWith("http://") ||
                              userData.profileImage.startsWith("https://")
                                ? userData.profileImage
                                : `${backendUrl}${userData.profileImage.startsWith("/") ? "" : "/"}${userData.profileImage}`
                            }
                            alt={userData?.name || "User"}
                            className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                          />
                        ) : (
                          <div
                            className="w-9 h-9 rounded-full text-white flex items-center justify-center
                              text-sm font-bold shrink-0"
                            style={{ background: "linear-gradient(135deg,#1d4ed8,#3b82f6)" }}
                          >
                            {userInitial}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 truncate">{userData?.name}</p>
                          <p className="text-gray-500 text-[10px] truncate">{userData?.email}</p>
                        </div>
                      </div>
                      <div className="p-2">
                        <Link to="/profile"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50
                            font-semibold text-gray-700 flex items-center gap-2.5 transition-colors">
                          <span>👤</span> My Profile
                        </Link>
                        <button type="button" onClick={handleOrders}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50
                            font-semibold text-gray-700 flex items-center gap-2.5 transition-colors">
                          <span>📦</span> My Orders
                        </button>
                        <Link to="/collection"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50
                            font-semibold text-gray-700 flex items-center gap-2.5 transition-colors">
                          <span>🛍️</span> Explore Catalog
                        </Link>
                        <div className="border-t border-gray-100 mt-1 pt-1">
                          <button type="button" onClick={handleLogout}
                            className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-red-50
                              font-semibold text-red-500 flex items-center gap-2.5 transition-colors">
                            <span>🚪</span> Sign Out
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        className="px-4 py-3 flex items-center justify-between"
                        style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)" }}
                      >
                        <span className="font-bold text-gray-800">New customer?</span>
                        <Link to="/login"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="text-xs font-bold text-white px-3 py-1 rounded-lg transition-colors"
                          style={{ background: "linear-gradient(135deg,#1d4ed8,#3b82f6)" }}>
                          Sign Up
                        </Link>
                      </div>
                      <div className="p-2">
                        <Link to="/login"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50
                            font-semibold text-gray-700 flex items-center gap-2.5">
                          <span>👤</span> My Profile
                        </Link>
                        <Link to="/orders"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50
                            font-semibold text-gray-700 flex items-center gap-2.5">
                          <span>📦</span> My Orders
                        </Link>
                        <Link to="/collection"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50
                            font-semibold text-gray-700 flex items-center gap-2.5">
                          <span>⭐</span> VIP Club
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* "More" dropdown — desktop only */}
            <div className="relative group hidden lg:block">
              <button
                type="button"
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold
                  text-gray-700 hover:text-[#2874f0] rounded-xl hover:bg-blue-50
                  transition-colors border border-transparent hover:border-blue-100"
              >
                <span>More</span>
                <ChevronDownIcon className="w-2.5 h-2.5 text-gray-400" />
              </button>
              <div className="pointer-events-none absolute right-0 top-full pt-2 opacity-0
                group-hover:pointer-events-auto group-hover:opacity-100
                transition-all duration-200 z-50">
                <div
                  className="w-56 bg-white rounded-2xl overflow-hidden border border-blue-100/60"
                  style={{ boxShadow: "0 8px 32px rgba(29,78,216,0.12)" }}
                >
                  <div
                    className="px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-blue-500"
                    style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)" }}
                  >
                    Quick Links
                  </div>
                  <div className="p-2">
                    <Link to="/about"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-blue-50
                        font-medium text-xs text-gray-700 transition-colors">
                      🏢 About Forever
                    </Link>
                    <Link to="/contact"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-blue-50
                        font-medium text-xs text-gray-700 transition-colors">
                      💬 24x7 Customer Care
                    </Link>
                    <Link to="/collection?category=Mobiles"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-blue-50
                        font-medium text-xs text-gray-700 transition-colors">
                      📱 Mobile Offers
                    </Link>
                    <Link to="/collection?category=Electronics"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-blue-50
                        font-medium text-xs text-gray-700 transition-colors">
                      💻 Tech & Electronics
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Bag Drawer Trigger */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("forever:openDrawer"))}
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-blue-50/70 hover:bg-blue-100/80 border border-blue-100 text-[#2874f0] font-bold text-xs transition-all active:scale-95 cursor-pointer"
              title="Open Quick Bag & Outfit Builder"
              aria-label="Open Quick Bag"
            >
              <span>Bag</span>
            </button>

            {/* Cart */}
            <Link
              id="navbar-cart-icon"
              to="/cart"
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg sm:rounded-xl
                hover:bg-blue-50 text-gray-800 font-bold text-xs sm:text-sm
                transition-all relative active:scale-95
                border ${
                  location.pathname === "/cart"
                    ? "bg-blue-50 border-blue-200 text-[#2874f0]"
                    : "border-transparent hover:border-blue-100"
                }`}
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <CartIcon className="w-5 h-5 text-[#2874f0]" />
                {cartCount > 0 && (
                  <span
                    key={cartCount}
                    className="absolute -top-2 -right-2.5 text-white text-[8px] sm:text-[9px] font-black
                      min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center animate-badge-pop"
                    style={{
                      background: "linear-gradient(135deg,#1d4ed8,#3b82f6)",
                      boxShadow: "0 2px 6px rgba(29,78,216,0.4)",
                    }}
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-gray-800">Cart</span>
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setVisible(true)}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg sm:hidden
                border border-gray-200 active:scale-90 transition-transform"
              aria-label="Open Navigation"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Search Row ── */}
      <div className="w-full px-2 pb-2 pt-0 sm:hidden">
        <form onSubmit={handleSearchSubmit} className="w-full">
          <div
            className={`w-full flex items-center rounded-xl px-3 py-2 border transition-all duration-200 ${
              searchFocused
                ? "bg-white ring-2 ring-[#2874f0]/50 border-[#2874f0] shadow-sm"
                : "bg-[#f0f5ff] border-blue-200/70"
            }`}
          >
            <SearchIcon className="w-4 h-4 text-[#2874f0] mr-2 shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search products, brands..."
              className="w-full bg-transparent text-base text-gray-800 placeholder-gray-400
                font-medium outline-none truncate"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => { setSearchInput(""); setSearch(""); }}
                className="ml-1 w-5 h-5 rounded-full bg-gray-200 text-gray-600 text-[10px]
                  font-bold flex items-center justify-center shrink-0 active:scale-90"
              >
                ✕
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          CATEGORY ICON STRIP (14 categories, full-width scrollable)
      ═══════════════════════════════════════════════════════════════════ */}
      <div
        ref={categoryStripRef}
        className="w-full bg-white border-t border-blue-50 overflow-x-auto scrollbar-none touch-pan-x"
        style={{
          WebkitOverflowScrolling: "touch",
          boxShadow: "inset 0 1px 0 rgba(59,130,246,0.06)",
        }}
      >
        <div
          className="w-full min-w-[920px] py-1 sm:py-1.5 px-1.5 sm:px-3 lg:px-6"
          style={{ display: "grid", gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}
        >
          {categoryStrip.map((cat) => {
            const isForYou = cat.id === "for-you";
            const isSelected = isForYou
              ? location.pathname === "/" && !activeCategoryParam
              : activeCategoryParam?.toLowerCase() === cat.query.toLowerCase();

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.query)}
                className="group flex flex-col items-center justify-center w-full px-0.5 py-1
                  transition-all duration-200 active:scale-90 cursor-pointer relative"
              >
                {/* Icon */}
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 flex items-center justify-center
                    rounded-xl transition-all duration-200 ${
                    isSelected
                      ? "bg-blue-100 shadow-sm ring-1 ring-blue-200/60"
                      : "group-hover:bg-blue-50/80"
                  }`}
                >
                  {cat.renderIcon()}
                </div>
                {/* Label */}
                <span
                  className={`text-[10px] sm:text-[11px] lg:text-xs tracking-tight transition-colors mt-0.5
                    whitespace-nowrap text-center leading-tight ${
                    isSelected
                      ? "font-black text-[#1d4ed8]"
                      : "font-semibold text-gray-500 group-hover:text-[#2874f0]"
                  }`}
                >
                  {cat.name}
                </span>
                {/* Active indicator */}
                {isSelected ? (
                  <span
                    className="w-5 sm:w-6 h-[2.5px] rounded-full mt-0.5"
                    style={{ background: "linear-gradient(90deg,#1d4ed8,#60a5fa)" }}
                  />
                ) : (
                  <span className="w-5 sm:w-6 h-[2.5px] mt-0.5 opacity-0 group-hover:opacity-30
                    bg-blue-300 rounded-full transition-opacity duration-200" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE SIDE DRAWER
      ═══════════════════════════════════════════════════════════════════ */}
      {/* Backdrop */}
      <div
        onClick={() => setVisible(false)}
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] sm:hidden transition-opacity duration-300 ${
          visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 bottom-0 left-0 z-50 w-[82%] max-w-[340px] bg-white shadow-2xl
          transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] sm:hidden
          flex flex-col ${
          visible ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div
          className="flex items-center justify-between px-3.5 py-3 shrink-0 border-b border-blue-900/20"
          style={{ background: "linear-gradient(135deg,#0b284e 0%,#0f3460 50%,#2874f0 100%)" }}
        >
          <Link
            to="/"
            onClick={() => setVisible(false)}
            className="flex items-center gap-2 group active:scale-95 transition-transform"
          >
            {/* High-contrast brand card preserving crisp original logo */}
            <div className="bg-white px-2.5 py-1.5 rounded-xl shadow-xs border border-white/80 flex items-center justify-center">
              <img
                src={assets.logo}
                className="h-6 sm:h-7 w-auto max-w-[115px] object-contain block"
                alt="Forever"
              />
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-black/25 px-2 py-0.5 rounded-full border border-amber-300/30 flex items-center gap-1 shadow-2xs">
              <span>★</span>
              <span>Assured</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 flex items-center justify-center text-white transition-all cursor-pointer"
            aria-label="Close drawer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* User Greeting */}
        <div
          className="px-4 py-3 flex items-center gap-3 border-b border-blue-100/50 shrink-0"
          style={{ background: "linear-gradient(135deg,#eff6ff,#dbeafe)" }}
        >
          <div
            className="w-10 h-10 rounded-full text-white font-bold flex items-center
              justify-center text-sm shrink-0 shadow-sm"
            style={{ background: "linear-gradient(135deg,#1d4ed8,#3b82f6)" }}
          >
            {isLoggedIn && userData?.name ? userInitial : "👤"}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-blue-500 font-semibold uppercase tracking-wider">Welcome,</p>
            <p className="text-sm font-bold text-gray-900 truncate">
              {isLoggedIn ? userData?.name || "Member" : "Sign in to Forever"}
            </p>
          </div>
        </div>

        {/* Navigation Links (scrollable) */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-0.5">
          {/* Core pages */}
          <NavLink to="/" onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-colors active:scale-[0.98] ${
                isActive ? "bg-blue-50 text-[#2874f0] font-bold" : "text-gray-700 hover:bg-gray-50"
              }`
            }>
            <span className="text-lg">🏠</span> Home
          </NavLink>
          <NavLink to="/collection" onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-colors active:scale-[0.98] ${
                isActive ? "bg-blue-50 text-[#2874f0] font-bold" : "text-gray-700 hover:bg-gray-50"
              }`
            }>
            <span className="text-lg">🛍️</span> All Categories
          </NavLink>

          {/* Category shortcuts */}
          <div className="pt-2 pb-1">
            <span className="px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Shop by Category
            </span>
          </div>
          {drawerCategories.map((item) => (
            <button
              key={item.query}
              type="button"
              onClick={() => { setVisible(false); handleCategoryClick(item.query); }}
              className={`w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl text-sm
                transition-colors active:scale-[0.98] ${
                item.highlight
                  ? "text-[#2874f0] font-bold hover:bg-blue-50"
                  : "text-gray-700 font-semibold hover:bg-gray-50"
              }`}
            >
              <span className="text-lg">{item.icon}</span> {item.label}
            </button>
          ))}

          {/* Info pages */}
          <div className="pt-2 pb-1">
            <span className="px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Help & Support
            </span>
          </div>
          <NavLink to="/about" onClick={() => setVisible(false)}
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 active:scale-[0.98]">
            <span className="text-lg">ℹ️</span> About Us
          </NavLink>
          <NavLink to="/contact" onClick={() => setVisible(false)}
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 active:scale-[0.98]">
            <span className="text-lg">💬</span> Customer Care
          </NavLink>

          {/* Account section */}
          {isLoggedIn && (
            <>
              <div className="pt-2 pb-1">
                <span className="px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  My Account
                </span>
              </div>
              <NavLink to="/profile" onClick={() => setVisible(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-bold text-[#2874f0] hover:bg-blue-50 active:scale-[0.98]">
                <span className="text-lg">👤</span> My Profile
              </NavLink>
              <button type="button" onClick={handleOrders}
                className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 active:scale-[0.98]">
                <span className="text-lg">📦</span> My Orders
              </button>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-3 border-t border-blue-100/50 space-y-2.5 shrink-0"
          style={{ paddingBottom: "max(env(safe-area-inset-bottom, 12px), 12px)" }}>
          {/* Location selector */}
          <button
            type="button"
            onClick={() => { setVisible(false); openLocationModal(); }}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-blue-50/70
              border border-blue-100 text-xs active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-2">
              <span className="text-base text-[#2874f0]">📍</span>
              <div className="text-left">
                <span className="text-[10px] text-gray-400 block">Delivery Location</span>
                <strong className="text-gray-800 text-xs">{selectedCity}</strong>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#2874f0] bg-white px-2 py-0.5 rounded-md border border-blue-200">
              Change
            </span>
          </button>

          {/* Sign Out / Login */}
          {isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl
                font-bold text-xs transition-colors border border-red-100 active:scale-[0.98]"
            >
              🚪 Sign Out
            </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setVisible(false)}
              className="block text-center w-full py-3 text-white rounded-xl
                font-bold text-xs transition-all active:scale-95 shadow-md"
              style={{
                background: "linear-gradient(135deg,#1d4ed8,#3b82f6)",
                boxShadow: "0 4px 12px rgba(29,78,216,0.3)",
              }}
            >
              Login or Sign Up →
            </Link>
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          LOCATION MODAL
      ═══════════════════════════════════════════════════════════════════ */}
      {showLocationModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center
            p-0 sm:p-4 bg-slate-900/60 backdrop-blur-[2px]"
          onClick={() => setShowLocationModal(false)}
        >
          <div
            className="relative bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full
              sm:max-w-md overflow-hidden border border-blue-100/50
              max-h-[90vh] sm:max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4
              bg-gradient-to-r from-[#0f3460] via-[#1d4ed8] to-[#2874f0] text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-base">
                  📍
                </span>
                <div>
                  <h3 className="text-sm font-bold leading-tight">Choose Delivery Location</h3>
                  <p className="text-[10px] text-blue-200">Select city or enter postal pincode</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLocationModal(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center
                  justify-center text-white transition cursor-pointer active:scale-90"
              >
                <CloseIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 space-y-4 text-xs text-gray-700 overflow-y-auto overscroll-contain flex-1">
              {/* Pincode Input */}
              <div>
                <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                  Enter Pincode or City Name:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pincodeInput}
                    onChange={(e) => { setPincodeInput(e.target.value); setLocationStatus(""); }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && pincodeInput.trim()) {
                        e.preventDefault();
                        updateLocation(pincodeInput.trim());
                        setShowLocationModal(false);
                      }
                    }}
                    placeholder="e.g. 390019 or Vadodara"
                    className="flex-1 rounded-xl border border-blue-200 bg-white px-3.5 py-2.5
                      text-base sm:text-sm text-gray-800 outline-none focus:border-[#2874f0]
                      focus:ring-2 focus:ring-blue-100 transition"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (pincodeInput.trim()) {
                        updateLocation(pincodeInput.trim());
                        setShowLocationModal(false);
                      } else {
                        setLocationStatus("Please enter a valid location or pincode.");
                      }
                    }}
                    className="px-4 py-2.5 bg-[#2874f0] hover:bg-blue-600 text-white font-bold
                      rounded-xl shadow-xs transition cursor-pointer text-xs active:scale-95"
                  >
                    Apply
                  </button>
                </div>
                {locationStatus && (
                  <p className="text-[10px] text-rose-600 font-semibold mt-1">{locationStatus}</p>
                )}
              </div>

              {/* Popular Cities */}
              <div>
                <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Popular Delivery Cities:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {popularCities.map((item) => {
                    const label = `${item.city} ${item.pin}`;
                    const isCitySelected = selectedCity.toLowerCase().includes(item.city.toLowerCase());
                    return (
                      <button
                        key={item.city}
                        type="button"
                        onClick={() => { updateLocation(label); setShowLocationModal(false); }}
                        className={`flex items-center justify-between p-2.5 rounded-xl border text-left
                          transition cursor-pointer active:scale-95 ${
                          isCitySelected
                            ? "bg-blue-50 border-[#2874f0] text-[#2874f0] font-bold shadow-2xs"
                            : "bg-gray-50/70 hover:bg-blue-50/50 border-gray-200 text-gray-700"
                        }`}
                      >
                        <span className="truncate">{item.city}</span>
                        <span className="text-[10px] text-gray-400 font-mono shrink-0">{item.pin}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Current location badge */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-semibold">Current Location:</span>
                </div>
                <strong className="text-xs font-black truncate ml-2">{selectedCity}</strong>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center
              justify-between text-[11px] text-gray-400 shrink-0">
              <span>Saved in your device preferences</span>
              <button
                type="button"
                onClick={() => setShowLocationModal(false)}
                className="text-gray-600 hover:text-gray-900 font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE PWA BOTTOM NAVIGATION BAR
      ═══════════════════════════════════════════════════════════════════ */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md
          border-t border-blue-100/80 sm:hidden"
        style={{
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
          boxShadow: "0 -2px 16px rgba(40,116,240,0.08)",
        }}
      >
        <div className="grid grid-cols-5 items-center h-14 px-1">
          {[
            { to: "/", icon: "🏠", label: "Home" },
            { to: "/collection", icon: "🛍️", label: "Categories" },
            { to: "/collection?category=Mobiles", icon: "⚡", label: "Deals", isLink: true },
            { to: "/orders", icon: "📦", label: "Orders" },
            { to: isLoggedIn ? "/profile" : "/login", icon: isLoggedIn ? "👤" : "🔑", label: isLoggedIn ? "Account" : "Login" },
          ].map((item, i) =>
            item.isLink ? (
              <Link
                key={i}
                to={item.to}
                className="flex flex-col items-center justify-center py-1
                  text-gray-500 hover:text-[#2874f0] transition-all active:scale-90"
              >
                <span className="text-[17px] leading-none">{item.icon}</span>
                <span className="text-[9px] tracking-tight mt-0.5 font-medium">{item.label}</span>
              </Link>
            ) : (
              <NavLink
                key={i}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center py-1 transition-all active:scale-90 ${
                    isActive ? "text-[#2874f0] font-bold" : "text-gray-500 font-medium"
                  }`
                }
              >
                <span className="text-[17px] leading-none">{item.icon}</span>
                <span className="text-[9px] tracking-tight mt-0.5">{item.label}</span>
              </NavLink>
            )
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
