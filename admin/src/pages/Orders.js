import React, { useCallback, useEffect, useState, useMemo } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const resolveLiveBaseUrl = (url) => {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    const isLocalhost =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.");

    if (!isLocalhost) {
      if (url && !url.includes("localhost")) {
        return url.replace(/\/+$/, "");
      }
      return "https://forever-ecommerce-kl7z.onrender.com";
    }

    if (url) return url.replace(/\/+$/, "");
    return "http://localhost:5000";
  }
  return "https://forever-ecommerce-kl7z.onrender.com";
};

const STATUS_OPTIONS = [
  "Order Placed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const Orders = ({ token }) => {
  // Safe token resolution with quote stripping
  const activeToken = useMemo(() => {
    let t = token || localStorage.getItem("adminToken") || "";
    if (typeof t === "string") {
      t = t.replace(/^["']|["']$/g, "").trim();
      if (t === "null" || t === "undefined") t = "";
    }
    return t;
  }, [token]);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Search, Filter & Sort States
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest"); // newest | oldest | amount-high | amount-low

  const currencySymbol = currency || "₹";

  // ==========================================
  // FETCH ALL ORDERS
  // ==========================================
  const fetchAllOrders = useCallback(async () => {
    if (!activeToken) {
      setOrders([]);
      return;
    }

    try {
      setLoading(true);

      const baseUrl = resolveLiveBaseUrl(backendUrl);

      const response = await axios.post(
        `${baseUrl}/api/order/list`,
        {},
        {
          headers: {
            token: activeToken,
            Authorization: `Bearer ${activeToken}`,
          },
        }
      );

      if (response.data?.success) {
        const orderList = Array.isArray(response.data.orders)
          ? response.data.orders
          : [];

        // Safe deterministic sort: Newest first by default
        const sortedOrders = [...orderList].sort((a, b) => {
          const dateA = Number(a.date) || new Date(a.date || a.createdAt || 0).getTime() || 0;
          const dateB = Number(b.date) || new Date(b.date || b.createdAt || 0).getTime() || 0;
          return dateB - dateA;
        });

        setOrders(sortedOrders);
      } else {
        setOrders([]);
        toast.error(response.data?.message || "Failed to fetch orders");
      }
    } catch (error) {
      console.error("Fetch Orders Error:", error);

      if (error.response) {
        const message =
          error.response.data?.message || "Failed to fetch orders";
        toast.error(message);

        // Session expired
        if (error.response.status === 401 || error.response.status === 403) {
          localStorage.removeItem("adminToken");
          setOrders([]);
          window.dispatchEvent(new Event("storage"));
        }
      } else if (error.request) {
        toast.error(
          "Backend server is not responding. Please check your backend connection."
        );
      } else {
        toast.error(error.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }, [activeToken]);

  // ==========================================
  // UPDATE ORDER STATUS
  // ==========================================
  const statusHandler = async (newStatus, orderId) => {
    if (!activeToken) {
      toast.error("Admin token not found. Please log in again.");
      return;
    }

    if (!orderId) {
      toast.error("Order ID is missing.");
      return;
    }

    try {
      setUpdatingOrderId(orderId);

      const baseUrl = resolveLiveBaseUrl(backendUrl);

      const response = await axios.post(
        `${baseUrl}/api/order/status`,
        {
          orderId: orderId,
          status: newStatus,
        },
        {
          headers: {
            token: activeToken,
            Authorization: `Bearer ${activeToken}`,
          },
        }
      );

      if (response.data?.success) {
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId
              ? {
                  ...order,
                  status: newStatus,
                }
              : order
          )
        );

        toast.success(
          response.data.message || `Order status updated to "${newStatus}".`
        );
      } else {
        toast.error(response.data?.message || "Failed to update order status.");
      }
    } catch (error) {
      console.error("Update Order Status Error:", error);

      if (error.response) {
        toast.error(
          error.response.data?.message || "Failed to update order status."
        );

        if (error.response.status === 401 || error.response.status === 403) {
          localStorage.removeItem("adminToken");
          window.dispatchEvent(new Event("storage"));
        }
      } else if (error.request) {
        toast.error("Backend server is not responding.");
      } else {
        toast.error(error.message || "Something went wrong.");
      }
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // ==========================================
  // SAFE DATE FORMATTER (HANDLES NUMERIC STRINGS)
  // ==========================================
  const formatDateTime = (dateValue) => {
    if (!dateValue) return "-";

    const num = Number(dateValue);
    const date = !Number.isNaN(num) && num > 1000000000 ? new Date(num) : new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ==========================================
  // COPY ORDER ID HELPER
  // ==========================================
  const copyOrderId = (id) => {
    if (!id) return;
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    toast.info("Order ID copied to clipboard!");
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // ==========================================
  // STATUS COLOR HELPER
  // ==========================================
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "Shipped":
      case "Out for Delivery":
        return "bg-sky-50 text-sky-700 border-sky-200";
      case "Packing":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  // ==========================================
  // FILTERED & SORTED ORDERS
  // ==========================================
  const filteredOrders = useMemo(() => {
    const list = orders.filter((order) => {
      const query = searchTerm.toLowerCase().trim();
      const address = order.address || {};
      const customerName = `${address.firstName || ""} ${
        address.lastName || ""
      }`.toLowerCase();
      const email = (address.email || order.email || "").toLowerCase();
      const city = (address.city || "").toLowerCase();
      const state = (address.state || "").toLowerCase();
      const phone = (address.phone || "").toLowerCase();
      const orderId = String(order._id || "").toLowerCase();

      // Check item names
      const items = Array.isArray(order.items) ? order.items : [];
      const itemNames = items
        .map((i) => (i?.name || "").toLowerCase())
        .join(" ");

      const matchesSearch =
        !query ||
        customerName.includes(query) ||
        email.includes(query) ||
        city.includes(query) ||
        state.includes(query) ||
        phone.includes(query) ||
        orderId.includes(query) ||
        itemNames.includes(query);

      // Status filter
      let matchesStatus = true;
      if (statusFilter !== "all") {
        matchesStatus =
          (order.status || "Order Placed").toLowerCase() ===
          statusFilter.toLowerCase();
      }

      // Safe Boolean check for payment
      const isPaid = order.payment === true || order.payment === "true";

      let matchesPayment = true;
      if (paymentFilter === "paid") {
        matchesPayment = isPaid;
      } else if (paymentFilter === "pending") {
        matchesPayment = !isPaid;
      } else if (paymentFilter !== "all") {
        matchesPayment =
          (order.paymentMethod || "").toLowerCase() ===
          paymentFilter.toLowerCase();
      }

      return matchesSearch && matchesStatus && matchesPayment;
    });

    // Apply sorting
    list.sort((a, b) => {
      const dateA = Number(a.date) || new Date(a.date || a.createdAt || 0).getTime() || 0;
      const dateB = Number(b.date) || new Date(b.date || b.createdAt || 0).getTime() || 0;
      const amountA = Number(a.amount) || 0;
      const amountB = Number(b.amount) || 0;

      switch (sortBy) {
        case "oldest":
          return dateA - dateB;
        case "amount-high":
          return amountB - amountA;
        case "amount-low":
          return amountA - amountB;
        case "newest":
        default:
          return dateB - dateA;
      }
    });

    return list;
  }, [orders, searchTerm, statusFilter, paymentFilter, sortBy]);

  // Statistics
  const totalOrdersCount = orders.length;
  const paidOrdersCount = orders.filter(
    (o) => o.payment === true || o.payment === "true"
  ).length;
  const pendingOrdersCount = orders.filter(
    (o) => !(o.payment === true || o.payment === "true")
  ).length;
  const deliveredOrdersCount = orders.filter(
    (o) => o.status === "Delivered"
  ).length;

  useEffect(() => {
    fetchAllOrders();
  }, [fetchAllOrders]);

  return (
    <div className="w-full max-w-7xl mx-auto pb-20 admin-fade-up">
      {/* ================= HEADER & STATS BANNER ================= */}
      <div className="mb-6 bg-gradient-to-r from-sky-50 via-white to-sky-50/60 p-5 sm:p-6 rounded-2xl border border-sky-100 shadow-sm admin-card-lift">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100/70 text-sky-800 border border-sky-200 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
              Order Fulfillment Center
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
              <span>Order Management</span>
              <span className="text-xs bg-sky-600 text-white px-2.5 py-0.5 rounded-full font-semibold shadow-sm">
                Live Orders
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Track customer orders, verify payment details, and update shipping progress.
            </p>
          </div>

          {/* Stats Pills & Reload */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold bg-sky-50 text-sky-800 px-3 py-1.5 rounded-xl border border-sky-200 shadow-sm">
              Total: <strong>{totalOrdersCount}</strong>
            </span>
            <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Paid: <strong>{paidOrdersCount}</strong>
            </span>
            <span className="text-xs font-semibold bg-amber-50 text-amber-800 px-3 py-1.5 rounded-xl border border-amber-200 shadow-sm">
              Pending: <strong>{pendingOrdersCount}</strong>
            </span>
            <span className="text-xs font-semibold bg-blue-50 text-blue-800 px-3 py-1.5 rounded-xl border border-blue-200 shadow-sm">
              Delivered: <strong>{deliveredOrdersCount}</strong>
            </span>

            <button
              type="button"
              onClick={fetchAllOrders}
              disabled={loading}
              className="text-xs font-semibold bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white px-4 py-2 rounded-xl transition duration-200 shadow-sm hover:shadow shadow-sky-500/20 disabled:opacity-50 cursor-pointer flex items-center gap-1.5 active:scale-95 ml-auto lg:ml-0"
              title="Reload all orders"
            >
              <svg
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span>{loading ? "Refreshing..." : "Refresh Orders"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= SEARCH & STATUS FILTERS ================= */}
      <div className="bg-white border border-sky-100 p-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-3 items-center justify-between shadow-sm">
        {/* Search Input */}
        <div className="relative w-full md:w-80 lg:w-96">
          <input
            type="text"
            placeholder="Search customer, phone, email, city, order ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs sm:text-sm pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition bg-white text-slate-800 placeholder:text-slate-400 font-medium"
          />
          <span className="absolute left-3 top-3 text-sky-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-sm cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        {/* Filters Toolbar */}
        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap justify-end">
          {/* Status Dropdown */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs border border-slate-200 rounded-xl py-2 pl-3 pr-8 bg-white text-slate-700 font-medium focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 cursor-pointer appearance-none"
            >
              <option value="all">All Order Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Payment Method / Status Dropdown */}
          <div className="relative">
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="text-xs border border-slate-200 rounded-xl py-2 pl-3 pr-8 bg-white text-slate-700 font-medium focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 cursor-pointer appearance-none"
            >
              <option value="all">All Payments</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="cod">COD (Cash on Delivery)</option>
              <option value="stripe">Stripe</option>
              <option value="razorpay">Razorpay</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Sort By Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs border border-slate-200 rounded-xl py-2 pl-3 pr-8 bg-white text-slate-700 font-medium focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 cursor-pointer appearance-none"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="amount-high">Amount: High to Low</option>
              <option value="amount-low">Amount: Low to High</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {(searchTerm || statusFilter !== "all" || paymentFilter !== "all" || sortBy !== "newest") && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
                setPaymentFilter("all");
                setSortBy("newest");
              }}
              className="text-xs text-sky-700 hover:text-sky-800 hover:underline font-semibold cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* ================= ORDER CARDS LIST ================= */}
      {loading && (
        <div className="py-20 text-center bg-white rounded-2xl border border-sky-100 shadow-sm flex flex-col items-center justify-center gap-3">
          <div className="w-9 h-9 border-2 border-sky-100 border-t-sky-500 rounded-full animate-spin" />
          <p className="text-xs font-semibold text-slate-600">
            Loading order fulfillment data...
          </p>
        </div>
      )}

      {!loading && filteredOrders.length === 0 && (
        <div className="py-20 text-center border border-sky-100 bg-white rounded-2xl shadow-sm px-4">
          <div className="text-5xl mb-3">📦</div>
          <p className="font-bold text-slate-800 text-base">No orders found</p>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            No orders match your current filters or no customer orders have been placed yet.
          </p>
        </div>
      )}

      {!loading && filteredOrders.length > 0 && (
        <div className="space-y-4">
          {filteredOrders.map((order, index) => {
            const items = Array.isArray(order.items) ? order.items : [];
            const address = order.address || {};
            const isUpdating = updatingOrderId === order._id;
            const isPaid = order.payment === true || order.payment === "true";

            return (
              <div
                key={order._id || index}
                className="
                  border
                  border-sky-100
                  bg-white
                  p-5 sm:p-6
                  rounded-2xl
                  shadow-sm
                  hover:shadow-md
                  hover:border-sky-300
                  transition-all
                  duration-200
                  text-xs sm:text-sm
                "
              >
                {/* TOP HEADER: Order ID + Date + Copy Button */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                      #{order._id || `ORD-${index + 1}`}
                    </span>
                    {order._id && (
                      <button
                        type="button"
                        onClick={() => copyOrderId(order._id)}
                        className="text-xs text-slate-400 hover:text-sky-600 transition flex items-center gap-1 cursor-pointer"
                        title="Copy Order ID"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <span>{copiedId === order._id ? "Copied!" : "Copy ID"}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Placed: {formatDateTime(order.date || order.createdAt)}</span>
                  </div>
                </div>

                {/* MAIN CONTENT GRID - RESPONSIVE & BALANCED */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  {/* LEFT: Parcel Icon & Products list (md:col-span-6 lg:col-span-5) */}
                  <div className="md:col-span-6 lg:col-span-5 flex gap-3.5">
                    {/* Parcel Icon Badge */}
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shadow-sm">
                      {assets?.parcel_icon ? (
                        <img
                          className="w-7 h-7 object-contain"
                          src={assets.parcel_icon}
                          alt="Parcel"
                        />
                      ) : (
                        <span className="text-xl">📦</span>
                      )}
                    </div>

                    {/* Products details */}
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="space-y-1.5">
                        {items.length > 0 ? (
                          items.map((item, itemIndex) => {
                            const itemImg = Array.isArray(item?.image)
                              ? item.image[0]
                              : item?.image;

                            return (
                              <div
                                key={`${item?._id || item?.name || "product"}-${itemIndex}`}
                                className="flex items-center gap-2 flex-wrap"
                              >
                                {itemImg && (
                                  <img
                                    src={itemImg}
                                    alt={item?.name || "Product"}
                                    className="w-7 h-7 rounded object-cover border border-slate-200"
                                    onError={(e) => {
                                      e.currentTarget.style.display = "none";
                                    }}
                                  />
                                )}
                                <span className="font-bold text-slate-800 text-sm">
                                  {item?.name || "Product"}
                                </span>
                                <span className="text-xs font-semibold text-slate-500">
                                  × {item?.quantity || 1}
                                </span>
                                <span className="text-[11px] font-semibold text-sky-800 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
                                  {item?.size || "Standard"}
                                </span>
                              </div>
                            );
                          })
                        ) : (
                          <p className="text-slate-400 italic">No products detailed</p>
                        )}
                      </div>

                      {/* Customer Details */}
                      <div className="pt-2.5 border-t border-slate-100">
                        <p className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                          <svg className="w-4 h-4 text-sky-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <span>
                            {address.firstName || ""} {address.lastName || ""}
                          </span>
                        </p>

                        <div className="text-slate-500 text-xs mt-1 leading-relaxed">
                          {address.street && <p>{address.street}</p>}
                          <p>
                            {[
                              address.city,
                              address.state,
                              address.country,
                              address.zipcode,
                            ]
                              .filter(Boolean)
                              .join(", ")}
                          </p>
                        </div>

                        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                          {address.phone && (
                            <a
                              href={`tel:${address.phone}`}
                              className="font-semibold text-slate-700 hover:text-sky-600 transition flex items-center gap-1"
                            >
                              <svg className="w-3.5 h-3.5 text-sky-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                              </svg>
                              <span>{address.phone}</span>
                            </a>
                          )}

                          {(address.email || order.email) && (
                            <a
                              href={`mailto:${address.email || order.email}`}
                              className="font-medium text-slate-500 hover:text-sky-600 transition flex items-center gap-1"
                            >
                              <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                              <span>{address.email || order.email}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* MIDDLE: Order Meta & Payment (md:col-span-6 lg:col-span-3) */}
                  <div className="md:col-span-6 lg:col-span-3 space-y-2 bg-slate-50/70 p-3.5 rounded-xl border border-slate-100">
                    <div>
                      <span className="text-[11px] text-slate-400 font-medium block">
                        Items Count:
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        {items.reduce((acc, curr) => acc + (curr.quantity || 1), 0)} items
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] text-slate-400 font-medium block">
                        Payment Method:
                      </span>
                      <span className="text-xs font-semibold text-slate-800">
                        {order.paymentMethod || "COD"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] text-slate-400 font-medium block">
                        Payment Status:
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-bold border ${
                          isPaid
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isPaid ? "bg-emerald-500" : "bg-amber-500"
                          }`}
                        />
                        {isPaid ? "Paid Online" : "Pending / COD"}
                      </span>
                    </div>
                  </div>

                  {/* RIGHT-1: Order Total (md:col-span-6 lg:col-span-2) */}
                  <div className="md:col-span-6 lg:col-span-2 flex flex-col justify-center">
                    <span className="text-xs text-slate-400 font-medium">
                      Order Total:
                    </span>
                    <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                      {currencySymbol}
                      {Number(order.amount || 0).toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className="text-[11px] text-emerald-600 font-semibold mt-1">
                      Free Express Delivery
                    </span>
                  </div>

                  {/* RIGHT-2: Shipping Status & Dropdown (md:col-span-6 lg:col-span-2) */}
                  <div className="md:col-span-6 lg:col-span-2 flex flex-col justify-center gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">
                        Shipping Status
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${getStatusBadgeClass(
                          order.status
                        )}`}
                      >
                        {order.status || "Order Placed"}
                      </span>
                    </div>

                    <div className="relative">
                      <select
                        value={order.status || "Order Placed"}
                        onChange={(e) => statusHandler(e.target.value, order._id)}
                        disabled={isUpdating}
                        className={`
                          w-full
                          py-2.5
                          pl-3
                          pr-8
                          font-semibold
                          text-xs
                          border
                          rounded-xl
                          outline-none
                          transition-all
                          appearance-none
                          cursor-pointer
                          ${
                            isUpdating
                              ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                              : "bg-white text-slate-800 border-slate-200 hover:border-sky-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                          }
                        `}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>

                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
                        {isUpdating ? (
                          <svg className="w-3.5 h-3.5 animate-spin text-sky-500" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                        ) : (
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                      </div>
                    </div>

                    {isUpdating && (
                      <p className="text-[11px] text-sky-600 font-medium animate-pulse">
                        Updating status on server...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
