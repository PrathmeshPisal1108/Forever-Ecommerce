import React, { useContext, useEffect, useState, useMemo, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import ProductItem from "../components/ProductItem";
import ProductSkeleton from "../components/ProductSkeleton";
import ProductCardMotion from "../components/ProductCardMotion";
import { ShopContext } from "../context/ShopContext";
import { products as defaultAssetProducts } from "../assets/assets";

const Collection = () => {
  const {
    products,
    search,
    setSearch,
    productsLoading,
    stockOverrides: contextStockOverrides,
    deletedProducts,
  } = useContext(ShopContext);

  const [searchParams, setSearchParams] = useSearchParams();

  // Primary Filter States
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [selectedRating, setSelectedRating] = useState(0);
  // const [fAssuredOnly, setFAssuredOnly] = useState(false);
  const [foreverAssuredOnly, setForeverAssuredOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [discountFilter, setDiscountFilter] = useState(0);

  
  const readStockOverrides = () => {
    try {
      const saved = localStorage.getItem("forever_admin_stock_overrides");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  };

  // Start with context overrides merged over localStorage
  const [stockOverrides, setStockOverrides] = useState(() => ({
    ...readStockOverrides(),
    ...(contextStockOverrides || {}),
  }));

  // Keep in sync whenever contextStockOverrides updates (backend fetch)
  useEffect(() => {
    if (contextStockOverrides && Object.keys(contextStockOverrides).length > 0) {
      setStockOverrides((prev) => ({ ...prev, ...contextStockOverrides }));
    }
  }, [contextStockOverrides]);

  useEffect(() => {
    let lastSnapshot = JSON.stringify(readStockOverrides());

    const syncOverrides = () => {
      try {
        const fresh = readStockOverrides();
        const freshStr = JSON.stringify(fresh);
        if (freshStr !== lastSnapshot) {
          lastSnapshot = freshStr;
          setStockOverrides((prev) => ({ ...prev, ...fresh }));
        }
      } catch {}
    };

    // Event-based triggers
    window.addEventListener("stockChange", syncOverrides);
    window.addEventListener("storage", syncOverrides);
    window.addEventListener("focus", syncOverrides);

    // BroadcastChannel for cross-tab instant sync
    let bc;
    try {
      bc = new BroadcastChannel("forever_stock_channel");
      bc.onmessage = () => syncOverrides();
    } catch {}

    // Polling fallback — runs every 1.5 seconds
    const pollInterval = setInterval(syncOverrides, 1500);

    return () => {
      window.removeEventListener("stockChange", syncOverrides);
      window.removeEventListener("storage", syncOverrides);
      window.removeEventListener("focus", syncOverrides);
      clearInterval(pollInterval);
      try { bc && bc.close(); } catch {}
    };
  }, []);

  // View & UI States
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [sortType, setSortType] = useState("relevant");
  const [gridCols, setGridCols] = useState(4); // 2, 3, or 4 columns
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(48); // default to 48 so all items are visible

  // Chip Slider Controls
  const chipSliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkChipScroll = () => {
    if (chipSliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = chipSliderRef.current;
      setCanScrollLeft(scrollLeft > 6);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);
    }
  };

  useEffect(() => {
    const timer = setTimeout(checkChipScroll, 200);
    window.addEventListener("resize", checkChipScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkChipScroll);
    };
  }, []);

  const slideChips = (direction) => {
    if (chipSliderRef.current) {
      const scrollAmount = Math.max(chipSliderRef.current.clientWidth * 0.65, 260);
      chipSliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkChipScroll, 320);
    }
  };

  // Helper for consistent product rating calculation
  const getProductRating = (item) => {
    if (item?.rating !== undefined && !isNaN(Number(item.rating))) {
      return Number(item.rating);
    }
    const idStr = String(item?._id || item?.id || "");
    const code = idStr ? idStr.charCodeAt(idStr.length - 1) : 5;
    return Number((4.1 + ((code % 8) / 10)).toFixed(1));
  };

  // =========================================
  // GUARANTEE ALL PRODUCTS ARE IN MEMORY WITH STOCK OVERRIDES
  // =========================================
  const catalogProducts = useMemo(() => {
    const combinedMap = new Map();
    const nameToKey = new Map();
    const deletedIdSet = new Set((deletedProducts?.ids || []).map(String));
    const deletedNameSet = new Set(
      (deletedProducts?.names || []).map((n) => String(n).trim().toLowerCase())
    );

    // 1. Add all initial asset products (excluding deleted ones)
    (defaultAssetProducts || []).forEach((item) => {
      if (item && (item._id || item.id)) {
        const id = String(item._id || item.id);
        const normName = item.name ? String(item.name).trim().toLowerCase() : "";
        if (deletedIdSet.has(id) || (normName && deletedNameSet.has(normName))) {
          return;
        }
        const override = stockOverrides[id];
        const inStock =
          override !== undefined
            ? Boolean(override)
            : item.inStock !== undefined
            ? Boolean(item.inStock)
            : true;
        combinedMap.set(id, { ...item, inStock });
        if (item.name) {
          nameToKey.set(normName, id);
        }
      }
    });

    // 2. Add or override with context/backend products (matching by ID or product name)
    if (Array.isArray(products) && products.length > 0) {
      products.forEach((item) => {
        if (item && (item._id || item.id)) {
          const id = String(item._id || item.id);
          const normName = item.name ? String(item.name).trim().toLowerCase() : "";
          if (normName && nameToKey.has(normName)) {
            const oldKey = nameToKey.get(normName);
            if (oldKey !== id) {
              combinedMap.delete(oldKey);
            }
          }
          const override = stockOverrides[id];
          const inStock =
            override !== undefined
              ? Boolean(override)
              : item.inStock !== undefined
              ? Boolean(item.inStock)
              : true;
          combinedMap.set(id, { ...item, inStock });
          if (normName) {
            nameToKey.set(normName, id);
          }
        }
      });
    }
    return Array.from(combinedMap.values());
  }, [products, stockOverrides, deletedProducts]);

  // =========================================
  // SYNC FROM URL QUERY PARAMETERS
  // =========================================
  useEffect(() => {
    const catQuery = searchParams.get("category");
    const subCatQuery = searchParams.get("subCategory") || searchParams.get("type");
    const sortQuery = searchParams.get("sort");
    const bestsellerQuery = searchParams.get("bestseller");
    const searchQuery = searchParams.get("search");
    const inStockQuery = searchParams.get("inStock");

    if (catQuery) {
      const categoriesFromUrl = catQuery.split(",").map((c) => c.trim()).filter(Boolean);
      setCategory(categoriesFromUrl);
    } else {
      setCategory([]);
    }

    if (subCatQuery) {
      const subCatsFromUrl = subCatQuery.split(",").map((s) => s.trim()).filter(Boolean);
      setSubCategory(subCatsFromUrl);
    } else {
      setSubCategory([]);
    }

    if (sortQuery) {
      setSortType(sortQuery);
    }

    if (bestsellerQuery === "true" || bestsellerQuery === "1") {
      setBestsellerOnly(true);
    } else {
      setBestsellerOnly(false);
    }

    if (inStockQuery === "true" || inStockQuery === "1") {
      setInStockOnly(true);
    }

    const assuredQuery = searchParams.get("assured");
    // const fAssuredQuery = searchParams.get("fAssured");
    const foreverAssuredQuery = searchParams.get("foreverAssured");

    if (assuredQuery === "forever" || foreverAssuredQuery === "true" || foreverAssuredQuery === "1") {
      setForeverAssuredOnly(true);
    }
    // if (assuredQuery === "f" || assuredQuery === "true" || fAssuredQuery === "true" || fAssuredQuery === "1") {
    //   setFAssuredOnly(true);
    // }

    if (searchQuery && setSearch) {
      setSearch(searchQuery);
    }
  }, [searchParams, setSearch]);

  // =========================================
  // DYNAMIC CATEGORY & SUBCATEGORY COUNTS
  // =========================================
  const filterCounts = useMemo(() => {
    const validProducts = catalogProducts;
    const counts = {
      categories: {
        Mobiles: 0,
        Electronics: 0,
        Laptops: 0,
        Appliances: 0,
        Sports: 0,
        Toys: 0,
        Furniture: 0,
        Fashion: 0,
        Men: 0,
        Women: 0,
        Kids: 0,
        Beauty: 0,
        "Auto Accessories": 0,
        Books: 0,
        "2 Wheelers": 0,
        "Food & Health": 0,
        Footwear: 0,
      },
      subCategories: {
        // Tech & Computing
        Smartphones: 0,
        Laptops: 0,
        "Smart TVs": 0,
        Audio: 0,
        Wearables: 0,
        Tablets: 0,
        "Kitchen Appliances": 0,
        // Sports, Toys & Furniture
        "Sports & Fitness": 0,
        "Toys & Games": 0,
        "Furniture & Living": 0,
        "Helmets & Riding Gear": 0,
        "Self Help & Business": 0,
        "Organic Staples": 0,
        "Makeup & Cosmetics": 0,
        Footwear: 0,
        // Apparel Subcategories
        Topwear: 0,
        Bottomwear: 0,
        Winterwear: 0,
        // Men's, Women's & Kids' Collection Subcategories
        "Casual Shirts": 0,
        Jeans: 0,
        "T-Shirts": 0,
        Jackets: 0,
        Dresses: 0,
        "Tops & Tees": 0,
        "Ethnic Wear": 0,
        Handbags: 0,
        Heels: 0,
        "Boys Clothing": 0,
        "Girls Dresses": 0,
        "Baby Care": 0,
        Shoes: 0,
      },
      ratings: {
        4: 0,
        3: 0,
        2: 0,
        1: 0,
      },
      inStock: 0,
      outOfStock: 0,
      bestsellers: 0,
      assured: 0,
      // fAssured: 0,
      foreverAssured: 0,
    };

    validProducts.forEach((item) => {
      const cat = String(item?.category || "").trim().toLowerCase();
      const sub = String(item?.subCategory || "").trim().toLowerCase();

      // Primary Category Counts
      if (cat === "mobiles" || cat === "mobile" || sub === "smartphones") counts.categories.Mobiles++;
      if (cat === "electronics" || cat === "electronic") counts.categories.Electronics++;
      if (sub === "laptops" || sub === "laptop") counts.categories.Laptops++;
      if (cat === "appliances" || cat === "appliance" || sub.includes("kitchen") || sub.includes("tv")) counts.categories.Appliances++;
      if (cat === "sports" || cat === "sport" || sub.includes("sports")) counts.categories.Sports++;
      if (cat === "toys" || cat === "toy" || sub.includes("toys")) counts.categories.Toys++;
      if (cat === "furniture" || sub.includes("furniture")) counts.categories.Furniture++;
      if (cat === "fashion" || ["men", "women", "kids"].includes(cat)) counts.categories.Fashion++;
      if (cat === "men") counts.categories.Men++;
      if (cat === "women") counts.categories.Women++;
      if (cat === "kids") counts.categories.Kids++;
      if (cat === "beauty") counts.categories.Beauty++;
      if (cat === "auto accessories") counts.categories["Auto Accessories"]++;
      if (cat === "books") counts.categories.Books++;
      if (cat === "2 wheelers") counts.categories["2 Wheelers"]++;
      if (cat === "food & health") counts.categories["Food & Health"]++;
      if (cat === "footwear" || sub.includes("footwear") || sub.includes("shoe")) counts.categories.Footwear++;

      // SubCategory Counts
      if (sub === "smartphones" || sub === "mobile") counts.subCategories.Smartphones++;
      else if (sub === "laptops" || sub === "laptop") counts.subCategories.Laptops++;
      else if (sub === "smart tvs" || sub === "smart tv" || sub === "tv") counts.subCategories["Smart TVs"]++;
      else if (sub === "audio" || sub === "soundbar" || sub === "headphone") counts.subCategories.Audio++;
      else if (sub === "wearables" || sub === "smartwatch" || sub === "watch") counts.subCategories.Wearables++;
      else if (sub === "tablets" || sub === "tablet" || sub === "ipad") counts.subCategories.Tablets++;
      else if (sub.includes("kitchen")) counts.subCategories["Kitchen Appliances"]++;
      else if (sub === "sports & fitness" || cat === "sports") counts.subCategories["Sports & Fitness"]++;
      else if (sub === "toys & games" || cat === "toys") counts.subCategories["Toys & Games"]++;
      else if (sub === "furniture & living" || cat === "furniture") counts.subCategories["Furniture & Living"]++;
      else if (sub.includes("helmet")) counts.subCategories["Helmets & Riding Gear"]++;
      else if (sub.includes("business") || sub.includes("self help")) counts.subCategories["Self Help & Business"]++;
      else if (sub.includes("organic")) counts.subCategories["Organic Staples"]++;
      else if (sub.includes("makeup") || sub.includes("cosmetics")) counts.subCategories["Makeup & Cosmetics"]++;
      else if (sub.includes("footwear") || sub.includes("shoe")) counts.subCategories.Footwear++;
      else if (sub === "topwear") counts.subCategories.Topwear++;
      else if (sub === "bottomwear") counts.subCategories.Bottomwear++;
      else if (sub === "winterwear") counts.subCategories.Winterwear++;
      else if (sub === "casual shirts") counts.subCategories["Casual Shirts"]++;
      else if (sub === "jeans") counts.subCategories.Jeans++;
      else if (sub === "t-shirts") counts.subCategories["T-Shirts"]++;
      else if (sub === "jackets") counts.subCategories.Jackets++;
      else if (sub === "dresses") counts.subCategories.Dresses++;
      else if (sub === "tops & tees") counts.subCategories["Tops & Tees"]++;
      else if (sub === "ethnic wear") counts.subCategories["Ethnic Wear"]++;
      else if (sub === "handbags") counts.subCategories.Handbags++;
      else if (sub === "heels") counts.subCategories.Heels++;
      else if (sub === "boys clothing") counts.subCategories["Boys Clothing"]++;
      else if (sub === "girls dresses") counts.subCategories["Girls Dresses"]++;
      else if (sub === "baby care") counts.subCategories["Baby Care"]++;
      else if (sub === "shoes") counts.subCategories.Shoes++;

      // Rating counts
      const r = getProductRating(item);
      if (r >= 4) counts.ratings[4]++;
      if (r >= 3) counts.ratings[3]++;
      if (r >= 2) counts.ratings[2]++;
      if (r >= 1) counts.ratings[1]++;

      // Stock status counts — use Boolean() so false is always false, undefined becomes false too
      if (Boolean(item?.inStock)) {
        counts.inStock++;
      } else {
        counts.outOfStock++;
      }

      if (item?.bestseller) counts.bestsellers++;
      if (item?.flipkartAssured !== false) {
        counts.assured++;
        // counts.fAssured++;
      }
      if (item?.foreverAssured !== false) {
        counts.foreverAssured++;
      }
    });

    return counts;
  }, [catalogProducts]);

  // =========================================
  // FILTERING AND SORTING LOGIC
  // =========================================
  const filteredProducts = useMemo(() => {
    let result = [...catalogProducts];

    // 1. Search Query Filter (Searches by product name, description, category, subcategory)
    const searchValue = typeof search === "string" ? search.trim().toLowerCase() : "";
    if (searchValue) {
      result = result.filter((product) => {
        const name = typeof product?.name === "string" ? product.name.toLowerCase() : "";
        const desc = typeof product?.description === "string" ? product.description.toLowerCase() : "";
        const cat = typeof product?.category === "string" ? product.category.toLowerCase() : "";
        const subCat = typeof product?.subCategory === "string" ? product.subCategory.toLowerCase() : "";
        const brand = typeof product?.brand === "string" ? product.brand.toLowerCase() : "";

        // Keyword matches for Mobiles & Smartphones
        if (
          ["mobile", "mobiles", "phone", "phones", "smartphone", "galaxy", "samsung", "s25", "pixel", "iphone", "oneplus"].some(
            (k) => searchValue.includes(k)
          ) &&
          (cat === "mobiles" || subCat === "smartphones" || name.includes("galaxy") || name.includes("pixel") || name.includes("iphone") || name.includes("oneplus"))
        ) {
          return true;
        }

        // Keyword matches for Laptops & Tech
        if (
          ["laptop", "laptops", "macbook", "tuf", "aspire", "computer"].some((k) => searchValue.includes(k)) &&
          (subCat === "laptops" || name.includes("laptop") || name.includes("macbook") || name.includes("aspire") || name.includes("tuf"))
        ) {
          return true;
        }

        // Keyword matches for Electronics
        if (
          ["electronics", "tv", "tvs", "soundbar", "smartwatch", "headphones", "ipad", "tablet"].some(
            (k) => searchValue.includes(k)
          ) &&
          (cat === "electronics" || name.includes("tv") || name.includes("soundbar") || name.includes("watch") || name.includes("headphone") || name.includes("ipad"))
        ) {
          return true;
        }

        // Keyword matches for Sports
        if (
          ["sport", "sports", "cricket", "bat", "football", "badminton", "racket", "yoga", "mat", "dumbbell", "dumbbells", "fitness"].some(
            (k) => searchValue.includes(k)
          ) &&
          (cat === "sports" || subCat.includes("sports") || name.includes("cricket") || name.includes("football") || name.includes("badminton") || name.includes("yoga") || name.includes("dumbbell"))
        ) {
          return true;
        }

        // Keyword matches for Toys
        if (
          ["toy", "toys", "lego", "rc", "car", "truck", "dinosaur", "teddy", "bear", "robot", "kid", "kids"].some(
            (k) => searchValue.includes(k)
          ) &&
          (cat === "toys" || subCat.includes("toys") || name.includes("lego") || name.includes("rc") || name.includes("teddy") || name.includes("robot"))
        ) {
          return true;
        }

        // Keyword matches for Furniture
        if (
          ["furniture", "chair", "office chair", "sofa", "couch", "table", "coffee table", "tv unit", "bed"].some(
            (k) => searchValue.includes(k)
          ) &&
          (cat === "furniture" || subCat.includes("furniture") || name.includes("chair") || name.includes("sofa") || name.includes("table") || name.includes("bed") || name.includes("tv unit"))
        ) {
          return true;
        }

        return (
          name.includes(searchValue) ||
          desc.includes(searchValue) ||
          cat.includes(searchValue) ||
          subCat.includes(searchValue) ||
          brand.includes(searchValue)
        );
      });
    }

    // 2. Category Filter
    if (category.length > 0) {
      result = result.filter((product) => {
        const productCategory = typeof product?.category === "string" ? product.category.trim().toLowerCase() : "";
        const productSubCategory = typeof product?.subCategory === "string" ? product.subCategory.trim().toLowerCase() : "";

        return category.some((c) => {
          const selectedCat = c.trim().toLowerCase();
          if (selectedCat === "mobiles") {
            return productCategory === "mobiles" || productSubCategory === "smartphones";
          }
          if (selectedCat === "laptops") {
            return productSubCategory === "laptops" || (productCategory === "electronics" && productSubCategory === "laptops");
          }
          if (selectedCat === "electronics") {
            return productCategory === "electronics";
          }
          if (selectedCat === "appliances") {
            return productCategory === "appliances" || productSubCategory.includes("tv") || productSubCategory.includes("kitchen");
          }
          if (selectedCat === "sports") {
            return productCategory === "sports" || productSubCategory.includes("sports");
          }
          if (selectedCat === "toys") {
            return productCategory === "toys" || productSubCategory.includes("toys");
          }
          if (selectedCat === "furniture" || selectedCat === "home") {
            return productCategory === "furniture" || productCategory === "home" || productSubCategory.includes("furniture");
          }
          if (selectedCat === "fashion") {
            return productCategory === "fashion" || ["men", "women", "kids"].includes(productCategory);
          }
          if (selectedCat === "men") {
            return productCategory === "men";
          }
          if (selectedCat === "women") {
            return productCategory === "women";
          }
          if (selectedCat === "kids") {
            return productCategory === "kids" || productCategory === "toys" || productSubCategory.includes("toys");
          }
          if (selectedCat === "beauty") {
            return productCategory === "beauty";
          }
          if (selectedCat === "auto accessories" || selectedCat === "auto") {
            return productCategory === "auto accessories";
          }
          if (selectedCat === "books") {
            return productCategory === "books";
          }
          if (selectedCat === "2 wheelers" || selectedCat === "twowheeler") {
            return productCategory === "2 wheelers";
          }
          if (selectedCat === "food & health" || selectedCat === "food") {
            return productCategory === "food & health";
          }
          if (selectedCat === "footwear") {
            return productCategory === "footwear" || productSubCategory.includes("footwear") || productSubCategory.includes("shoe");
          }
          return selectedCat === productCategory;
        });
      });
    }

    // 3. Sub-Category Filter
    if (subCategory.length > 0) {
      result = result.filter((product) => {
        const productSubCategory =
          typeof product?.subCategory === "string" ? product.subCategory.trim().toLowerCase() : "";
        const productCategory =
          typeof product?.category === "string" ? product.category.trim().toLowerCase() : "";

        return subCategory.some((sc) => {
          const target = sc.trim().toLowerCase();
          if (target === "sports & fitness") {
            return productCategory === "sports" || productSubCategory === "sports & fitness";
          }
          if (target === "toys & games") {
            return productCategory === "toys" || productSubCategory === "toys & games";
          }
          if (target === "furniture & living") {
            return productCategory === "furniture" || productSubCategory === "furniture & living";
          }
          return target === productSubCategory;
        });
      });
    }

    // 4. Rating Filter (Professional Star Tier)
    if (selectedRating > 0) {
      result = result.filter((p) => getProductRating(p) >= selectedRating);
    }

    // 5. In Stock Only Filter
    if (inStockOnly) {
      result = result.filter((p) => Boolean(p.inStock) === true);
    }

    // 6. Quality Assurance Filters (Forever Assured & f-Assured)
    if (foreverAssuredOnly) {
      result = result.filter((p) => p.foreverAssured !== false && p.flipkartAssured !== false);
    }
    // if (fAssuredOnly) {
    //   result = result.filter((p) => p.flipkartAssured !== false);
    // }

    // 7. Discount Filter
    if (discountFilter > 0) {
      result = result.filter((p) => {
        const disc = Number(p.discount) || (p.originalPrice && p.price ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 20);
        return disc >= discountFilter;
      });
    }

    // 8. Price Range Filter
    const minVal = parseFloat(priceRange.min);
    const maxVal = parseFloat(priceRange.max);
    if (!isNaN(minVal)) {
      result = result.filter((p) => Number(p?.price || 0) >= minVal);
    }
    if (!isNaN(maxVal)) {
      result = result.filter((p) => Number(p?.price || 0) <= maxVal);
    }

    // 9. Bestsellers Filter
    if (bestsellerOnly) {
      result = result.filter((product) => Boolean(product?.bestseller));
    }

    // 10. Sorting
    switch (sortType) {
      case "low-high":
        result.sort((a, b) => Number(a?.price || 0) - Number(b?.price || 0));
        break;
      case "high-low":
        result.sort((a, b) => Number(b?.price || 0) - Number(a?.price || 0));
        break;
      case "rating":
        result.sort((a, b) => getProductRating(b) - getProductRating(a));
        break;
      case "popularity":
        result.sort((a, b) => (Number(b?.ratingCount || 0) - Number(a?.ratingCount || 0)));
        break;
      case "discount":
        result.sort((a, b) => (Number(b?.discount || 0) - Number(a?.discount || 0)));
        break;
      case "newest":
        result.sort((a, b) => new Date(b?.date || 0).getTime() - new Date(a?.date || 0).getTime());
        break;
      case "name-asc":
        result.sort((a, b) => String(a?.name || "").localeCompare(String(b?.name || "")));
        break;
      default: // relevant
        break;
    }

    return result;
  }, [
    catalogProducts,
    search,
    category,
    subCategory,
    selectedRating,
    inStockOnly,
    // fAssuredOnly,
    foreverAssuredOnly,
    discountFilter,
    priceRange,
    bestsellerOnly,
    sortType,
  ]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // Smart page numbers array for pagination
  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = [];
    pages.push(1);
    if (currentPage > 3) {
      pages.push("...");
    }
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) {
      pages.push("...");
    }
    pages.push(totalPages);
    return pages;
  };

  const toggleCategory = (cat) => {
    setCategory((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  };

  const toggleSubCategory = (sub) => {
    setSubCategory((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setSelectedRating(0);
    // setFAssuredOnly(false);
    setForeverAssuredOnly(false);
    setInStockOnly(false);
    setDiscountFilter(0);
    setPriceRange({ min: "", max: "" });
    setBestsellerOnly(false);
    setSortType("relevant");
    if (setSearch) setSearch("");
    setSearchParams({});
    setCurrentPage(1);
  };

  const hasActiveFilters =
    category.length > 0 ||
    subCategory.length > 0 ||
    selectedRating > 0 ||
    // fAssuredOnly ||
    foreverAssuredOnly ||
    inStockOnly ||
    discountFilter > 0 ||
    priceRange.min !== "" ||
    priceRange.max !== "" ||
    bestsellerOnly ||
    Boolean(search?.trim());

  // =========================================
  // FILTER SIDEBAR CONTENT (LIGHT BLUE & WHITE THEME)
  // =========================================
  const renderFilterContent = () => (
    <div className="space-y-5 text-gray-800">
      {/* 1. QUALITY ASSURANCE & AVAILABILITY FILTERS */}
      <div className="space-y-2.5">
        {/* FOREVER ASSURED TOGGLE (Verified Quality) */}
        <div
          className={`p-3 rounded-xl border transition-all shadow-2xs ${
            foreverAssuredOnly
              ? "bg-gradient-to-r from-sky-100/90 to-blue-100/80 border-sky-400 ring-2 ring-sky-200"
              : "bg-gradient-to-r from-sky-50/90 via-blue-50/50 to-indigo-50/40 border-sky-200 hover:border-sky-300"
          }`}
        >
          <label className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 font-black text-sky-800 text-xs tracking-tight">
                <span className="w-4 h-4 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center text-[10px] font-black shadow-xs">
                  ★
                </span>
                <span className="font-extrabold text-blue-900 tracking-tight">Forever</span>
                <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 text-[9px] px-1.5 py-0.5 rounded font-black tracking-wide shadow-2xs">
                  ASSURED
                </span>
              </span>
              <span className="text-[10px] text-sky-700 font-semibold bg-white/90 px-2 py-0.5 rounded-full border border-sky-200 shadow-2xs">
                Verified Quality
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-sky-600 font-bold">
                ({filterCounts.foreverAssured})
              </span>
              <input
                type="checkbox"
                checked={foreverAssuredOnly}
                onChange={(e) => setForeverAssuredOnly(e.target.checked)}
                className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
              />
            </div>
          </label>
        </div>

        {/* F-ASSURED TOGGLE (Verified Quality) */}
        {/* <div
          className={`p-3 rounded-xl border transition-all shadow-2xs ${
            fAssuredOnly
              ? "bg-gradient-to-r from-blue-100/80 to-sky-100/80 border-blue-400 ring-2 ring-blue-200"
              : "bg-gradient-to-r from-blue-50/80 to-sky-50/60 border-blue-200 hover:border-blue-300"
          }`}
        >
          <label className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2">
              <span className="font-extrabold italic text-[#2874f0] text-sm tracking-tight">
                f-Assured
              </span>
              <span className="text-[10px] text-blue-700 font-semibold bg-white/90 px-2 py-0.5 rounded-full border border-blue-200 shadow-2xs">
                Verified Quality
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-blue-600 font-bold">
                ({filterCounts.fAssured})
              </span>
              <input
                type="checkbox"
                checked={fAssuredOnly}
                onChange={(e) => setFAssuredOnly(e.target.checked)}
                className="w-4 h-4 accent-[#2874f0] rounded cursor-pointer"
              />
            </div>
          </label>
        </div> */}

        {/* IN STOCK ONLY TOGGLE */}
        <div className="bg-white p-3 rounded-xl border border-gray-200 hover:border-emerald-300 transition-all shadow-2xs">
          <label className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-bold text-gray-800 text-xs">In Stock Only</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-gray-400 font-semibold">({filterCounts.inStock})</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
              />
            </div>
          </label>
        </div>
      </div>

      {/* 2. CATEGORIES FILTER (INCLUDING MOBILES, LAPTOPS, SPORTS, TOYS, FURNITURE) */}
      <div className="border-b border-gray-100 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">
            Categories
          </h3>
          {category.length > 0 && (
            <button
              onClick={() => setCategory([])}
              className="text-[11px] text-[#2874f0] font-semibold hover:underline"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-1.5 text-xs font-medium max-h-64 overflow-y-auto pr-1 scrollbar-none">
          {[
            { id: "Mobiles", label: "📱 Mobiles & 5G", key: "Mobiles" },
            { id: "Electronics", label: "💻 Electronics & Laptops", key: "Electronics" },
            { id: "Appliances", label: "📺 TV & Appliances", key: "Appliances" },
            { id: "Sports", label: "⚽ Sports & Fitness", key: "Sports" },
            { id: "Toys", label: "🧸 Kids Toys & Games", key: "Toys" },
            { id: "Furniture", label: "🛋️ Home Furniture", key: "Furniture" },
            { id: "Fashion", label: "👗 Fashion & Apparel", key: "Fashion" },
            { id: "Men", label: "👔 Men's Clothing", key: "Men" },
            { id: "Women", label: "👚 Women's Clothing", key: "Women" },
            { id: "Kids", label: "🧒 Kids & Baby", key: "Kids" },
            { id: "Footwear", label: "👟 Shoes & Footwear", key: "Footwear" },
            { id: "Beauty", label: "💄 Beauty & Personal Care", key: "Beauty" },
            { id: "Auto Accessories", label: "🏍️ Auto Accessories", key: "Auto Accessories" },
            { id: "Books", label: "📚 Books & Literature", key: "Books" },
            { id: "2 Wheelers", label: "🛵 2 Wheelers & EV", key: "2 Wheelers" },
            { id: "Food & Health", label: "🍯 Food & Healthcare", key: "Food & Health" },
          ].map((cat) => {
            const isChecked = category.includes(cat.id);
            const count = filterCounts.categories[cat.key] || 0;
            return (
              <label
                key={cat.id}
                className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-blue-50/70 cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleCategory(cat.id)}
                    className="w-3.5 h-3.5 accent-[#2874f0] rounded cursor-pointer"
                  />
                  <span className={isChecked ? "font-bold text-[#2874f0]" : "text-gray-700"}>
                    {cat.label}
                  </span>
                </div>
                <span className="text-[11px] text-gray-400">({count})</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 3. SUBCATEGORIES FILTER */}
      <div className="border-b border-gray-100 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">
            Product Types
          </h3>
          {subCategory.length > 0 && (
            <button
              onClick={() => setSubCategory([])}
              className="text-[11px] text-[#2874f0] font-semibold hover:underline"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-1.5 text-xs font-medium max-h-52 overflow-y-auto pr-1 scrollbar-none">
          {[
            { label: "Smartphones", count: filterCounts.subCategories.Smartphones },
            { label: "Laptops", count: filterCounts.subCategories.Laptops },
            { label: "Sports & Fitness", count: filterCounts.subCategories["Sports & Fitness"] },
            { label: "Toys & Games", count: filterCounts.subCategories["Toys & Games"] },
            { label: "Furniture & Living", count: filterCounts.subCategories["Furniture & Living"] },
            { label: "Smart TVs", count: filterCounts.subCategories["Smart TVs"] },
            { label: "Audio & Soundbars", value: "Audio", count: filterCounts.subCategories.Audio },
            { label: "Smartwatches", value: "Wearables", count: filterCounts.subCategories.Wearables },
            { label: "Tablets & iPads", value: "Tablets", count: filterCounts.subCategories.Tablets },
            { label: "Topwear", count: filterCounts.subCategories.Topwear },
            { label: "Bottomwear", count: filterCounts.subCategories.Bottomwear },
            { label: "Winterwear", count: filterCounts.subCategories.Winterwear },
            { label: "Casual Shirts", count: filterCounts.subCategories["Casual Shirts"] },
            { label: "Jeans", count: filterCounts.subCategories.Jeans },
            { label: "T-Shirts", count: filterCounts.subCategories["T-Shirts"] },
            { label: "Jackets", count: filterCounts.subCategories.Jackets },
            { label: "Dresses", count: filterCounts.subCategories.Dresses },
            { label: "Tops & Tees", count: filterCounts.subCategories["Tops & Tees"] },
            { label: "Ethnic Wear", count: filterCounts.subCategories["Ethnic Wear"] },
            { label: "Handbags", count: filterCounts.subCategories.Handbags },
            { label: "Heels", count: filterCounts.subCategories.Heels },
            { label: "Boys Clothing", count: filterCounts.subCategories["Boys Clothing"] },
            { label: "Girls Dresses", count: filterCounts.subCategories["Girls Dresses"] },
            { label: "Baby Care", count: filterCounts.subCategories["Baby Care"] },
            { label: "Shoes", count: filterCounts.subCategories.Shoes },
            { label: "Footwear", count: filterCounts.categories.Footwear },
            { label: "Helmets & Riding Gear", count: filterCounts.subCategories["Helmets & Riding Gear"] },
            { label: "Self Help & Business", count: filterCounts.subCategories["Self Help & Business"] },
            { label: "Organic Staples", count: filterCounts.subCategories["Organic Staples"] },
            { label: "Makeup & Cosmetics", count: filterCounts.subCategories["Makeup & Cosmetics"] },
          ].map((item) => {
            const val = item.value || item.label;
            const isChecked = subCategory.includes(val);
            return (
              <label
                key={val}
                className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-blue-50/50 cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleSubCategory(val)}
                    className="w-3.5 h-3.5 accent-[#2874f0] rounded cursor-pointer"
                  />
                  <span className={isChecked ? "font-bold text-[#2874f0]" : "text-gray-700"}>
                    {item.label}
                  </span>
                </div>
                <span className="text-[11px] text-gray-400">({item.count || 0})</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 4. CUSTOMER RATINGS (PROFESSIONAL STAR TIERS) */}
      <div className="border-b border-gray-100 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">
            Customer Ratings
          </h3>
          {selectedRating > 0 && (
            <button
              onClick={() => setSelectedRating(0)}
              className="text-[11px] text-[#2874f0] font-semibold hover:underline"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-1.5 text-xs">
          {[4, 3, 2, 1].map((star) => {
            const isSelected = selectedRating === star;
            const count = filterCounts.ratings[star] || 0;

            return (
              <button
                key={star}
                type="button"
                onClick={() => setSelectedRating(isSelected ? 0 : star)}
                className={`w-full flex items-center justify-between py-1.5 px-2.5 rounded-lg transition-all text-left cursor-pointer border ${
                  isSelected
                    ? "bg-blue-50/90 border-[#2874f0] text-[#2874f0] font-bold shadow-2xs"
                    : "border-transparent hover:bg-gray-50 text-gray-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-0.5 text-[11px] font-extrabold px-1.5 py-0.5 rounded shadow-2xs ${
                      star >= 4
                        ? "bg-[#388e3c] text-white"
                        : star >= 3
                        ? "bg-emerald-600 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    <span>{star}</span>
                    <span>★</span>
                  </span>
                  <span className="font-semibold text-gray-800">& above</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="hidden sm:flex items-center text-amber-400 text-xs">
                    {"★".repeat(star)}
                    <span className="text-gray-200">{"★".repeat(5 - star)}</span>
                  </div>
                  <span className="text-[11px] text-gray-400 font-semibold">
                    ({count})
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. PRICE RANGE */}
      <div className="border-b border-gray-100 pb-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 mb-3">
          Price Range
        </h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => setPriceRange((p) => ({ ...p, min: e.target.value }))}
            className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:border-[#2874f0] outline-none"
          />
          <span className="text-xs text-gray-400">to</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => setPriceRange((p) => ({ ...p, max: e.target.value }))}
            className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:border-[#2874f0] outline-none"
          />
        </div>

        {/* Quick price chips */}
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {[
            { label: "Under ₹1,000", min: "0", max: "1000" },
            { label: "₹1k - ₹5k", min: "1000", max: "5000" },
            { label: "₹5k - ₹25k", min: "5000", max: "25000" },
            { label: "₹25k+", min: "25000", max: "" },
          ].map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => setPriceRange({ min: chip.min, max: chip.max })}
              className="text-[10px] bg-white border border-gray-200 hover:border-[#2874f0] hover:text-[#2874f0] text-gray-600 font-bold px-2 py-1 rounded-full transition"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6. DISCOUNT FILTER */}
      <div className="border-b border-gray-100 pb-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 mb-3">
          Discount
        </h3>
        <div className="space-y-1.5 text-xs">
          {[50, 30, 20, 10].map((disc) => (
            <label
              key={disc}
              className="flex items-center gap-2.5 py-1 px-1.5 rounded-lg hover:bg-blue-50/50 cursor-pointer"
            >
              <input
                type="radio"
                name="discount"
                checked={discountFilter === disc}
                onChange={() => setDiscountFilter(discountFilter === disc ? 0 : disc)}
                className="w-3.5 h-3.5 accent-[#2874f0] cursor-pointer"
              />
              <span className="font-semibold text-gray-700">{disc}% or more</span>
            </label>
          ))}
        </div>
      </div>

      {/* CLEAR ALL BUTTON */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full bg-[#f0f7ff] border border-blue-200 hover:bg-[#2874f0] hover:text-white text-[#2874f0] font-bold text-xs py-2 rounded-lg transition"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f0f7ff] py-3 sm:py-6 text-gray-800 w-full">
      <div className="w-full max-w-[1600px] mx-auto px-2 sm:px-4 md:px-8 lg:px-12">
        
        {/* =========================================
            BREADCRUMBS & TOP STORE BANNER
        ========================================= */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <Link to="/" className="hover:text-[#2874f0]">
            Home
          </Link>
          <span>›</span>
          <span className="font-semibold text-gray-800">All Products</span>
          {category.length > 0 && (
            <>
              <span>›</span>
              <span className="font-bold text-[#2874f0]">{category.join(", ")}</span>
            </>
          )}
        </div>

        {/* =========================================
            MAIN 2-COLUMN CATALOG CONTAINER
        ========================================= */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 items-start">
          
          {/* =========================================
              DESKTOP LEFT FILTERS SIDEBAR
          ========================================= */}
          <aside className="hidden lg:block w-72 bg-white rounded-xl border border-gray-200/80 p-4 shadow-2xs flex-shrink-0 sticky top-24">
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100 mb-4">
              <h2 className="text-sm font-black uppercase text-gray-900 tracking-wider flex items-center gap-1.5">
                <span className="text-[#2874f0]">⚡</span> Filters
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#2874f0] hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
            {renderFilterContent()}
          </aside>

          {/* =========================================
              RIGHT PRODUCTS LISTING
          ========================================= */}
          <main className="flex-1 min-w-0 w-full">
            
            {/* TOP SORTING & SEARCH STATUS BAR */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-5 mb-4 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <h1 className="text-base sm:text-xl font-black text-slate-900 flex items-center gap-2">
                    <span>
                      {category.length > 0 ? category.join(" & ") : "All Collections"}
                    </span>
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {filteredProducts.length} items
                    </span>
                  </h1>
                  {search && (
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <span>Showing results for</span>
                      <strong className="text-[#2874f0] bg-blue-50 px-2 py-0.5 rounded font-bold">"{search}"</strong>
                      <button
                        type="button"
                        onClick={() => {
                          if (setSearch) setSearch("");
                        }}
                        className="text-slate-400 hover:text-red-500 text-xs font-bold ml-1 cursor-pointer"
                        title="Clear search"
                      >
                        ✕ Clear
                      </button>
                    </p>
                  )}
                </div>

                {/* Search Products Input & Controls */}
                <div className="flex items-center gap-2 flex-1 md:max-w-md w-full">
                  <div className="relative flex-1 w-full">
                    <input
                      type="text"
                      placeholder="Search products by name or category..."
                      value={search || ""}
                      onChange={(e) => {
                        if (setSearch) setSearch(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full pl-9 pr-8 py-2 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-[#2874f0] rounded-xl text-xs font-medium text-slate-800 outline-none transition-all shadow-2xs"
                    />
                    <svg
                      className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    {search && (
                      <button
                        type="button"
                        onClick={() => {
                          if (setSearch) setSearch("");
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold p-1 cursor-pointer"
                        title="Clear"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Mobile Filter Toggle Drawer Button */}
                  <button
                    type="button"
                    onClick={() => setShowMobileFilter(true)}
                    className="lg:hidden flex items-center gap-1.5 bg-[#2874f0] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs hover:bg-blue-600 active:scale-95 transition shrink-0 cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    <span>Filters</span>
                    {hasActiveFilters && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                    )}
                  </button>

                  {/* Desktop Grid Columns */}
                  <div className="hidden sm:flex items-center bg-slate-100 rounded-xl p-1 shrink-0">
                    {[2, 3, 4].map((cols) => (
                      <button
                        key={cols}
                        type="button"
                        onClick={() => setGridCols(cols)}
                        className={`px-2 py-1 text-xs font-bold rounded-lg transition ${
                          gridCols === cols
                            ? "bg-white text-[#2874f0] shadow-xs"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                        title={`${cols} columns`}
                      >
                        {cols} cols
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* QUICK CATEGORY FILTER CHIPS SLIDER */}
              <div className="relative w-full mt-3 pt-3 border-t border-gray-100">
                {/* Left Slide Arrow */}
                {canScrollLeft && (
                  <div className="absolute left-0 top-3 bottom-1 z-10 flex items-center pr-4 pl-0.5 bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none">
                    <button
                      type="button"
                      onClick={() => slideChips("left")}
                      className="w-7 h-7 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-gray-700 hover:text-[#2874f0] hover:scale-110 active:scale-95 transition-all cursor-pointer pointer-events-auto"
                      title="Slide left"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                  </div>
                )}

                {/* Right Slide Arrow */}
                {canScrollRight && (
                  <div className="absolute right-0 top-3 bottom-1 z-10 flex items-center pl-4 pr-0.5 bg-gradient-to-l from-white via-white/95 to-transparent pointer-events-none">
                    <button
                      type="button"
                      onClick={() => slideChips("right")}
                      className="w-7 h-7 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center text-gray-700 hover:text-[#2874f0] hover:scale-110 active:scale-95 transition-all cursor-pointer pointer-events-auto"
                      title="Slide right"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}

                {/* Scrollable Chips Track */}
                <div
                  ref={chipSliderRef}
                  onScroll={checkChipScroll}
                  className="flex items-center gap-1.5 overflow-x-auto scroll-smooth scrollbar-none text-xs pb-1 px-0.5 touch-pan-x"
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
                >
                  {[
                    { id: "all", label: `🔥 All Products (${catalogProducts.length})` },
                    { id: "Mobiles", label: "📱 Mobiles" },
                    { id: "Electronics", label: "💻 Laptops & Tech" },
                    { id: "Appliances", label: "📺 TV & Appliances" },
                    { id: "Sports", label: "⚽ Sports" },
                    { id: "Toys", label: "🧸 Toys" },
                    { id: "Furniture", label: "🛋️ Furniture" },
                    { id: "Fashion", label: "👗 Fashion" },
                    { id: "Men", label: "👔 Men" },
                    { id: "Women", label: "👚 Women" },
                    { id: "Kids", label: "🧒 Kids" },
                    { id: "Footwear", label: "👟 Footwear" },
                    { id: "Beauty", label: "💄 Beauty" },
                    { id: "Books", label: "📚 Books" },
                  ].map((chip) => {
                    const isActive = chip.id === "all" ? category.length === 0 : category.includes(chip.id);
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={(e) => {
                          if (chip.id === "all") {
                            setCategory([]);
                          } else {
                            setCategory([chip.id]);
                          }
                          setCurrentPage(1);
                          try {
                            e.currentTarget.scrollIntoView({
                              behavior: "smooth",
                              inline: "center",
                              block: "nearest",
                            });
                          } catch {}
                        }}
                        className={`flex-shrink-0 px-3.5 py-1.5 rounded-full whitespace-nowrap font-bold text-xs transition border cursor-pointer active:scale-95 ${
                          isActive
                            ? "bg-[#2874f0] text-white border-[#2874f0] shadow-xs"
                            : "bg-blue-50/70 hover:bg-blue-100/80 text-gray-700 border-blue-200/80"
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FLIPKART SORT BY & ITEMS PER PAGE ROW */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 mt-2.5 pt-2.5 border-t border-gray-100 text-xs">
                {/* Sort By Container */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
                  <span className="font-bold text-gray-800 whitespace-nowrap flex-shrink-0">
                    Sort By:
                  </span>
                  {[
                    { id: "relevant", label: "Relevance" },
                    { id: "popularity", label: "Popularity" },
                    { id: "rating", label: "Customer Rating" },
                    { id: "low-high", label: "Price -- Low to High" },
                    { id: "high-low", label: "Price -- High to Low" },
                    { id: "discount", label: "Discount" },
                    { id: "newest", label: "Newest First" },
                    { id: "name-asc", label: "Name: A to Z" },
                  ].map((sort) => (
                    <button
                      key={sort.id}
                      type="button"
                      onClick={() => setSortType(sort.id)}
                      className={`px-2.5 py-1 rounded-md whitespace-nowrap font-semibold flex-shrink-0 transition cursor-pointer ${
                        sortType === sort.id
                          ? "text-[#2874f0] border-b-2 border-[#2874f0] font-black bg-blue-50/50"
                          : "text-gray-600 hover:text-[#2874f0]"
                      }`}
                    >
                      {sort.label}
                    </button>
                  ))}
                </div>

                {/* Items Per Page Selector (Fully Responsive - Mobile & Desktop) */}
                <div className="flex items-center gap-1.5 text-xs text-gray-600 whitespace-nowrap flex-shrink-0 bg-gray-50 border border-gray-200/90 rounded-lg p-1 shadow-2xs self-end sm:self-auto">
                  <span className="font-bold text-gray-500 text-[11px] px-1 uppercase tracking-wider">
                    Show:
                  </span>

                  {/* Desktop & Tablet Button Pills */}
                  <div className="hidden sm:flex items-center gap-1">
                    {[16, 24, 48, 96, 999].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => {
                          setItemsPerPage(count);
                          setCurrentPage(1);
                        }}
                        className={`px-2 py-0.5 rounded font-bold transition text-xs cursor-pointer ${
                          itemsPerPage === count
                            ? "bg-[#2874f0] text-white shadow-xs"
                            : "bg-white hover:bg-blue-50 text-gray-700 hover:text-[#2874f0] border border-gray-200/60"
                        }`}
                      >
                        {count === 999 ? "All" : count}
                      </button>
                    ))}
                  </div>

                  {/* Mobile Dropdown (Prevents horizontal overflow and works smoothly on touch screens) */}
                  <div className="sm:hidden relative">
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="bg-white border border-gray-300 rounded px-2 py-0.5 text-xs font-bold text-gray-800 outline-none cursor-pointer pr-5 appearance-none"
                    >
                      <option value={16}>16 per page</option>
                      <option value={24}>24 per page</option>
                      <option value={48}>48 per page</option>
                      <option value={96}>96 per page</option>
                      <option value={999}>All Products</option>
                    </select>
                    <span className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-[9px]">
                      ▼
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTIVE FILTERS PILLS ROW */}
            {hasActiveFilters && (
              <div className="flex items-center gap-1.5 flex-wrap mb-3 text-xs">
                {category.map((c) => (
                  <span
                    key={c}
                    className="bg-blue-50 text-[#2874f0] border border-blue-200 font-bold px-2.5 py-1 rounded-full flex items-center gap-1"
                  >
                    {c}
                    <button onClick={() => toggleCategory(c)} className="hover:text-black">
                      ✕
                    </button>
                  </span>
                ))}
                {subCategory.map((s) => (
                  <span
                    key={s}
                    className="bg-blue-50 text-[#2874f0] border border-blue-200 font-bold px-2.5 py-1 rounded-full flex items-center gap-1"
                  >
                    {s}
                    <button onClick={() => toggleSubCategory(s)} className="hover:text-black">
                      ✕
                    </button>
                  </span>
                ))}
                {foreverAssuredOnly && (
                  <span className="bg-sky-50 text-sky-800 border border-sky-300 font-bold px-2.5 py-1 rounded-full flex items-center gap-1 text-xs">
                    <span>★ Forever Assured</span>
                    <span className="text-[10px] bg-white px-1.5 py-0.2 rounded-full border border-sky-200 text-sky-600">Verified Quality</span>
                    <button onClick={() => setForeverAssuredOnly(false)} className="hover:text-black">
                      ✕
                    </button>
                  </span>
                )}
                {/* {fAssuredOnly && (
                  <span className="bg-blue-50 text-[#2874f0] border border-blue-300 font-bold px-2.5 py-1 rounded-full flex items-center gap-1 text-xs">
                    <span className="italic font-black">f-Assured</span>
                    <span className="text-[10px] bg-white px-1.5 py-0.2 rounded-full border border-blue-200 text-blue-600">Verified Quality</span>
                    <button onClick={() => setFAssuredOnly(false)} className="hover:text-black">
                      ✕
                    </button>
                  </span>
                )} */}
                {inStockOnly && (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    ✓ In Stock Only
                    <button onClick={() => setInStockOnly(false)} className="hover:text-black">
                      ✕
                    </button>
                  </span>
                )}
                {selectedRating > 0 && (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    {selectedRating}★ & above
                    <button onClick={() => setSelectedRating(0)} className="hover:text-black">
                      ✕
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-red-600 hover:underline ml-2"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* =========================================
                PRODUCTS GRID
            ========================================= */}
            {productsLoading ? (
              <ProductSkeleton count={8} />
            ) : paginatedProducts.length > 0 ? (
              <div
                className={`grid gap-2 sm:gap-3.5 md:gap-4 ${
                  gridCols === 2
                    ? "grid-cols-2"
                    : gridCols === 3
                    ? "grid-cols-2 sm:grid-cols-3"
                    : "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4"
                }`}
              >
                {paginatedProducts.map((item, index) => (
                  <ProductCardMotion key={item._id || item.id || `collection-${index}`}>
                    <div
                      style={{ animationDelay: `${Math.min((index % 12) * 35, 320)}ms` }}
                      className="animate-cart-enter h-full"
                    >
                      <ProductItem
                        id={item._id || item.id}
                        name={item.name}
                        image={item.image}
                        price={item.price}
                        originalPrice={item.originalPrice}
                        discount={item.discount}
                        rating={getProductRating(item)}
                        ratingCount={item.ratingCount}
                        category={item.category}
                        subCategory={item.subCategory}
                        bestseller={item.bestseller}
                        sizes={item.sizes}
                        // flipkartAssured={item.flipkartAssured ?? true}
                        foreverAssured={item.foreverAssured ?? true}
                        inStock={Boolean(item.inStock)}
                      />
                    </div>
                  </ProductCardMotion>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl p-12 text-center border border-gray-200/80 shadow-2xs space-y-3">
                <div className="text-4xl">🔍</div>
                <h3 className="text-base font-bold text-gray-800">
                  No products found matching your filters
                </h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Try adjusting your search keywords, clearing categories, or expanding the price range to explore more deals.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="bg-[#2874f0] hover:bg-blue-700 text-white font-bold text-xs px-6 py-2 rounded-lg transition"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* =========================================
                PAGINATION & BOTTOM CONTROLS
            ========================================= */}
            {filteredProducts.length > 0 && (
              <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-8 bg-white p-4 rounded-xl border border-gray-200/90 shadow-2xs">
                {/* Product Count Status */}
                <div className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                  Showing{" "}
                  <span className="font-bold text-[#2874f0]">
                    {(currentPage - 1) * itemsPerPage + 1} -{" "}
                    {Math.min(currentPage * itemsPerPage, filteredProducts.length)}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-gray-800">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                  {totalPages > 1 && (
                    <span className="text-gray-400 font-normal">
                      {" "}(Page {currentPage} of {totalPages})
                    </span>
                  )}
                </div>

                {/* Page Navigation Buttons */}
                {totalPages > 1 ? (
                  <div className="flex items-center gap-1.5 flex-wrap justify-center">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => {
                        setCurrentPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 120, behavior: "smooth" });
                      }}
                      className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-gray-50 transition cursor-pointer"
                    >
                      ← Prev
                    </button>

                    {getPageNumbers().map((page, idx) =>
                      page === "..." ? (
                        <span
                          key={`ellipsis-${idx}`}
                          className="px-1 text-gray-400 font-bold text-xs"
                        >
                          ...
                        </span>
                      ) : (
                        <button
                          key={page}
                          type="button"
                          onClick={() => {
                            setCurrentPage(page);
                            window.scrollTo({ top: 120, behavior: "smooth" });
                          }}
                          className={`w-8 h-8 rounded-lg text-xs font-bold transition cursor-pointer ${
                            currentPage === page
                              ? "bg-[#2874f0] text-white shadow-xs"
                              : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => {
                        setCurrentPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 120, behavior: "smooth" });
                      }}
                      className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-bold text-gray-700 disabled:opacity-40 hover:bg-gray-50 transition cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                ) : (
                  <div className="hidden lg:block text-xs text-gray-400 font-medium">
                    Showing all products on single page
                  </div>
                )}

                {/* Items Per Page Selector (Bottom) */}
                <div className="flex items-center gap-1.5 text-xs text-gray-700 bg-gray-50 border border-gray-200/90 rounded-xl p-1.5 whitespace-nowrap shadow-2xs">
                  <span className="font-bold text-gray-500 text-[11px] px-1.5 uppercase tracking-wider">
                    Show:
                  </span>

                  {/* Desktop & Tablet Button Pills */}
                  <div className="hidden sm:flex items-center gap-1">
                    {[16, 24, 48, 96, 999].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => {
                          setItemsPerPage(count);
                          setCurrentPage(1);
                          window.scrollTo({ top: 120, behavior: "smooth" });
                        }}
                        className={`min-h-[32px] px-2.5 py-1 rounded-lg font-bold transition-all text-xs cursor-pointer active:scale-95 ${
                          itemsPerPage === count
                            ? "bg-[#2874f0] text-white shadow-xs"
                            : "bg-white hover:bg-blue-50 text-gray-700 hover:text-[#2874f0] border border-gray-200"
                        }`}
                      >
                        {count === 999 ? "All" : count}
                      </button>
                    ))}
                  </div>

                  {/* Mobile Select Dropdown (touch-friendly & zoom-prevented) */}
                  <div className="sm:hidden relative">
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                        window.scrollTo({ top: 120, behavior: "smooth" });
                      }}
                      className="bg-white border border-gray-300 rounded-lg pl-2.5 pr-7 py-1.5 text-base sm:text-xs font-bold text-gray-800 outline-none cursor-pointer appearance-none shadow-2xs"
                    >
                      <option value={16}>16 per page</option>
                      <option value={24}>24 per page</option>
                      <option value={48}>48 per page</option>
                      <option value={96}>96 per page</option>
                      <option value={999}>All Products</option>
                    </select>
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-[10px]">
                      ▼
                    </span>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* =========================================
          MOBILE FILTER MODAL DRAWER
      ========================================= */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-xs lg:hidden">
          <div className="bg-white rounded-t-2xl max-h-[85vh] flex flex-col shadow-2xl animate-slideUp overscroll-contain">
            <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-gray-200">
              <h3 className="font-black text-sm text-gray-900 flex items-center gap-1.5">
                <span className="text-[#2874f0]">⚡</span> Filters
              </h3>
              <button
                type="button"
                onClick={() => setShowMobileFilter(false)}
                className="text-gray-500 font-bold text-sm p-1.5 rounded-lg hover:bg-gray-100"
              >
                ✕
              </button>
            </div>
            <div className="p-3.5 sm:p-4 overflow-y-auto overscroll-contain flex-1">
              {renderFilterContent()}
            </div>
            <div className="p-3 pb-6 sm:pb-3 border-t border-gray-200 flex items-center gap-2 bg-gray-50">
              <button
                type="button"
                onClick={clearAllFilters}
                className="w-1/2 py-2.5 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 bg-white hover:bg-gray-50 active:scale-95 transition"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setShowMobileFilter(false)}
                className="w-1/2 py-2.5 rounded-lg bg-[#2874f0] text-white text-xs font-bold shadow-xs hover:bg-blue-600 active:scale-95 transition"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collection;