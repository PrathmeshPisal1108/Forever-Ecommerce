import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const Coupons = ({ token }) => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [type, setType] = useState("percent");
  const [value, setValue] = useState("");
  const [minOrder, setMinOrder] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  const fetchCoupons = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${backendUrl}/api/admin/coupons`, {
        headers: { token, Authorization: `Bearer ${token}` },
      });
      if (res.data?.success) {
        setCoupons(res.data.coupons || []);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load coupons");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchCoupons();
  }, [token, fetchCoupons]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!code.trim() || !value) {
      toast.error("Coupon code and discount value are required");
      return;
    }
    setCreating(true);
    try {
      const res = await axios.post(
        `${backendUrl}/api/admin/coupons`,
        {
          code: code.trim().toUpperCase(),
          type,
          value: Number(value),
          minOrder: Number(minOrder) || 0,
          description: description.trim(),
        },
        { headers: { token, Authorization: `Bearer ${token}` } }
      );
      if (res.data?.success) {
        toast.success(res.data.message || "Coupon created!");
        setCode("");
        setValue("");
        setMinOrder("");
        setDescription("");
        fetchCoupons();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create coupon");
    } finally {
      setCreating(false);
    }
  };

  const handleToggle = async (coupon) => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/admin/coupons/toggle`,
        { id: coupon._id, active: !coupon.active },
        { headers: { token, Authorization: `Bearer ${token}` } }
      );
      if (res.data?.success) {
        toast.success(`Coupon ${!coupon.active ? "activated" : "paused"}`);
        fetchCoupons();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update coupon");
    }
  };

  const handleDelete = async (id, couponCode) => {
    if (!window.confirm(`Delete coupon "${couponCode}"?`)) return;
    try {
      const res = await axios.delete(`${backendUrl}/api/admin/coupons/${id}`, {
        headers: { token, Authorization: `Bearer ${token}` },
      });
      if (res.data?.success) {
        toast.success("Coupon deleted");
        fetchCoupons();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete coupon");
    }
  };

  return (
    <div className="space-y-6 admin-fade-up">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          Coupons &amp; Discounts
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Create promotional discount codes and manage active store offers
        </p>
      </div>

      {/* Create Coupon Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs space-y-4 admin-card-lift"
      >
        <h2 className="text-sm font-black text-slate-800">🎟️ Create New Coupon</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Code (e.g. SAVE25)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold uppercase outline-none focus:border-[#2874f0]"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-[#2874f0] bg-white"
          >
            <option value="percent">Percentage (%)</option>
            <option value="flat">Flat Amount ({currency})</option>
          </select>
          <input
            type="number"
            min="1"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={type === "percent" ? "Discount %" : `Discount ${currency}`}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-[#2874f0]"
          />
          <input
            type="number"
            min="0"
            value={minOrder}
            onChange={(e) => setMinOrder(e.target.value)}
            placeholder={`Min Order (${currency})`}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-[#2874f0]"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-[#2874f0]"
          />
        </div>
        <button
          type="submit"
          disabled={creating}
          className="px-5 py-2.5 rounded-xl bg-[#2874f0] hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer disabled:opacity-60"
        >
          {creating ? "Creating..." : "Create Coupon"}
        </button>
      </form>

      {/* Coupons List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <p className="text-xs text-slate-400">Loading coupons...</p>
        ) : (
          coupons.map((c) => (
            <div
              key={c._id}
              className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-blue-50 border border-blue-200 text-[#2874f0] font-black text-xs tracking-wider">
                    {c.code}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      c.active
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {c.active ? "Active" : "Paused"}
                  </span>
                </div>
                <p className="text-lg font-black text-slate-900">
                  {c.type === "percent" ? `${c.value}% OFF` : `${currency}${c.value} OFF`}
                </p>
                <p className="text-xs text-slate-500">
                  {c.description || "Storewide promotional discount"}
                </p>
                <p className="text-[11px] text-slate-400 font-semibold">
                  Min Order: {currency}
                  {Number(c.minOrder || 0).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleToggle(c)}
                  className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#2874f0] text-xs font-bold cursor-pointer"
                >
                  {c.active ? "Pause" : "Activate"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(c._id, c.code)}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold ml-auto cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Coupons;
