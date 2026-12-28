import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const Analytics = ({ token }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${backendUrl}/api/admin/dashboard`, {
          headers: { token, Authorization: `Bearer ${token}` },
        });
        if (res.data?.success && res.data?.stats) {
          setStats(res.data.stats);
        }
      } catch (err) {
        toast.error(err?.response?.data?.message || "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchAnalytics();
  }, [token]);

  if (loading) {
    return <p className="text-xs text-slate-400 p-8 text-center">Loading store analytics...</p>;
  }

  const trend = stats?.revenueTrend || [];
  const maxTrend = Math.max(1, ...trend.map((t) => Number(t.revenue || 0)));
  const categoryEntries = Object.entries(stats?.categoryRevenue || {});
  const maxCategoryRev = Math.max(1, ...categoryEntries.map(([, v]) => Number(v || 0)));
  const popular = stats?.popularProducts || [];

  return (
    <div className="space-y-6 admin-fade-up">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          Store Analytics
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Sales charts, category revenue breakdown, and top-performing products
        </p>
      </div>

      {/* Revenue Trend Bar Chart */}
      <div className="bg-white rounded-2xl border border-sky-100 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            📈 Sales &amp; Revenue Trend
          </h2>
          <span className="text-xs font-bold text-[#2874f0]">
            Total: {currency}
            {Number(stats?.totalRevenue || 0).toLocaleString("en-IN")}
          </span>
        </div>

        {trend.length === 0 ? (
          <p className="text-xs text-slate-400 py-8 text-center">
            No order revenue data recorded yet.
          </p>
        ) : (
          <div className="flex items-end gap-3 h-48 pt-4 border-b border-slate-100">
            {trend.map((item) => {
              const heightPct = Math.max(8, Math.round((item.revenue / maxTrend) * 100));
              return (
                <div
                  key={item.label}
                  className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full"
                >
                  <span className="text-[10px] font-bold text-slate-500">
                    {currency}
                    {Number(item.revenue).toLocaleString("en-IN")}
                  </span>
                  <div
                    className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-[#2874f0] to-sky-400 transition-all duration-500"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-[10px] font-bold text-slate-600 pb-1">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Category Revenue + Popular Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Revenue */}
        <div className="bg-white rounded-2xl border border-sky-100 p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            🏷️ Revenue by Category
          </h2>
          {categoryEntries.length === 0 ? (
            <p className="text-xs text-slate-400">No category sales yet.</p>
          ) : (
            <div className="space-y-3">
              {categoryEntries.map(([cat, rev]) => {
                const pct = Math.max(5, Math.round((rev / maxCategoryRev) * 100));
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-700 capitalize">{cat}</span>
                      <span className="text-slate-900">
                        {currency}
                        {Number(rev).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#2874f0] to-sky-400 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Popular Products */}
        <div className="bg-white rounded-2xl border border-sky-100 p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            🔥 Popular Products
          </h2>
          {popular.length === 0 ? (
            <p className="text-xs text-slate-400">No product sales yet.</p>
          ) : (
            <div className="space-y-2.5">
              {popular.map((p, idx) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-[#2874f0] font-black flex items-center justify-center text-[11px] shrink-0">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-800 truncate">{p.name}</p>
                      <p className="text-[10px] text-slate-400">{p.units} units sold</p>
                    </div>
                  </div>
                  <span className="font-black text-slate-900 shrink-0 ml-2">
                    {currency}
                    {Number(p.revenue || 0).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
