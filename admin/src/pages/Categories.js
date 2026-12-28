import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { products as assetProducts } from "../assets/assets";
import { CATEGORY_CATALOG } from "./Add";

const matchesCollectionCategory = (item, targetCatId) => {
  if (!targetCatId || targetCatId === "all") return true;
  const selectedCat = targetCatId.trim().toLowerCase();
  const productCategory = String(item?.category || "").trim().toLowerCase();
  const productSubCategory = String(item?.subCategory || "").trim().toLowerCase();

  if (selectedCat === "mobiles") {
    return productCategory === "mobiles" || productSubCategory === "smartphones";
  }
  if (selectedCat === "laptops") {
    return (
      productSubCategory === "laptops" ||
      (productCategory === "electronics" && productSubCategory === "laptops")
    );
  }
  if (selectedCat === "electronics") {
    return productCategory === "electronics";
  }
  if (selectedCat === "appliances") {
    return (
      productCategory === "appliances" ||
      productSubCategory.includes("tv") ||
      productSubCategory.includes("kitchen")
    );
  }
  if (selectedCat === "sports") {
    return productCategory === "sports" || productSubCategory.includes("sports");
  }
  if (selectedCat === "toys") {
    return productCategory === "toys" || productSubCategory.includes("toys");
  }
  if (selectedCat === "furniture" || selectedCat === "home") {
    return (
      productCategory === "furniture" ||
      productCategory === "home" ||
      productSubCategory.includes("furniture")
    );
  }
  if (selectedCat === "fashion") {
    return (
      productCategory === "fashion" ||
      ["men", "women", "kids"].includes(productCategory)
    );
  }
  if (selectedCat === "men") return productCategory === "men";
  if (selectedCat === "women") return productCategory === "women";
  if (selectedCat === "kids") {
    return (
      productCategory === "kids" ||
      productCategory === "toys" ||
      productSubCategory.includes("toys")
    );
  }
  if (selectedCat === "footwear") {
    return (
      productCategory === "footwear" ||
      productSubCategory.includes("footwear") ||
      productSubCategory.includes("shoe")
    );
  }
  return selectedCat === productCategory;
};

