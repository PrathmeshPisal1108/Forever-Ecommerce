import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Categories = ({ token }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [subCategories, setSubCategories] = useState("Topwear, Bottomwear, Winterwear");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${backendUrl}/api/admin/categories`, {
        headers: { token, Authorization: `Bearer ${token}` },
      });
      if (res.data?.success) {
        setCategories(res.data.categories || []);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchCategories();
  }, [token, fetchCategories]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }
    setSaving(true);
    try {
      const res = await axios.post(
        `${backendUrl}/api/admin/categories`,
        {
          id: editingId,
          name: name.trim(),
          description: description.trim(),
          subCategories,
        },
        { headers: { token, Authorization: `Bearer ${token}` } }
      );
      if (res.data?.success) {
        toast.success(res.data.message || "Category saved");
        setName("");
        setDescription("");
        setSubCategories("Topwear, Bottomwear, Winterwear");
        setEditingId(null);
        fetchCategories();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setName(cat.name || "");
    setDescription(cat.description || "");
    setSubCategories(
      Array.isArray(cat.subCategories) ? cat.subCategories.join(", ") : ""
    );
  };

  const handleDelete = async (id, catName) => {
    if (!window.confirm(`Delete category "${catName}"?`)) return;
    try {
      const res = await axios.delete(`${backendUrl}/api/admin/categories/${id}`, {
        headers: { token, Authorization: `Bearer ${token}` },
      });
      if (res.data?.success) {
        toast.success("Category deleted");
        fetchCategories();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete category");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900">
          Categories Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Manage Men, Women, Kids and custom store categories &amp; subcategories
        </p>
      </div>

      {/* Add / Edit Category Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs space-y-4"
      >
        <h2 className="text-sm font-black text-slate-800">
          {editingId ? "✏️ Edit Category" : "➕ Add New Category"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category Name (e.g. Men, Women, Kids)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-[#2874f0]"
          />
          <input
            type="text"
            value={subCategories}
            onChange={(e) => setSubCategories(e.target.value)}
            placeholder="Subcategories (comma separated)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-[#2874f0]"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none focus:border-[#2874f0]"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#2874f0] hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update Category" : "Add Category"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setName("");
                setDescription("");
                setSubCategories("Topwear, Bottomwear, Winterwear");
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Categories Grid */}
      {loading ? (
        <p className="text-xs text-slate-400">Loading categories...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-slate-900">{cat.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2874f0] text-[11px] font-bold">
                    {cat.productCount || 0} products
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {cat.description || "Storefront collection category"}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(cat.subCategories || []).map((sub) => (
                    <span
                      key={sub}
                      className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleEdit(cat)}
                  className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#2874f0] text-xs font-bold cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(cat._id, cat.name)}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold ml-auto cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;
