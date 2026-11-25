import React, { useCallback, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const Orders = () => {
  const location = useLocation();
  const { currency } = useContext(ShopContext);
  const currencySymbol = currency || "₹";

  const resolveBackendUrl = () => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname;
      const isLocalhost =
        host === "localhost" ||
        host === "127.0.0.1" ||
        host === "::1" ||
        host.startsWith("192.168.") ||
        host.startsWith("10.");

      if (!isLocalhost) {
        if (
          process.env.REACT_APP_BACKEND_URL &&
          !process.env.REACT_APP_BACKEND_URL.includes("localhost")
        ) {
          return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
        }
        return "https://forever-ecommerce-kl7z.onrender.com";
      }

      if (process.env.REACT_APP_BACKEND_URL) {
        return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
      }
      return "http://localhost:5000";
    }

    return "https://forever-ecommerce-kl7z.onrender.com";
  };

  const backendUrl = resolveBackendUrl();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Success alert if user just completed payment
  const [showPaymentSuccessAlert, setShowPaymentSuccessAlert] = useState(() => {
    return Boolean(
      location.state?.paymentSuccess ||
      sessionStorage.getItem("justPaid") === "true"
    );
  });

  const shouldAutoTrack = Boolean(
    location.state?.autoTrack ||
    location.state?.paymentSuccess ||
    sessionStorage.getItem("justPaid") === "true"
  );

  useEffect(() => {
    if (showPaymentSuccessAlert) {
      sessionStorage.removeItem("justPaid");
    }
  }, [showPaymentSuccessAlert]);

  // ======================================================
  // GET IMAGE URL
  // ======================================================
  const getImageUrl = (image) => {
    if (!image) {
      return "";
    }

    if (Array.isArray(image)) {
      image = image[0];
    }

    if (typeof image === "object" && image !== null) {
      image =
        image.url || image.path || image.filename || image.secure_url || "";
    }

    if (!image || typeof image !== "string") {
      return "";
    }

    if (
      image.startsWith("http://") ||
      image.startsWith("https://") ||
      image.startsWith("data:")
    ) {
      return image;
    }

    const cleanImage = image.replace(/^\/+/, "");

    if (cleanImage.startsWith("uploads/")) {
      return `${backendUrl}/${cleanImage}`;
    }

    if (cleanImage.startsWith("public/")) {
      return `${backendUrl}/${cleanImage.replace(/^public\//, "")}`;
    }

    return `${backendUrl}/uploads/${cleanImage}`;
  };

  // ======================================================
  // FORMAT DATE
  // ======================================================
  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "-";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "-";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ======================================================
  // FORMAT PRICE
  // ======================================================
  const formatPrice = (price) => {
    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice)) {
      return "0.00";
    }

    return numericPrice.toFixed(2);
  };

  // ======================================================
  // GET ORDER ITEM IMAGE
  // ======================================================
  const getOrderItemImage = (item) => {
    if (!item) {
      return "";
    }

    return getImageUrl(
      item.image || item.imageUrl || item.productImage || item.images || "",
    );
  };

  const getQuantity = (item) => {
    const quantity = Number(item?.quantity);

    if (!Number.isFinite(quantity) || quantity <= 0) {
      return 1;
    }

    return quantity;
  };

  const getSize = (item) => {
    if (!item) {
      return "-";
    }

    return item.size || item.selectedSize || item.productSize || "-";
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case "Order Placed":
        return {
          label: "Order Placed",
          description: "Your order has been placed successfully.",
          color: "bg-blue-500",
          lightColor: "bg-blue-50",
          textColor: "text-[#2874f0]",
        };

      case "Packing":
        return {
          label: "Packing",
          description: "Your order is being packed.",
          color: "bg-yellow-500",
          lightColor: "bg-yellow-50",
          textColor: "text-yellow-700",
        };

      case "Shipped":
        return {
          label: "Shipped",
          description: "Your order has been shipped.",
          color: "bg-purple-500",
          lightColor: "bg-purple-50",
          textColor: "text-purple-700",
        };

      case "Out for Delivery":
        return {
          label: "Out for Delivery",
          description: "Your order is out for delivery.",
          color: "bg-orange-500",
          lightColor: "bg-orange-50",
          textColor: "text-orange-700",
        };

      case "Delivered":
        return {
          label: "Delivered",
          description: "Your order has been delivered.",
          color: "bg-emerald-500",
          lightColor: "bg-emerald-50",
          textColor: "text-emerald-700",
        };

      case "Cancelled":
        return {
          label: "Cancelled",
          description: "This order has been cancelled.",
          color: "bg-rose-500",
          lightColor: "bg-rose-50",
          textColor: "text-rose-700",
        };

      default:
        return {
          label: status || "Order Placed",
          description: "Your order is being processed.",
          color: "bg-blue-500",
          lightColor: "bg-blue-50",
          textColor: "text-[#2874f0]",
        };
    }
  };

  // ======================================================
  // FETCH USER ORDERS
  // ======================================================
  const fetchOrders = useCallback(async () => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      setOrders([]);
      setLoading(false);
      setErrorMessage("Please login to view your orders.");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      const response = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.data?.success) {
        const orderList = Array.isArray(response.data.orders)
          ? response.data.orders
          : [];

        setOrders(orderList);

        // Auto-open live track order modal if user just finished paying
        if (shouldAutoTrack && orderList.length > 0) {
          const targetOrder = location.state?.orderId
            ? orderList.find((o) => o._id === location.state.orderId) || orderList[0]
            : orderList[0];
          setSelectedOrder(targetOrder);
        }
      } else {
        setOrders([]);
        setErrorMessage(response.data?.message || "Failed to fetch orders.");
      }
    } catch (error) {
      console.error("Fetch User Orders Error:", error);

      if (error.response) {
        if (error.response.status === 401 || error.response.status === 403) {
          localStorage.removeItem("userToken");
          localStorage.removeItem("user");

          window.dispatchEvent(new Event("authChange"));

          setOrders([]);
          setErrorMessage(
            "Your login session has expired. Please login again.",
          );
        } else {
          setErrorMessage(
            error.response.data?.message || "Failed to fetch orders.",
          );
        }
      } else if (error.request) {
        setErrorMessage(
          "Backend server is not responding. Please make sure the backend is running.",
        );
      } else {
        setErrorMessage(error.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }, [backendUrl, shouldAutoTrack, location.state]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleTrackOrder = (order) => {
    setSelectedOrder(order);
  };

  const closeTracking = () => {
    setSelectedOrder(null);
  };

  const statusSteps = [
    "Order Placed",
    "Packing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const getStatusIndex = (status) => {
    return statusSteps.indexOf(status);
  };

  return (
    <div className="border-t border-sky-100 bg-[#f0f7ff] px-0 sm:px-4 lg:px-8 pb-16 pt-3 sm:pt-8 max-w-full overflow-hidden">
      <div className="mx-auto max-w-5xl">
        {/* HEADER */}
        <div className="mb-6 sm:mb-8">
          <div className="text-xl sm:text-2xl md:text-3xl">
            <Title text1="MY" text2="ORDERS" />
          </div>

          <p className="mt-1.5 text-xs sm:text-sm text-gray-500">
            View your recent orders, verified payment receipts, and real-time delivery status.
          </p>
        </div>

        {/* PAYMENT SUCCESSFUL ALERT */}
        {showPaymentSuccessAlert && (
          <div className="mb-6 rounded-2xl border-2 border-emerald-400 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-100 p-4 sm:p-5 shadow-sm flex items-start justify-between gap-3 animate-fadeIn">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center text-lg sm:text-xl shrink-0 font-bold shadow-xs">
                ✓
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-emerald-950">
                  Your Payment is Successful!
                </h3>
                <p className="text-[11px] sm:text-xs text-emerald-700 font-medium mt-0.5">
                  Your online payment has been confirmed and order is placed successfully. Real-time tracking is active below!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPaymentSuccessAlert(false)}
              className="text-emerald-700 hover:text-emerald-950 text-xs font-bold px-2 py-1 rounded-lg hover:bg-emerald-200/50 transition cursor-pointer"
              aria-label="Dismiss banner"
            >
              ✕
            </button>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="flex min-h-[300px] flex-col items-center justify-center">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-200 border-t-[#2874f0]"></div>
            <p className="mt-3 text-xs sm:text-sm text-gray-500 font-semibold">Loading your orders...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && errorMessage && orders.length === 0 && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-8 text-center shadow-xs">
            <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500 text-2xl">
              ⚠️
            </div>
            <h3 className="text-base sm:text-lg font-bold text-gray-800">
              Unable to load orders
            </h3>
            <p className="mt-1 max-w-md text-xs sm:text-sm text-gray-500">
              {errorMessage}
            </p>
            <button
              type="button"
              onClick={fetchOrders}
              className="mt-4 rounded-xl bg-[#2874f0] px-6 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-blue-700 active:scale-95 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY ORDERS */}
        {!loading && !errorMessage && orders.length === 0 && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl sm:rounded-3xl border border-gray-200 bg-white px-6 py-12 text-center shadow-xs">
            <div className="mb-4 text-5xl">📦</div>
            <h3 className="text-base sm:text-lg font-bold text-gray-800">
              No orders yet
            </h3>
            <p className="mt-1 max-w-sm text-xs sm:text-sm text-gray-500">
              You haven't placed any orders yet. Discover timeless styles in our collection!
            </p>
          </div>
        )}

        {/* ORDERS LIST */}
        {!loading && orders.length > 0 && (
          <div className="space-y-4 sm:space-y-6">
            {orders.map((order, orderIndex) => {
              const statusInfo = getStatusInfo(order.status);
              const orderItems = Array.isArray(order.items) ? order.items : [];

              return (
                <div
                  key={order._id || orderIndex}
                  className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-xs transition-shadow duration-200 hover:shadow-md"
                >
                  {/* ORDER HEADER */}
                  <div className="flex flex-col gap-2 border-b border-gray-100 bg-blue-50/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Order ID
                      </p>
                      <p className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-gray-800 truncate">
                        {order._id || "-"}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div
                        className={`rounded-full px-2.5 py-0.5 text-[11px] sm:text-xs font-bold border border-current ${statusInfo.lightColor} ${statusInfo.textColor}`}
                      >
                        {statusInfo.label}
                      </div>

                      <div className="text-[11px] sm:text-xs text-gray-500 font-medium">
                        {formatDate(order.date || order.createdAt)}
                      </div>
                    </div>
                  </div>

                  {/* ORDER ITEMS */}
                  <div className="divide-y divide-gray-100">
                    {orderItems.map((item, itemIndex) => {
                      const imageUrl = getOrderItemImage(item);
                      const quantity = getQuantity(item);
                      const size = getSize(item);

                      return (
                        <div
                          key={item._id || `${order._id}-${itemIndex}`}
                          className="p-3.5 sm:p-5"
                        >
                          <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
                            {/* Product Information */}
                            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                              <div className="h-20 w-16 sm:h-24 sm:w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50 border border-gray-100">
                                {imageUrl ? (
                                  <img
                                    src={imageUrl}
                                    alt={item.name || "Product"}
                                    className="h-full w-full object-cover"
                                    onError={(event) => {
                                      event.currentTarget.style.display = "none";
                                    }}
                                  />
                                ) : (
                                  <div className="flex h-full w-full items-center justify-center text-[10px] text-gray-400">
                                    No Image
                                  </div>
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <h3 className="text-xs sm:text-sm md:text-base font-bold text-gray-900 truncate">
                                  {item.name || "Product"}
                                </h3>

                                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                                  <span>
                                    Price:{" "}
                                    <strong className="font-bold text-gray-900">
                                      {currencySymbol}
                                      {formatPrice(item.price)}
                                    </strong>
                                  </span>

                                  <span>
                                    Qty:{" "}
                                    <strong className="font-bold text-gray-800">
                                      {quantity}
                                    </strong>
                                  </span>

                                  <span className="bg-sky-50 text-[#2874f0] border border-sky-200 px-1.5 py-0.2 rounded font-bold text-[10px]">
                                    Size: {size}
                                  </span>
                                </div>

                                <p className="mt-1 text-[11px] text-gray-400">
                                  Ordered on {formatDate(order.date || order.createdAt)}
                                </p>
                              </div>
                            </div>

                            {/* Status & Track Button */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-gray-100 pt-3 md:border-t-0 md:pt-0">
                              <div className="flex items-center gap-2">
                                <span className="relative flex h-2.5 w-2.5">
                                  <span
                                    className={`absolute inline-flex h-full w-full animate-ping rounded-full ${statusInfo.color} opacity-50`}
                                  ></span>
                                  <span
                                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${statusInfo.color}`}
                                  ></span>
                                </span>

                                <div>
                                  <p className="text-xs sm:text-sm font-bold text-gray-800">
                                    {statusInfo.label}
                                  </p>
                                  <p className="text-[10px] sm:text-xs text-gray-400">
                                    {statusInfo.description}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleTrackOrder(order)}
                                className="w-full sm:w-auto rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-800 transition hover:border-[#2874f0] hover:text-[#2874f0] active:scale-95 cursor-pointer shadow-2xs"
                              >
                                Track Order
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* ORDER FOOTER */}
                  <div className="flex flex-col gap-2 border-t border-gray-100 bg-blue-50/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Your Payment is Successful ✓
                      </span>
                    </div>

                    <div className="text-xs sm:text-sm text-gray-600">
                      Total Paid:{" "}
                      <strong className="text-sm sm:text-base font-black text-gray-900">
                        {currencySymbol}
                        {formatPrice(order.amount)}
                      </strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* TRACK ORDER MODAL */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs px-0 sm:px-4"
          onClick={closeTracking}
        >
          <div
            className="w-full sm:max-w-md max-h-[85vh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl bg-white p-4 sm:p-7 shadow-2xl animate-slideUp sm:animate-fadeIn"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-base sm:text-lg font-black text-gray-900 flex items-center gap-2">
                  <span>🚚 Live Track Delivery</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                </h2>
                <p className="text-[11px] font-mono text-gray-400 mt-0.5">
                  Order #{selectedOrder._id}
                </p>
              </div>

              <button
                type="button"
                onClick={closeTracking}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition cursor-pointer"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Live Status Header */}
            <div className="mt-4 p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-blue-600 uppercase font-bold block">Current Status</span>
                <strong className="text-sm font-black text-[#2874f0]">{selectedOrder.status || "Order Placed"}</strong>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                ✓ Verified Paid
              </span>
            </div>

            {/* Stepper */}
            <div className="mt-5 space-y-4 px-1">
              {statusSteps.map((step, index) => {
                const currentIndex = getStatusIndex(selectedOrder.status);
                const isCompleted = index <= currentIndex;
                const isCurrent = index === currentIndex;

                return (
                  <div key={step} className="flex items-start gap-3.5">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                          isCompleted
                            ? "bg-[#2874f0] text-white"
                            : "bg-gray-200 text-gray-500"
                        } ${isCurrent ? "ring-4 ring-blue-100" : ""}`}
                      >
                        {isCompleted ? "✓" : index + 1}
                      </div>

                      {index < statusSteps.length - 1 && (
                        <div
                          className={`my-1 h-8 w-0.5 ${
                            index < currentIndex
                              ? "bg-[#2874f0]"
                              : "bg-gray-200"
                          }`}
                        />
                      )}
                    </div>

                    <div className="pt-0.5">
                      <p
                        className={`text-xs sm:text-sm font-bold ${
                          isCompleted ? "text-gray-900" : "text-gray-400"
                        }`}
                      >
                        {step}
                      </p>
                      <p className="text-[10px] sm:text-xs text-gray-400">
                        {isCurrent
                          ? "In Progress • Real-time Active"
                          : isCompleted
                          ? "Completed"
                          : "Upcoming Step"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
