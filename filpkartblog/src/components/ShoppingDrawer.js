import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext, formatProductImage, normalizeProductSizes } from "../context/ShopContext";
import { products as initialProducts } from "../assets/assets";
import { toast } from "react-toastify";

const ShoppingDrawer = ({ isOpen, onClose }) => {
  const {
    products,
    currency,
    delivery_fee,
    cartItems,
    addToCart,
    updateQuantity,
    getCartAmount,
    getCartCount,
    navigate,
    backendUrl,
    deletedProducts,
  } = useContext(ShopContext);

  const [activeSheet, setActiveSheet] = useState("bag"); // "bag" | "look"
  const [removingKey, setRemovingKey] = useState(null);
  const [lookSizes, setLookSizes] = useState({});
  const [giftEnabled, setGiftEnabled] = useState(false);
  const [giftMessage, setGiftMessage] = useState(() => {
    try {
      return sessionStorage.getItem("forever_gift_note") || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setActiveSheet("bag");
    }
  }, [isOpen]);

  useEffect(() => {
    try {
      if (giftEnabled && giftMessage.trim()) {
        sessionStorage.setItem("forever_gift_note", giftMessage.trim());
      } else if (!giftEnabled) {
        sessionStorage.removeItem("forever_gift_note");
      }
    } catch {}
  }, [giftEnabled, giftMessage]);

  const productPool = useMemo(() => {
    return Array.isArray(products) && products.length > 0
      ? products
      : initialProducts || [];
  }, [products]);

  const cartData = useMemo(() => {
    const list = [];
    for (const productId in cartItems) {
      if (cartItems[productId]) {
        for (const size in cartItems[productId]) {
          const qty = Number(cartItems[productId][size]);
          if (qty > 0) {
            list.push({ _id: productId, size, quantity: qty });
          }
        }
      }
    }
    return list;
  }, [cartItems]);

  // "Build Your Look" suggestions from real catalog excluding items already in bag
  const outfitSuggestions = useMemo(() => {
    const inBagIds = new Set(cartData.map((c) => String(c._id)));
    const deletedIdSet = new Set((deletedProducts?.ids || []).map(String));
    return productPool
      .filter((p) => {
        const id = String(p?._id || p?.id || "");
        if (!id || inBagIds.has(id) || deletedIdSet.has(id)) return false;
        if (p?.inStock === false) return false;
        const cat = String(p?.category || "").toLowerCase();
        return ["men", "women", "kids", "fashion"].includes(cat);
      })
      .slice(0, 6);
  }, [productPool, cartData, deletedProducts]);

  const subtotal = Number(getCartAmount() || 0);
  const shipping = subtotal === 0 ? 0 : Number(delivery_fee || 0);
  const total = subtotal + shipping;
  const totalCount = getCartCount ? getCartCount() : 0;

  const handleRemove = (id, size, name) => {
    const key = `${id}-${size}`;
    setRemovingKey(key);
    setTimeout(() => {
      updateQuantity(id, size, 0);
      setRemovingKey(null);
      toast.info(`Removed ${name || "item"} from bag`);
    }, 200);
  };

  const handleAddLookItem = (item) => {
    const id = item._id || item.id;
    const sizes = normalizeProductSizes(item.sizes);
    const chosenSize = lookSizes[id] || sizes[0] || "Standard";
    addToCart(id, chosenSize, 1);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9990] flex justify-end items-end sm:items-stretch bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md bg-white h-[90vh] sm:h-full rounded-t-3xl sm:rounded-none shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden animate-cart-enter"
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-[#f0f5ff] to-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            {activeSheet === "look" && (
              <button
                type="button"
                onClick={() => setActiveSheet("bag")}
                className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:border-blue-400 text-slate-700 flex items-center justify-center text-sm font-bold cursor-pointer"
                aria-label="Back to shopping bag"
              >
                ←
              </button>
            )}
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                {activeSheet === "bag" ? "YOUR SHOPPING BAG" : "BUILD YOUR LOOK"}
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                {activeSheet === "bag"
                  ? `${totalCount} ${totalCount === 1 ? "item" : "items"} in bag`
                  : "Pair matching styles from the FOREVER catalog"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold transition cursor-pointer"
            aria-label="Close shopping bag"
          >
            ✕
          </button>
        </div>

        {/* Sheet Switcher Tabs */}
        <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50/70 text-xs font-bold shrink-0">
          <button
            type="button"
            onClick={() => setActiveSheet("bag")}
            className={`py-2.5 transition cursor-pointer border-b-2 ${
              activeSheet === "bag"
                ? "border-[#2874f0] text-[#2874f0] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Bag ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveSheet("look")}
            className={`py-2.5 transition cursor-pointer border-b-2 ${
              activeSheet === "look"
                ? "border-[#2874f0] text-[#2874f0] bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            ✨ Build Your Look
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 overscroll-contain">
          {activeSheet === "bag" ? (
            cartData.length === 0 ? (
              <div className="py-14 text-center space-y-3">
                <div className="mx-auto w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2874f0] text-2xl">
                  🛍️
                </div>
                <h3 className="text-base font-black text-slate-900">Your Cart Is Empty</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Explore our latest fashion arrivals or switch to Build Your Look to pair styles.
                </p>
                <div className="pt-2 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/collection");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#2874f0] hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSheet("look")}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition cursor-pointer"
                  >
                    Build Look
                  </button>
                </div>
              </div>
            ) : (
              <>
                {cartData.map((item) => {
                  const productData = productPool.find(
                    (p) => String(p._id || p.id) === String(item._id)
                  );
                  if (!productData) return null;
                  const key = `${item._id}-${item.size}`;
                  const isRemoving = removingKey === key;
                  const rawImg = Array.isArray(productData.image)
                    ? productData.image[0]
                    : productData.image;
                  const imgSrc = formatProductImage(rawImg, backendUrl);
                  const unitPrice = Number(productData.price || 0);

                  return (
                    <div
                      key={key}
                      className={`flex gap-3 p-3 rounded-2xl border border-slate-100 bg-white shadow-2xs transition-all ${
                        isRemoving ? "animate-cart-exit" : "animate-cart-enter"
                      }`}
                    >
                      <Link
                        to={`/product/${item._id}`}
                        onClick={onClose}
                        className="w-16 h-20 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden shrink-0"
                      >
                        <img
                          src={imgSrc}
                          alt={productData.name}
                          className="w-full h-full object-contain mix-blend-multiply p-1"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <Link
                            to={`/product/${item._id}`}
                            onClick={onClose}
                            className="text-xs font-bold text-slate-900 hover:text-[#2874f0] line-clamp-1"
                          >
                            {productData.name}
                          </Link>
                          <div className="mt-1 flex items-center gap-2 text-[11px]">
                            <span className="font-bold text-slate-900">
                              {currency}
                              {unitPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-[#2874f0] font-bold text-[10px]">
                              {item.size}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item._id, item.size, Math.max(1, item.quantity - 1))
                              }
                              disabled={item.quantity <= 1}
                              className="w-7 h-7 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="w-7 text-center text-xs font-bold text-slate-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item._id, item.size, Math.min(99, item.quantity + 1))
                              }
                              className="w-7 h-7 text-xs font-bold text-slate-700 cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemove(item._id, item.size, productData.name)}
                            className="text-[11px] font-bold text-rose-500 hover:text-rose-700 cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Optional Gift Note */}
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 space-y-2">
                  <label className="flex items-center justify-between cursor-pointer text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <span>🎁</span> Add a Gift Note (Optional)
                    </span>
                    <input
                      type="checkbox"
                      checked={giftEnabled}
                      onChange={(e) => setGiftEnabled(e.target.checked)}
                      className="accent-[#2874f0] w-4 h-4 cursor-pointer"
                    />
                  </label>
                  {giftEnabled && (
                    <div className="space-y-1.5 animate-fadeIn">
                      <textarea
                        rows={2}
                        maxLength={140}
                        value={giftMessage}
                        onChange={(e) => setGiftMessage(e.target.value)}
                        placeholder="Write a short message for the recipient..."
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#2874f0]"
                      />
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>{giftMessage.length}/140 chars</span>
                        {giftMessage && (
                          <button
                            type="button"
                            onClick={() => setGiftMessage("")}
                            className="text-rose-500 font-bold hover:underline cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )
          ) : (
            <div className="space-y-3">
              {outfitSuggestions.map((item) => {
                const id = item._id || item.id;
                const sizes = normalizeProductSizes(item.sizes);
                const selectedSize = lookSizes[id] || sizes[0] || "";
                const rawImg = Array.isArray(item.image) ? item.image[0] : item.image;
                const imgSrc = formatProductImage(rawImg, backendUrl);

                return (
                  <div
                    key={id}
                    className="flex gap-3 p-3 rounded-2xl border border-slate-100 bg-white shadow-2xs"
                  >
                    <Link
                      to={`/product/${id}`}
                      onClick={onClose}
                      className="w-16 h-20 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden shrink-0"
                    >
                      <img
                        src={imgSrc}
                        alt={item.name}
                        className="w-full h-full object-contain mix-blend-multiply p-1"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-900 line-clamp-1">
                          {item.name}
                        </p>
                        <p className="text-xs font-black text-[#2874f0] mt-0.5">
                          {currency}
                          {Number(item.price || 0).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        {sizes.length > 0 ? (
                          <select
                            value={selectedSize}
                            onChange={(e) =>
                              setLookSizes((prev) => ({ ...prev, [id]: e.target.value }))
                            }
                            aria-label={`Select size for ${item.name}`}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 outline-none"
                          >
                            {sizes.map((sz) => (
                              <option key={sz} value={sz}>
                                {sz}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-semibold">
                            Standard
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => handleAddLookItem(item)}
                          className="px-3 py-1.5 rounded-lg bg-[#2874f0] hover:bg-blue-700 text-white text-[11px] font-bold transition active:scale-95 cursor-pointer"
                        >
                          + Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartData.length > 0 && (
          <div className="p-4 border-t border-slate-100 bg-slate-50/80 space-y-3 shrink-0">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="font-bold text-slate-800">
                  {currency}
                  {subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Delivery</span>
                <span className="font-bold text-slate-800">
                  {currency}
                  {shipping.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 pt-1 border-t border-slate-200">
                <span>Total</span>
                <span>
                  {currency}
                  {total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate("/cart");
                }}
                className="py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition cursor-pointer"
              >
                View Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate("/place-order");
                }}
                className="py-3 rounded-xl bg-gradient-to-r from-[#2874f0] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-xs font-black tracking-wide shadow-md transition cursor-pointer"
              >
                Checkout →
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default ShoppingDrawer;
