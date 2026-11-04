import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import { Link } from "react-router-dom";

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [activeCategory, setActiveCategory] = useState("All");
  const [bestSeller, setBestSeller] = useState([]);

  const filterTabs = [
    { label: "All Best Deals", value: "All" },
    { label: "📱 Mobiles", value: "Mobiles" },
    { label: "💻 Electronics", value: "Electronics" },
    { label: "📺 Appliances", value: "Appliances" },
    { label: "⚽ Sports & Toys", value: "SportsToys" },
    { label: "🛋️ Furniture", value: "Furniture" },
    { label: "👗 Fashion", value: "Fashion" },
  ];

  useEffect(() => {
    if (Array.isArray(products) && products.length > 0) {
      let items = products.filter(
        (item) =>
          item.bestseller === true ||
          item.bestseller === "true" ||
          item.bestseller === 1 ||
          item.bestseller === "1"
      );

      // Category matching
      if (activeCategory !== "All") {
        if (activeCategory === "Electronics") {
          items = items.filter(
            (item) => String(item.category || "").toLowerCase() === "electronics"
          );
        } else if (activeCategory === "Appliances") {
          items = items.filter(
            (item) => String(item.category || "").toLowerCase() === "appliances"
          );
        } else if (activeCategory === "SportsToys") {
          items = items.filter((item) =>
            ["sports", "toys"].includes(String(item.category || "").toLowerCase())
          );
        } else if (activeCategory === "Furniture") {
          items = items.filter(
            (item) => String(item.category || "").toLowerCase() === "furniture"
          );
        } else if (activeCategory === "Fashion") {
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
        const catFallback = products.filter((item) => {
          if (activeCategory === "Laptops") {
            return String(item.subCategory || "").toLowerCase() === "laptops";
          }
          if (activeCategory === "SportsToys") {
            return ["sports", "toys"].includes(String(item.category || "").toLowerCase());
          }
          if (activeCategory === "Furniture") {
            return String(item.category || "").toLowerCase() === "furniture";
          }
          if (activeCategory === "Fashion") {
            return ["men", "women", "kids"].includes(String(item.category || "").toLowerCase());
          }
          return String(item.category || "").toLowerCase() === activeCategory.toLowerCase();
        });
        setBestSeller(catFallback.slice(0, 10));
      }
    } else {
      setBestSeller([]);
    }
  }, [products, activeCategory]);

  if (!bestSeller || bestSeller.length === 0) return null;

  return (
    <section className="my-4 sm:my-8 lg:my-12 bg-gradient-to-b from-blue-50/40 via-white to-white p-2.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-blue-100 shadow-xs w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 sm:pb-5 border-b border-gray-100 gap-2.5 sm:gap-4">
        <div className="text-left w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <span className="bg-[#2874f0] text-white text-[9.5px] sm:text-[11px] font-black uppercase px-2 py-0.5 rounded shadow-2xs">
              ⚡ Top Rated Deals
            </span>
            <span className="text-[10px] sm:text-xs text-gray-500 font-semibold">
              Live Bestsellers
            </span>
          </div>
          <h2 className="text-base sm:text-xl md:text-2xl font-black text-gray-900 mt-1 leading-snug">
            Top Selling <span className="text-[#2874f0]">Gadgets, Sports &amp; Furniture</span>
          </h2>
          <p className="text-[11px] sm:text-xs md:text-sm text-gray-500 mt-0.5">
            Handpicked bestsellers across Smartphones, Laptops, Sports Gear, Toys, and Home Living.
          </p>
        </div>

        {/* Category Pills (horizontal scroll on small screens with touch-pan-x) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x pb-1 sm:pb-0 w-full sm:w-auto sm:flex-wrap">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveCategory(tab.value)}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all shrink-0 cursor-pointer active:scale-95 ${
                activeCategory === tab.value
                  ? "bg-[#2874f0] text-white shadow-xs"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: 2 cols on mobile, 3 on tablet, 4-5 on desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3.5 md:gap-4 mt-3.5 sm:mt-6">
        {bestSeller.map((item, index) => (
          <ProductItem
            key={item._id || item.id || `bestseller-${index}`}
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
            flipkartAssured={item.flipkartAssured ?? true}
          />
        ))}
      </div>

      {/* Footer Link */}
      <div className="mt-6 sm:mt-8 text-center">
        <Link
          to={`/collection${
            activeCategory !== "All" && activeCategory !== "SportsToys"
              ? `?category=${activeCategory}`
              : ""
          }`}
          className="inline-flex items-center gap-2 bg-[#2874f0] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-xs hover:shadow-md transition-all active:scale-95"
        >
          <span>View All Best Sellers</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  );
};

export default BestSeller;
