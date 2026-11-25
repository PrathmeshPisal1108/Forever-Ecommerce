import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LatestCollection from "../components/LatestCollection";
import BestSeller from "../components/BestSeller";
import OurPolicy from "../components/OurPolicy";
import NewsletterBox from "../components/NewsletterBox";

const Home = () => {
  // ========================================================
  // 1. MODERN FASHION & LIFESTYLE HERO BANNER SLIDES
  // ========================================================
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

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
  // 2. ATTRACTIVE MEN'S, WOMEN'S & KIDS' FASHION CATEGORIES
  // ========================================================
  const fashionCategories = [
    {
      id: "men",
      title: "Men's Collection",
      subtitle: "Tailored Shirts, Jackets, Denim & Sneakers",
      badge: "UP TO 50% OFF",
      itemCount: "1,200+ Styles",
      image:
        "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=900&auto=format&fit=crop",
      link: "/collection?category=Men",
      accent: "from-slate-950/90 via-slate-900/45 to-transparent",
      pillBg: "bg-blue-600",
    },
    {
      id: "women",
      title: "Women's Collection",
      subtitle: "Dresses, Ethnic Wear, Handbags & Heels",
      badge: "NEW ARRIVALS",
      itemCount: "1,850+ Styles",
      image:
        "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=900&auto=format&fit=crop",
      link: "/collection?category=Women",
      accent: "from-rose-950/90 via-slate-900/45 to-transparent",
      pillBg: "bg-rose-600",
    },
    {
      id: "kids",
      title: "Kids' Collection",
      subtitle: "Comfy Tees, Party Wear, Toys & Footwear",
      badge: "FLAT 40% OFF",
      itemCount: "750+ Styles",
      image:
        "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=900&auto=format&fit=crop",
      link: "/collection?category=Kids",
      accent: "from-indigo-950/90 via-slate-900/45 to-transparent",
      pillBg: "bg-amber-500 text-slate-950",
    },
  ];

  // ========================================================
  // 3. TOP DEALS ON TECH CAROUSEL
  // ========================================================
  const techDeals = [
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
  ];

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
    <div className="bg-[#f4f7fb] min-h-screen text-slate-800 w-full">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-6 space-y-6 sm:space-y-10">
        {/* =========================================================
            1. MODERN FASHION & LIFESTYLE HERO BANNER
        ========================================================= */}
        <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200/80">
          {heroSlides.map((slide, index) => {
            const isActive = index === currentHeroSlide;
            if (!isActive) return null;
            return (
              <div
                key={slide.id}
                className={`relative w-full bg-gradient-to-br ${slide.bgGradient} text-white min-h-[280px] sm:min-h-[380px] md:min-h-[450px] flex flex-col sm:flex-row items-center justify-between p-5 sm:p-10 md:p-14 gap-6 animate-fade-in`}
              >
                {/* Decorative ambient glow */}
                <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

                {/* Left Content */}
                <div className="w-full sm:max-w-xl z-10 space-y-3 sm:space-y-4 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
                    <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] text-slate-300 uppercase">
                      {slide.brand}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full shadow-xs">
                      {slide.tag}
                    </span>
                    <span className="sm:hidden inline-flex items-center gap-1 bg-white/15 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/20">
                      ★ Forever Assured
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
                    {slide.title}
                  </h1>

                  <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#fde047] tracking-tight">
                    {slide.price}
                  </div>

                  {/* Mobile Hero Image */}
                  <div className="sm:hidden relative w-full my-2 flex items-center justify-center">
                    <div className="relative rounded-2xl bg-white/10 backdrop-blur-md p-2 border border-white/20 shadow-lg w-full max-w-[300px] aspect-[16/10] overflow-hidden">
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
                      <div className="absolute bottom-2.5 right-2.5 bg-slate-950/75 backdrop-blur-sm text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-white/15">
                        {slide.badge}
                      </div>
                    </div>
                  </div>

                  {/* Desktop/Tablet Highlight Box */}
                  <div className="hidden sm:inline-block bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-3.5 border border-white/15">
                    <p className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                      <span className="text-amber-400">★</span> {slide.badge}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {slide.subBadge}
                    </p>
                  </div>

                  {/* CTA Buttons with smooth hover */}
                  <div className="pt-1.5 flex items-center justify-center sm:justify-start gap-3 flex-wrap">
                    <Link
                      to={slide.primaryLink}
                      className="group bg-[#2563eb] hover:bg-blue-500 text-white font-bold text-xs sm:text-sm px-5 sm:px-7 py-3 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-2"
                    >
                      <span>{slide.primaryLabel}</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                    </Link>
                    <Link
                      to={slide.secondaryLink}
                      className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-white/25 hover:border-white/50 backdrop-blur-sm hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
                    >
                      {slide.secondaryLabel}
                    </Link>
                  </div>

                  <p className="text-[10px] sm:text-[11px] text-slate-400 pt-0.5">
                    {slide.disclaimer}
                  </p>
                </div>

                {/* Right Image Container (Tablet & Desktop) */}
                <div className="hidden sm:flex relative items-center justify-center flex-1 max-w-md lg:max-w-lg h-full">
                  <div className="relative group w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-slate-950 text-[11px] font-black px-3 py-1 rounded-full shadow-md flex items-center gap-1">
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
                  className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md items-center justify-center text-white text-lg transition-all hover:scale-110 active:scale-95 cursor-pointer z-20"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length)
                  }
                  aria-label="Next Slide"
                  className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md items-center justify-center text-white text-lg transition-all hover:scale-110 active:scale-95 cursor-pointer z-20"
                >
                  ›
                </button>

                {/* Slider Indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentHeroSlide(i)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        currentHeroSlide === i
                          ? "w-8 bg-amber-400"
                          : "w-2 bg-white/40 hover:bg-white/75"
                      }`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* =========================================================
            2. ATTRACTIVE MEN'S, WOMEN'S & KIDS' FASHION CATEGORIES
        ========================================================= */}
        <section className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                ✨ Style For Everyone
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 mt-2 tracking-tight">
                Shop by <span className="text-blue-600">Fashion Category</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Handpicked seasonal collections for Men, Women &amp; Kids with up to 60% off.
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {fashionCategories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.link}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[4/5] md:aspect-[4/4] shadow-md hover:shadow-2xl border border-slate-200/80 transition-all duration-500 hover:-translate-y-1.5 block"
              >
                {/* Consistent Aspect Ratio Image with Hover Zoom */}
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Smooth Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${cat.accent} transition-opacity duration-300`}
                />

                {/* Top Discount / New Badge */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span
                    className={`${cat.pillBg} text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md`}
                  >
                    {cat.badge}
                  </span>
                  <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
                    {cat.itemCount}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 md:p-6 text-white space-y-1.5">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight group-hover:text-amber-300 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 line-clamp-1 font-medium">
                    {cat.subtitle}
                  </p>
                  <div className="pt-1.5">
                    <span className="inline-flex items-center gap-1.5 bg-white text-slate-900 group-hover:bg-blue-600 group-hover:text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-all duration-300">
                      <span>Shop Now</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================
            3. "TOP DEALS ON TECH" CAROUSEL
        ========================================================= */}
        <section className="bg-gradient-to-r from-[#2563eb] via-[#1d4ed8] to-[#1e40af] rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-xl relative overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-blue-400/35 gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="text-xl sm:text-2xl shrink-0">⚡</span>
              <div className="min-w-0">
                <h2 className="text-base sm:text-xl md:text-2xl font-black tracking-tight text-white truncate">
                  Top Deals on Tech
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

          {/* Cards Horizontal Carousel */}
          <div
            ref={techScrollRef}
            className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto scrollbar-none pt-4 pb-1.5 touch-pan-x"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {techDeals.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="shrink-0 w-40 sm:w-48 md:w-52 bg-white rounded-2xl p-3 text-slate-800 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group active:scale-[0.98]"
              >
                {/* Consistent Square Image Box */}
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

                {/* Details */}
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
            4. VALUE PROPS / TRUST BADGES
        ========================================================= */}
        <section className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
            {[
              { icon: "🏷️", title: "100% Genuine", desc: "Direct brand warranty" },
              { icon: "🚚", title: "Free & Fast Delivery", desc: "On all Assured orders" },
              { icon: "🔄", title: "7-Day Easy Return", desc: "Hassle-free replacement" },
              { icon: "🛡️", title: "24x7 Customer Help", desc: "Instant dedicated chat" },
            ].map((badge, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-3 sm:p-4 bg-slate-50/80 hover:bg-blue-50/60 rounded-xl border border-slate-100 hover:border-blue-200 transition-all duration-300"
              >
                <span className="text-2xl mb-1.5">{badge.icon}</span>
                <p className="text-xs sm:text-sm font-bold text-slate-900">{badge.title}</p>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{badge.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            5. LATEST COLLECTIONS
        ========================================================= */}
        <LatestCollection />

        {/* =========================================================
            6. BESTSELLERS SECTION
        ========================================================= */}
        <BestSeller />

        {/* =========================================================
            7. STORE POLICIES & NEWSLETTER
        ========================================================= */}
        <OurPolicy />
        <NewsletterBox />
      </div>
    </div>
  );
};

export default Home;
