import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext, formatProductImage, normalizeProductSizes } from "../context/ShopContext";
import Product3DModal from "./3d/Product3DModal";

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
  sizes,
  bestseller,
  flipkartAssured = true,
  foreverAssured = true,
  inStock = true,
  model3D = "",
  has3DModel = false,
}) => {
  const { currency, backendUrl, addToCart, products } = useContext(ShopContext);
  const [isLiked, setIsLiked] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [show3DModal, setShow3DModal] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const imgContainerRef = useRef(null);
  const canView3D = Boolean(has3DModel && model3D);

  const handleCardMouseMove = (e) => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: -py * 4, ry: px * 4 });
  };

  const sizeList = useMemo(() => {
    const direct = normalizeProductSizes(sizes);
    if (direct.length > 0) return direct;
    const matched = (products || []).find(
      (p) => String(p._id || p.id) === String(id)
    );
    return normalizeProductSizes(matched?.sizes);
  }, [sizes, products, id]);

  const [selectedSize, setSelectedSize] = useState(() => sizeList[0] || "");

  useEffect(() => {
    if (sizeList.length === 0) {
      setSelectedSize("");
    } else if (!sizeList.includes(selectedSize)) {
      setSelectedSize(sizeList[0]);
    }
  }, [sizeList, selectedSize]);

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
    setIsLiked((prev) => {
      const next = !prev;
      return next;
    });
  };

  // Add to Cart handler
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inStock || addingToCart) return;

    const chosenSize = selectedSize || sizeList[0] || "";
    setAddingToCart(true);
    addToCart(id, chosenSize, 1);
    setTimeout(() => {
      setAddingToCart(false);
    }, 650);
  };

  const handleProductClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
    <Link
      to={`/product/${id}`}
      onClick={handleProductClick}
      onMouseMove={handleCardMouseMove}
      onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
      style={{
        transform:
          cardTilt.rx !== 0 || cardTilt.ry !== 0
            ? `perspective(900px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`
            : undefined,
      }}
      className={`group relative flex flex-col justify-between h-full bg-white rounded-2xl border transition-all duration-300 ease-out cursor-pointer overflow-hidden select-none ${
        !inStock
          ? "border-slate-200 bg-slate-50/60 shadow-xs"
          : "border-slate-200/80 hover:border-blue-400 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/10 shadow-xs"
      }`}
    >
      {/* Top highlight bar on hover */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30" />

      <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col">
        {/* =========================================
            CONSISTENT IMAGE BOX (UNIFORM ASPECT 4:5)
        ========================================= */}
        <div
          ref={imgContainerRef}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-gradient-to-b from-slate-50 to-white flex items-center justify-center p-2.5 sm:p-3 mb-3 border border-slate-100"
        >
          {primaryImage && !imageLoaded && (
            <div className="absolute inset-0 skeleton-shimmer rounded-xl" aria-hidden="true" />
          )}
          {/* Wishlist Button */}
          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label="Wishlist"
            className="absolute top-2 right-2 z-20 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-slate-200/80 text-slate-400 hover:text-rose-500 hover:border-rose-300 hover:scale-110 transition-all duration-200 active:scale-90 cursor-pointer"
          >
            <svg
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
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
            <div className="absolute inset-0 z-10 bg-white/85 backdrop-blur-[2px] flex flex-col items-center justify-center gap-1 rounded-xl p-2 text-center">
              <span className="bg-rose-500 text-white text-[9px] sm:text-[11px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm tracking-wider">
                Out of Stock
              </span>
              <span className="text-[9px] sm:text-[10px] text-slate-500 font-medium">Unavailable</span>
            </div>
          )}

          {/* In-Stock Badges */}
          {inStock && (
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1 items-start max-w-[70%]">
              {Boolean(bestseller) && (
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[8px] sm:text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-xs tracking-wider flex items-center gap-0.5">
                  <span className="text-amber-300">★</span>
                  <span className="hidden sm:inline">Bestseller</span>
                </span>
              )}
              {calculatedDiscount > 15 && (
                <span className="bg-emerald-600 text-white text-[8px] sm:text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs">
                  {calculatedDiscount}% OFF
                </span>
              )}
              {canView3D && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShow3DModal(true);
                  }}
                  className="bg-[#2874f0] hover:bg-blue-700 text-white text-[8px] sm:text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs cursor-pointer"
                  aria-label={`View ${productName} in 3D`}
                >
                  3D View
                </button>
              )}
            </div>
          )}

          {/* Product Primary Image (Consistent Sizing + Hover Zoom) */}
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={productName}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/400x500?text=Forever+Product";
                setImageLoaded(true);
              }}
              className={`h-full w-full object-contain mix-blend-multiply transition-all duration-500 ease-out ${
                imageLoaded ? "opacity-100" : "opacity-0"
              } ${
                !inStock
                  ? "grayscale-[50%] opacity-50"
                  : imageList.length > 1
                  ? "group-hover:scale-110 group-hover:opacity-0"
                  : "group-hover:scale-110"
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-slate-400 font-medium">
              No Image
            </div>
          )}

          {/* Secondary Hover Image */}
          {imageList.length > 1 && inStock && (
            <img
              src={secondaryImage}
              alt={productName}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain p-2.5 sm:p-3 mix-blend-multiply opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-110"
            />
          )}
        </div>

        {/* =========================================
            PRODUCT DETAILS
        ========================================= */}
        <div className="space-y-1.5 flex-1 flex flex-col justify-between">
          <div>
            {/* Category Tag & Assured Badge */}
            <div className="flex items-center justify-between text-[9px] sm:text-[10.5px] font-semibold gap-1 mb-1">
              <span className="text-blue-600 uppercase tracking-wider truncate max-w-[60%]">
                {subCategory || category || "Collection"}
              </span>
              {inStock && (foreverAssured || flipkartAssured) && (
                <span className="inline-flex items-center gap-0.5 text-[8px] sm:text-[9px] font-bold text-slate-800 bg-blue-50 px-1.5 py-0.5 rounded-full border border-blue-200/80 shrink-0">
                  <span className="text-amber-500 font-black">★</span>
                  <span className="font-extrabold text-blue-900 hidden sm:inline">Forever</span>
                  <span className="bg-amber-400 text-slate-900 text-[7px] sm:text-[8px] px-1 rounded font-black">
                    ASSURED
                  </span>
                </span>
              )}
            </div>

            {/* Product Title */}
            <h3
              className={`text-xs sm:text-sm font-bold line-clamp-2 leading-snug transition-colors min-h-[2.25rem] sm:min-h-[2.5rem] ${
                inStock ? "text-slate-800 group-hover:text-blue-600" : "text-slate-400"
              }`}
              title={productName}
            >
              {productName}
            </h3>
          </div>

          <div className="space-y-1 pt-0.5">
            {/* Rating Pill */}
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-0.5 text-white text-[9px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded-md shadow-2xs ${
                  inStock ? "bg-emerald-600" : "bg-slate-400"
                }`}
              >
                <span>{productRating}</span>
                <span className="text-[8px] sm:text-[9px]">★</span>
              </span>
              <span className="text-[10px] sm:text-xs text-slate-400 font-medium truncate">
                ({productRatingCount})
              </span>
            </div>

            {/* Pricing Row */}
            <div
              className={`flex items-baseline flex-wrap gap-1.5 ${
                !inStock ? "opacity-60" : ""
              }`}
            >
              <span
                className={`text-sm sm:text-base font-extrabold ${
                  inStock
                    ? "text-slate-900"
                    : "text-slate-500 line-through decoration-rose-400"
                }`}
              >
                {currency}
                {formattedPrice}
              </span>
              {numericOriginalPrice > numericPrice && inStock && (
                <span className="text-[10px] sm:text-xs text-slate-400 line-through">
                  {currency}
                  {formattedOriginalPrice}
                </span>
              )}
              {inStock && (
                <span className="text-[10px] sm:text-xs font-bold text-emerald-600">
                  {calculatedDiscount}% off
                </span>
              )}
            </div>

            {/* Select Size Pills */}
            {sizeList.length > 0 && inStock && (
              <div className="flex items-center gap-1 flex-wrap pt-1">
                {sizeList.slice(0, 4).map((sz) => {
                  const isActive = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSelectedSize(sz);
                      }}
                      className={`px-1.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-bold border transition cursor-pointer ${
                        isActive
                          ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-600"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
                {sizeList.length > 4 && (
                  <span className="text-[9px] text-slate-400 font-semibold">
                    +{sizeList.length - 4}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =========================================
          DELIVERY & ACTION FOOTER (WITH ADD TO CART)
      ========================================= */}
      <div className="px-2.5 sm:px-3 py-2 bg-slate-50/90 group-hover:bg-blue-50/60 border-t border-slate-100 group-hover:border-blue-100 flex items-center justify-between gap-1.5 transition-colors duration-300">
        {inStock ? (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={addingToCart}
            aria-label="Add to cart"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] sm:text-xs py-1.5 px-2 rounded-lg shadow-xs hover:shadow-md transition-all duration-200 active:scale-95 flex items-center justify-center gap-1 cursor-pointer"
          >
            <svg
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>{addingToCart ? "Added!" : "Add to Cart"}</span>
          </button>
        ) : (
          <span className="flex-1 text-rose-500 font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            Out of Stock
          </span>
        )}

        <span
          className={`font-bold px-2 py-1.5 rounded-lg text-[10px] sm:text-xs transition-all duration-200 flex items-center gap-0.5 ${
            inStock
              ? "text-slate-600 hover:text-blue-600 hover:bg-white border border-transparent hover:border-blue-200"
              : "text-slate-400"
          }`}
          title="View Details"
        >
          <span>Details</span>
          <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
        </span>
      </div>
    </Link>
    {canView3D && (
      <Product3DModal
        isOpen={show3DModal}
        onClose={() => setShow3DModal(false)}
        modelPath={model3D}
        fallbackImage={primaryImage}
        productName={productName}
        price={numericPrice}
        currency={currency}
      />
    )}
    </>
  );
};

export default ProductItem;
