import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext, formatProductImage } from "../context/ShopContext";

const ProductItem = ({
  id,
  image,
  name,
  price,
  originalPrice,
  discount,
  rating,
  ratingCount,
  category,
  subCategory,
  bestseller,
  flipkartAssured = true,
  foreverAssured = true,
  inStock = true,
}) => {
  const { currency, backendUrl } = useContext(ShopContext);
  const [isLiked, setIsLiked] = useState(false);

  // =========================================
  // PREPARE PRODUCT IMAGES
  // =========================================
  const rawImageList = Array.isArray(image)
    ? image.filter((item) => item && (typeof item === "string" ? item.trim() !== "" : true))
    : image
    ? [image]
    : [];

  const imageList = rawImageList.map((img) => formatProductImage(img, backendUrl));
  const primaryImage = imageList[0] || "";
  const secondaryImage = imageList.length > 1 ? imageList[1] : primaryImage;

  // Safe Name
  const productName = typeof name === "string" && name.trim() !== "" ? name : "Product";

  // Safe Price & Pricing Calculations
  const numericPrice = Number(price) || 0;
  const numericOriginalPrice =
    Number(originalPrice) ||
    Math.round(numericPrice * 1.32);

  const calculatedDiscount =
    discount ||
    Math.max(
      10,
      Math.round(((numericOriginalPrice - numericPrice) / numericOriginalPrice) * 100)
    );

  const formattedPrice = numericPrice.toLocaleString("en-IN");
  const formattedOriginalPrice = numericOriginalPrice.toLocaleString("en-IN");

  // Dynamic Rating Fallback
  const productRating =
    rating ||
    (4.1 + (((id ? id.charCodeAt(id.length - 1) : 5) % 8) / 10)).toFixed(1);

  const productRatingCount =
    ratingCount ||
    (1200 + ((id ? id.charCodeAt(0) * 17 : 450) % 9000)).toLocaleString("en-IN");

  // Wishlist handler
  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked((prev) => !prev);
  };

  const handleProductClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Link
      to={`/product/${id}`}
      onClick={handleProductClick}
      className={`group relative flex flex-col justify-between h-full bg-white rounded-xl sm:rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden select-none ${
        !inStock
          ? "border-slate-200/90 bg-slate-50/50 shadow-xs"
          : "border-sky-100 hover:border-sky-400 hover:shadow-xl hover:shadow-sky-500/10 shadow-xs"
      }`}
    >
      {/* Top subtle highlight glow */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-blue-500 to-sky-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-2 sm:p-3 md:p-4">
        {/* =========================================
            IMAGE BOX
        ========================================= */}
        <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl bg-gradient-to-b from-sky-50/60 to-white flex items-center justify-center p-1 sm:p-2 mb-1.5 sm:mb-3 border border-sky-50">
          {/* Wishlist Button */}
          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label="Wishlist"
            className="absolute top-1 right-1 sm:top-2 sm:right-2 z-20 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-white/95 backdrop-blur-md shadow-xs border border-sky-100 text-slate-400 hover:text-rose-500 hover:border-rose-200 hover:bg-white transition-all active:scale-90 cursor-pointer"
          >
            <svg
              className={`w-3 h-3 sm:w-4 sm:h-4 transition-colors ${
                isLiked ? "fill-rose-500 text-rose-500" : "fill-none stroke-current"
              }`}
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>

          {/* OUT OF STOCK — Frosted Blur Overlay */}
          {!inStock && (
            <div className="absolute inset-0 z-10 bg-white/85 backdrop-blur-[2px] flex flex-col items-center justify-center gap-1 rounded-xl p-1 text-center">
              <span className="bg-rose-500 text-white text-[8px] sm:text-[11px] font-black uppercase px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-sm tracking-wider">
                Out of Stock
              </span>
              <span className="text-[8px] sm:text-[10px] text-slate-500 font-medium">Unavailable</span>
            </div>
          )}

          {/* In-Stock Badges */}
          {inStock && (
            <div className="absolute top-1 left-1 sm:top-2 sm:left-2 z-10 flex flex-col gap-0.5 sm:gap-1 items-start max-w-[70%]">
              {Boolean(bestseller) && (
                <span className="bg-gradient-to-r from-sky-600 to-blue-600 text-white text-[7.5px] sm:text-[9px] font-extrabold uppercase px-1 sm:px-2 py-0.5 rounded-full shadow-xs tracking-wider flex items-center gap-0.5">
                  <span className="text-amber-300 text-[8px]">★</span>
                  <span className="hidden sm:inline">Bestseller</span>
                </span>
              )}
              {calculatedDiscount > 15 && (
                <span className="bg-emerald-600 text-white text-[7.5px] sm:text-[9px] font-black uppercase px-1 sm:px-2 py-0.5 rounded-full shadow-xs">
                  {calculatedDiscount}% OFF
                </span>
              )}
            </div>
          )}

          {/* Product Primary Image */}
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={productName}
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/400x400?text=Forever+Product";
              }}
              className={`h-full w-full object-contain mix-blend-multiply transition-all duration-500 ${
                !inStock
                  ? "grayscale-[50%] opacity-50"
                  : imageList.length > 1
                  ? "group-hover:scale-105 group-hover:opacity-0"
                  : "group-hover:scale-105"
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-sky-400 font-medium">
              No Image
            </div>
          )}

          {/* Secondary Hover Image */}
          {imageList.length > 1 && inStock && (
            <img
              src={secondaryImage}
              alt={productName}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain mix-blend-multiply opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
            />
          )}
        </div>

        {/* =========================================
            PRODUCT DETAILS
        ========================================= */}
        <div className="space-y-0.5 sm:space-y-1">
          {/* Category Tag & Assured Badge */}
          <div className="flex items-center justify-between text-[8.5px] sm:text-[10px] md:text-[11px] font-semibold gap-1">
            <span className="text-sky-600 uppercase tracking-wider truncate max-w-[60%]">
              {subCategory || category || "Collection"}
            </span>
            {inStock && (foreverAssured || flipkartAssured) && (
              <span className="inline-flex items-center gap-0.5 text-[7.5px] sm:text-[9px] font-bold text-sky-800 bg-sky-50 px-1 sm:px-2 py-0.5 rounded-full border border-sky-200 shrink-0">
                <span className="text-amber-500 font-black text-[7.5px] sm:text-[8px]">★</span>
                <span className="font-extrabold text-blue-900 hidden sm:inline">Forever</span>
                <span className="bg-amber-400 text-slate-900 text-[6.5px] sm:text-[8px] px-0.5 sm:px-1 rounded font-black">ASSURED</span>
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3
            className={`text-[10.5px] sm:text-xs md:text-sm font-semibold line-clamp-2 leading-tight sm:leading-snug transition-colors min-h-[28px] sm:min-h-[32px] ${
              inStock ? "text-slate-800 group-hover:text-sky-600" : "text-slate-400"
            }`}
            title={productName}
          >
            {productName}
          </h3>

          {/* Rating Pill */}
          <div className="flex items-center gap-1 sm:gap-1.5 pt-0.5">
            <span
              className={`inline-flex items-center gap-0.5 text-white text-[8px] sm:text-[10px] md:text-xs font-bold px-1 sm:px-1.5 py-0.2 sm:py-0.5 rounded shadow-2xs ${
                inStock ? "bg-emerald-600" : "bg-slate-400"
              }`}
            >
              <span>{productRating}</span>
              <span className="text-[7.5px] sm:text-[9px]">★</span>
            </span>
            <span className="text-[9px] sm:text-[11px] text-slate-400 font-medium truncate">
              ({productRatingCount})
            </span>
          </div>

          {/* Pricing Row */}
          <div className={`flex items-baseline flex-wrap gap-1 sm:gap-1.5 pt-0.5 ${!inStock ? "opacity-60" : ""}`}>
            <span
              className={`text-[11px] sm:text-sm md:text-base font-extrabold ${
                inStock ? "text-slate-900" : "text-slate-500 line-through decoration-rose-400"
              }`}
            >
              {currency}
              {formattedPrice}
            </span>
            {numericOriginalPrice > numericPrice && inStock && (
              <span className="text-[9px] sm:text-[11px] text-slate-400 line-through">
                {currency}
                {formattedOriginalPrice}
              </span>
            )}
            {inStock && (
              <span className="text-[9px] sm:text-[11px] font-bold text-emerald-600">
                {calculatedDiscount}% off
              </span>
            )}
          </div>
        </div>
      </div>

      {/* =========================================
          DELIVERY & ACTION FOOTER
      ========================================= */}
      <div className="px-2 sm:px-3.5 py-1.5 sm:py-2 bg-sky-50/40 border-t border-sky-100/80 flex items-center justify-between text-[8.5px] sm:text-[10px] md:text-[11px]">
        {inStock ? (
          <span className="text-emerald-700 font-semibold flex items-center gap-1">
            <svg className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
              <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7h-2V5h2a1 1 0 011 1v1z" />
            </svg>
            <span className="hidden sm:inline">Free Delivery</span>
            <span className="sm:hidden">Free</span>
          </span>
        ) : (
          <span className="text-rose-500 font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
            Out of Stock
          </span>
        )}
        <span
          className={`font-bold transition-all duration-200 flex items-center gap-0.5 ${
            inStock
              ? "text-sky-600 group-hover:translate-x-0.5"
              : "text-slate-400"
          }`}
        >
          <span>{inStock ? "View Deal" : "Details"}</span>
          <span className="text-[10px] sm:text-xs">→</span>
        </span>
      </div>
    </Link>
  );
};

export default ProductItem;