const Categories = ({ token }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [selectedCategoryName, setSelectedCategoryName] = useState("Men");
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [subCategories, setSubCategories] = useState("Topwear, Bottomwear, Winterwear");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const [catRes, prodRes, delRes] = await Promise.allSettled([
        axios.get(`${backendUrl}/api/admin/categories`, {
          headers: { token, Authorization: `Bearer ${token}` },
        }),
        axios.get(`${backendUrl}/api/product/list`),
        axios.get(`${backendUrl}/api/product/deleted`),
      ]);

      const dbCats =
        catRes.status === "fulfilled" && catRes.value?.data?.success
          ? catRes.value.data.categories || []
          : [];

      const backendProds =
        prodRes.status === "fulfilled" &&
        prodRes.value?.data?.success &&
        Array.isArray(prodRes.value.data.products)
          ? prodRes.value.data.products
          : [];

      const deletedIdSet =
        delRes.status === "fulfilled" && delRes.value?.data?.success
          ? new Set((delRes.value.data.deletedIds || []).map(String))
          : new Set();
      const deletedNameSet =
        delRes.status === "fulfilled" && delRes.value?.data?.success
          ? new Set(
              (delRes.value.data.deletedNames || []).map((n) =>
                String(n).trim().toLowerCase()
              )
            )
          : new Set();

      // Deduplicate by ID & normalized name (mirrors List.js and Collection.js)
      const combinedMap = new Map();
      const nameToKey = new Map();

      (Array.isArray(assetProducts) ? assetProducts : []).forEach((assetItem) => {
        if (!assetItem || !(assetItem._id || assetItem.id)) return;
        const assetId = String(assetItem._id || assetItem.id);
        const normName = String(assetItem.name || "").trim().toLowerCase();
        if (deletedIdSet.has(assetId) || (normName && deletedNameSet.has(normName))) {
          return;
        }
        if (normName && nameToKey.has(normName)) {
          const oldKey = nameToKey.get(normName);
          if (oldKey !== assetId) combinedMap.delete(oldKey);
        }
        combinedMap.set(assetId, { ...assetItem, _id: assetId });
        if (normName) nameToKey.set(normName, assetId);
      });

      [...backendProds].reverse().forEach((item) => {
        if (!item || !item._id) return;
        const id = String(item._id);
        const normName = String(item.name || "").trim().toLowerCase();
        if (normName && nameToKey.has(normName)) {
          const oldKey = nameToKey.get(normName);
          if (oldKey !== id) combinedMap.delete(oldKey);
        }
        combinedMap.set(id, { ...item, _id: id });
        if (normName) nameToKey.set(normName, id);
      });

      const mergedProds = Array.from(combinedMap.values());
      setAllProducts(mergedProds);

      // Merge DB categories with CATEGORY_CATALOG + Laptops so all 17 departments appear
      const catMap = new Map();
      Object.entries(CATEGORY_CATALOG).forEach(([key, cfg]) => {
        catMap.set(key.toLowerCase(), {
          _id: `catalog-${key}`,
          isCatalogDefault: true,
          name: key,
          label: cfg.label,
          description: `${cfg.subCategories.length} subcategories`,
          subCategories: cfg.subCategories,
        });
      });

      if (!catMap.has("laptops")) {
        catMap.set("laptops", {
          _id: "catalog-Laptops",
          isCatalogDefault: true,
          name: "Laptops",
          label: "💻 Laptops",
          description: "Laptops & Ultrabooks",
          subCategories: ["Laptops"],
        });
      }

      dbCats.forEach((c) => {
        const k = String(c.name || "").trim().toLowerCase();
        const existing = catMap.get(k);
        catMap.set(k, {
          ...(existing || {}),
          ...c,
          isCatalogDefault: false,
          subCategories:
            Array.isArray(c.subCategories) && c.subCategories.length > 0
              ? c.subCategories
              : existing?.subCategories || [],
        });
      });

      const mergedCats = Array.from(catMap.values()).map((cat) => {
        const count = mergedProds.filter((p) =>
          matchesCollectionCategory(p, cat.name)
        ).length;
        return { ...cat, productCount: count };
      });

      setCategories(mergedCats);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, [token]);

  const selectedCategoryProducts = useMemo(() => {
    if (!selectedCategoryName) return [];
    return allProducts.filter((p) =>
      matchesCollectionCategory(p, selectedCategoryName)
    );
  }, [allProducts, selectedCategoryName]);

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
    <div className="space-y-6 admin-fade-up">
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
        className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs space-y-4 admin-card-lift"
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
                  onClick={() => setSelectedCategoryName(cat.name)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                >
                  View Products ({cat.productCount || 0})
                </button>
                <button
                  type="button"
                  onClick={() => handleEdit(cat)}
                  className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#2874f0] text-xs font-bold cursor-pointer"
                >
                  Edit
                </button>
                {!cat.isCatalogDefault && (
                  <button
                    type="button"
                    onClick={() => handleDelete(cat._id, cat.name)}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold ml-auto cursor-pointer"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Selected Category Products Section */}
      {selectedCategoryName && (
        <div className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-black text-slate-900">
                {selectedCategoryName} Products ({selectedCategoryProducts.length})
              </h2>
              <p className="text-xs text-slate-500">
                All products in {selectedCategoryName}. Click Edit in Product List to modify price, image, or sizes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/list")}
              className="px-4 py-2 rounded-xl bg-[#2874f0] hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              Edit in Product List →
            </button>
          </div>

          {selectedCategoryProducts.length === 0 ? (
            <p className="text-xs text-slate-400 py-4">
              No products found in {selectedCategoryName} yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {selectedCategoryProducts.map((prod, idx) => {
                const img = Array.isArray(prod.image) ? prod.image[0] : prod.image;
                return (
                  <div
                    key={prod._id || prod.id || idx}
                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-200/80 bg-slate-50/50"
                  >
                    <img
                      src={img}
                      alt={prod.name}
                      className="w-12 h-12 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">{prod.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {prod.subCategory || "General"} • {currency || "₹"}
                        {Number(prod.price || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Categories;
