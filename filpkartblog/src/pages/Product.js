import React, { useContext, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ShopContext, formatProductImage } from "../context/ShopContext";
import { products as initialProducts } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";
import { toast } from "react-toastify";

const DEFAULT_REVIEWS = [
  {
    id: "rev-1",
    name: "Aarav Sharma",
    rating: 5,
    date: "2 days ago",
    comment: "The fit and fabric quality exceeded my expectations! Delivered right on time and in perfect packaging.",
    verified: true,
    helpful: 24,
  },
  {
    id: "rev-2",
    name: "Sneha Patel",
    rating: 4,
    date: "1 week ago",
    comment: "Really great value for money. The color is identical to the pictures on the site. Would definitely recommend!",
    verified: true,
    helpful: 14,
  },
  {
    id: "rev-3",
    name: "Rahul Verma",
    rating: 5,
    date: "2 weeks ago",
    comment: "Super premium finish and great durability. Extremely satisfied with this purchase.",
    verified: true,
    helpful: 9,
  },
];

const Product = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const {
    products,
    currency,
    addToCart,
    backendUrl,
    stockOverrides: contextStockOverrides,
  } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [size, setSize] = useState("");
  const [sizeError, setSizeError] = useState(false);
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("description");
  const [quantity, setQuantity] = useState(1);

  // =========================================
  // ADMIN STOCK OVERRIDES LIVE SYNC
  // =========================================
  const [stockOverrides, setStockOverrides] = useState(() => {
    try {
      const stored = localStorage.getItem("forever_admin_stock_overrides");
      const local = stored ? JSON.parse(stored) : {};
      return { ...local, ...(contextStockOverrides || {}) };
    } catch {
      return contextStockOverrides || {};
    }
  });

  useEffect(() => {
    if (contextStockOverrides && Object.keys(contextStockOverrides).length > 0) {
      setStockOverrides((prev) => ({ ...prev, ...contextStockOverrides }));
    }
  }, [contextStockOverrides]);

  useEffect(() => {
    const handleStockUpdate = () => {
      try {
        const stored = localStorage.getItem("forever_admin_stock_overrides");
        const fresh = stored ? JSON.parse(stored) : {};
        setStockOverrides((prev) => ({ ...prev, ...fresh }));
      } catch {}
    };

    window.addEventListener("storage", handleStockUpdate);
    window.addEventListener("stockChange", handleStockUpdate);
    window.addEventListener("focus", handleStockUpdate);

    return () => {
      window.removeEventListener("storage", handleStockUpdate);
      window.removeEventListener("stockChange", handleStockUpdate);
      window.removeEventListener("focus", handleStockUpdate);
    };
  }, []);

  // =========================================
  // USER RATINGS & REVIEWS STATE
  // =========================================
  const [reviewsList, setReviewsList] = useState(() => {
    try {
      const saved = localStorage.getItem(`forever_reviews_${productId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return DEFAULT_REVIEWS;
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`forever_reviews_${productId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviewsList(parsed);
          return;
        }
      }
    } catch {}
    setReviewsList(DEFAULT_REVIEWS);
  }, [productId]);

  const [userRating, setUserRating] = useState(5);
  const [userHoverRating, setUserHoverRating] = useState(0);
  const [userName, setUserName] = useState(() => {
    try {
      const user = localStorage.getItem("user");
      if (user) {
        const parsed = JSON.parse(user);
        return parsed?.name || "";
      }
    } catch {}
    return "";
  });
  const [userComment, setUserComment] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!userName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!userComment.trim()) {
      toast.error("Please write a short review");
      return;
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      name: userName.trim(),
      rating: userRating,
      date: "Just now",
      comment: userComment.trim(),
      verified: true,
      helpful: 0,
    };

    const updated = [newReview, ...reviewsList];
    setReviewsList(updated);
    try {
      localStorage.setItem(`forever_reviews_${productId}`, JSON.stringify(updated));
    } catch {}

    setUserComment("");
    setShowReviewForm(false);
    toast.success("Thank you! Your rating and review have been submitted.");
  };

  // Helper: compute effective in-stock status
  const effectiveInStock = (() => {
    if (!productData) return true;
    const pid = String(productId || "");
    const did = String(productData._id || productData.id || "");
    const overrideId = pid in stockOverrides ? pid : did in stockOverrides ? did : null;
    if (overrideId !== null) {
      return Boolean(stockOverrides[overrideId]);
    }
    return productData.inStock !== false;
  })();

  // Dynamic Rating Fallback (Flipkart rating badge)
  const baseRating = productData
    ? Number(productData.rating) ||
      parseFloat((4.1 + (((productId ? productId.charCodeAt(productId.length - 1) : 5) % 8) / 10)).toFixed(1))
    : 4.2;

  const baseRatingCount = productData
    ? Number(productData.ratingCount) ||
      (1200 + ((productId ? productId.charCodeAt(0) * 17 : 450) % 9000))
    : 1420;

  // =========================================
  // HELPER: EXTRACT IMAGES LIST
  // =========================================
  const extractImages = (product) => {
    if (!product || !product.image) return [];
    if (Array.isArray(product.image)) {
      return product.image.filter(Boolean);
    }
    if (typeof product.image === "string" && product.image.trim()) {
      return [product.image];
    }
    return [];
  };

  // =========================================
  // HELPER: EXTRACT SIZES LIST
  // =========================================
  const extractSizes = (sizes) => {
    if (!sizes) return [];
    if (Array.isArray(sizes)) return sizes.filter(Boolean).map(String);
    if (typeof sizes === "string") {
      const trimmed = sizes.trim();
      if (!trimmed) return [];
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.filter(Boolean).map(String);
        if (typeof parsed === "string" || typeof parsed === "number") return [String(parsed)];
      } catch {
        return trimmed
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }
    return [];
  };

  // Scroll to top when product ID changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [productId]);

  // =========================================
  // FIND PRODUCT DATA
  // =========================================
  useEffect(() => {
    setLoading(true);
    setSizeError(false);

    const productPool =
      Array.isArray(products) && products.length > 0
        ? products
        : initialProducts || [];

    let product = productPool.find(
      (item) => String(item?._id || item?.id) === String(productId)
    );

    if (!product && initialProducts) {
      product = initialProducts.find(
        (item) => String(item?._id || item?.id) === String(productId)
      );
    }

    if (product) {
      setProductData(product);
      setQuantity(1);

      const parsedSizes = extractSizes(product.sizes);
      if (parsedSizes.length === 1) {
        setSize(parsedSizes[0]);
      } else {
        setSize("");
      }

      const images = extractImages(product);
      if (images.length > 0) {
        setImage(images[0]);
      } else {
        setImage("");
      }
    } else {
      setProductData(null);
      setImage("");
      setSize("");
    }

    setLoading(false);
  }, [products, productId]);

  const productSizes = productData ? extractSizes(productData.sizes) : [];
  const productImages = productData ? extractImages(productData) : [];

  const handleSelectSize = (selectedSize) => {
    setSize(selectedSize);
    setSizeError(false);
  };

  const handleQuantityChange = (val) => {
    const parsed = parseInt(val, 10);
    if (isNaN(parsed) || parsed < 1) {
      setQuantity(1);
    } else if (parsed > 99) {
      setQuantity(99);
    } else {
      setQuantity(parsed);
    }
  };

  const handleIncrement = () => {
    setQuantity((q) => Math.min(99, q + 1));
  };

  const handleDecrement = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  // =========================================
  // ADD TO CART & BUY NOW
  // =========================================
  const handleAddToCart = () => {
    if (!productData?._id && !productData?.id) {
      toast.error("Product information unavailable");
      return false;
    }

    const targetId = productData._id || productData.id;

    let chosenSize = size;
    if (productSizes.length > 0) {
      if (!chosenSize) {
        setSizeError(true);
        toast.error("Please select a size to continue");
        return false;
      }
    } else {
      chosenSize = "One Size";
    }

    if (!effectiveInStock) {
      toast.error("This product is currently out of stock");
      return false;
    }

    const success = addToCart(targetId, chosenSize, quantity);
    if (success) {
      setSizeError(false);
    }
    return success;
  };

  const handleBuyNow = () => {
    const added = handleAddToCart();
    if (added) {
      navigate("/cart");
    }
  };

  // Pricing calculations
  const numericPrice = Number(productData?.price || 0);
  const numericOriginalPrice =
    Number(productData?.originalPrice) || Math.round(numericPrice * 1.35);
  const discountPercent =
    productData?.discount ||
    Math.max(
      10,
      Math.round(((numericOriginalPrice - numericPrice) / numericOriginalPrice) * 100)
    );
  const savedAmount = Math.max(0, numericOriginalPrice - numericPrice);

  // =========================================
  // LOADING STATE
  // =========================================
  if (loading) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-sky-100 border-t-sky-600"></div>
        <p className="text-sm font-semibold text-slate-500">Loading product details...</p>
      </div>
    );
  }

  // =========================================
  // PRODUCT NOT FOUND
  // =========================================
  if (!productData) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center px-5 text-center bg-white rounded-3xl border border-sky-100 shadow-sm p-8 my-6">
        <div className="mb-4 text-6xl">🛍️</div>
        <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          The product you are looking for does not exist or may have been removed from our catalog.
        </p>
        <Link
          to="/collection"
          className="mt-6 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 px-6 py-2.5 text-sm font-bold text-white transition shadow-md shadow-sky-500/20"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in pb-10">
      {/* =========================================
          BREADCRUMBS
      ========================================= */}
      <nav className="flex items-center flex-wrap gap-2 text-xs sm:text-sm font-medium text-slate-500 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-sky-100 shadow-xs">
        <Link to="/" className="text-sky-600 hover:text-sky-800 transition-colors flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Home
        </Link>
        <span className="text-sky-300">/</span>
        <Link to="/collection" className="text-sky-600 hover:text-sky-800 transition-colors">
          Collection
        </Link>
        {productData.category && (
          <>
            <span className="text-sky-300">/</span>
            <span className="text-slate-600 capitalize">{productData.category}</span>
          </>
        )}
        <span className="text-sky-300">/</span>
        <span className="truncate font-semibold text-slate-900 max-w-[200px] sm:max-w-xs">
          {productData.name || "Product"}
        </span>
      </nav>

      {/* =========================================
          MAIN PRODUCT CARD CONTAINER
      ========================================= */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-sky-100 shadow-sm p-3.5 sm:p-6 lg:p-10">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:gap-12">
          {/* =========================================
              LEFT COLUMN: PRODUCT IMAGE GALLERY
          ========================================= */}
          <div className="flex flex-1 flex-col-reverse gap-2.5 sm:gap-3 sm:flex-row lg:max-w-[48%]">
            {/* THUMBNAILS */}
            <div className="flex w-full gap-2 sm:gap-2.5 overflow-x-auto pb-1.5 sm:w-[22%] sm:flex-col sm:overflow-y-auto sm:pb-0 scrollbar-none touch-pan-x" style={{ WebkitOverflowScrolling: "touch" }}>
              {productImages.length > 0 ? (
                productImages.map((item, index) => {
                  const formattedSrc = formatProductImage(item, backendUrl);
                  const isSelected = image === item;
                  return (
                    <button
                      type="button"
                      key={`thumb-${index}`}
                      onClick={() => setImage(item)}
                      className={`relative aspect-square w-16 sm:w-full flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all p-1.5 bg-gradient-to-b from-sky-50/40 to-white ${
                        isSelected
                          ? "border-sky-500 ring-2 ring-sky-200 shadow-sm scale-[1.02]"
                          : "border-sky-100 hover:border-sky-300"
                      }`}
                    >
                      <img
                        src={formattedSrc}
                        alt={`${productData.name} thumbnail ${index + 1}`}
                        className="h-full w-full object-contain mix-blend-multiply"
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://placehold.co/400x400?text=Forever";
                        }}
                      />
                    </button>
                  );
                })
              ) : (
                <div className="flex h-20 w-full items-center justify-center rounded-xl bg-sky-50 text-xs text-sky-400">
                  No preview
                </div>
              )}
            </div>

            {/* MAIN IMAGE SHOWCASE */}
            <div className="relative aspect-square w-full flex-1 overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50/50 via-white to-white sm:w-[78%] flex items-center justify-center p-4 sm:p-6 shadow-xs group">
              {/* Badges on Image */}
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
                {Boolean(productData.bestseller) && (
                  <span className="rounded-full bg-gradient-to-r from-sky-600 to-blue-600 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm flex items-center gap-1">
                    <span className="text-amber-300 text-xs">★</span> Bestseller
                  </span>
                )}
                {productData.foreverAssured !== false && productData.flipkartAssured !== false && (
                  <span className="rounded-full bg-white/95 backdrop-blur-md border border-sky-200 px-2.5 py-0.5 text-[10px] font-black shadow-xs flex items-center gap-1">
                    <span className="text-amber-500 font-black text-[10px]">★</span>
                    <span className="font-extrabold text-blue-900 tracking-tight">Forever</span>
                    <span className="bg-amber-400 text-slate-900 text-[8px] px-1 rounded font-black">ASSURED</span>
                  </span>
                )}
              </div>

              {image ? (
                <img
                  src={formatProductImage(image, backendUrl)}
                  alt={productData.name || "Product"}
                  className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/600x600?text=Forever";
                  }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm font-medium text-sky-400">
                  No image available
                </div>
              )}
            </div>
          </div>

          {/* =========================================
              RIGHT COLUMN: PRODUCT DETAILS & PURCHASE
          ========================================= */}
          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Category & Stock Status Pill */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {productData.subCategory || productData.category || "Original Collection"}
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${
                    effectiveInStock
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-rose-50 text-rose-700 border-rose-200"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      effectiveInStock ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
                    }`}
                  />
                  {effectiveInStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {productData.name || "Product Name"}
              </h1>

              {/* Forever Assured & Ratings Row */}
              <div className="flex items-center flex-wrap gap-2.5 pt-1">
                <div className="flex items-center gap-1 bg-emerald-600 text-white text-xs font-black px-2.5 py-0.5 rounded-md shadow-xs">
                  <span>{baseRating}</span>
                  <span className="text-[11px]">★</span>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {baseRatingCount.toLocaleString("en-IN")} Ratings &amp; {reviewsList.length + 120} Reviews
                </span>
                {productData.foreverAssured !== false && productData.flipkartAssured !== false && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200 shadow-2xs">
                    <span className="text-amber-500 font-black text-[10px]">★</span>
                    <span className="font-extrabold text-blue-900 tracking-tight">Forever</span>
                    <span className="bg-amber-400 text-slate-900 text-[8px] px-1 rounded font-black">ASSURED</span>
                  </span>
                )}
              </div>

              {/* Pricing Section */}
              <div className="pt-2">
                <div className="flex items-baseline flex-wrap gap-3">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900">
                    {currency}
                    {numericPrice.toLocaleString("en-IN")}
                  </span>
                  {numericOriginalPrice > numericPrice && (
                    <span className="text-base sm:text-lg text-slate-400 line-through">
                      {currency}
                      {numericOriginalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <span className="text-xs sm:text-sm font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>

                {savedAmount > 0 && (
                  <p className="text-xs font-semibold text-emerald-700 mt-1">
                    🎉 You save {currency}{savedAmount.toLocaleString("en-IN")} on this order!
                  </p>
                )}
              </div>

              {/* Out of Stock Warning */}
              {!effectiveInStock && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-semibold">
                    Currently unavailable. This item cannot be ordered at this time.
                  </span>
                </div>
              )}

              {/* Special Offers (Flipkart Light Blue Theme) */}
              <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-3.5 space-y-2 text-xs">
                <span className="font-bold text-sky-900 block uppercase tracking-wider text-[11px]">
                  Available Offers
                </span>
                <div className="flex items-start gap-2 text-slate-700">
                  <span className="text-sky-600 font-bold">🏷️</span>
                  <span>
                    <strong className="text-slate-900">Bank Offer:</strong> 5% Unlimited Cashback on Flipkart Axis Bank Card.
                  </span>
                </div>
                <div className="flex items-start gap-2 text-slate-700">
                  <span className="text-sky-600 font-bold">🏷️</span>
                  <span>
                    <strong className="text-slate-900">Special Price:</strong> Get extra 10% off (included in price).
                  </span>
                </div>
              </div>

              {/* =========================================
                  SIZE SELECTION
              ========================================= */}
              {productSizes.length > 0 && (
                <div className="pt-2">
                  <div className="mb-2.5 flex items-center justify-between">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">
                      Select Size <span className="text-rose-500">*</span>
                    </p>
                    {size ? (
                      <span className="text-xs text-slate-500">
                        Selected: <strong className="text-sky-600 font-bold">{size}</strong>
                      </span>
                    ) : (
                      sizeError && (
                        <span className="text-xs font-bold text-rose-500 animate-pulse">
                          Please choose a size
                        </span>
                      )
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {productSizes.map((item, index) => {
                      const isSelected = item === size;
                      return (
                        <button
                          type="button"
                          key={`size-${index}`}
                          onClick={() => handleSelectSize(item)}
                          className={`min-w-[52px] rounded-xl border px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                            isSelected
                              ? "border-sky-600 bg-sky-600 text-white shadow-md shadow-sky-600/20 scale-[1.02]"
                              : sizeError
                              ? "border-rose-300 bg-rose-50/50 text-slate-700 hover:border-sky-500"
                              : "border-sky-100 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/40"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* =========================================
                  QUANTITY & ACTION BUTTONS
              ========================================= */}
              <div className="pt-3 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-700">Quantity:</span>
                  <div className="flex items-center rounded-xl border border-sky-200 bg-white overflow-hidden shadow-2xs">
                    <button
                      type="button"
                      onClick={handleDecrement}
                      className="px-3 py-1.5 text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition disabled:opacity-40 font-bold"
                      disabled={quantity <= 1 || !effectiveInStock}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      max="99"
                      disabled={!effectiveInStock}
                      value={quantity}
                      onChange={(e) => handleQuantityChange(e.target.value)}
                      className="w-12 text-center text-xs font-extrabold text-slate-800 outline-none disabled:bg-slate-50"
                      aria-label="Product quantity"
                    />
                    <button
                      type="button"
                      onClick={handleIncrement}
                      className="px-3 py-1.5 text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition disabled:opacity-40 font-bold"
                      disabled={quantity >= 99 || !effectiveInStock}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Primary Dual Actions: Add to Cart & Buy Now */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!effectiveInStock}
                    className={`rounded-xl px-2 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xs flex items-center justify-center gap-1.5 sm:gap-2 ${
                      !effectiveInStock
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                        : "bg-white border-2 border-sky-600 text-sky-600 hover:bg-sky-50 active:scale-[0.98] cursor-pointer"
                    }`}
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span className="truncate">ADD TO CART</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={!effectiveInStock}
                    className={`rounded-xl px-2 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-md shadow-sky-500/20 flex items-center justify-center gap-1.5 sm:gap-2 ${
                      !effectiveInStock
                        ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white active:scale-[0.98] cursor-pointer"
                    }`}
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="truncate">BUY NOW</span>
                  </button>
                </div>
              </div>

              {/* Trust Badges 4-Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4">
                <div className="bg-sky-50/60 border border-sky-100/80 rounded-xl p-2.5 text-center">
                  <div className="text-base mb-0.5">🚚</div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 block">Free Delivery</span>
                  <span className="text-[9px] text-slate-500">Across India</span>
                </div>
                <div className="bg-sky-50/60 border border-sky-100/80 rounded-xl p-2.5 text-center">
                  <div className="text-base mb-0.5">🔄</div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 block">7 Days Return</span>
                  <span className="text-[9px] text-slate-500">Hassle-Free</span>
                </div>
                <div className="bg-sky-50/60 border border-sky-100/80 rounded-xl p-2.5 text-center">
                  <div className="text-base mb-0.5">🛡️</div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 block">100% Genuine</span>
                  <span className="text-[9px] text-slate-500">Verified Quality</span>
                </div>
                <div className="bg-sky-50/60 border border-sky-100/80 rounded-xl p-2.5 text-center">
                  <div className="text-base mb-0.5">💳</div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 block">COD Available</span>
                  <span className="text-[9px] text-slate-500">Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          DESCRIPTION, SPECIFICATIONS & REVIEWS TABS
      ========================================= */}
      <div className="bg-white rounded-3xl border border-sky-100 shadow-sm overflow-hidden">
        {/* Tab Header */}
        <div className="flex border-b border-sky-100 bg-sky-50/30">
          <button
            type="button"
            onClick={() => setActiveTab("description")}
            className={`flex-1 sm:flex-initial px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold transition-all border-b-2 ${
              activeTab === "description"
                ? "border-sky-600 text-sky-700 bg-white"
                : "border-transparent text-slate-500 hover:text-sky-600"
            }`}
          >
            Description
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("specifications")}
            className={`flex-1 sm:flex-initial px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold transition-all border-b-2 ${
              activeTab === "specifications"
                ? "border-sky-600 text-sky-700 bg-white"
                : "border-transparent text-slate-500 hover:text-sky-600"
            }`}
          >
            Specifications
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`flex-1 sm:flex-initial px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold transition-all border-b-2 ${
              activeTab === "reviews"
                ? "border-sky-600 text-sky-700 bg-white"
                : "border-transparent text-slate-500 hover:text-sky-600"
            }`}
          >
            Ratings &amp; Reviews ({reviewsList.length + 120})
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 sm:p-8 text-sm text-slate-600">
          {activeTab === "description" && (
            <div className="space-y-4 leading-relaxed max-w-4xl">
              <h3 className="text-base font-bold text-slate-900">Product Overview</h3>
              <p>
                {productData.description ||
                  "This premium product is crafted from top-grade materials to deliver enduring style, superior comfort, and versatile everyday utility."}
              </p>
              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">Key Highlights</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <li className="flex items-center gap-2">
                    <span className="text-sky-600 font-bold">✓</span> Breathable, durable, and premium grade fabric
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-600 font-bold">✓</span> Tailored precision fit suitable for all day wear
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-600 font-bold">✓</span> Color-fast finish resistant to routine laundering
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-600 font-bold">✓</span> Authentic Forever Assured quality standards
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === "specifications" && (
            <div className="max-w-2xl space-y-3">
              <h3 className="text-base font-bold text-slate-900 mb-3">Specifications</h3>
              <div className="rounded-xl border border-sky-100 overflow-hidden divide-y divide-sky-100 text-xs">
                <div className="grid grid-cols-3 p-3 bg-sky-50/40">
                  <span className="font-bold text-slate-700">Category</span>
                  <span className="col-span-2 text-slate-900 capitalize">{productData.category || "General"}</span>
                </div>
                <div className="grid grid-cols-3 p-3 bg-white">
                  <span className="font-bold text-slate-700">Sub-Category</span>
                  <span className="col-span-2 text-slate-900 capitalize">{productData.subCategory || "Fashion / Lifestyle"}</span>
                </div>
                <div className="grid grid-cols-3 p-3 bg-sky-50/40">
                  <span className="font-bold text-slate-700">Available Sizes</span>
                  <span className="col-span-2 text-slate-900">
                    {productSizes.length > 0 ? productSizes.join(", ") : "Standard Regular"}
                  </span>
                </div>
                <div className="grid grid-cols-3 p-3 bg-white">
                  <span className="font-bold text-slate-700">Assured Guarantee</span>
                  <span className="col-span-2 inline-flex items-center gap-1.5 text-xs font-bold text-sky-900">
                    <span className="text-amber-500 font-black text-xs">★</span>
                    <span className="font-extrabold text-blue-900">Forever</span>
                    <span className="bg-amber-400 text-slate-900 text-[9px] px-1.5 py-0.5 rounded font-black">ASSURED</span>
                    <span className="text-emerald-600 font-semibold text-[11px] ml-1">(100% Quality Verified)</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-8">
              {/* RATINGS OVERVIEW & RATE BUTTON */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-br from-sky-50/60 to-blue-50/40 p-6 rounded-2xl border border-sky-100">
                <div className="flex items-center gap-6 sm:gap-8">
                  <div className="text-center">
                    <div className="text-4xl sm:text-5xl font-black text-slate-900 flex items-center justify-center gap-1.5">
                      {baseRating} <span className="text-amber-400 text-3xl sm:text-4xl">★</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 font-semibold">
                      {baseRatingCount.toLocaleString("en-IN")} Ratings &amp; {reviewsList.length + 120} Reviews
                    </p>
                  </div>

                  {/* Rating Breakdown Bars */}
                  <div className="hidden sm:flex flex-col gap-1.5 w-52 text-xs">
                    {[
                      { star: 5, pct: "74%" },
                      { star: 4, pct: "16%" },
                      { star: 3, pct: "6%" },
                      { star: 2, pct: "2%" },
                      { star: 1, pct: "2%" },
                    ].map((row) => (
                      <div key={row.star} className="flex items-center gap-2">
                        <span className="w-5 text-slate-700 font-bold">{row.star}★</span>
                        <div className="flex-1 h-2 bg-sky-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              row.star >= 4
                                ? "bg-emerald-500"
                                : row.star === 3
                                ? "bg-amber-400"
                                : "bg-rose-400"
                            }`}
                            style={{ width: row.pct }}
                          ></div>
                        </div>
                        <span className="w-8 text-[10px] text-slate-500 text-right font-medium">{row.pct}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowReviewForm((prev) => !prev)}
                  className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white px-5 py-2.5 text-xs font-bold transition shadow-sm self-start md:self-auto"
                >
                  {showReviewForm ? "Close Form" : "★ Rate Product"}
                </button>
              </div>

              {/* RATE PRODUCT SUBMISSION FORM */}
              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="bg-white border-2 border-sky-200 rounded-2xl p-6 space-y-4 shadow-sm"
                >
                  <h4 className="font-bold text-sm text-slate-900">
                    Write a Review for {productData.name}
                  </h4>

                  {/* Star Rating Picker */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Your Rating <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((starVal) => {
                        const isFilled = (userHoverRating || userRating) >= starVal;
                        return (
                          <button
                            key={starVal}
                            type="button"
                            onClick={() => setUserRating(starVal)}
                            onMouseEnter={() => setUserHoverRating(starVal)}
                            onMouseLeave={() => setUserHoverRating(0)}
                            className="text-2xl p-1 transition-transform hover:scale-110 focus:outline-none"
                            aria-label={`${starVal} Star`}
                          >
                            <span className={isFilled ? "text-amber-400" : "text-slate-200"}>★</span>
                          </button>
                        );
                      })}
                      <span className="text-xs font-bold text-sky-700 ml-2">
                        {userRating === 5
                          ? "5 - Excellent"
                          : userRating === 4
                          ? "4 - Very Good"
                          : userRating === 3
                          ? "3 - Good"
                          : userRating === 2
                          ? "2 - Fair"
                          : "1 - Poor"}
                      </span>
                    </div>
                  </div>

                  {/* User Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-50 border border-sky-200 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-slate-800 outline-none focus:border-sky-500 focus:bg-white transition-all"
                    />
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Review <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows="3"
                      value={userComment}
                      onChange={(e) => setUserComment(e.target.value)}
                      placeholder="Share details about the fit, fabric, and overall comfort..."
                      className="w-full bg-slate-50 border border-sky-200 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-slate-800 outline-none focus:border-sky-500 focus:bg-white transition-all resize-none"
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="bg-sky-600 text-white hover:bg-sky-700 px-6 py-2.5 rounded-xl text-xs font-bold transition shadow-xs"
                    >
                      Submit Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* REVIEWS LIST */}
              <div className="space-y-4">
                {reviewsList.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl border border-sky-100 bg-sky-50/20 space-y-2"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-0.5 bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md">
                          <span>{rev.rating}</span>
                          <span>★</span>
                        </span>
                        <p className="font-bold text-slate-800 text-xs">{rev.name}</p>
                        {rev.verified && (
                          <span className="text-[10px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                            Verified Buyer
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">{rev.date}</span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>

                    <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                      <span className="flex items-center gap-1 cursor-pointer hover:text-sky-600 transition-colors">
                        👍 Helpful ({rev.helpful || 0})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =========================================
          RELATED PRODUCTS
      ========================================= */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
        currentProductId={productData._id || productData.id}
      />
    </div>
  );
};

export default Product;