import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Reviews = ({ token }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${backendUrl}/api/admin/reviews`, {
        headers: { token, Authorization: `Bearer ${token}` },
      });
      if (res.data?.success) {
        setReviews(res.data.reviews || []);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchReviews();
  }, [token, fetchReviews]);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/admin/reviews/status`,
        { id, status },
        { headers: { token, Authorization: `Bearer ${token}` } }
      );
      if (res.data?.success) {
        toast.success(`Review ${status}`);
        fetchReviews();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update review");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer review?")) return;
    try {
      const res = await axios.delete(`${backendUrl}/api/admin/reviews/${id}`, {
        headers: { token, Authorization: `Bearer ${token}` },
      });
      if (res.data?.success) {
        toast.success("Review deleted");
        fetchReviews();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete review");
    }
  };

  const filtered =
    filter === "all" ? reviews : reviews.filter((r) => r.status === filter);

  return (
    <div className="space-y-6 admin-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Customer Reviews ({reviews.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Approve, hide, or remove customer product reviews
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {["all", "approved", "pending", "hidden"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border transition cursor-pointer ${
                filter === tab
                  ? "bg-[#2874f0] text-white border-[#2874f0]"
                  : "bg-white text-slate-600 border-sky-100 hover:border-blue-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {loading ? (
          <p className="text-xs text-slate-400">Loading reviews...</p>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-sky-100 p-8 text-center text-xs text-slate-400">
            No reviews in this category.
          </div>
        ) : (
          filtered.map((rev) => (
            <div
              key={rev._id}
              className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center flex-wrap gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-black">
                    {rev.rating} ★
                  </span>
                  <span className="text-xs font-black text-slate-900">
                    {rev.customerName}
                  </span>
                  <span className="text-[11px] text-slate-400">on</span>
                  <span className="text-xs font-bold text-[#2874f0]">
                    {rev.productName}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                      rev.status === "approved"
                        ? "bg-emerald-50 text-emerald-700"
                        : rev.status === "pending"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {rev.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {rev.status !== "approved" && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(rev._id, "approved")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold cursor-pointer"
                  >
                    Approve
                  </button>
                )}
                {rev.status !== "hidden" && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(rev._id, "hidden")}
                    className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold cursor-pointer"
                  >
                    Hide
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(rev._id)}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold cursor-pointer"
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

export default Reviews;
