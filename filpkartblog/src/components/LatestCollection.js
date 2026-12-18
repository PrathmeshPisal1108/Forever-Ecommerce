import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import ProductSkeleton from "./ProductSkeleton";
import { useScrollReveal } from "./useScrollReveal";
import { Link } from "react-router-dom";

const LatestCollection = () => {
  const { products, productsLoading, deletedProducts } = useContext(ShopContext);
  const [sectionRef, isVisible] = useScrollReveal(0.06);
  const [selectedType, setSelectedType] = useState("All");
  const [latestProducts, setLatestProducts] = useState([]);
  const [isFiltering, setIsFiltering] = useState(false);

  const productTypes = [
    {
      label: "All Deals",
      value: "All",
      iconBg: "bg-blue-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="8" height="8" rx="2" fill="#2563EB" />
          <rect x="13" y="3" width="8" height="8" rx="2" fill="#60A5FA" />
          <rect x="3" y="13" width="8" height="8" rx="2" fill="#60A5FA" />
          <rect x="13" y="13" width="8" height="8" rx="2" fill="#1D4ED8" />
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
      label: "Sports",
      value: "Sports",
      iconBg: "bg-emerald-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" fill="#10B981" opacity="0.2" stroke="#059669" strokeWidth="1.8" />
          <path d="M12 7.5l3.2 2.3-1.2 3.7h-4l-1.2-3.7L12 7.5z" fill="#059669" />
          <path d="M12 3v4.5M20.5 9.5l-5.3.3M17.3 19.3L14 13.5M6.7 19.3l3.3-5.8M3.5 9.5l5.3.3" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "Toys",
      value: "Toys",
      iconBg: "bg-orange-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" fill="#F97316" opacity="0.2" />
          <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" fill="#FB923C" opacity="0.45" />
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12v9M12 12l8-4.5M12 12L4 7.5" stroke="#EA580C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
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
    {
      label: "Beauty",
      value: "Beauty",
      iconBg: "bg-fuchsia-50",
      icon: (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <path d="M12 2.5l1.9 5.3L19.2 9.7l-5.3 1.9L12 16.9l-1.9-5.3-5.3-1.9 5.3-1.9L12 2.5z" fill="#EC4899" opacity="0.25" stroke="#DB2777" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" fill="#F43F5E" />
          <path d="M5.5 15.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6z" fill="#A855F7" />
        </svg>
      ),
    },
  ];

  const handleCategoryChange = (value) => {
    if (value === selectedType) return;
    setIsFiltering(true);
    setSelectedType(value);
    setTimeout(() => setIsFiltering(false), 220);
  };

  useEffect(() => {
    if (products && products.length > 0) {
      const deletedIdSet = new Set((deletedProducts?.ids || []).map(String));
      const deletedNameSet = new Set(
        (deletedProducts?.names || []).map((n) => String(n).trim().toLowerCase())
      );

      const availableProducts = products.filter((item) => {
        const id = String(item._id || item.id || "");
        const normName = item.name ? String(item.name).trim().toLowerCase() : "";
        return !deletedIdSet.has(id) && !(normName && deletedNameSet.has(normName));
      });

      let filtered = [...availableProducts];

      if (selectedType !== "All") {
        if (selectedType === "Fashion") {
          filtered = availableProducts.filter((item) =>
            ["fashion", "men", "women", "kids"].includes(
              String(item.category || "").toLowerCase()
            )
          );
        } else {
          filtered = availableProducts.filter(
            (item) =>
              String(item.category || "").toLowerCase() ===
                selectedType.toLowerCase() ||
              String(item.subCategory || "").toLowerCase() ===
                selectedType.toLowerCase()
          );
        }
      }

      setLatestProducts(filtered.slice(0, 10));
    }
  }, [products, selectedType, deletedProducts]);

  return (
    <section
      ref={sectionRef}
      className={`my-6 sm:my-10 lg:my-12 w-full transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      {/* Section Header */}
      <div className="text-center py-2 px-1">
        <Title
          text1="LATEST"
          text2="ARRIVALS"
          badge="⚡ Fresh Drops"
          subtitle="Explore trending Men's, Women's & Kids' fashion alongside smartphones, laptops, and home essentials."
        />

        {/* Product Type Filter Pills */}
        <div className="flex items-center gap-2 mt-4 sm:mt-6 overflow-x-auto no-scrollbar touch-pan-x pb-2 sm:pb-0 sm:flex-wrap sm:justify-center">
          {productTypes.map((type) => {
            const isSelected = selectedType === type.value;
            return (
              <button
                key={type.value}
                type="button"
                onClick={() => handleCategoryChange(type.value)}
                className={`inline-flex items-center gap-2 pl-2 pr-3.5 sm:pr-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shrink-0 hover:-translate-y-0.5 active:scale-95 ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 hover:border-blue-300"
                }`}
              >
                <span
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-colors ${
                    isSelected ? "bg-white/95 shadow-2xs" : type.iconBg
                  }`}
                >
                  {type.icon}
                </span>
                <span>{type.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skeleton Loading State or Products Grid */}
      {productsLoading || isFiltering ? (
        <ProductSkeleton count={5} />
      ) : latestProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 mt-4 sm:mt-6">
          {latestProducts.map((item, index) => (
            <div
              key={item._id || index}
              style={{ animationDelay: `${Math.min(index * 45, 320)}ms` }}
              className="animate-cart-enter h-full"
            >
              <ProductItem
                id={item._id}
                image={item.image}
                name={item.name}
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
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/80 mt-4 text-slate-500 text-sm font-medium">
          No new products found in this category.
        </div>
      )}

      {/* Bottom CTA to explore all collection */}
      <div className="text-center mt-8 sm:mt-10">
        <Link
          to={`/collection${
            selectedType !== "All" ? `?category=${selectedType}` : ""
          }`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group inline-flex items-center gap-2 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-7 sm:px-9 py-2.5 sm:py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
        >
          <span>View All in Catalog</span>
          <span className="group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
        </Link>
      </div>
    </section>
  );
};

export default LatestCollection;
