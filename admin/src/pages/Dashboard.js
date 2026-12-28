import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const Dashboard = ({ token }) => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    statusBreakdown: {},
    recentOrders: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${backendUrl}/api/admin/dashboard`, {
          headers: { token, Authorization: `Bearer ${token}` },
        });
        if (res.data?.success && res.data?.stats) {
          setStats(res.data.stats);
        }
      } catch (err) {
        toast.error(err?.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchDashboard();
  }, [token]);

  const cards = [
    {
      label: "Total Revenue",
      value: `${currency}${Number(stats.totalRevenue || 0).toLocaleString("en-IN")}`,
      sub: "Confirmed non-cancelled orders",
      icon: "💰",
      accent: "from-blue-600 to-indigo-600",
    },
    {
      label: "Total Sales",
      value: Number(stats.totalSales || 0).toLocaleString("en-IN"),
      sub: "Units sold across catalog",
      icon: "🛍️",
      accent: "from-emerald-500 to-teal-600",
    },
    {
      label: "Total Orders",
      value: Number(stats.totalOrders || 0).toLocaleString("en-IN"),
      sub: "All customer orders",
      icon: "📦",
      accent: "from-amber-500 to-orange-600",
    },
    {
      label: "Customers",
      value: Number(stats.totalCustomers || 0).toLocaleString("en-IN"),
      sub: "Registered accounts",
      icon: "👥",
      accent: "from-purple-500 to-pink-600",
    },
  ];

  return (
    <div className="space-y-6 admin-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">Store Dashboard</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Real-time overview of revenue, sales, orders, and customers
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/add"
            className="px-4 py-2 rounded-xl bg-[#2874f0] hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition"
          >
            + Add Product
          </Link>
          <Link
            to="/analytics"
            className="px-4 py-2 rounded-xl bg-white border border-sky-200 text-[#2874f0] hover:bg-sky-50 text-xs font-bold transition"
          >
            View Analytics →
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs admin-card-lift"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {card.label}
              </span>
              <span
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center text-base shadow-xs`}
              >
                {card.icon}
              </span>
            </div>
            <p className="text-2xl font-black text-slate-900">
              {loading ? "…" : card.value}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* Order Status Breakdown + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-sky-100 p-5 shadow-xs space-y-4">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            Orders by Status
          </h2>
          <div className="space-y-2.5">
            {[
              "Order Placed",
              "Processing",
              "Shipped",
              "Out for Delivery",
              "Delivered",
              "Cancelled",
            ].map((status) => {
              const count = stats.statusBreakdown?.[status] || 0;
              return (
                <div
                  key={status}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs"
                >
                  <span className="font-bold text-slate-700">{status}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-sky-100 font-black text-[#2874f0]">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl border border-sky-100 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              Recent Orders
            </h2>
            <Link
              to="/orders"
              className="text-xs font-bold text-[#2874f0] hover:underline"
            >
              Manage All Orders →
            </Link>
          </div>

          {loading ? (
            <p className="text-xs text-slate-400 py-8 text-center">Loading recent orders...</p>
          ) : stats.recentOrders.length === 0 ? (
            <p className="text-xs text-slate-400 py-8 text-center">No orders placed yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px]">
                    <th className="py-2 pr-3">Customer</th>
                    <th className="py-2 px-3">Amount</th>
                    <th className="py-2 px-3">Payment</th>
                    <th className="py-2 pl-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.recentOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-sky-50/30">
                      <td className="py-2.5 pr-3 font-bold text-slate-800">
                        {order.address?.firstName
                          ? `${order.address.firstName} ${order.address.lastName || ""}`
                          : "Customer"}
                      </td>
                      <td className="py-2.5 px-3 font-black text-slate-900">
                        {currency}
                        {Number(order.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="py-2.5 px-3 text-slate-500">
                        {order.paymentMethod || "COD"}
                      </td>
                      <td className="py-2.5 pl-3">
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#2874f0] font-bold text-[10px]">
                          {order.status || "Order Placed"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
