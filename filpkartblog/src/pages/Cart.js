import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Title from "../components/Title";
import { ShopContext, formatProductImage } from "../context/ShopContext";
import { assets, products as initialProducts } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import { toast } from "react-toastify";

const AVAILABLE_COUPONS = {
  FOREVER10: {
    code: "FOREVER10",
    type: "percent",
    value: 10,
    minOrder: 0,
    description: "10% instant discount on any order",
  },
  WELCOME20: {
    code: "WELCOME20",
    type: "percent",
    value: 20,
    maxDiscount: 500,
    minOrder: 500,
    description: "20% off (up to ₹500) on orders ₹500+",
  },
  FLAT100: {
    code: "FLAT100",
    type: "flat",
    value: 100,
    minOrder: 499,
    description: "Flat ₹100 off on orders ₹499+",
  },
};

const Cart = () => {
  const {
    products,
    currency,
    navigate,
    cartItems,
    updateQuantity,
    getCartAmount,
    backendUrl,
  } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = sessionStorage.getItem("forever_applied_coupon");
      return saved && AVAILABLE_COUPONS[saved] ? saved : "";
    } catch {
      return "";
    }
  });
  const [couponMessage, setCouponMessage] = useState({ type: "", text: "" });
  const [removingKey, setRemovingKey] = useState(null);

  // Prepare cart data
  useEffect(() => {
    const tempData = [];

    for (const productId in cartItems) {
      if (cartItems[productId]) {
        for (const size in cartItems[productId]) {
          const quantity = Number(cartItems[productId][size]);

          if (quantity > 0) {
            tempData.push({
              _id: productId,
              size,
              quantity,
            });
          }
        }
      }
    }

    setCartData(tempData);
  }, [cartItems]);

  const productPool = useMemo(() => {
    return Array.isArray(products) && products.length > 0
      ? products
      : initialProducts || [];
  }, [products]);

  const subtotal = useMemo(() => {
    return Number(getCartAmount() || 0);
  }, [getCartAmount]);

  // Calculate coupon discount
  const discountAmount = useMemo(() => {
    if (!appliedCoupon || !AVAILABLE_COUPONS[appliedCoupon] || subtotal <= 0) {
      return 0;
    }
    const coupon = AVAILABLE_COUPONS[appliedCoupon];
    if (subtotal < coupon.minOrder) {
      return 0;
    }
    if (coupon.type === "percent") {
      const raw = (subtotal * coupon.value) / 100;
      return coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
    }
    return Math.min(subtotal, coupon.value);
  }, [appliedCoupon, subtotal]);

  // Update quantity
  const handleQuantityChange = (productId, size, value) => {
    if (value === "") return;

    const quantity = parseInt(value, 10);
    if (!Number.isFinite(quantity) || quantity < 0) return;

    updateQuantity(productId, size, Math.min(99, quantity));
  };

  // Step quantity with +/- buttons
  const handleStepQuantity = (productId, size, currentQty, delta) => {
    const newQty = Math.max(1, Math.min(99, currentQty + delta));
    updateQuantity(productId, size, newQty);
  };

  // Remove item with smooth exit animation
  const handleRemoveItem = (productId, size, productName) => {
    const itemKey = `${productId}-${size}`;
    setRemovingKey(itemKey);
    setTimeout(() => {
      updateQuantity(productId, size, 0);
      setRemovingKey(null);
      toast.info(`Removed ${productName || "item"} from cart`);
    }, 220);
  };

  // Apply coupon
  const handleApplyCoupon = (codeOverride) => {
    const code = (typeof codeOverride === "string" ? codeOverride : couponInput)
      .trim()
      .toUpperCase();

    if (!code) {
      setCouponMessage({ type: "error", text: "Please enter a coupon code." });
      return;
    }

    const coupon = AVAILABLE_COUPONS[code];
    if (!coupon) {
      setCouponMessage({
        type: "error",
        text: `Invalid coupon "${code}". Try FOREVER10, WELCOME20, or FLAT100.`,
      });
      return;
    }

    if (subtotal < coupon.minOrder) {
      setCouponMessage({
        type: "error",
        text: `Minimum order of ${currency}${coupon.minOrder} required for ${code}.`,
      });
      return;
    }

    setAppliedCoupon(code);
    setCouponInput(code);
    try {
      sessionStorage.setItem("forever_applied_coupon", code);
    } catch {}
    setCouponMessage({
      type: "success",
      text: `Coupon "${code}" applied! (${coupon.description})`,
    });
    toast.success(`Coupon ${code} applied!`);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon("");
    setCouponInput("");
    setCouponMessage({ type: "", text: "" });
    try {
      sessionStorage.removeItem("forever_applied_coupon");
    } catch {}
    toast.info("Coupon removed");
  };

  const totalUnits = useMemo(
    () => cartData.reduce((sum, item) => sum + item.quantity, 0),
    [cartData]
  );

  return (
    <div className="border-t border-sky-100 pt-3 sm:pt-8 max-w-full overflow-hidden pb-10">
      {/* Page Title & Continue Shopping Link */}
      <div className="mb-4 sm:mb-6 flex items-center justify-between flex-wrap gap-3">
        <div className="text-xl sm:text-2xl flex items-center gap-2.5">
          <Title text1="YOUR" text2="CART" />
          {totalUnits > 0 && (
            <span className="text-xs font-bold text-[#2874f0] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
              {totalUnits} {totalUnits === 1 ? "item" : "items"}
            </span>
          )}
        </div>

        {cartData.length > 0 && (
          <button
            type="button"
            onClick={() => navigate("/collection")}
            className="text-xs sm:text-sm font-bold text-[#2874f0] hover:text-blue-700 flex items-center gap-1.5 bg-blue-50/70 hover:bg-blue-100/70 px-3.5 py-2 rounded-xl border border-blue-100 transition cursor-pointer"
          >
            <span>←</span>
            <span>Continue Shopping</span>
          </button>
        )}
      </div>

      {/* Empty Cart */}
      {cartData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-14 sm:py-20 text-center bg-white rounded-3xl border border-sky-100 p-8 shadow-xs animate-fade-in">
          <div className="mb-5 w-20 h-20 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2874f0] shadow-xs animate-float-slow">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.75"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Your bag is waiting
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
            Looks like you haven&apos;t added anything to your bag yet. Explore our latest fashion drops and trending essentials.
          </p>

          <button
            type="button"
            onClick={() => navigate("/collection")}
            className="mt-6 rounded-xl bg-gradient-to-r from-[#2874f0] to-blue-600 px-7 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-600 hover:to-blue-700 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Cart Items List */}
          <div className="lg:col-span-8 bg-white rounded-2xl sm:rounded-3xl border border-sky-100 shadow-xs divide-y divide-gray-100 overflow-hidden">
            {cartData.map((item, idx) => {
              const productData = productPool.find(
                (product) => String(product._id || product.id) === String(item._id)
              );

              if (!productData) {
                return null;
              }

              const itemKey = `${item._id}-${item.size}`;
              const isRemoving = removingKey === itemKey;
              const rawImg = Array.isArray(productData.image)
                ? productData.image[0]
                : productData.image;
              const formattedImg = formatProductImage(rawImg, backendUrl);
              const unitPrice = Number(productData.price || 0);
              const itemSubtotal = unitPrice * item.quantity;

              return (
                <div
                  key={itemKey}
                  style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
                  className={`p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5 hover:bg-sky-50/20 transition-colors ${
                    isRemoving ? "animate-cart-exit" : "animate-cart-enter"
                  }`}
                >
                  {/* Product Information */}
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
                    <Link to={`/product/${item._id}`} className="shrink-0">
                      <img
                        src={formattedImg}
                        alt={productData.name}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://placehold.co/400x400?text=Forever";
                        }}
                        className="h-20 w-16 sm:h-24 sm:w-20 rounded-xl object-cover bg-gray-50 border border-gray-100 hover:scale-105 transition-transform"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/product/${item._id}`}
                        className="text-xs sm:text-sm md:text-base font-bold text-gray-900 hover:text-[#2874f0] transition-colors line-clamp-2"
                      >
                        {productData.name}
                      </Link>

                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="text-xs sm:text-sm font-black text-gray-900">
                          {currency}
                          {unitPrice.toLocaleString("en-IN")}
                        </span>

                        <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] sm:text-xs font-bold text-[#2874f0]">
                          Size: {item.size}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold text-blue-900 flex items-center gap-1 bg-blue-50/70 border border-blue-100 px-1.5 py-0.5 rounded">
                          <span className="text-amber-500 font-black">★</span> Forever Assured
                        </span>
                        <span className="sm:hidden text-[11px] font-bold text-slate-700">
                          Subtotal: {currency}
                          {itemSubtotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Stepper + Item Subtotal + Remove */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="flex items-center rounded-xl border border-gray-300 bg-white overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        onClick={() => handleStepQuantity(item._id, item.size, item.quantity, -1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 font-bold text-sm active:scale-95 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <input
                        id={`quantity-${item._id}-${item.size}`}
                        type="number"
                        min="1"
                        max="99"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(item._id, item.size, e.target.value)
                        }
                        className="w-10 sm:w-12 text-center text-xs sm:text-sm font-bold text-gray-900 outline-none"
                        aria-label="Quantity"
                      />

                      <button
                        type="button"
                        onClick={() => handleStepQuantity(item._id, item.size, item.quantity, 1)}
                        disabled={item.quantity >= 99}
                        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 font-bold text-sm active:scale-95 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal on tablet/desktop */}
                    <div className="hidden sm:block min-w-[85px] text-right">
                      <span className="text-[11px] text-gray-400 block">Subtotal</span>
                      <span className="text-xs sm:text-sm font-bold text-gray-900">
                        {currency}
                        {itemSubtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {/* Remove Item Button */}
                    <button
                      type="button"
                      onClick={() =>
                        handleRemoveItem(item._id, item.size, productData.name)
                      }
                      aria-label={`Remove ${productData.name} from cart`}
                      className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all active:scale-95 cursor-pointer"
                      title="Remove item"
                    >
                      <img
                        src={assets.bin_icon}
                        alt="Remove"
                        className="w-4 h-4 opacity-70 hover:opacity-100"
                      />
                      <span className="sm:hidden">Remove</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Coupon Code, Cart Total & Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-4 lg:sticky lg:top-24"
          >
            {/* Coupon Code Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-sky-100 p-4 sm:p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                  <span>🎟️</span> Apply Coupon Code
                </h3>
                {appliedCoupon && (
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value.toUpperCase());
                    if (couponMessage.text) setCouponMessage({ type: "", text: "" });
                  }}
                  placeholder="Enter code (e.g. FOREVER10)"
                  className="flex-1 bg-slate-50 border border-slate-200 focus:border-[#2874f0] focus:bg-white rounded-xl px-3 py-2 text-xs font-bold uppercase text-slate-800 outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => handleApplyCoupon()}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#2874f0] text-white text-xs font-bold transition active:scale-95 cursor-pointer shrink-0"
                >
                  Apply
                </button>
              </div>

              {couponMessage.text && (
                <p
                  className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-lg ${
                    couponMessage.type === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {couponMessage.text}
                </p>
              )}

              {/* Quick Promo Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {Object.values(AVAILABLE_COUPONS).map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => handleApplyCoupon(c.code)}
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border transition cursor-pointer ${
                      appliedCoupon === c.code
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100"
                    }`}
                    title={c.description}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>

            {/* Cart Total & Checkout Buttons */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-sky-100 p-4 sm:p-6 shadow-sm">
              <CartTotal discountAmount={discountAmount} couponCode={appliedCoupon} />

              <div className="mt-5 sm:mt-6 space-y-2.5">
                <button
                  type="button"
                  disabled={cartData.length === 0 || subtotal <= 0}
                  onClick={() => navigate("/place-order")}
                  className="w-full rounded-xl bg-gradient-to-r from-[#2874f0] to-blue-600 px-6 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-md shadow-blue-500/25 transition duration-200 hover:from-blue-600 hover:to-blue-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <span>→</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/collection")}
                  className="w-full rounded-xl border-2 border-sky-200 bg-sky-50/50 hover:bg-sky-100/70 px-6 py-3 text-xs sm:text-sm font-bold text-[#2874f0] transition active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>←</span>
                  <span>CONTINUE SHOPPING</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Cart;
