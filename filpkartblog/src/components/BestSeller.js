import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import ProductSkeleton from "./ProductSkeleton";
import { Link } from "react-router-dom";

const BestSeller = () => {
  const { products, productsLoading } = useContext(ShopContext);
  const [activeCategory, setActiveCategory] = useState("All");
  const [bestSeller, setBestSeller] = useState([]);
  const [isFiltering, setIsFiltering] = useState(false);

  const filterTabs = [
    { label: "All Best Deals", value: "All" },
    { label: "👔 Men", value: "Men" },
    { label: "👗 Women", value: "Women" },
    { label: "🧒 Kids", value: "Kids" },
    { label: "📱 Mobiles", value: "Mobiles" },
    { label: "💻 Electronics", value: "Electronics" },
    { label: "📺 Appliances", value: "Appliances" },
    { label: "🛋️ Furniture", value: "Furniture" },
  ];

  const handleTabChange = (val) => {
    if (val === activeCategory) return;
    setIsFiltering(true);
    setActiveCategory(val);
    setTimeout(() => setIsFiltering(false), 220);
  };

  useEffect(() => {
    if (Array.isArray(products) && products.length > 0) {
      let items = products.filter(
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
        const catFallback = products.filter(
          (item) =>
            String(item.category || "").toLowerCase() ===
            activeCategory.toLowerCase()
        );
        setBestSeller(catFallback.slice(0, 10));
      }
    } else {
      setBestSeller([]);
    }
  }, [products, activeCategory]);

  if (!productsLoading && (!bestSeller || bestSeller.length === 0)) return null;

  return (
    <section className="my-6 sm:my-10 lg:my-12 bg-gradient-to-b from-blue-50/50 via-white to-white p-3.5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs w-full">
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
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => handleTabChange(tab.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 shrink-0 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                activeCategory === tab.value
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 hover:border-blue-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Skeleton Loading State or Products Grid */}
      {productsLoading || isFiltering ? (
        <ProductSkeleton count={5} />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 mt-4 sm:mt-6">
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
