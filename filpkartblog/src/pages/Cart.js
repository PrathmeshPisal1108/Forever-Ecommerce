import React, { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import { ShopContext, formatProductImage } from "../context/ShopContext";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const {
    products,
    currency,
    navigate,
    cartItems,
    updateQuantity,
    backendUrl,
  } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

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

  // Update quantity
  const handleQuantityChange = (productId, size, value) => {
    if (value === "") return;

    const quantity = parseInt(value, 10);
    if (!Number.isFinite(quantity) || quantity < 0) return;

    updateQuantity(productId, size, quantity);
  };

  // Step quantity with +/- buttons for mobile touch convenience
  const handleStepQuantity = (productId, size, currentQty, delta) => {
    const newQty = Math.max(0, currentQty + delta);
    updateQuantity(productId, size, newQty);
  };

  // Remove item
  const handleRemoveItem = (productId, size) => {
    updateQuantity(productId, size, 0);
  };

  return (
    <div className="border-t border-sky-100 pt-3 sm:pt-8 max-w-full overflow-hidden">
      {/* Page Title */}
      <div className="mb-4 sm:mb-6 text-xl sm:text-2xl">
        <Title text1="YOUR" text2="CART" />
      </div>

      {/* Empty Cart */}
      {cartData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-14 sm:py-20 text-center bg-white rounded-3xl border border-sky-100 p-8 shadow-xs">
          <div className="mb-4 text-5xl sm:text-6xl animate-bounce">🛒</div>

          <h2 className="text-lg sm:text-xl font-bold text-gray-800">
            Your cart is empty
          </h2>

          <p className="mt-1.5 text-xs sm:text-sm text-gray-500 max-w-xs">
            Looks like you haven't added anything to your cart yet. Discover trending products today!
          </p>

          <button
            type="button"
            onClick={() => navigate("/collection")}
            className="mt-6 rounded-xl bg-gradient-to-r from-[#2874f0] to-blue-600 px-7 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-600 hover:to-blue-700 active:scale-95 cursor-pointer"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      ) : (
        <>
          {/* Cart Items List */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-sky-100 shadow-xs divide-y divide-gray-100 overflow-hidden">
            {cartData.map((item) => {
              const productData = products.find(
                (product) => String(product._id || product.id) === String(item._id)
              );

              // Prevent error if product is not found
              if (!productData) {
                return null;
              }

              const rawImg = Array.isArray(productData.image)
                ? productData.image[0]
                : productData.image;
              const formattedImg = formatProductImage(rawImg, backendUrl);

              return (
                <div
                  key={`${item._id}-${item.size}`}
                  className="p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:bg-sky-50/20 transition-colors"
                >
                  {/* Product Information */}
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
                    <img
                      src={formattedImg}
                      alt={productData.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://placehold.co/400x400?text=Forever";
                      }}
                      className="h-20 w-16 sm:h-24 sm:w-20 rounded-xl object-cover bg-gray-50 border border-gray-100 shrink-0"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs sm:text-sm md:text-base font-bold text-gray-900 truncate">
                        {productData.name}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-xs sm:text-sm font-black text-gray-900">
                          {currency}
                          {Number(productData.price || 0).toLocaleString("en-IN")}
                        </span>

                        <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] sm:text-xs font-bold text-[#2874f0]">
                          Size: {item.size}
                        </span>
                      </div>

                      {/* Assured Badge */}
                      <div className="mt-1.5 flex items-center gap-1">
                        <span className="text-[10px] font-bold text-blue-900 flex items-center gap-1 bg-blue-50/70 border border-blue-100 px-1.5 py-0.2 rounded">
                          <span className="text-amber-500 font-black">★</span> Forever Assured
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Stepper + Remove for Mobile & Desktop */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="flex items-center rounded-xl border border-gray-300 bg-white overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        onClick={() => handleStepQuantity(item._id, item.size, item.quantity, -1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 font-bold text-sm active:scale-95 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>

                      <input
                        id={`quantity-${item._id}-${item.size}`}
                        type="number"
                        min="1"
                        max="99"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(
                            item._id,
                            item.size,
                            e.target.value
                          )
                        }
                        className="w-10 sm:w-12 text-center text-xs sm:text-sm font-bold text-gray-900 outline-none"
                      />

                      <button
                        type="button"
                        onClick={() => handleStepQuantity(item._id, item.size, item.quantity, 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 font-bold text-sm active:scale-95 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal on tablet/desktop */}
                    <div className="hidden md:block min-w-[80px] text-right">
                      <span className="text-xs text-gray-400 block">Subtotal</span>
                      <span className="text-xs sm:text-sm font-bold text-gray-900">
                        {currency}
                        {(Number(productData.price || 0) * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>

                    {/* Remove Item Button */}
                    <button
                      type="button"
                      onClick={() =>
                        handleRemoveItem(item._id, item.size)
                      }
                      aria-label={`Remove ${productData.name} from cart`}
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all active:scale-90 cursor-pointer"
                    >
                      <img
                        src={assets.bin_icon}
                        alt="Remove item"
                        className="w-4 h-4 opacity-70 hover:opacity-100"
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart Total & Checkout Card */}
          <div className="my-8 sm:my-14 flex justify-end">
            <div className="w-full sm:max-w-[460px] bg-white rounded-2xl sm:rounded-3xl border border-sky-100 p-4 sm:p-7 shadow-sm">
              <CartTotal />

              <div className="mt-6 sm:mt-8">
                <button
                  type="button"
                  onClick={() => navigate("/place-order")}
                  className="w-full rounded-xl bg-gradient-to-r from-[#2874f0] to-blue-600 px-8 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-md shadow-blue-500/25 transition duration-200 hover:from-blue-600 hover:to-blue-700 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
