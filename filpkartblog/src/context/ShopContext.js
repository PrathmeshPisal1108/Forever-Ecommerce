import { createContext, useEffect, useState, useCallback } from "react";
import { products as initialProducts } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

export const ShopContext = createContext();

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

export const normalizeProductSizes = (rawSizes) => {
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
      if (typeof parsed === "string" || typeof parsed === "number") {
        return [String(parsed).trim()].filter(Boolean);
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

/**
 * Normalizes an image path to work seamlessly with frontend assets, backend uploads, and external URLs.
 */
export const formatProductImage = (img, serverUrl = backendUrl) => {
  if (!img) return "";
  if (typeof img !== "string") return img;

  // External, data URI, or blob URL
  if (
    img.startsWith("http://") ||
    img.startsWith("https://") ||
    img.startsWith("data:") ||
    img.startsWith("blob:")
  ) {
    return img;
  }

  // React/Webpack static bundle asset (e.g. /static/media/...)
  if (
    img.startsWith("/static/") ||
    img.startsWith("static/") ||
    img.includes("/static/media/")
  ) {
    return img;
  }

  let cleanImg = img.replace(/\\/g, "/").replace(/^\/+/, "");

  if (cleanImg.startsWith("uploads/")) {
    return `${serverUrl}/${cleanImg}`;
  }

  // Bare filename uploaded by backend
  if (!cleanImg.includes("/") && /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(cleanImg)) {
    return `${serverUrl}/uploads/${cleanImg}`;
  }

  return img.startsWith("/") ? img : `/${img}`;
};

const ShopContextProvider = (props) => {
  const currency = "₹";
  const delivery_fee = 10;
  const navigate = useNavigate();

  // Products state - initialized with fresh Flipkart catalog (90+ items)
  const [products, setProducts] = useState(() => {
    try {
      // Clear older stale small caches
      localStorage.removeItem("cached_flipkart_products_v3");
      localStorage.removeItem("cached_flipkart_products_v4");

      const cached = localStorage.getItem("cached_flipkart_products_v5");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length >= (initialProducts?.length || 0)) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return initialProducts || [];
  });
  const [productsLoading, setProductsLoading] = useState(false);
  const [deletedProducts, setDeletedProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("forever_deleted_products");
      return saved ? JSON.parse(saved) : { ids: [], names: [] };
    } catch {
      return { ids: [], names: [] };
    }
  });

  // ─────────────────────────────────────────────────────────────────────────
  // Stock Overrides — authoritative map fetched from backend on startup.
  // Structure: { [productId]: boolean }
  // ─────────────────────────────────────────────────────────────────────────
  const [stockOverrides, setStockOverrides] = useState(() => {
    try {
      const saved = localStorage.getItem("forever_admin_stock_overrides");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Search States
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Cart State with LocalStorage Persistence
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cartItems");
      return savedCart ? JSON.parse(savedCart) : {};
    } catch (error) {
      console.error("Error reading cart from localStorage:", error);
      return {};
    }
  });

  // ================= FETCH PRODUCTS FROM BACKEND =================
  const getProductsData = useCallback(async (silent = false) => {
    try {
      if (!silent) setProductsLoading(true);
      const [response, deletedRes] = await Promise.all([
        axios.get(`${backendUrl}/api/product/list`),
        axios.get(`${backendUrl}/api/product/deleted`).catch(() => ({ data: null })),
      ]);

      let deletedIdSet = new Set();
      let deletedNameSet = new Set();
      if (deletedRes?.data?.success) {
        const ids = (deletedRes.data.deletedIds || []).map(String);
        const names = (deletedRes.data.deletedNames || []).map((n) =>
          String(n).trim().toLowerCase()
        );
        deletedIdSet = new Set(ids);
        deletedNameSet = new Set(names);
        const nextDeleted = { ids, names };
        setDeletedProducts(nextDeleted);
        try {
          localStorage.setItem("forever_deleted_products", JSON.stringify(nextDeleted));
        } catch {}
      }

      if (response.data && response.data.success && Array.isArray(response.data.products)) {
        const backendProducts = response.data.products;

        // Normalize image paths for backend items
        const normalizedBackend = backendProducts.map((item) => {
          const rawImages = Array.isArray(item.image)
            ? item.image
            : typeof item.image === "string"
            ? [item.image]
            : [];

          const formattedImages = rawImages
            .filter(Boolean)
            .map((img) => formatProductImage(img, backendUrl));

          return {
            ...item,
            image: formattedImages.length > 0 ? formattedImages : item.image,
            sizes: normalizeProductSizes(item.sizes),
          };
        });

        // Merge backend products with initial catalog products, replacing matching IDs OR names
        const combinedMap = new Map();
        const nameToKey = new Map();

        // 1. Add all initial catalog products from assets (excluding deleted ones)
        (initialProducts || []).forEach((item) => {
          if (item && item._id) {
            const id = String(item._id);
            const normName = item.name ? String(item.name).trim().toLowerCase() : "";
            if (deletedIdSet.has(id) || (normName && deletedNameSet.has(normName))) {
              return;
            }
            combinedMap.set(id, item);
            if (item.name) {
              nameToKey.set(normName, id);
            }
          }
        });

        // 2. Add or overwrite with backend database products (by _id or matching name)
        normalizedBackend.forEach((item) => {
          if (item && item._id) {
            const id = String(item._id);
            const normName = item.name ? String(item.name).trim().toLowerCase() : "";
            if (normName && nameToKey.has(normName)) {
              const oldKey = nameToKey.get(normName);
              if (oldKey !== id) {
                combinedMap.delete(oldKey);
              }
            }
            combinedMap.set(id, item);
            if (normName) {
              nameToKey.set(normName, id);
            }
          }
        });

        const mergedProducts = Array.from(combinedMap.values());
        const finalProducts = mergedProducts.length > 0 ? mergedProducts : initialProducts;

        setProducts(finalProducts);

        try {
          localStorage.setItem("cached_flipkart_products_v5", JSON.stringify(finalProducts));
        } catch {
          // ignore
        }
      }
    } catch (error) {
      console.warn(
        "Could not fetch products from backend API, using cached/initial catalog:",
        error.message
      );
      setProducts((prev) => (prev && prev.length > 0 ? prev : initialProducts || []));
    } finally {
      if (!silent) setProductsLoading(false);
    }
  }, []);

  // Restore Products API Handler
  const restoreBackendProducts = async () => {
    try {
      setProductsLoading(true);
      const response = await axios.post(`${backendUrl}/api/product/restore?force=true`);
      if (response.data && response.data.success) {
        toast.success("Products catalog restored successfully!");
        await getProductsData();
      }
    } catch (err) {
      console.error("Failed to restore products:", err);
      toast.info("Restored catalog using local fallback products.");
      setProducts(initialProducts || []);
    } finally {
      setProductsLoading(false);
    }
  };

  // Fetch products on mount
  useEffect(() => {
    getProductsData();
  }, [getProductsData]);

  // ─────────────────────────────────────────────────────────────────────────
  // Fetch Stock Overrides from backend on startup
  // Merges backend overrides into localStorage so Collection.js / Product.js
  // always see up-to-date stock status even after a hard refresh.
  // ─────────────────────────────────────────────────────────────────────────
  const fetchStockOverrides = useCallback(async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/product/stock-overrides`);
      if (res.data && res.data.success && res.data.overrides) {
        const serverOverrides = res.data.overrides;
        // Merge: server is authoritative; local additions survive until next sync
        const localRaw = localStorage.getItem("forever_admin_stock_overrides");
        const localOverrides = localRaw ? JSON.parse(localRaw) : {};
        const merged = { ...localOverrides, ...serverOverrides };
        localStorage.setItem("forever_admin_stock_overrides", JSON.stringify(merged));
        setStockOverrides(merged);
        // Notify same-tab listeners (Collection.js, Product.js, etc.)
        window.dispatchEvent(new Event("stockChange"));
      }
    } catch {
      // Backend offline — stay with localStorage values
    }
  }, []);

  useEffect(() => {
    fetchStockOverrides();
  }, [fetchStockOverrides]);

  // Refresh product catalog & stock overrides when window regains focus,
  // admin updates a product, or periodically in the background (cross-origin sync)
  useEffect(() => {
    const handleRefresh = () => {
      getProductsData(true);
      fetchStockOverrides();
    };
    const handleStorage = (e) => {
      if (e.key === "forever_product_updated") {
        getProductsData(true);
        fetchStockOverrides();
      }
    };

    window.addEventListener("focus", handleRefresh);
    window.addEventListener("storage", handleStorage);

    const pollInterval = setInterval(() => {
      if (document.visibilityState === "visible") {
        getProductsData(true);
        fetchStockOverrides();
      }
    }, 10000);

    let bc;
    try {
      bc = new BroadcastChannel("forever_product_channel");
      bc.onmessage = () => handleRefresh();
    } catch {}

    return () => {
      window.removeEventListener("focus", handleRefresh);
      window.removeEventListener("storage", handleStorage);
      clearInterval(pollInterval);
      try {
        bc && bc.close();
      } catch {}
    };
  }, [getProductsData, fetchStockOverrides]);

  // Save cart to LocalStorage whenever cartItems updates
  useEffect(() => {
    try {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [cartItems]);

  /**
   * Add a product to the cart with specified size and quantity
   */
  const addToCart = (itemId, size, quantity = 1) => {
    const prod = (products || []).find(
      (p) => String(p._id || p.id) === String(itemId)
    );
    let cleanSize = typeof size === "string" ? size.trim() : "";
    if (!cleanSize) {
      const prodSizes = normalizeProductSizes(prod?.sizes);
      cleanSize = prodSizes.length > 0 ? prodSizes[0] : "Standard";
    }

    if (!cleanSize) {
      toast.error("Please select a product size before adding to cart");
      return false;
    }

    const addQty = Math.max(1, parseInt(quantity, 10) || 1);
    const strItemId = String(itemId);

    try {
      const overrides = JSON.parse(localStorage.getItem("forever_admin_stock_overrides") || "{}");
      const effectiveInStock =
        overrides[strItemId] !== undefined
          ? Boolean(overrides[strItemId])
          : prod?.inStock !== false;
      if (!effectiveInStock) {
        toast.error("This product is currently out of stock");
        return false;
      }
    } catch {}

    setCartItems((prevCart) => {
      const updatedCart = structuredClone(prevCart || {});

      if (!updatedCart[strItemId]) {
        updatedCart[strItemId] = {};
      }

      if (updatedCart[strItemId][cleanSize]) {
        updatedCart[strItemId][cleanSize] += addQty;
      } else {
        updatedCart[strItemId][cleanSize] = addQty;
      }

      return updatedCart;
    });

    if (addQty > 1) {
      toast.success(`Added ${addQty} items to cart!`);
    } else {
      toast.success("Item added to cart!");
    }
    return true;
  };

  /**
   * Update the quantity of an item in the cart
   */
  const updateQuantity = (itemId, size, quantity) => {
    const strItemId = String(itemId);
    const cleanSize = String(size).trim();
    const numQty = parseInt(quantity, 10);

    setCartItems((prevCart) => {
      const updatedCart = structuredClone(prevCart || {});

      if (!updatedCart[strItemId]) return updatedCart;

      if (isNaN(numQty) || numQty <= 0) {
        delete updatedCart[strItemId][cleanSize];
        if (Object.keys(updatedCart[strItemId]).length === 0) {
          delete updatedCart[strItemId];
        }
      } else {
        updatedCart[strItemId][cleanSize] = numQty;
      }

      return updatedCart;
    });
  };

  /**
   * Clear all items from the cart
   */
  const clearCart = () => {
    setCartItems({});
    try {
      localStorage.removeItem("cartItems");
    } catch (error) {
      console.error("Error clearing cart in localStorage:", error);
    }
  };

  /**
   * Get total number of items in the cart
   */
  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      if (cartItems[itemId]) {
        for (const size in cartItems[itemId]) {
          try {
            const count = Number(cartItems[itemId][size]);
            if (count > 0) {
              totalCount += count;
            }
          } catch (error) {
            console.error(error);
          }
        }
      }
    }
    return totalCount;
  };

  /**
   * Calculate subtotal amount for all items in the cart
   */
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find(
        (product) => String(product._id || product.id) === String(itemId)
      );
      if (itemInfo && cartItems[itemId]) {
        for (const size in cartItems[itemId]) {
          try {
            const qty = Number(cartItems[itemId][size]);
            if (qty > 0) {
              totalAmount += Number(itemInfo.price || 0) * qty;
            }
          } catch (error) {
            console.error(error);
          }
        }
      }
    }
    return totalAmount;
  };

  const value = {
    currency,
    delivery_fee,
    products,
    setProducts,
    productsLoading,
    getProductsData,
    restoreBackendProducts,
    backendUrl,
    navigate,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    addToCart,
    updateQuantity,
    clearCart,
    cartItems,
    setCartItems,
    getCartCount,
    getCartAmount,
    stockOverrides,
    fetchStockOverrides,
    deletedProducts,
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;