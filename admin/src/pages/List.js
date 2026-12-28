import React, { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { assets, products as assetProducts } from "../assets/assets";
import { CATEGORY_CATALOG, BRAND_OPTIONS, getSizesForCategoryAndSub } from "./Add";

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

const STORAGE_STOCK_KEY = "forever_admin_stock_overrides";

const COLLECTION_CATEGORIES = [
  { id: "all", label: "All Products", emoji: "🛍️" },
  { id: "Mobiles", label: "Mobiles", emoji: "📱" },
  { id: "Laptops", label: "Laptops", emoji: "💻" },
  { id: "Electronics", label: "Electronics", emoji: "🎧" },
  { id: "Appliances", label: "Appliances", emoji: "📺" },
  { id: "Fashion", label: "Fashion", emoji: "👗" },
  { id: "Men", label: "Men", emoji: "👔" },
  { id: "Women", label: "Women", emoji: "👚" },
  { id: "Kids", label: "Kids", emoji: "🧒" },
  { id: "Footwear", label: "Footwear", emoji: "👟" },
  { id: "Sports", label: "Sports", emoji: "⚽" },
  { id: "Toys", label: "Toys", emoji: "🧸" },
  { id: "Furniture", label: "Furniture", emoji: "🛋️" },
  { id: "Beauty", label: "Beauty", emoji: "💄" },
  { id: "Auto Accessories", label: "Auto Accessories", emoji: "🏍️" },
  { id: "Books", label: "Books", emoji: "📚" },
  { id: "2 Wheelers", label: "2 Wheelers", emoji: "🛵" },
  { id: "Food & Health", label: "Food & Health", emoji: "🍯" },
];

const CATEGORY_ORDER = COLLECTION_CATEGORIES.reduce((acc, cat, idx) => {
  if (cat.id !== "all") acc[cat.id.toLowerCase()] = idx;
  return acc;
}, {});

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

const List = ({ token }) => {
  
  const activeToken =
    token || localStorage.getItem("adminToken") || "";

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingStockId, setUpdatingStockId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [customSizeInput, setCustomSizeInput] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const normalizeSizesList = (rawSizes) => {
    if (!rawSizes) return [];
    if (Array.isArray(rawSizes)) {
      return rawSizes.map((s) => String(s).trim()).filter(Boolean);
    }
    if (typeof rawSizes === "string") {
      const trimmed = rawSizes.trim();
      if (!trimmed) return [];
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((s) => String(s).trim()).filter(Boolean);
        }
      } catch {
        // fallback to comma-separated
      }
      return trimmed
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    return [];
  };

  const handleOpenEdit = (item) => {
    const rawImgs = Array.isArray(item.image)
      ? item.image
      : item.image
      ? [item.image]
      : [];
    const existingSlots = [0, 1, 2, 3].map((idx) => rawImgs[idx] || "");
    const initialSizes = normalizeSizesList(item.sizes);

    setCustomSizeInput("");
    setEditingProduct({
      id: item._id || item.id,
      isAssetOnly: Boolean(item.isAssetOnly),
      name: item.name || "",
      price: item.price !== undefined && item.price !== null ? item.price : "",
      category: item.category || "Men",
      subCategory: item.subCategory || "Topwear",
      brand: item.brand || "",
      description: item.description || "",
      sizes: initialSizes,
      bestseller: Boolean(item.bestseller),
      inStock: item.inStock !== false,
      existingImages: existingSlots,
      newImageFiles: [null, null, null, null],
      previewUrls: existingSlots.map((img) => (img ? getProductImage(img) : "")),
    });
  };

  const handleEditCategoryChange = (newCat) => {
    const config = CATEGORY_CATALOG[newCat];
    setEditingProduct((prev) => {
      if (!prev) return prev;
      const validSubs = config?.subCategories || [];
      const nextSub =
        validSubs.length > 0 && !validSubs.includes(prev.subCategory)
          ? validSubs[0]
          : prev.subCategory;
      return {
        ...prev,
        category: newCat,
        subCategory: nextSub,
      };
    });
  };

  const handleToggleEditSize = (sizeVal) => {
    setEditingProduct((prev) => {
      if (!prev) return prev;
      const current = prev.sizes || [];
      const exists = current.includes(sizeVal);
      return {
        ...prev,
        sizes: exists
          ? current.filter((s) => s !== sizeVal)
          : [...current, sizeVal],
      };
    });
  };

  const handleAddCustomEditSize = () => {
    const val = customSizeInput.trim();
    if (!val) return;
    setEditingProduct((prev) => {
      if (!prev) return prev;
      const current = prev.sizes || [];
      if (current.includes(val)) return prev;
      return {
        ...prev,
        sizes: [...current, val],
      };
    });
    setCustomSizeInput("");
  };

  const handleEditImageChange = (slotIdx, file) => {
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setEditingProduct((prev) => {
      if (!prev) return prev;
      const nextExisting = [...prev.existingImages];
      const nextFiles = [...prev.newImageFiles];
      const nextPreviews = [...prev.previewUrls];
      nextExisting[slotIdx] = "";
      nextFiles[slotIdx] = file;
      nextPreviews[slotIdx] = preview;
      return {
        ...prev,
        existingImages: nextExisting,
        newImageFiles: nextFiles,
        previewUrls: nextPreviews,
      };
    });
  };

  const handleRemoveEditImage = (slotIdx) => {
    setEditingProduct((prev) => {
      if (!prev) return prev;
      const nextExisting = [...prev.existingImages];
      const nextFiles = [...prev.newImageFiles];
      const nextPreviews = [...prev.previewUrls];
      nextExisting[slotIdx] = "";
      nextFiles[slotIdx] = null;
      nextPreviews[slotIdx] = "";
      return {
        ...prev,
        existingImages: nextExisting,
        newImageFiles: nextFiles,
        previewUrls: nextPreviews,
      };
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingProduct?.id || !editingProduct.name.trim()) {
      toast.error("Product name is required");
      return;
    }

    const activeToken = (
      token ||
      localStorage.getItem("adminToken") ||
      ""
    )
      .replace(/^["']|["']$/g, "")
      .trim();

    if (!activeToken) {
      toast.error("Admin session expired. Please login again.");
      return;
    }

    setSavingEdit(true);
    try {
      const baseUrl = resolveLiveBaseUrl(backendUrl);
      const formData = new FormData();
      formData.append("id", editingProduct.id);
      formData.append("name", editingProduct.name.trim());
      formData.append("price", Number(editingProduct.price) || 0);
      formData.append("category", editingProduct.category);
      formData.append("subCategory", editingProduct.subCategory);
      formData.append("brand", editingProduct.brand || "");
      formData.append("description", editingProduct.description);
      formData.append("sizes", JSON.stringify(editingProduct.sizes || []));
      formData.append("bestseller", String(editingProduct.bestseller));
      formData.append("inStock", String(editingProduct.inStock));
      formData.append("existingImages", JSON.stringify(editingProduct.existingImages));

      editingProduct.newImageFiles.forEach((file, idx) => {
        if (file) {
          formData.append(`image${idx + 1}`, file);
        }
      });

      const res = await axios.post(`${baseUrl}/api/product/update`, formData, {
        headers: {
          token: activeToken,
          Authorization: `Bearer ${activeToken}`,
        },
      });
      if (res.data?.success) {
        saveStockOverride(editingProduct.id, editingProduct.inStock);
        if (res.data?.product?._id) {
          saveStockOverride(String(res.data.product._id), editingProduct.inStock);
        }
        toast.success("Product updated successfully!");
        try {
          localStorage.setItem("forever_product_updated", String(Date.now()));
          const bc = new BroadcastChannel("forever_product_channel");
          bc.postMessage({ type: "PRODUCT_UPDATED", id: editingProduct.id });
          bc.close();
        } catch {}
        setEditingProduct(null);
        fetchList();
      } else {
        toast.error(res.data?.message || "Failed to update product");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not update product");
    } finally {
      setSavingEdit(false);
    }
  };

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState("all"); // 'all' | 'inStock' | 'outOfStock'
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [subCategoryFilter, setSubCategoryFilter] = useState("all");

  const currencySymbol = currency || "₹";

  // Read saved stock overrides from localStorage
  const getSavedStockOverrides = () => {
    try {
      const saved = localStorage.getItem(STORAGE_STOCK_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  };

  // Save stock override to localStorage + notify all listeners
  const saveStockOverride = (productId, inStockStatus) => {
    try {
      const current = getSavedStockOverrides();
      current[productId] = inStockStatus;
      localStorage.setItem(STORAGE_STOCK_KEY, JSON.stringify(current));

      // 1. Custom event — same tab
      window.dispatchEvent(
        new CustomEvent("stockChange", {
          detail: { productId, inStock: inStockStatus },
        })
      );

      // 2. BroadcastChannel — cross-tab instant notification
      try {
        if (typeof BroadcastChannel !== "undefined") {
          const bc = new BroadcastChannel("forever_stock_channel");
          bc.postMessage({ productId, inStock: inStockStatus });
          setTimeout(() => {
            try {
              bc.close();
            } catch {}
          }, 200);
        }
      } catch {}

      // 3. Storage event
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      console.warn("Could not save stock override to localStorage:", err);
    }
  };

  // ================= FETCH & MERGE ALL PRODUCTS =================
  const fetchList = useCallback(async () => {
    try {
      setLoading(true);

      const stockOverrides = getSavedStockOverrides();
      let backendProducts = [];
      let deletedIdSet = new Set();
      let deletedNameSet = new Set();

      const baseUrl = resolveLiveBaseUrl(backendUrl);

      try {
        const [listRes, delRes] = await Promise.allSettled([
          axios.get(`${baseUrl}/api/product/list`),
          axios.get(`${baseUrl}/api/product/deleted`),
        ]);
        if (
          listRes.status === "fulfilled" &&
          listRes.value?.data?.success &&
          Array.isArray(listRes.value.data.products)
        ) {
          backendProducts = listRes.value.data.products;
        }
        if (delRes.status === "fulfilled" && delRes.value?.data?.success) {
          deletedIdSet = new Set((delRes.value.data.deletedIds || []).map(String));
          deletedNameSet = new Set(
            (delRes.value.data.deletedNames || []).map((n) => String(n).trim().toLowerCase())
          );
        }
      } catch (apiErr) {
        console.warn(
          "Backend API offline or unreachable, loading assets products:",
          apiErr.message
        );
      }

      // Map backend products
      const mappedBackend = backendProducts.map((item) => {
        const itemId = String(item._id || item.id);
        const overrideStock = stockOverrides[itemId];
        return {
          ...item,
          _id: itemId,
          inStock:
            overrideStock !== undefined
              ? Boolean(overrideStock)
              : item.inStock !== undefined
              ? Boolean(item.inStock)
              : true,
          isAssetOnly: false,
        };
      });

      // Deduplicate by ID and normalized name (mirrors storefront Collection.js & ShopContext.js)
      const combinedMap = new Map();
      const nameToKey = new Map();

      (Array.isArray(assetProducts) ? assetProducts : []).forEach((assetItem) => {
        if (!assetItem || !(assetItem._id || assetItem.id)) return;
        const assetId = String(assetItem._id || assetItem.id);
        const normName = (assetItem.name || "").trim().toLowerCase();
        if (deletedIdSet.has(assetId) || (normName && deletedNameSet.has(normName))) {
          return;
        }
        if (normName && nameToKey.has(normName)) {
          const oldKey = nameToKey.get(normName);
          if (oldKey !== assetId) {
            combinedMap.delete(oldKey);
          }
        }
        const overrideStock = stockOverrides[assetId];
        combinedMap.set(assetId, {
          ...assetItem,
          _id: assetId,
          inStock:
            overrideStock !== undefined
              ? Boolean(overrideStock)
              : assetItem.inStock !== undefined
              ? Boolean(assetItem.inStock)
              : true,
          isAssetOnly: true,
        });
        if (normName) nameToKey.set(normName, assetId);
      });

      [...mappedBackend].reverse().forEach((item) => {
        if (!item || !item._id) return;
        const id = String(item._id);
        const normName = (item.name || "").trim().toLowerCase();
        if (normName && nameToKey.has(normName)) {
          const oldKey = nameToKey.get(normName);
          if (oldKey !== id) {
            combinedMap.delete(oldKey);
          }
        }
        combinedMap.set(id, item);
        if (normName) nameToKey.set(normName, id);
      });

      const combined = Array.from(combinedMap.values());

      setList(combined);
    } catch (error) {
      console.error("Fetch Products Error:", error);
      toast.error("Failed to load products list.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ================= TOGGLE STOCK AVAILABILITY =================
  const handleToggleStock = async (product) => {
    const productId = String(product._id || product.id);
    if (!productId) {
      toast.error("Product ID is missing.");
      return;
    }

    const currentStock =
      product.inStock !== undefined ? Boolean(product.inStock) : true;
    const newStock = !currentStock;

    // 1. Optimistic UI update
    setList((prevList) =>
      prevList.map((item) =>
        String(item._id || item.id) === productId
          ? { ...item, inStock: newStock }
          : item
      )
    );

    // 2. Persist to localStorage
    saveStockOverride(productId, newStock);

    try {
      setUpdatingStockId(productId);

      if (activeToken) {
        try {
          const baseUrl = resolveLiveBaseUrl(backendUrl);
          const response = await axios.post(
            `${baseUrl}/api/product/stock`,
            {
              id: productId,
              productId: productId,
              name: product.name || "",
              inStock: newStock,
            },
            {
              headers: {
                token: activeToken,
                Authorization: `Bearer ${activeToken}`,
              },
            }
          );

          if (response.data && response.data.success) {
            toast.success(
              `"${product.name || "Product"}" is now ${
                newStock
                  ? "In Stock (Available)"
                  : "Out of Stock (Unavailable)"
              }`
            );
          } else {
            toast.info(
              `Stock updated to ${
                newStock ? "In Stock" : "Out of Stock"
              } (Saved locally)`
            );
          }
        } catch (apiErr) {
          console.warn("Backend stock sync failed (offline):", apiErr.message);
          toast.info(
            `"${product.name || "Product"}" marked ${
              newStock ? "In Stock" : "Out of Stock"
            } (Saved locally)`
          );
        }
      } else {
        toast.success(
          `"${product.name || "Product"}" is now ${
            newStock ? "In Stock (Available)" : "Out of Stock (Unavailable)"
          }`
        );
      }
    } finally {
      setUpdatingStockId(null);
    }
  };

  // ================= REMOVE PRODUCT =================
  const removeProduct = async (id) => {
    if (!id) {
      toast.error("Product ID is missing.");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to remove this product from the catalog?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const targetProduct = list.find(
        (p) => String(p._id || p.id) === String(id)
      );

      if (activeToken) {
        const baseUrl = resolveLiveBaseUrl(backendUrl);
        const response = await axios.post(
          `${baseUrl}/api/product/remove`,
          { id, name: targetProduct?.name || "" },
          {
            headers: {
              token: activeToken,
              Authorization: `Bearer ${activeToken}`,
            },
          }
        );

        if (response.data && response.data.success) {
          toast.success(
            response.data.message || "Product removed successfully."
          );
        }
      } else {
        toast.success("Product removed from view.");
      }

      // Remove from state
      setList((prev) =>
        prev.filter((item) => String(item._id || item.id) !== String(id))
      );
    } catch (error) {
      console.error("Remove Product Error:", error);
      toast.error(
        error.response?.data?.message || "Failed to remove product."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ================= PRODUCT IMAGE HELPER =================
  const getProductImage = (images) => {
    if (!images) return assets.upload_area;
    const img = Array.isArray(images) ? images[0] : images;
    if (!img) return assets.upload_area;
    if (typeof img !== "string") return img;

    if (
      img.startsWith("http://") ||
      img.startsWith("https://") ||
      img.startsWith("data:") ||
      img.startsWith("blob:") ||
      img.startsWith("/static/") ||
      img.startsWith("static/") ||
      img.includes("/static/media/")
    ) {
      return img;
    }

    const baseUrl = resolveLiveBaseUrl(backendUrl);
    const clean = img.replace(/\\/g, "/").replace(/^\/+/, "");

    if (clean.startsWith("uploads/")) {
      return `${baseUrl}/${clean}`;
    }
    return `${baseUrl}/uploads/${clean}`;
  };

  // ================= SUBCATEGORIES FOR SELECTED CATEGORY =================
  const availableSubCategories = useMemo(() => {
    const set = new Set();
    list.forEach((item) => {
      if (matchesCollectionCategory(item, categoryFilter) && item.subCategory) {
        set.add(item.subCategory);
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [list, categoryFilter]);

  // ================= FILTERED & CATEGORY-ARRANGED PRODUCTS =================
  const filteredProducts = useMemo(() => {
    const filtered = list.filter((item) => {
      // Search matching
      const query = searchTerm.toLowerCase().trim();
      const nameMatch = (item.name || "").toLowerCase().includes(query);
      const catMatch = (item.category || "").toLowerCase().includes(query);
      const subCatMatch = (item.subCategory || "")
        .toLowerCase()
        .includes(query);
      const brandMatch = (item.brand || "").toLowerCase().includes(query);
      const idMatch = String(item._id || "").toLowerCase().includes(query);
      const matchesSearch =
        !query || nameMatch || catMatch || subCatMatch || brandMatch || idMatch;

      // Stock status matching
      const isItemInStock =
        item.inStock !== undefined ? Boolean(item.inStock) : true;
      let matchesStock = true;
      if (stockFilter === "inStock") matchesStock = isItemInStock === true;
      if (stockFilter === "outOfStock") matchesStock = isItemInStock === false;

      // Category matching (mirrors storefront Collection.js)
      const matchesCategory = matchesCollectionCategory(item, categoryFilter);

      // Subcategory matching
      let matchesSubCategory = true;
      if (subCategoryFilter !== "all") {
        matchesSubCategory =
          (item.subCategory || "").toLowerCase() ===
          subCategoryFilter.toLowerCase();
      }

      return (
        matchesSearch && matchesStock && matchesCategory && matchesSubCategory
      );
    });

    // Arrange products by category order, then subCategory, then name
    return [...filtered].sort((a, b) => {
      const catA = String(a.category || "Other").trim().toLowerCase();
      const catB = String(b.category || "Other").trim().toLowerCase();
      const orderA = CATEGORY_ORDER[catA] ?? 999;
      const orderB = CATEGORY_ORDER[catB] ?? 999;
      if (orderA !== orderB) return orderA - orderB;
      if (catA !== catB) return catA.localeCompare(catB);
      const subA = String(a.subCategory || "").toLowerCase();
      const subB = String(b.subCategory || "").toLowerCase();
      if (subA !== subB) return subA.localeCompare(subB);
      return String(a.name || "").localeCompare(String(b.name || ""));
    });
  }, [list, searchTerm, stockFilter, categoryFilter, subCategoryFilter]);

  // Statistics counters
  const totalCount = list.length;
  const inStockCount = list.filter((p) => p.inStock !== false).length;
  const outOfStockCount = list.filter((p) => p.inStock === false).length;
  const bestsellerCount = list.filter((p) => Boolean(p.bestseller)).length;

  // Category counts (mirrors storefront Collection.js filterCounts)
  const categoryCounts = useMemo(() => {
    const map = {};
    COLLECTION_CATEGORIES.forEach((cat) => {
      if (cat.id === "all") return;
      map[cat.id] = list.filter((p) =>
        matchesCollectionCategory(p, cat.id)
      ).length;
    });
    return map;
  }, [list]);

  // Load products on mount
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  return (
    <div className="w-full max-w-7xl mx-auto pb-20 admin-fade-up">
      {/* ================= HEADER & STATS BANNER ================= */}
      <div className="mb-6 bg-gradient-to-r from-sky-50 via-white to-sky-50/60 p-6 rounded-2xl border border-sky-100 shadow-sm shadow-sky-500/5 admin-card-lift">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100/70 text-sky-800 border border-sky-200 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
              Live Catalog Overview
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
              <span>All Collection Products</span>
              <span className="text-xs bg-sky-600 text-white px-2.5 py-0.5 rounded-full font-semibold shadow-2xs">
                Synchronized
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Browse, search, and manage inventory across all 16 store departments.
            </p>
          </div>

          {/* Inventory Stats Pills & Refresh Button */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold bg-sky-50 text-sky-800 px-3 py-1.5 rounded-xl border border-sky-200/80 shadow-2xs">
              Total: <strong>{totalCount}</strong>
            </span>
            <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200/80 flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              In Stock: <strong>{inStockCount}</strong>
            </span>
            <span className="text-xs font-semibold bg-rose-50 text-rose-800 px-3 py-1.5 rounded-xl border border-rose-200/80 flex items-center gap-1.5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              Sold Out: <strong>{outOfStockCount}</strong>
            </span>
            <span className="text-xs font-semibold bg-amber-50 text-amber-800 px-3 py-1.5 rounded-xl border border-amber-200/80 shadow-2xs">
              ★ Bestsellers: <strong>{bestsellerCount}</strong>
            </span>

            <button
              type="button"
              onClick={fetchList}
              disabled={loading}
              className="text-xs font-semibold bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white px-4 py-2 rounded-xl transition duration-200 shadow-xs hover:shadow-sm shadow-sky-500/20 disabled:opacity-50 cursor-pointer flex items-center gap-1.5 active:scale-95 ml-auto lg:ml-0"
              title="Reload all products"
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
              <span>{loading ? "Refreshing..." : "Refresh Catalog"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= CATEGORY QUICK TABS ================= */}
      <div className="bg-white/95 backdrop-blur-sm border border-sky-100 p-3 rounded-2xl mb-5 shadow-sm shadow-sky-500/5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs scrollbar-none">
          {COLLECTION_CATEGORIES.map((cat) => {
            const isSelected = categoryFilter === cat.id;
            const count =
              cat.id === "all" ? totalCount : categoryCounts[cat.id] || 0;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat.id);
                  setSubCategoryFilter("all");
                }}
                className={`flex-shrink-0 px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold shadow-xs scale-[1.02]"
                    : "bg-sky-50/50 hover:bg-sky-100/70 text-slate-700 border border-sky-200/70"
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? "bg-white/25 text-white"
                      : "bg-sky-100 text-sky-800"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= SEARCH & TOOLBAR ================= */}
      <div className="bg-white/95 backdrop-blur-sm border border-sky-100 p-4 rounded-2xl mb-5 flex flex-col md:flex-row gap-3 items-center justify-between shadow-sm shadow-sky-500/5">
        {/* Search Input */}
        <div className="relative w-full md:w-88">
          <input
            type="text"
            placeholder="Search Galaxy S25, Laptop, Shoes, title, id..."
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
          {/* Subcategory Select */}
          {availableSubCategories.length > 0 && (
            <div className="relative">
              <select
                value={subCategoryFilter}
                onChange={(e) => setSubCategoryFilter(e.target.value)}
                className="text-xs border border-slate-200 rounded-xl py-2 pl-3 pr-8 bg-white text-slate-700 font-medium focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 cursor-pointer appearance-none"
              >
                <option value="all">All Subcategories</option>
                {availableSubCategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          )}

          {/* Stock Filter Switch Tabs */}
          <div className="inline-flex bg-sky-50/70 p-1 rounded-xl border border-sky-100 text-xs">
            <button
              type="button"
              onClick={() => setStockFilter("all")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${
                stockFilter === "all"
                  ? "bg-white text-sky-800 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setStockFilter("inStock")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1 ${
                stockFilter === "inStock"
                  ? "bg-emerald-600 text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-emerald-700"
              }`}
            >
              ✓ In Stock
            </button>
            <button
              type="button"
              onClick={() => setStockFilter("outOfStock")}
              className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1 ${
                stockFilter === "outOfStock"
                  ? "bg-rose-600 text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-rose-700"
              }`}
            >
              ✕ Out of Stock
            </button>
          </div>
        </div>
      </div>

      {/* ================= PRODUCT TABLE / LIST ================= */}
      <div className="flex flex-col gap-2.5">
        {/* Table Header (Desktop) */}
        <div
          className="
            hidden md:grid
            grid-cols-[70px_2.8fr_1.3fr_1.2fr_1.5fr_70px]
            items-center
            py-3.5
            px-5
            border
            border-sky-100
            bg-sky-50/80
            text-xs
            font-bold
            text-sky-900
            rounded-2xl
            uppercase
            tracking-wider
            shadow-2xs
          "
        >
          <span>Image</span>
          <span>Product Name</span>
          <span>Category & SubCategory</span>
          <span>Price</span>
          <span className="text-center">Stock Availability</span>
          <span className="text-center">Action</span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20 text-center bg-white/95 rounded-2xl border border-sky-100 shadow-sm flex flex-col items-center justify-center gap-3">
            <div className="w-9 h-9 border-3 border-sky-100 border-t-sky-500 rounded-full animate-spin" />
            <p className="text-xs font-semibold text-slate-600">
              Loading collection products...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProducts.length === 0 && (
          <div className="py-20 text-center border border-sky-100 bg-white/95 rounded-2xl shadow-sm px-4">
            <div className="text-5xl mb-3">📦</div>
            <p className="font-bold text-slate-800 text-base">No products found</p>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              No products match your current search, category ({categoryFilter}), or stock filter.
            </p>
            {(searchTerm ||
              stockFilter !== "all" ||
              categoryFilter !== "all" ||
              subCategoryFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setStockFilter("all");
                  setCategoryFilter("all");
                  setSubCategoryFilter("all");
                }}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs text-sky-700 bg-sky-50 hover:bg-sky-100 font-semibold border border-sky-200 transition cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>
        )}

        {/* Product Items (arranged by category) */}
        {!loading &&
          filteredProducts.map((item, idx) => {
            const itemId = String(item._id || item.id);
            const prevItem = idx > 0 ? filteredProducts[idx - 1] : null;
            const currentCat = item.category || "General";
            const showCategoryHeader =
              categoryFilter === "all" &&
              (!prevItem ||
                (prevItem.category || "General").toLowerCase() !==
                  currentCat.toLowerCase());
            const catMeta = COLLECTION_CATEGORIES.find(
              (c) => c.id.toLowerCase() === currentCat.toLowerCase()
            );
            const isAvailable =
              item.inStock !== undefined ? Boolean(item.inStock) : true;
            const isUpdating = updatingStockId === itemId;
            const isDeleting = deletingId === itemId;

            return (
              <React.Fragment key={itemId}>
                {showCategoryHeader && (
                  <div className="flex items-center justify-between px-4 py-2 mt-2 rounded-xl bg-gradient-to-r from-sky-100/80 to-blue-50/70 border border-sky-200/80 text-xs font-black text-sky-900 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <span>{catMeta?.emoji || "📦"}</span>
                      <span>{currentCat}</span>
                    </span>
                    <span className="text-[11px] font-bold text-sky-700 bg-white/80 px-2.5 py-0.5 rounded-full border border-sky-200">
                      {categoryCounts[currentCat] ||
                        filteredProducts.filter(
                          (p) =>
                            (p.category || "General").toLowerCase() ===
                            currentCat.toLowerCase()
                        ).length}{" "}
                      products
                    </span>
                  </div>
                )}
                <div
                className={`
                  grid
                  grid-cols-[60px_1fr]
                  md:grid-cols-[70px_2.8fr_1.3fr_1.2fr_1.5fr_70px]
                  items-center
                  gap-3.5
                  py-3.5
                  px-4 sm:px-5
                  border
                  ${
                    isAvailable
                      ? "border-sky-100/90 bg-white hover:border-sky-300 hover:bg-sky-50/20"
                      : "border-rose-200/80 bg-rose-50/30 hover:border-rose-300"
                  }
                  text-sm
                  transition-all
                  duration-150
                  rounded-2xl
                  shadow-2xs
                  hover:shadow-xs
                `}
              >
                {/* Product Thumbnail */}
                <div className="flex items-center justify-center">
                  <img
                    className="w-13 h-13 sm:w-14 sm:h-14 object-cover rounded-xl border border-sky-100 bg-sky-50/40 shadow-2xs"
                    src={getProductImage(item.image)}
                    alt={item.name || "Product"}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = assets.upload_area;
                    }}
                  />
                </div>

                {/* Product Title & Badges */}
                <div className="min-w-0 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <p
                      className="font-bold text-slate-800 truncate text-sm hover:text-sky-700 transition"
                      title={item.name}
                    >
                      {item.name || "Unnamed Product"}
                    </p>

                    {item.bestseller && (
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200 shadow-2xs">
                        ★ Bestseller
                      </span>
                    )}

                    {item.flipkartAssured && (
                      <span className="text-[10px] font-bold bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full border border-sky-200 shadow-2xs">
                        Assured
                      </span>
                    )}

                    {item.isAssetOnly && (
                      <span className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">
                        Collection Catalog
                      </span>
                    )}
                  </div>

                  {/* Mobile Meta Info */}
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1 md:hidden flex-wrap">
                    <span className="font-semibold text-sky-800 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">
                      {item.category || "General"}
                    </span>
                    {item.subCategory && (
                      <span className="text-slate-500">• {item.subCategory}</span>
                    )}
                    <span>•</span>
                    <span className="font-bold text-slate-900">
                      {currencySymbol}
                      {Number(item.price || 0).toLocaleString()}
                    </span>
                  </div>

                  {/* Variants Preview */}
                  {Array.isArray(item.sizes) && item.sizes.length > 0 && (
                    <div className="hidden lg:flex items-center gap-1.5 mt-1.5 flex-wrap">
                      <span className="text-[10px] text-slate-400 font-medium">
                        Variants:
                      </span>
                      {item.sizes.slice(0, 4).map((sz, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-semibold bg-sky-50/80 text-sky-700 px-2 py-0.5 rounded-md border border-sky-200/80"
                        >
                          {sz}
                        </span>
                      ))}
                      {item.sizes.length > 4 && (
                        <span className="text-[10px] text-slate-400 font-medium">
                          +{item.sizes.length - 4} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Mobile Quick Action Buttons */}
                  <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100 md:hidden">
                    <button
                      type="button"
                      onClick={() => handleToggleStock(item)}
                      disabled={isUpdating}
                      className={`
                        text-xs font-semibold px-3 py-1.5 rounded-full border transition flex items-center gap-1.5 cursor-pointer shadow-2xs
                        ${
                          isAvailable
                            ? "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
                            : "bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100"
                        }
                      `}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isAvailable
                            ? "bg-emerald-500 animate-pulse"
                            : "bg-rose-500"
                        }`}
                      />
                      {isUpdating
                        ? "Updating..."
                        : isAvailable
                        ? "In Stock"
                        : "Out of Stock"}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(item)}
                        className="text-[#2874f0] hover:underline text-xs font-bold cursor-pointer p-1"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removeProduct(itemId)}
                        disabled={isDeleting}
                        className="text-rose-500 hover:text-rose-700 text-xs font-medium cursor-pointer p-1"
                        title="Remove product"
                      >
                        {isDeleting ? "Removing..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Category & SubCategory (Desktop) */}
                <div className="hidden md:flex flex-col gap-0.5 justify-center">
                  <span className="font-bold text-slate-800 text-xs">
                    {item.category || "General"}
                  </span>
                  {item.subCategory && (
                    <span className="text-[11px] text-slate-500 font-medium">
                      {item.subCategory}
                    </span>
                  )}
                </div>

                {/* Price (Desktop) */}
                <div className="hidden md:flex flex-col justify-center">
                  <span className="font-extrabold text-slate-900 text-sm">
                    {currencySymbol}
                    {Number(item.price || 0).toLocaleString()}
                  </span>
                  {item.originalPrice && (
                    <div className="flex items-center gap-1 text-[11px] text-slate-400">
                      <span className="line-through">
                        {currencySymbol}
                        {Number(item.originalPrice).toLocaleString()}
                      </span>
                      {item.discount && (
                        <span className="text-emerald-600 font-bold">
                          {item.discount}% off
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Stock Toggle Button (Desktop) */}
                <div className="hidden md:flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => handleToggleStock(item)}
                    disabled={isUpdating}
                    className={`
                      w-36 py-1.5 px-3 rounded-full text-xs font-semibold border transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs hover:shadow-xs active:scale-95
                      ${
                        isAvailable
                          ? "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
                          : "bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100"
                      }
                    `}
                    title="Click to toggle stock availability"
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isAvailable ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
                      }`}
                    />
                    {isUpdating
                      ? "Updating..."
                      : isAvailable
                      ? "In Stock"
                      : "Out of Stock"}
                  </button>
                </div>

                {/* Edit & Delete Buttons (Desktop) */}
                <div className="hidden md:flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#2874f0] hover:bg-blue-50 border border-transparent hover:border-blue-200 transition cursor-pointer active:scale-90"
                    title="Edit product"
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProduct(itemId)}
                    disabled={isDeleting}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition cursor-pointer active:scale-90"
                    title="Remove product"
                  >
                    {isDeleting ? (
                      <span className="text-xs">...</span>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
              </React.Fragment>
            );
          })}
      </div>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingProduct(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border border-sky-100 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900">✏️ Edit Product &amp; Images</h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {/* 4-Slot Product Image Editor */}
              <div>
                <label className="block font-bold text-slate-600 mb-1.5">
                  Product Images (Click to replace or upload)
                </label>
                <div className="grid grid-cols-4 gap-2.5">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const preview = editingProduct.previewUrls?.[slotIdx];
                    return (
                      <div key={slotIdx} className="relative group">
                        <label className="flex flex-col items-center justify-center aspect-square rounded-xl border-2 border-dashed border-sky-200 hover:border-[#2874f0] bg-sky-50/40 overflow-hidden cursor-pointer transition">
                          {preview ? (
                            <img
                              src={preview}
                              alt={`Product ${slotIdx + 1}`}
                              className="w-full h-full object-contain p-1"
                            />
                          ) : (
                            <span className="text-[10px] font-bold text-slate-400 text-center px-1">
                              + Img {slotIdx + 1}
                            </span>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              handleEditImageChange(slotIdx, e.target.files?.[0]);
                              e.target.value = "";
                            }}
                          />
                        </label>
                        {preview && (
                          <button
                            type="button"
                            onClick={() => handleRemoveEditImage(slotIdx)}
                            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center shadow-sm hover:bg-rose-600 cursor-pointer"
                            title="Remove image"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Product Name</label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Price ({currencySymbol})</label>
                  <input
                    type="number"
                    min="0"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct((p) => ({ ...p, price: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0]"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => handleEditCategoryChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0] bg-white cursor-pointer"
                  >
                    {!CATEGORY_CATALOG[editingProduct.category] && editingProduct.category && (
                      <option value={editingProduct.category}>{editingProduct.category}</option>
                    )}
                    {Object.entries(CATEGORY_CATALOG).map(([catKey, cfg]) => (
                      <option key={catKey} value={catKey}>
                        {cfg.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Sub-Category</label>
                <div className="flex gap-2">
                  <select
                    value={
                      CATEGORY_CATALOG[editingProduct.category]?.subCategories?.includes(
                        editingProduct.subCategory
                      )
                        ? editingProduct.subCategory
                        : "__custom__"
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val !== "__custom__") {
                        setEditingProduct((p) => ({ ...p, subCategory: val }));
                      }
                    }}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0] bg-white cursor-pointer"
                  >
                    {(CATEGORY_CATALOG[editingProduct.category]?.subCategories || ["General"]).map(
                      (sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      )
                    )}
                    <option value="__custom__">Custom Sub-Category...</option>
                  </select>
                  <input
                    type="text"
                    value={editingProduct.subCategory}
                    onChange={(e) => setEditingProduct((p) => ({ ...p, subCategory: e.target.value }))}
                    placeholder="Sub-category"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Brand</label>
                <div className="flex gap-2">
                  <select
                    value={
                      BRAND_OPTIONS.includes(editingProduct.brand)
                        ? editingProduct.brand
                        : editingProduct.brand
                        ? "__custom__"
                        : ""
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val !== "__custom__") {
                        setEditingProduct((p) => ({ ...p, brand: val }));
                      }
                    }}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0] bg-white cursor-pointer"
                  >
                    <option value="">No Brand / Generic</option>
                    {BRAND_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                    <option value="__custom__">Custom Brand...</option>
                  </select>
                  <input
                    type="text"
                    value={editingProduct.brand || ""}
                    onChange={(e) => setEditingProduct((p) => ({ ...p, brand: e.target.value }))}
                    placeholder="Brand name"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0]"
                  />
                </div>
              </div>

              {/* Select Sizes / Variants Editor */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="font-bold text-slate-600">
                    Select Sizes / Variants ({(editingProduct.sizes || []).length} selected)
                  </label>
                  {(editingProduct.sizes || []).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setEditingProduct((p) => ({ ...p, sizes: [] }))}
                      className="text-[11px] font-bold text-rose-500 hover:underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-2">
                  {Array.from(
                    new Set([
                      ...(getSizesForCategoryAndSub(
                        editingProduct.category,
                        editingProduct.subCategory
                      )),
                      ...(editingProduct.sizes || []),
                    ])
                  ).map((sz) => {
                    const isSelected = (editingProduct.sizes || []).includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => handleToggleEditSize(sz)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                          isSelected
                            ? "bg-[#2874f0] text-white border-[#2874f0] shadow-2xs"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300"
                        }`}
                      >
                        {isSelected ? `✓ ${sz}` : sz}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSizeInput}
                    onChange={(e) => setCustomSizeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddCustomEditSize();
                      }
                    }}
                    placeholder="Add custom size (e.g. 512 GB, 3XL, Pack of 2)"
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0]"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomEditSize}
                    className="px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 font-bold cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Description</label>
                <textarea
                  rows="3"
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct((p) => ({ ...p, description: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold outline-none focus:border-[#2874f0] resize-none"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProduct.bestseller}
                    onChange={(e) => setEditingProduct((p) => ({ ...p, bestseller: e.target.checked }))}
                  />
                  Bestseller
                </label>
                <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProduct.inStock}
                    onChange={(e) => setEditingProduct((p) => ({ ...p, inStock: e.target.checked }))}
                  />
                  In Stock
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="px-5 py-2 rounded-xl bg-[#2874f0] hover:bg-blue-700 text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default List;
