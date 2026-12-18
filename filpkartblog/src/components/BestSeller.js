import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import ProductSkeleton from "./ProductSkeleton";
import { useScrollReveal } from "./useScrollReveal";
import { Link } from "react-router-dom";

const BestSeller = () => {
  const { products, productsLoading, deletedProducts } = useContext(ShopContext);
  const [sectionRef, isVisible] = useScrollReveal(0.06);
  const [activeCategory, setActiveCategory] = useState("All");
  const [bestSeller, setBestSeller] = useState([]);
  const [isFiltering, setIsFiltering] = useState(false);

  const filterTabs = [
    {
      label: "All Best Deals",
      value: "All",
      iconBg: "bg-blue-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M12 2.5l2.85 5.78 6.38.93-4.61 4.5 1.09 6.35L12 17.06l-5.71 3 1.09-6.35-4.61-4.5 6.38-.93L12 2.5z" fill="#3B82F6" opacity="0.25" stroke="#1D4ED8" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: "Men",
      value: "Men",
      iconBg: "bg-indigo-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M8.5 3L5 6.5V10h3v10h8V10h3V6.5L15.5 3h-7z" fill="#3B82F6" opacity="0.2" />
          <path d="M8.5 3L5 6.5V10h3v10h8V10h3V6.5L15.5 3" stroke="#1D4ED8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 3l2.5 3.5L14.5 3" stroke="#1D4ED8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 6.5l-1.5 5 1.5 2 1.5-2-1.5-5z" fill="#2563EB" />
        </svg>
      ),
    },
    {
      label: "Women",
      value: "Women",
      iconBg: "bg-rose-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M9 3h6l-1 5 4 12H6l4-12-1-5z" fill="#F43F5E" opacity="0.2" />
          <path d="M9 3l1 5-4 12h12l-4-12 1-5" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 3c1 1.5 5 1.5 6 0" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8.5 11.5h7" stroke="#FB7185" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "Kids",
      value: "Kids",
      iconBg: "bg-amber-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" fill="#FBBF24" opacity="0.25" />
          <circle cx="12" cy="12" r="9" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="9" cy="10" r="1.2" fill="#B45309" />
          <circle cx="15" cy="10" r="1.2" fill="#B45309" />
          <path d="M8.5 14.2c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "Mobiles",
      value: "Mobiles",
      iconBg: "bg-sky-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="#0EA5E9" opacity="0.2" stroke="#0284C7" strokeWidth="1.8" />
          <path d="M10.5 5.5h3" stroke="#0284C7" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="18" r="1" fill="#0284C7" />
        </svg>
      ),
    },
    {
      label: "Electronics",
      value: "Electronics",
      iconBg: "bg-violet-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4.5" width="16" height="11" rx="2" fill="#8B5CF6" opacity="0.2" stroke="#7C3AED" strokeWidth="1.8" />
          <path d="M2.5 18.5h19" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
          <path d="M9.5 15.5l-.5 3M14.5 15.5l.5 3" stroke="#7C3AED" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "Appliances",
      value: "Appliances",
      iconBg: "bg-teal-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="12.5" rx="2" fill="#14B8A6" opacity="0.2" stroke="#0D9488" strokeWidth="1.8" />
          <path d="M8 20h8M12 16.5V20" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17.5" cy="13.5" r="0.9" fill="#0D9488" />
        </svg>
      ),
    },
    {
      label: "Furniture",
      value: "Furniture",
      iconBg: "bg-yellow-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" fill="#B45309" opacity="0.18" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3.5 11.5A1.5 1.5 0 015 10h14a1.5 1.5 0 011.5 1.5V16a2 2 0 01-2 2h-13a2 2 0 01-2-2v-4.5z" fill="#D97706" opacity="0.28" stroke="#92400E" strokeWidth="1.8" />
          <path d="M6 18v2.5M18 18v2.5" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  const handleTabChange = (val) => {
    if (val === activeCategory) return;
    setIsFiltering(true);
    setActiveCategory(val);
    setTimeout(() => setIsFiltering(false), 220);
  };

  useEffect(() => {
    if (Array.isArray(products) && products.length > 0) {
      const deletedIdSet = new Set((deletedProducts?.ids || []).map(String));
      const deletedNameSet = new Set(
        (deletedProducts?.names || []).map((n) => String(n).trim().toLowerCase())
      );

      const availableProducts = products.filter((item) => {
        const id = String(item._id || item.id || "");
        const normName = item.name ? String(item.name).trim().toLowerCase() : "";
        return !deletedIdSet.has(id) && !(normName && deletedNameSet.has(normName));
      });

      let items = availableProducts.filter(
        (item) =>
          item.bestseller === true ||
          item.bestseller === "true" ||
          item.bestseller === 1 ||
          item.bestseller === "1"
      );

      if (activeCategory !== "All") {
        if (activeCategory === "Fashion") {
          items = items.filter((item) =>
            ["fashion", "men", "women", "kids"].includes(
              String(item.category || "").toLowerCase()
            )
          );
        } else {
          items = items.filter(
            (item) =>
              String(item.category || "").toLowerCase() ===
              activeCategory.toLowerCase()
          );
        }
      }

      if (items.length > 0) {
        setBestSeller(items.slice(0, 10));
      } else {
        const catFallback = availableProducts.filter(
          (item) =>
            String(item.category || "").toLowerCase() ===
            activeCategory.toLowerCase()
        );
        setBestSeller(catFallback.slice(0, 10));
      }
    } else {
      setBestSeller([]);
    }
  }, [products, activeCategory, deletedProducts]);

  if (!productsLoading && (!bestSeller || bestSeller.length === 0)) return null;

  return (
    <section
      ref={sectionRef}
      className={`my-6 sm:my-10 lg:my-12 bg-gradient-to-b from-blue-50/50 via-white to-white p-3.5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs w-full transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 sm:pb-5 border-b border-slate-100 gap-3 sm:gap-4">
        <div className="text-left w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white text-[10px] sm:text-xs font-black uppercase px-2.5 py-0.5 rounded-full shadow-2xs">
              ⚡ Top Rated Deals
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              Live Bestsellers
            </span>
          </div>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900 mt-1.5 leading-snug tracking-tight">
            Top Selling <span className="text-blue-600">Fashion, Tech &amp; Home</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Customer-favorite styles, smartphones, electronics, and living essentials.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar touch-pan-x pb-1 sm:pb-0 w-full sm:w-auto sm:flex-wrap">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => handleTabChange(tab.value)}
                className={`inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 shrink-0 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 hover:border-blue-300"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                    isActive ? "bg-white/95 shadow-2xs" : tab.iconBg
                  }`}
                >
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skeleton Loading State or Products Grid */}
      {productsLoading || isFiltering ? (
        <ProductSkeleton count={5} />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 mt-4 sm:mt-6">
          {bestSeller.map((item, index) => (
            <div
              key={item._id || item.id || `bestseller-${index}`}
              style={{ animationDelay: `${Math.min(index * 45, 320)}ms` }}
              className="animate-cart-enter h-full"
            >
              <ProductItem
                id={item._id || item.id}
                name={item.name}
                image={item.image}
                price={item.price}
                originalPrice={item.originalPrice}
                discount={item.discount}
                rating={item.rating}
                ratingCount={item.ratingCount}
                category={item.category}
                subCategory={item.subCategory}
                bestseller={item.bestseller}
                sizes={item.sizes}
                inStock={item.inStock !== false}
                flipkartAssured={item.flipkartAssured ?? true}
              />
            </div>
          ))}
        </div>
      )}

      {/* Footer Link */}
      <div className="mt-7 sm:mt-9 text-center">
        <Link
          to={`/collection${
            activeCategory !== "All" ? `?category=${activeCategory}` : ""
          }`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-xl shadow-md shadow-blue-600/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
        >
          <span>View All Best Sellers</span>
          <span className="group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
        </Link>
      </div>
    </section>
  );
};

export default BestSeller;
