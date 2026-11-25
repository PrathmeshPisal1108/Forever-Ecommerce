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
    { label: "All Deals", value: "All" },
    { label: "👔 Men", value: "Men" },
    { label: "👗 Women", value: "Women" },
    { label: "🧒 Kids", value: "Kids" },
    { label: "📱 Mobiles", value: "Mobiles" },
    { label: "💻 Electronics", value: "Electronics" },
    { label: "📺 Appliances", value: "Appliances" },
    { label: "⚽ Sports", value: "Sports" },
    { label: "🧸 Toys", value: "Toys" },
    { label: "🛋️ Furniture", value: "Furniture" },
    { label: "💄 Beauty", value: "Beauty" },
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
              className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shrink-0 hover:-translate-y-0.5 active:scale-95 ${
                selectedType === type.value
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 hover:border-blue-300"
              }`}
            >
              {type.label}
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
