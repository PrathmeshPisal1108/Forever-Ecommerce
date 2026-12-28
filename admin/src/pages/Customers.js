import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const Customers = ({ token }) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${backendUrl}/api/admin/customers`, {
          headers: { token, Authorization: `Bearer ${token}` },
        });
        if (res.data?.success) {
          setCustomers(res.data.customers || []);
        }
      } catch (err) {
        toast.error(err?.response?.data?.message || "Failed to load customers");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchCustomers();
  }, [token]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        (c.name || "").toLowerCase().includes(q) ||
        (c.email || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q)
    );
  }, [customers, search]);

  return (
    <div className="space-y-6 admin-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Registered Customers ({customers.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            View customer accounts, contact info, orders count, and lifetime spend
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email or phone..."
          className="w-full sm:w-72 px-3.5 py-2.5 rounded-xl bg-white border border-sky-200 text-xs font-semibold outline-none focus:border-[#2874f0]"
        />
      </div>

      <div className="bg-white rounded-2xl border border-sky-100 shadow-xs overflow-hidden">
        {loading ? (
          <p className="text-xs text-slate-400 p-8 text-center">Loading customers...</p>
        ) : filtered.length === 0 ? (
          <p className="text-xs text-slate-400 p-8 text-center">No matching customers found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-sky-50/60 border-b border-sky-100 text-[10px] uppercase text-slate-500">
                <tr>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Phone</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Orders</th>
                  <th className="py-3 px-4">Total Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((c) => (
                  <tr key={c._id} className="hover:bg-sky-50/30">
                    <td className="py-3 px-4 font-bold text-slate-900">{c.name}</td>
                    <td className="py-3 px-4 text-slate-600">{c.email}</td>
                    <td className="py-3 px-4 text-slate-500">{c.phone || "—"}</td>
                    <td className="py-3 px-4 text-slate-500">
                      {[c.city, c.state].filter(Boolean).join(", ") || "—"}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#2874f0] font-bold">
                        {c.ordersCount || 0}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-black text-slate-900">
                      {currency}
                      {Number(c.totalSpent || 0).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Customers;
