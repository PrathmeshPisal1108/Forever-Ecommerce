import React, { useState, useEffect, useRef, useContext, useMemo, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ShopContext, formatProductImage, normalizeProductSizes } from "../context/ShopContext";
import LatestCollection from "../components/LatestCollection";
import BestSeller from "../components/BestSeller";
import OurPolicy from "../components/OurPolicy";
import NewsletterBox from "../components/NewsletterBox";
import nikeLogo from "../assets/brand-logos/nike.svg";
import levisLogo from "../assets/brand-logos/levis.svg";
import zaraLogo from "../assets/brand-logos/zara.svg";
import pumaLogo from "../assets/brand-logos/puma.svg";
import hmLogo from "../assets/brand-logos/hm.svg";
import samsungLogo from "../assets/brand-logos/samsung.svg";
import appleLogo from "../assets/brand-logos/apple.svg";
import sonyLogo from "../assets/brand-logos/sony.svg";

const Forever3DModel = lazy(() => import("../components/Forever3DModel"));

const SHOWCASE_3D_COLORS = ["#2563eb", "#1e293b", "#1d4ed8", "#0f766e"];

const Home = () => {
  const { deletedProducts, products, currency, backendUrl, addToCart } = useContext(ShopContext);
  // ========================================================
  // 1. FULL-WIDTH FASHION & LIFESTYLE HERO BANNER SLIDES
  // ========================================================
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });
  const [selectedShowcaseIdx, setSelectedShowcaseIdx] = useState(0);
  const [scrollJourneyY, setScrollJourneyY] = useState(0);
  const [showcaseAdded, setShowcaseAdded] = useState(false);
  const [showcaseViewMode, setShowcaseViewMode] = useState("3d"); // "3d" | "photo"
  const touchStartXRef = useRef(null);
  const showcaseStageRef = useRef(null);

  const handleShowcasePrev = () => {
    if (showcaseProducts.length <= 1) return;
    setSelectedShowcaseIdx((prev) => (prev - 1 + showcaseProducts.length) % showcaseProducts.length);
  };

  const handleShowcaseNext = () => {
    if (showcaseProducts.length <= 1) return;
    setSelectedShowcaseIdx((prev) => (prev + 1) % showcaseProducts.length);
  };

  const showcaseProducts = useMemo(() => {
    const deletedIdSet = new Set((deletedProducts?.ids || []).map(String));
    const pool = Array.isArray(products) ? products : [];
    const fashionPool = pool.filter((item) => {
      const id = String(item?._id || item?.id || "");
      if (!id || deletedIdSet.has(id)) return false;
      const cat = String(item?.category || "").toLowerCase();
      return ["men", "women", "kids", "fashion"].includes(cat) && item?.image;
    });
    const source = fashionPool.length >= 4 ? fashionPool : pool.filter((p) => p?.image);
    return source.slice(0, 4);
  }, [products, deletedProducts]);

  const activeShowcase = showcaseProducts[selectedShowcaseIdx] || showcaseProducts[0] || null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      setScrollJourneyY(Math.min(28, window.scrollY * 0.05));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setHeroTilt({ x, y });
  };

  const heroSlides = [
    {
      id: "fashion-season-2026",
      tag: "NEW SEASON • 2026",
      brand: "FOREVER STUDIO",
      title: "Elevate Your Everyday Style",
      price: "Flat 30–60% OFF",
      badge: "Curated Men's, Women's & Kids' Fashion",
      subBadge: "Premium fabrics, tailored fits & effortless street-to-office looks",
      disclaimer: "*Free express shipping on orders above ₹499.",
      bgGradient: "from-slate-950 via-slate-900 to-blue-950",
      accentColor: "#f59e0b",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
      primaryLink: "/collection?category=Fashion",
      primaryLabel: "Shop Fashion",
      secondaryLink: "/collection?category=Women",
      secondaryLabel: "Explore Women",
    },
    {
      id: "mens-tailored-banner",
      tag: "TRENDING NOW",
      brand: "URBAN MENSWEAR",
      title: "Sharp Fits & Streetwear",
      price: "Starting ₹799*",
      badge: "Men's Jackets, Shirts & Denim",
      subBadge: "Breathable cotton, slim chinos & modern outerwear",
      disclaimer: "*Extra 10% instant discount on UPI & cards.",
      bgGradient: "from-zinc-950 via-slate-900 to-indigo-950",
      accentColor: "#38bdf8",
      image:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
      primaryLink: "/collection?category=Men",
      primaryLabel: "Shop Men's",
      secondaryLink: "/collection",
      secondaryLabel: "View Catalog",
    },
    {
      id: "s25-banner",
      tag: "FLAGSHIP TECH",
      brand: "SAMSUNG",
      title: "Galaxy S25 Ultra 5G",
      price: "From ₹54,299*",
      badge: "NO.1 Selling Android Smartphone",
      subBadge: "Snapdragon 8 Elite • Galaxy AI • 200MP Pro Camera",
      disclaimer: "*T&C apply. Exchange bonus up to ₹15,000.",
      bgGradient: "from-slate-950 via-blue-950 to-black",
      accentColor: "#ffe500",
      image:
        "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=1200&auto=format&fit=crop",
      primaryLink: "/product/mob_s25",
      primaryLabel: "Shop Tech",
      secondaryLink: "/collection?category=Mobiles",
      secondaryLabel: "Explore Mobiles",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // ========================================================
  // 2. SHOP MEN, WOMEN AND KIDS CATEGORY SECTIONS
  // ========================================================
  const fashionCategories = [
    {
      id: "men",
      categoryParam: "Men",
      title: "Men's Collection",
      subtitle: "Tailored Shirts, Jackets, Denim & Sneakers",
      badge: "UP TO 50% OFF",
      itemCount: "1,200+ Styles",
      image:
        "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=900&auto=format&fit=crop",
      link: "/collection?category=Men",
      accent: "from-slate-950/90 via-slate-900/45 to-transparent",
      pillBg: "bg-blue-600",
      subcategories: ["Casual Shirts", "Jeans", "T-Shirts", "Jackets", "Footwear"],
    },
    {
      id: "women",
      categoryParam: "Women",
      title: "Women's Collection",
      subtitle: "Dresses, Ethnic Wear, Handbags & Heels",
      badge: "NEW ARRIVALS",
      itemCount: "1,850+ Styles",
      image:
        "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=900&auto=format&fit=crop",
      link: "/collection?category=Women",
      accent: "from-rose-950/90 via-slate-900/45 to-transparent",
      pillBg: "bg-rose-600",
      subcategories: ["Dresses", "Tops & Tees", "Ethnic Wear", "Handbags", "Heels"],
    },
    {
      id: "kids",
      categoryParam: "Kids",
      title: "Kids' Collection",
      subtitle: "Comfy Tees, Party Wear, Toys & Footwear",
      badge: "FLAT 40% OFF",
      itemCount: "750+ Styles",
      image:
        "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=900&auto=format&fit=crop",
      link: "/collection?category=Kids",
      accent: "from-indigo-950/90 via-slate-900/45 to-transparent",
      pillBg: "bg-amber-500 text-slate-950",
      subcategories: ["Boys Clothing", "Girls Dresses", "Baby Care", "Toys & Games", "Shoes"],
    },
  ];

  // ========================================================
  // 3. BRAND HIGHLIGHTS / PARTNER BRANDS
  // ========================================================
  const featuredBrands = [
    { name: "Nike", tag: "Sport & Street", logo: nikeLogo },
    { name: "Levi's", tag: "Original Denim", logo: levisLogo },
    { name: "Zara", tag: "European Runway", logo: zaraLogo },
    { name: "Puma", tag: "Active Fitness", logo: pumaLogo },
    { name: "H&M", tag: "Conscious Fashion", logo: hmLogo },
    { name: "Samsung", tag: "Galaxy Innovation", logo: samsungLogo },
    { name: "Apple", tag: "Pro Performance", logo: appleLogo },
    { name: "Sony", tag: "Master Audio", logo: sonyLogo },
  ];

  // ========================================================
  // 4. VERIFIED CUSTOMER REVIEWS
  // ========================================================
  const customerReviews = [
    {
      id: 1,
      name: "Aarav Sharma",
      location: "Mumbai, Maharashtra",
      rating: 5,
      date: "Verified Buyer • 2 days ago",
      bought: "Urban Tailored Slim Fit Shirt",
      comment:
        "The fabric quality and fit are outstanding! Dispatched in 24 hours with Forever Assured packaging. Truly feels premium at a fraction of mall prices.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Priya Patel",
      location: "Ahmedabad, Gujarat",
      rating: 5,
      date: "Verified Buyer • 4 days ago",
      bought: "Boho Summer Floral Dress",
      comment:
        "Ordered for a weekend party and got compliments all evening! The stitching is neat and color is identical to the catalog pictures. 10/10 recommended!",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Rohan Verma",
      location: "Bangalore, Karnataka",
      rating: 5,
      date: "Verified Buyer • 1 week ago",
      bought: "Samsung Galaxy S25 5G",
      comment:
        "Smooth exchange discount and instant UPI payment. Received the 100% genuine sealed box with warranty card inside. Customer support is very responsive.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Ananya Gupta",
      location: "New Delhi",
      rating: 5,
      date: "Verified Buyer • 1 week ago",
      bought: "Kids Cotton Casual 2-Piece Set",
      comment:
        "Super gentle on sensitive skin! My 4-year-old loves wearing it. After multiple machine washes, no shrinkage or fading. Will buy more colors for sure.",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    },
  ];

  // ========================================================
  // 5. TOP DEALS ON TECH CAROUSEL
  // ========================================================
  const techDeals = useMemo(() => [
    {
      id: "mob_s25",
      name: "Galaxy S25",
      subtitle: "Snapdragon 8 Elite",
      priceTag: "From ₹54,299*",
      image:
        "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=600&auto=format",
      badge: "Top Seller",
    },
    {
      id: "elec_aspire14",
      name: "Aspire 14",
      subtitle: "Intel Core i5 13th Gen",
      priceTag: "Just ₹57,490*",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600&auto=format",
      badge: "Hot Deal",
    },
    {
      id: "elec_xiaomitv",
      name: "Xiaomi Smart TV",
      subtitle: "43 inch 4K Ultra HD",
      priceTag: "From ₹19,499*",
      image:
        "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=600&auto=format",
      badge: "Save 40%",
    },
    {
      id: "elec_soundbar",
      name: "Zebronics Soundbar",
      subtitle: "5.1ch Dolby Atmos",
      priceTag: "From ₹2,999*",
      image:
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=600&auto=format",
      badge: "Trending",
    },
    {
      id: "mob_pixel9",
      name: "Pixel 9 Pro",
      subtitle: "Google Tensor G4",
      priceTag: "From ₹69,999*",
      image:
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format",
      badge: "AI Powered",
    },
    {
      id: "elec_smartwatch",
      name: "Noise ColorFit",
      subtitle: "1.96 AMOLED Display",
      priceTag: "From ₹3,799*",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format",
      badge: "Bestseller",
    },
    {
      id: "elec_sonyheadphone",
      name: "Sony ANC Headphones",
      subtitle: "WH-1000XM5 Premium",
      priceTag: "From ₹24,990*",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format",
      badge: "Top Audio",
    },
    {
      id: "mob_ip16",
      name: "Apple iPhone 16",
      subtitle: "A18 Bionic Chip",
      priceTag: "From ₹74,900*",
      image:
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format",
      badge: "Latest",
    },
  ], []);

  const visibleTechDeals = useMemo(() => {
    const deletedIdSet = new Set((deletedProducts?.ids || []).map(String));
    const deletedNameSet = new Set(
      (deletedProducts?.names || []).map((n) => String(n).trim().toLowerCase())
    );
    return techDeals.filter((item) => {
      const id = String(item.id || "");
      const normName = item.name ? String(item.name).trim().toLowerCase() : "";
      return !deletedIdSet.has(id) && !(normName && deletedNameSet.has(normName));
    });
  }, [techDeals, deletedProducts]);

  const techScrollRef = useRef(null);

  const scrollTech = (direction) => {
    if (techScrollRef.current) {
      const scrollAmount = 320;
      techScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-[#f4f7fb] min-h-screen text-slate-800 w-full overflow-hidden">
      {/* =========================================================
          1. FULL-WIDTH FASHION HERO BANNER
      ========================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroTilt({ x: 0, y: 0 })}
        className="w-full relative overflow-hidden bg-slate-950 shadow-2xl border-b border-slate-800"
      >
        {heroSlides.map((slide, index) => {
          const isActive = index === currentHeroSlide;
          if (!isActive) return null;
          return (
            <div
              key={slide.id}
              className={`relative w-full bg-gradient-to-br ${slide.bgGradient} text-white min-h-[340px] sm:min-h-[440px] md:min-h-[520px] flex flex-col sm:flex-row items-center justify-between p-6 sm:p-12 md:p-16 lg:p-20 gap-8 animate-fade-in max-w-[1600px] mx-auto`}
            >
              {/* Decorative ambient background glows */}
              <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-float-slow" />
              <div
                className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none animate-float-slow"
                style={{ animationDelay: "1.5s" }}
              />

              {/* Left Content */}
              <div className="w-full sm:max-w-xl md:max-w-2xl z-10 space-y-3.5 sm:space-y-5 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap animate-hero-reveal">
                  <span className="text-[11px] sm:text-xs font-black tracking-[0.2em] text-slate-300 uppercase">
                    {slide.brand}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold bg-amber-400 text-slate-950 px-3 py-0.5 rounded-full shadow-xs">
                    {slide.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-white/15 text-white text-[10px] sm:text-xs font-bold px-3 py-0.5 rounded-full border border-white/20">
                    ★ Forever Assured
                  </span>
                </div>

                <h1
                  className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.08] animate-hero-reveal"
                  style={{ animationDelay: "80ms" }}
                >
                  {slide.title}
                </h1>

                <div
                  className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#fde047] tracking-tight animate-hero-reveal"
                  style={{ animationDelay: "140ms" }}
                >
                  {slide.price}
                </div>

                {/* Mobile Hero Image */}
                <div className="sm:hidden relative w-full my-2 flex items-center justify-center">
                  <div className="relative rounded-2xl bg-white/10 backdrop-blur-md p-2 border border-white/20 shadow-lg w-full max-w-[320px] aspect-[16/10] overflow-hidden">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop";
                      }}
                      className="h-full w-full object-cover rounded-xl"
                    />
                    <div className="absolute bottom-2.5 right-2.5 bg-slate-950/80 backdrop-blur-sm text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-white/15">
                      {slide.badge}
                    </div>
                  </div>
                </div>

                {/* Desktop/Tablet Highlight Box */}
                <div className="hidden sm:inline-block bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 max-w-lg">
                  <p className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                    <span className="text-amber-400">★</span> {slide.badge}
                  </p>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {slide.subBadge}
                  </p>
                </div>

                {/* CTA Buttons with smooth hover */}
                <div className="pt-2 flex items-center justify-center sm:justify-start gap-3.5 flex-wrap">
                  <Link
                    to={slide.primaryLink}
                    className="group bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm px-6 sm:px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/35 hover:shadow-blue-500/50 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-2"
                  >
                    <span>{slide.primaryLabel}</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </Link>
                  <Link
                    to={slide.secondaryLink}
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl border border-white/25 hover:border-white/50 backdrop-blur-sm hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
                  >
                    {slide.secondaryLabel}
                  </Link>
                </div>

                <p className="text-[10px] sm:text-xs text-slate-400 pt-1">
                  {slide.disclaimer}
                </p>
              </div>

              {/* Right Image Container (Tablet & Desktop) with subtle parallax */}
              <div className="hidden sm:flex relative items-center justify-center flex-1 max-w-md lg:max-w-xl h-full">
                <div
                  style={{
                    transform: `translate3d(${heroTilt.x}px, ${heroTilt.y}px, 0)`,
                  }}
                  className="relative group w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/20 shadow-2xl transition-transform duration-300 ease-out"
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop";
                    }}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-slate-950 text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-float-slow">
                    <span>★</span>
                    <span>Forever ASSURED</span>
                  </div>
                </div>
              </div>

              {/* Slider Prev / Next Controls (Desktop) */}
              <button
                type="button"
                onClick={() =>
                  setCurrentHeroSlide(
                    (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
                  )
                }
                aria-label="Previous Slide"
                className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md items-center justify-center text-white text-xl transition-all hover:scale-110 active:scale-95 cursor-pointer z-20"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length)
                }
                aria-label="Next Slide"
                className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md items-center justify-center text-white text-xl transition-all hover:scale-110 active:scale-95 cursor-pointer z-20"
              >
                ›
              </button>

              {/* Slider Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentHeroSlide(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentHeroSlide === i
                        ? "w-9 bg-amber-400"
                        : "w-2.5 bg-white/40 hover:bg-white/75"
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Main Container */}
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-10 space-y-8 sm:space-y-14">
        {/* =========================================================
            1B. INTERACTIVE 2.5D PRODUCT SHOWCASE & SCROLL JOURNEY
        ========================================================= */}
        {activeShowcase && (
          <section
            aria-label="Featured 2.5D Product Showcase"
            className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-7 lg:p-9 shadow-sm overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left: 3D / 2.5D Perspective Stage */}
              <div
                className="lg:col-span-6 flex flex-col items-center"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") handleShowcasePrev();
                  if (e.key === "ArrowRight") handleShowcaseNext();
                }}
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartXRef.current === null) return;
                  const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
                  if (diff > 40) handleShowcasePrev();
                  else if (diff < -40) handleShowcaseNext();
                  touchStartXRef.current = null;
                }}
              >
                <div
                  ref={showcaseStageRef}
                  onMouseMove={handleHeroMouseMove}
                  onMouseLeave={() => setHeroTilt({ x: 0, y: 0 })}
                  style={{
                    transform: `translate3d(0, ${-scrollJourneyY * 0.35}px, 0)`,
                  }}
                  className="hero-3d-stage relative w-full max-w-md aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 border border-slate-700/60 p-6 flex flex-col items-center justify-center overflow-hidden shadow-xl transition-transform duration-300"
                >
                  {/* Depth layer: glowing ring behind product */}
                  <div
                    style={{
                      transform: `translateZ(-24px) translate3d(${-heroTilt.x * 0.6}px, ${heroTilt.y * 0.6}px, 0)`,
                    }}
                    className="pointer-events-none absolute w-56 h-56 rounded-full bg-blue-500/25 blur-2xl"
                  />

                  {/* Depth layer: floating category badge */}
                  <div
                    style={{ transform: "translateZ(26px)" }}
                    className="absolute top-3 left-3 z-10 bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md"
                  >
                    {activeShowcase.subCategory || activeShowcase.category || "Featured"}
                  </div>

                  {/* View Mode Toggle: Real Three.js 3D vs Product Photo */}
                  <div className="absolute top-3 right-3 z-20 inline-flex rounded-full bg-slate-950/75 border border-white/15 p-0.5 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setShowcaseViewMode("3d")}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black transition cursor-pointer ${
                        showcaseViewMode === "3d"
                          ? "bg-blue-600 text-white shadow-xs"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      3D
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowcaseViewMode("photo")}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black transition cursor-pointer ${
                        showcaseViewMode === "photo"
                          ? "bg-amber-400 text-slate-950 shadow-xs"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      Photo
                    </button>
                  </div>

                  {showcaseProducts.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handleShowcasePrev}
                        aria-label="Previous featured product"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-slate-800 hover:text-blue-600 shadow-sm flex items-center justify-center text-base font-bold transition cursor-pointer"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={handleShowcaseNext}
                        aria-label="Next featured product"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-slate-800 hover:text-blue-600 shadow-sm flex items-center justify-center text-base font-bold transition cursor-pointer"
                      >
                        ›
                      </button>
                    </>
                  )}

                  {/* Real Three.js / React Three Fiber 3D Viewer OR Product Photo */}
                  {showcaseViewMode === "3d" ? (
                    <div className="relative z-10 w-full h-full">
                      <Suspense
                        fallback={
                          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-300">
                            <div className="w-7 h-7 rounded-full border-2 border-blue-400/40 border-t-blue-400 animate-spin" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">
                              Loading 3D Viewer...
                            </span>
                          </div>
                        }
                      >
                        <Forever3DModel
                          modelPath={activeShowcase.model3D || "/models/forever-hoodie.glb"}
                          color={SHOWCASE_3D_COLORS[selectedShowcaseIdx % SHOWCASE_3D_COLORS.length]}
                          tilt={heroTilt}
                          interactive
                        />
                      </Suspense>
                    </div>
                  ) : (
                    <>
                      <div
                        key={activeShowcase._id || activeShowcase.id}
                        className="hero-3d-product-wrap relative z-10 w-full h-full flex items-center justify-center"
                      >
                        <img
                          src={formatProductImage(
                            Array.isArray(activeShowcase.image)
                              ? activeShowcase.image[0]
                              : activeShowcase.image,
                            backendUrl
                          )}
                          alt={activeShowcase.name}
                          style={{
                            transform: `rotateY(${heroTilt.x * 1.1}deg) rotateX(${-heroTilt.y * 0.9}deg) translateZ(18px)`,
                          }}
                          className="h-[88%] w-[88%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out select-none"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/400x400?text=Forever";
                          }}
                        />
                      </div>
                      <div
                        className="hero-3d-shadow absolute bottom-3 w-44 h-4 rounded-full bg-black/60 blur-md pointer-events-none"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </div>

                {/* Product Switcher Thumbnails */}
                <div className="flex items-center justify-center gap-2.5 mt-4 flex-wrap">
                  {showcaseProducts.map((item, idx) => {
                    const thumb = Array.isArray(item.image) ? item.image[0] : item.image;
                    const isSelected = idx === selectedShowcaseIdx;
                    return (
                      <button
                        key={item._id || item.id || idx}
                        type="button"
                        onClick={() => setSelectedShowcaseIdx(idx)}
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl p-1.5 border-2 bg-slate-50 transition-all cursor-pointer ${
                          isSelected
                            ? "border-blue-600 ring-2 ring-blue-100 scale-105 shadow-sm"
                            : "border-slate-200 hover:border-blue-300 opacity-75 hover:opacity-100"
                        }`}
                        aria-label={`Preview ${item.name}`}
                      >
                        <img
                          src={thumb}
                          alt={item.name}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Live Selected Product Details */}
              <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                  ✨ Interactive Spotlight
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                  {activeShowcase.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2 max-w-xl mx-auto lg:mx-0">
                  {activeShowcase.description ||
                    "Crafted from the live FOREVER catalog for everyday comfort and timeless style."}
                </p>

                <div className="flex items-baseline justify-center lg:justify-start gap-3">
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">
                    {currency}
                    {Number(activeShowcase.price || 0).toLocaleString("en-IN")}
                  </span>
                  {Array.isArray(activeShowcase.sizes) && activeShowcase.sizes.length > 0 && (
                    <span className="text-xs font-semibold text-slate-500">
                      Sizes: {activeShowcase.sizes.slice(0, 5).join(", ")}
                    </span>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-center lg:justify-start gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      const pid = activeShowcase._id || activeShowcase.id;
                      const sizes = normalizeProductSizes(activeShowcase.sizes);
                      const chosenSize = sizes[0] || "Standard";
                      const ok = addToCart(pid, chosenSize, 1);
                      if (ok) {
                        setShowcaseAdded(true);
                        setTimeout(() => setShowcaseAdded(false), 1200);
                      }
                    }}
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>{showcaseAdded ? "✓ Added to Cart" : "Add to Cart"}</span>
                  </button>
                  <Link
                    to={`/product/${activeShowcase._id || activeShowcase.id}`}
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md shadow-blue-600/20 hover:-translate-y-0.5 active:scale-95 transition-all"
                  >
                    <span>View Product</span>
                    <span>→</span>
                  </Link>
                  <Link
                    to="/collection"
                    className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all"
                  >
                    <span>Explore Collection</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================
            2. SHOP MEN, WOMEN AND KIDS CATEGORY SECTIONS
        ========================================================= */}
        <section className="space-y-5 sm:space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-100 px-3.5 py-1 rounded-full">
                ✨ Style For Everyone
              </span>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-black text-slate-900 mt-2 tracking-tight">
                Shop Men, Women &amp; <span className="text-blue-600">Kids Collections</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Handpicked seasonal outfits, casual daily wear, and trendsetting accessories with up to 60% off.
              </p>
            </div>
            <Link
              to="/collection?category=Fashion"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 group self-start sm:self-auto"
            >
              <span>Explore All Fashion</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {fashionCategories.map((cat) => (
              <div
                key={cat.id}
                className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-slate-200/90 transition-all duration-500 hover:-translate-y-2 bg-white flex flex-col"
              >
                {/* Image Container with Consistent Aspect Ratio */}
                <Link
                  to={cat.link}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden block"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${cat.accent} transition-opacity duration-300`}
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span
                      className={`${cat.pillBg} text-white text-[10px] sm:text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md`}
                    >
                      {cat.badge}
                    </span>
                    <span className="bg-white/95 backdrop-blur-sm text-slate-900 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                      {cat.itemCount}
                    </span>
                  </div>

                  {/* Title overlay on image */}
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight group-hover:text-amber-300 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-200 line-clamp-1 mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                </Link>

                {/* Subcategory Pills & Quick CTA */}
                <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col justify-between space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {cat.subcategories.map((sub, sIdx) => (
                      <Link
                        key={sIdx}
                        to={`/collection?category=${encodeURIComponent(cat.categoryParam)}&subCategory=${encodeURIComponent(sub)}`}
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="text-[11px] font-semibold text-slate-600 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 border border-slate-200/80 px-2.5 py-1 rounded-lg transition-colors"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>

                  <Link
                    to={cat.link}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 group-hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl shadow-xs transition-all duration-300"
                  >
                    <span>Explore {cat.title}</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            3. "TOP DEALS ON TECH" CAROUSEL
        ========================================================= */}
        <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-5 sm:p-7 text-white shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between pb-3.5 border-b border-blue-400/35 gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="text-2xl sm:text-3xl shrink-0">⚡</span>
              <div className="min-w-0">
                <h2 className="text-base sm:text-xl md:text-2xl font-black tracking-tight text-white truncate">
                  Top Deals on Tech &amp; Gadgets
                </h2>
                <p className="text-xs sm:text-sm text-blue-100 font-medium truncate">
                  Smartphones, Laptops, 4K TVs, Soundbars &amp; Wearables
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/collection?category=Electronics"
                className="bg-white text-blue-700 hover:bg-amber-300 hover:text-slate-950 font-extrabold text-xs px-3 sm:px-4 py-2 rounded-xl shadow-sm transition-all duration-300 active:scale-95"
              >
                VIEW ALL
              </Link>
              <button
                type="button"
                onClick={() => scrollTech("left")}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 cursor-pointer"
                title="Previous"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollTech("right")}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 cursor-pointer"
                title="Next"
              >
                ›
              </button>
            </div>
          </div>

          <div
            ref={techScrollRef}
            className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto scrollbar-none scroll-smooth pt-4 pb-2 touch-pan-x"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {visibleTechDeals.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="shrink-0 w-44 sm:w-52 bg-white rounded-2xl p-3 text-slate-800 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group active:scale-[0.98]"
              >
                <div className="relative aspect-square w-full bg-slate-50 rounded-xl p-2.5 flex items-center justify-center overflow-hidden mb-2.5 border border-slate-100">
                  <span className="absolute top-1.5 left-1.5 z-10 bg-blue-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
                    {item.badge}
                  </span>
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="text-center space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {item.subtitle}
                  </p>
                  <div className="bg-blue-50 group-hover:bg-blue-600 border border-blue-100 rounded-lg py-1.5 mt-1.5 transition-colors duration-300">
                    <span className="text-xs sm:text-sm font-black text-blue-700 group-hover:text-white transition-colors">
                      {item.priceTag}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================
            4. NEW ARRIVALS SECTION
        ========================================================= */}
        <LatestCollection />

        {/* =========================================================
            5. BEST SELLERS SECTION
        ========================================================= */}
        <BestSeller />

        {/* =========================================================
            6. BRAND HIGHLIGHTS / PARTNER BRANDS
        ========================================================= */}
        <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                ⭐ Official Brand Partners
              </span>
              <h2 className="text-lg sm:text-2xl font-black text-slate-900 mt-1.5 tracking-tight">
                Top Brand Highlights
              </h2>
            </div>
            <p className="text-xs text-slate-500 sm:text-right max-w-sm">
              100% Genuine products directly sourced from verified brand stores with Forever Assured warranty.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {featuredBrands.map((brand, i) => (
              <Link
                key={i}
                to={`/collection?search=${encodeURIComponent(brand.name)}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-slate-50/70 hover:bg-blue-50 border border-slate-100 hover:border-blue-300 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-10 sm:h-11 w-full flex items-center justify-center mb-1.5">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="h-8 sm:h-9 w-auto max-w-[88px] object-contain group-hover:scale-110 transition-transform"
                  />
                </div>
                <span className="text-xs sm:text-sm font-black text-slate-800 group-hover:text-blue-600 transition-colors">
                  {brand.name}
                </span>
                <span className="text-[9.5px] text-slate-400 font-medium text-center truncate w-full mt-0.5">
                  {brand.tag}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================
            7. CUSTOMER REVIEWS & COMMUNITY TESTIMONIALS
        ========================================================= */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                💬 Real Customer Experiences
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
                Loved by <span className="text-blue-600">2.5M+ Happy Shoppers</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                4.8 / 5 Average Customer Rating across 25,000+ verified purchases nationwide.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-xs self-start sm:self-auto">
              <span className="text-amber-400 text-sm">★★★★★</span>
              <span>4.8 / 5 Rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {customerReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-3.5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400 text-sm">
                      {"★".repeat(rev.rating)}
                    </div>
                    <span className="text-[9.5px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-0.5">
                      <span>✓</span> Verified
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  <div className="bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1 text-[10.5px] font-semibold text-slate-500 truncate">
                    🏷️ {rev.bought}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center gap-2.5">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-9 h-9 rounded-full object-cover border border-blue-200 shadow-2xs"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{rev.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{rev.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            8. STORE POLICIES & VALUE PROPS
        ========================================================= */}
        <OurPolicy />

        {/* =========================================================
            9. NEWSLETTER SUBSCRIPTION
        ========================================================= */}
        <NewsletterBox />
      </div>
    </div>
  );
};

export default Home;
