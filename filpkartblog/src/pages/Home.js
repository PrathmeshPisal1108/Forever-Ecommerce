import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LatestCollection from "../components/LatestCollection";
import BestSeller from "../components/BestSeller";
import OurPolicy from "../components/OurPolicy";
import NewsletterBox from "../components/NewsletterBox";

const Home = () => {

  // ========================================================
  // 1. TOP DEALS ON TECH (FROM FLIPKART SCREENSHOT)
  // ========================================================
  const techDeals = [
    {
      id: "mob_s25",
      name: "Galaxy S25",
      subtitle: "Snapdragon 8 Elite",
      priceTag: "From ₹54,299*",
      numericPrice: 54299,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=600&auto=format",
      category: "Mobiles",
      badge: "Top Seller",
    },
    {
      id: "elec_aspire14",
      name: "Aspire 14",
      subtitle: "Intel Core i5 13th Gen",
      priceTag: "Just ₹57,490*",
      numericPrice: 57490,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600&auto=format",
      category: "Electronics",
      badge: "Hot Deal",
    },
    {
      id: "elec_xiaomitv",
      name: "Xiaomi Smart TV",
      subtitle: "43 inch 4K Ultra HD",
      priceTag: "From ₹19,499*",
      numericPrice: 19499,
      image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=600&auto=format",
      category: "Electronics",
      badge: "Save 40%",
    },
    {
      id: "elec_soundbar",
      
      name: "Zebronics Soundbar",
      subtitle: "5.1ch Dolby Atmos",
      priceTag: "From ₹2,999*",
      numericPrice: 2999,
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=600&auto=format",
      category: "Electronics",
      badge: "Trending",
    },
    {
      id: "mob_pixel9",
      name: "Pixel 9 Pro",
      subtitle: "Google Tensor G4",
      priceTag: "From ₹69,999*",
      numericPrice: 69999,
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format",
      category: "Mobiles",
      badge: "AI Powered",
    },
    {
      id: "elec_smartwatch",
      name: "Noise ColorFit",
      subtitle: "1.96 AMOLED Display",
      priceTag: "From ₹3,799*",
      numericPrice: 3799,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format",
      category: "Electronics",
      badge: "Bestseller",
    },
    {
      id: "elec_sonyheadphone",
      name: "Sony ANC Headphones",
      subtitle: "WH-1000XM5 Premium",
      priceTag: "From ₹24,990*",
      numericPrice: 24990,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format",
      category: "Electronics",
      badge: "Top Audio",
    },
    {
      id: "mob_ip16",
      name: "Apple iPhone 16",
      subtitle: "A18 Bionic Chip",
      priceTag: "From ₹74,900*",
      numericPrice: 74900,
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format",
      category: "Mobiles",
      badge: "Latest",
    },
  ];

  const techScrollRef = useRef(null);

  const scrollTech = (direction) => {
    if (techScrollRef.current) {
      const scrollAmount = 300;
      techScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // ========================================================
  // 2. HERO SLIDER (GALAXY S25 PROMINENT AS IN SCREENSHOT)
  // ========================================================
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const heroSlides = [
    {
      id: "s25-banner",
      tag: "AD",
      brand: "SAMSUNG",
      title: "Galaxy S25",
      price: "From ₹54,299*",
      badge: "NO.1 Selling Android Smartphone",
      subBadge: "In Price segment of 70k-90k",
      disclaimer: "*T&C apply. Image simulated.",
      bgGradient: "from-black via-zinc-900 to-slate-900",
      accentColor: "#ffd814",
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=1200&auto=format",
      link: "/product/mob_s25",
    },
    {
      id: "pixel9-banner",
      tag: "SPECIAL LAUNCH",
      brand: "Google Pixel",
      title: "Pixel 9 Pro 5G",
      price: "From ₹69,999*",
      badge: "Pro Triple Camera System",
      subBadge: "Powered by Google Tensor G4 & Gemini",
      disclaimer: "*Limited period exchange bonus",
      bgGradient: "from-slate-950 via-blue-950 to-black",
      accentColor: "#2874f0",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1200&auto=format",
      link: "/product/mob_pixel9",
    },
    {
      id: "laptop-banner",
      tag: "INTEL CORE i5",
      brand: "Acer Aspire",
      title: "Aspire 14 Thin & Light",
      price: "Just ₹57,490*",
      badge: "16GB RAM + 512GB SSD",
      subBadge: "FHD IPS Display & Backlit Keyboard",
      disclaimer: "*Bank discount of ₹2,500 applicable",
      bgGradient: "from-blue-950 via-indigo-950 to-black",
      accentColor: "#38bdf8",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format",
      link: "/product/elec_aspire14",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="bg-[#f0f7ff] min-h-screen text-gray-800 w-full">
      <div className="w-full max-w-[1600px] mx-auto px-2 sm:px-4 md:px-8 lg:px-12 py-3 sm:py-6 space-y-4 sm:space-y-6">
        
        {/* =========================================================
            1. HERO PROMO BANNER (EXACT RECREATION OF FLIPKART S25 BANNER)
        ========================================================= */}
        <section className="relative overflow-hidden rounded-2xl shadow-lg border border-gray-200">
          {heroSlides.map((slide, index) => {
            const isActive = index === currentHeroSlide;
            if (!isActive) return null;
            return (
              <div
                key={slide.id}
                className={`relative w-full bg-gradient-to-r ${slide.bgGradient} text-white min-h-[220px] sm:min-h-[340px] md:min-h-[420px] flex items-center justify-between p-4 sm:p-8 md:p-12 transition-all duration-700`}
              >
                {/* Left Content */}
                <div className="w-full sm:max-w-xl z-10 space-y-2 sm:space-y-3.5">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="text-[11px] sm:text-sm font-black tracking-widest text-gray-300 uppercase">
                      {slide.brand}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-bold bg-white/20 text-white px-2 py-0.5 rounded">
                      {slide.tag}
                    </span>
                    {/* Mobile Forever Assured Badge */}
                    <span className="sm:hidden inline-flex items-center gap-1 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-blue-950 text-[9px] font-black px-2 py-0.5 rounded-full shadow-xs">
                      ★ Forever Assured
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                    {slide.title}
                  </h1>

                  <div className="text-xl sm:text-3xl md:text-4xl font-extrabold text-[#ffe500]">
                    {slide.price}
                  </div>

                  {/* Mobile Product Image (shown below price on phones, styled seamlessly) */}
                  <div className="sm:hidden relative w-full my-2 flex items-center justify-center">
                    <div className="relative rounded-2xl bg-white/10 backdrop-blur-md p-2.5 border border-white/20 shadow-md flex items-center justify-center w-full max-w-[280px]">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="h-36 xs:h-44 w-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] rounded-xl"
                      />
                      <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm text-[#ffe500] text-[9px] font-extrabold px-2 py-0.5 rounded-md border border-white/10">
                        {slide.badge}
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:inline-block bg-white/10 backdrop-blur-md rounded-lg p-2 sm:p-3 border border-white/20">
                    <p className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                      <span className="text-[#ffe500]">★</span> {slide.badge}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-300">
                      {slide.subBadge}
                    </p>
                  </div>

                  <div className="pt-1.5 flex items-center gap-2 sm:gap-3 flex-wrap">
                    <Link
                      to={slide.link}
                      className="bg-[#2874f0] hover:bg-blue-600 text-white font-extrabold text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg shadow-md transition-transform active:scale-95 flex items-center gap-1.5"
                    >
                      <span>SHOP NOW</span>
                      <span>→</span>
                    </Link>
                    <Link
                      to="/collection?category=Mobiles"
                      className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-lg border border-white/30 backdrop-blur-sm transition"
                    >
                      Explore Mobiles
                    </Link>
                  </div>

                  <p className="text-[9px] text-gray-400 pt-0.5">
                    {slide.disclaimer}
                  </p>
                </div>

                {/* Right Image Container (Tablet & PC) */}
                <div className="hidden sm:flex relative items-center justify-center flex-1 max-w-sm md:max-w-md h-full pl-4">
                  <div className="relative group">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="max-h-[260px] md:max-h-[360px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)] rounded-2xl transform hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute top-2 right-2 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-blue-950 text-[11px] font-black px-3 py-1 rounded-full border border-amber-300 shadow-md flex items-center gap-1">
                      <span className="text-amber-700">★</span>
                      <span>Forever ASSURED</span>
                    </div>
                  </div>
                </div>

                {/* Slider Indicators */}
                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 z-20">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentHeroSlide(i)}
                      className={`h-1.5 sm:h-2 rounded-full transition-all ${
                        currentHeroSlide === i
                          ? "w-6 sm:w-8 bg-[#ffe500]"
                          : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/70"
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
            2. "TOP DEALS ON TECH" CAROUSEL (EXACT FLIPKART SCREENSHOT DESIGN)
        ========================================================= */}
        <section className="bg-gradient-to-r from-[#2874f0] via-[#1a65dc] to-[#0d52c4] rounded-2xl p-3 sm:p-5 text-white shadow-xl relative overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-blue-400/40 gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="text-xl sm:text-2xl shrink-0">⚡</span>
              <div className="min-w-0">
                <h2 className="text-base sm:text-xl font-black tracking-tight text-white truncate">
                  Top deals on tech
                </h2>
                <p className="text-[11px] sm:text-xs text-blue-100 font-medium truncate">
                  Smartphones, Laptops, 4K TVs, Soundbars &amp; Wearables
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                to="/collection?category=Electronics"
                className="bg-white text-[#2874f0] font-black text-[11px] sm:text-xs px-2.5 sm:px-4 py-1.5 rounded-lg hover:bg-blue-50 shadow-xs transition"
              >
                VIEW ALL
              </Link>
              {/* Carousel Arrows */}
              <button
                type="button"
                onClick={() => scrollTech("left")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition active:scale-95"
                title="Previous"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollTech("right")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition active:scale-95"
                title="Next"
              >
                ›
              </button>
            </div>
          </div>

          {/* Cards Horizontal Carousel */}
          <div
            ref={techScrollRef}
            className="flex items-stretch gap-2.5 sm:gap-4 overflow-x-auto scrollbar-none pt-3 pb-1.5 touch-pan-x"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {techDeals.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="shrink-0 w-36 sm:w-48 md:w-52 bg-white rounded-xl p-2.5 sm:p-3 text-gray-800 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group active:scale-[0.98]"
              >
                {/* Image */}
                <div className="relative aspect-square w-full bg-gray-50 rounded-lg p-2 flex items-center justify-center overflow-hidden mb-2">
                  <span className="absolute top-1 left-1 bg-[#2874f0] text-white text-[8px] sm:text-[9px] font-black px-1.5 py-0.5 rounded shadow-2xs">
                    {item.badge}
                  </span>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Details */}
                <div className="text-center space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-gray-400 truncate">
                    {item.subtitle}
                  </p>
                  <div className="bg-[#f0f7ff] border border-blue-100 rounded-md py-1 mt-1">
                    <span className="text-xs sm:text-sm font-black text-[#2874f0]">
                      {item.priceTag}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================
            3. VALUE PROPS / TRUST BADGES
        ========================================================= */}
        <section className="bg-white rounded-xl border border-gray-200/80 p-3 sm:p-4 shadow-2xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 text-center">
            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-gray-50/70 rounded-xl border border-gray-100">
              <span className="text-xl sm:text-2xl mb-1">🏷️</span>
              <p className="text-xs font-bold text-gray-800">100% Genuine</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400">Direct manufacturer warranty</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-gray-50/70 rounded-xl border border-gray-100">
              <span className="text-xl sm:text-2xl mb-1">🚚</span>
              <p className="text-xs font-bold text-gray-800">Free &amp; Fast Delivery</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400">On all Assured orders</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-gray-50/70 rounded-xl border border-gray-100">
              <span className="text-xl sm:text-2xl mb-1">🔄</span>
              <p className="text-xs font-bold text-gray-800">7-Day Easy Return</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400">Hassle-free replacement</p>
            </div>
            <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 bg-gray-50/70 rounded-xl border border-gray-100">
              <span className="text-xl sm:text-2xl mb-1">🛡️</span>
              <p className="text-xs font-bold text-gray-800">24x7 Customer Help</p>
              <p className="text-[10px] sm:text-[11px] text-gray-400">Instant dedicated chat</p>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. LATEST COLLECTIONS (MOBILES, ELECTRONICS, FASHION)
        ========================================================= */}
        <LatestCollection />

        {/* =========================================================
            5. FLIPKART BESTSELLERS SECTION
        ========================================================= */}
        <BestSeller />

        {/* =========================================================
            6. STORE POLICIES & NEWSLETTER
        ========================================================= */}
        <OurPolicy />
        <NewsletterBox />

      </div>
    </div>
  );
};

export default Home;