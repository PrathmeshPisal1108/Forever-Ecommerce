import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import ProductSkeleton from "./ProductSkeleton";
import { Link } from "react-router-dom";

const LatestCollection = () => {
  const { products, productsLoading } = useContext(ShopContext);
  const [selectedType, setSelectedType] = useState("All");
  const [latestProducts, setLatestProducts] = useState([]);
  const [isFiltering, setIsFiltering] = useState(false);

  const productTypes = [
    {
      label: "All Deals",
      value: "All",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
    },
    {
      label: "Men",
      value: "Men",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      label: "Women",
      value: "Women",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
    },
    {
      label: "Kids",
      value: "Kids",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: "Mobiles",
      value: "Mobiles",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: "Electronics",
      value: "Electronics",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: "Appliances",
      value: "Appliances",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 4h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2zM9 20h6M12 18v2" />
        </svg>
      ),
    },
    {
      label: "Sports",
      value: "Sports",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18" />
        </svg>
      ),
    },
    {
      label: "Toys",
      value: "Toys",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      label: "Furniture",
      value: "Furniture",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 11V7a2 2 0 012-2h12a2 2 0 012 2v4M3 11h18v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5zM6 18v2M18 18v2" />
        </svg>
      ),
    },
    {
      label: "Beauty",
      value: "Beauty",
      icon: (
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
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
      let filtered = [...products];

      if (selectedType !== "All") {
        if (selectedType === "Fashion") {
          filtered = products.filter((item) =>
            ["fashion", "men", "women", "kids"].includes(
              String(item.category || "").toLowerCase()
            )
          );
        } else {
          filtered = products.filter(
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
  }, [products, selectedType]);

  return (
    <section className="my-6 sm:my-10 lg:my-12 w-full">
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
          {productTypes.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => handleCategoryChange(type.value)}
              className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shrink-0 hover:-translate-y-0.5 active:scale-95 ${
                selectedType === type.value
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 hover:border-blue-300"
              }`}
            >
              {type.icon}
              <span>{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Skeleton Loading State or Products Grid */}
      {productsLoading || isFiltering ? (
        <ProductSkeleton count={5} />
      ) : latestProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 mt-4 sm:mt-6">
          {latestProducts.map((item, index) => (
            <ProductItem
              key={item._id || index}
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
              flipkartAssured={item.flipkartAssured ?? true}
            />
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
