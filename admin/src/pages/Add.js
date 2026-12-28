import React, { useEffect, useState, useRef, useMemo } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const MAX_IMAGE_SIZE_MB = 10;
const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

export const BRAND_OPTIONS = [
  "Nike",
  "Levi's",
  "Zara",
  "Puma",
  "H&M",
  "Samsung",
  "Apple",
  "Sony",
  "Forever Studio",
];

export const CATEGORY_CATALOG = {
  Mobiles: {
    label: "📱 Mobiles & 5G",
    subCategories: [
      "Smartphones",
      "Feature Phones",
      "Mobile Accessories",
      "Tablets",
      "Wearables",
    ],
    defaultSizes: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"],
  },
  Electronics: {
    label: "💻 Electronics & Laptops",
    subCategories: [
      "Laptops",
      "Audio",
      "Wearables",
      "Tablets",
      "Computer Accessories",
      "Cameras",
    ],
    defaultSizes: [
      "8GB / 512GB SSD",
      "16GB / 512GB SSD",
      "16GB / 1TB SSD",
      "32GB / 1TB SSD",
      "Standard",
    ],
  },
  Appliances: {
    label: "📺 TV & Appliances",
    subCategories: [
      "Smart TVs",
      "Kitchen Appliances",
      "Air Conditioners",
      "Refrigerators",
      "Washing Machines",
      "Microwaves",
    ],
    defaultSizes: [
      "32 inch",
      "43 inch",
      "50 inch",
      "55 inch",
      "65 inch",
      "Standard",
    ],
  },
  Fashion: {
    label: "👗 Fashion & Apparel",
    subCategories: [
      "Topwear",
      "Bottomwear",
      "Winterwear",
      "Ethnic Wear",
      "Footwear",
      "Accessories",
    ],
    defaultSizes: ["S", "M", "L", "XL", "XXL"],
  },
  Men: {
    label: "👔 Men's Clothing",
    subCategories: [
      "Topwear",
      "Bottomwear",
      "Winterwear",
      "Casual Shirts",
      "Jeans",
      "T-Shirts",
      "Jackets",
      "Footwear",
      "Innerwear",
    ],
    defaultSizes: ["S", "M", "L", "XL", "XXL"],
  },
  Women: {
    label: "👚 Women's Clothing",
    subCategories: [
      "Topwear",
      "Bottomwear",
      "Winterwear",
      "Dresses",
      "Tops & Tees",
      "Ethnic Wear",
      "Handbags",
      "Heels",
      "Footwear",
    ],
    defaultSizes: ["S", "M", "L", "XL", "XXL"],
  },
  Kids: {
    label: "🧒 Kids & Baby",
    subCategories: [
      "Topwear",
      "Bottomwear",
      "Winterwear",
      "Boys Clothing",
      "Girls Dresses",
      "Baby Care",
      "Toys & Games",
      "Shoes",
      "Footwear",
    ],
    defaultSizes: ["S", "M", "L", "XL", "XXL"],
  },
  Footwear: {
    label: "👟 Shoes & Footwear",
    subCategories: [
      "Footwear",
      "Sneakers",
      "Casual Shoes",
      "Sports Shoes",
      "Formal Shoes",
      "Sandals",
    ],
    defaultSizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
  },
  Sports: {
    label: "⚽ Sports & Fitness",
    subCategories: [
      "Sports & Fitness",
      "Gym Equipment",
      "Outdoor Sports",
      "Cycles & Cycling",
      "Activewear",
    ],
    defaultSizes: ["Standard", "Free Size", "S", "M", "L", "XL"],
  },
  Toys: {
    label: "🧸 Kids Toys & Games",
    subCategories: [
      "Toys & Games",
      "Action Figures",
      "Board Games",
      "Learning & Educational",
      "Soft Toys",
    ],
    defaultSizes: ["Standard", "Pack of 1", "Pack of 2", "Free Size"],
  },
  Furniture: {
    label: "🛋️ Home Furniture",
    subCategories: [
      "Furniture & Living",
      "Bedroom Furniture",
      "Office Furniture",
      "Home Decor",
      "Kitchen & Dining",
    ],
    defaultSizes: [
      "Standard",
      "1 Seater",
      "2 Seater",
      "3 Seater",
      "King Size",
      "Queen Size",
    ],
  },
  Beauty: {
    label: "💄 Beauty & Personal Care",
    subCategories: [
      "Makeup & Cosmetics",
      "Skincare",
      "Haircare",
      "Fragrances",
      "Personal Care",
    ],
    defaultSizes: ["Standard", "50ml", "100ml", "200ml", "Pack of 1"],
  },
  "Auto Accessories": {
    label: "🏍️ Auto Accessories",
    subCategories: [
      "Helmets & Riding Gear",
      "Car Accessories",
      "Bike Accessories",
      "Vehicle Care",
    ],
    defaultSizes: [
      "Standard",
      "M (57-58cm)",
      "L (59-60cm)",
      "XL (61-62cm)",
      "Universal",
    ],
  },
  Books: {
    label: "📚 Books & Literature",
    subCategories: [
      "Self Help & Business",
      "Fiction",
      "Academic & Professional",
      "Non-Fiction",
      "Children Books",
    ],
    defaultSizes: ["Paperback", "Hardcover", "Standard"],
  },
  "2 Wheelers": {
    label: "🛵 2 Wheelers & EV",
    subCategories: [
      "2 Wheelers",
      "Electric Scooters",
      "Motorcycles",
      "EV Charging & Accessories",
    ],
    defaultSizes: ["Standard", "Single Battery", "Dual Battery"],
  },
  "Food & Health": {
    label: "🍯 Food & Healthcare",
    subCategories: [
      "Organic Staples",
      "Health & Nutrition",
      "Snacks & Beverages",
      "Ayurvedic & Herbal",
    ],
    defaultSizes: ["250g", "500g", "1 kg", "2 kg", "5 kg", "Pack of 1"],
  },
};

export const SUBCATEGORY_SIZES = {
  "Casual Shirts": ["S", "M", "L", "XL", "XXL"],
  "T-Shirts": ["S", "M", "L", "XL", "XXL"],
  Jackets: ["S", "M", "L", "XL", "XXL"],
  Topwear: ["S", "M", "L", "XL", "XXL"],
  Winterwear: ["S", "M", "L", "XL", "XXL"],
  Jeans: ["28", "30", "32", "34", "36", "38"],
  Bottomwear: ["28", "30", "32", "34", "36", "38"],
  Footwear: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
  Shoes: ["UK 10C", "UK 11C", "UK 12C", "UK 13C", "UK 1", "UK 2"],
  Dresses: ["XS", "S", "M", "L", "XL"],
  "Tops & Tees": ["XS", "S", "M", "L", "XL"],
  "Ethnic Wear": ["S", "M", "L", "XL", "XXL"],
  Handbags: ["Standard", "Small", "Medium", "Large"],
  Heels: ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8"],
  "Boys Clothing": ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
  "Girls Dresses": ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
  "Baby Care": ["0-3M", "3-6M", "6-12M", "12-18M"],
  "Toys & Games": ["Standard", "Pack of 1", "Pack of 2"],
};

export const getSizesForCategoryAndSub = (category, subCategory) => {
  if (subCategory && SUBCATEGORY_SIZES[subCategory]) {
    return SUBCATEGORY_SIZES[subCategory];
  }
  return (
    CATEGORY_CATALOG[category]?.defaultSizes || [
      "S",
      "M",
      "L",
      "XL",
      "XXL",
      "Standard",
    ]
  );
};

const Add = ({ token }) => {
  // Resolve active token safely (from prop or localStorage fallback)
  const activeToken =
    token || localStorage.getItem("adminToken") || "";

  // =====================================================
  // IMAGE STATES
  // =====================================================
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);

  const [preview1, setPreview1] = useState("");
  const [preview2, setPreview2] = useState("");
  const [preview3, setPreview3] = useState("");
  const [preview4, setPreview4] = useState("");

  const fileInput1Ref = useRef(null);
  const fileInput2Ref = useRef(null);
  const fileInput3Ref = useRef(null);
  const fileInput4Ref = useRef(null);

  // =====================================================
  // PRODUCT STATES
  // =====================================================
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [brand, setBrand] = useState("");
  const [customSubCategory, setCustomSubCategory] = useState("");
  const [isCustomSubCategory, setIsCustomSubCategory] = useState(false);
  const [bestseller, setBestseller] = useState(false);
  const [inStock, setInStock] = useState(true);

  // Dynamic sizes
  const [sizes, setSizes] = useState(["M", "L", "XL"]);
  const [customSizeInput, setCustomSizeInput] = useState("");
  const [loading, setLoading] = useState(false);

  // =====================================================
  // DERIVED SUBCATEGORIES & SIZES
  // =====================================================
  const currentCategoryConfig = useMemo(() => {
    return (
      CATEGORY_CATALOG[category] || {
        label: category,
        subCategories: ["General"],
        defaultSizes: ["Standard", "S", "M", "L", "XL"],
      }
    );
  }, [category]);

  // When category changes, auto-adapt subCategory & offer presets
  const handleCategoryChange = (newCat) => {
    setCategory(newCat);
    setIsCustomSubCategory(false);
    setCustomSubCategory("");

    const config = CATEGORY_CATALOG[newCat];
    if (config && config.subCategories && config.subCategories.length > 0) {
      setSubCategory(config.subCategories[0]);
    } else {
      setSubCategory("General");
    }

    if (config && config.defaultSizes && config.defaultSizes.length > 0) {
      setSizes(config.defaultSizes.slice(0, 3));
    }
  };

  // =====================================================
  // IMAGE PREVIEWS EFFECT & CLEANUP
  // =====================================================
  useEffect(() => {
    const previews = [
      { file: image1, setPreview: setPreview1 },
      { file: image2, setPreview: setPreview2 },
      { file: image3, setPreview: setPreview3 },
      { file: image4, setPreview: setPreview4 },
    ];

    const urls = [];

    previews.forEach(({ file, setPreview }) => {
      if (file) {
        const url = URL.createObjectURL(file);
        setPreview(url);
        urls.push(url);
      } else {
        setPreview("");
      }
    });

    return () => {
      urls.forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, [image1, image2, image3, image4]);

  // =====================================================
  // SIZE HANDLERS
  // =====================================================
  const toggleSize = (size) => {
    setSizes((prevSizes) => {
      if (prevSizes.includes(size)) {
        return prevSizes.filter((item) => item !== size);
      }
      return [...prevSizes, size];
    });
  };

  const handleAddCustomSize = (e) => {
    if (e) e.preventDefault();
    const trimmed = customSizeInput.trim();
    if (!trimmed) return;

    const exists = sizes.some(
      (s) => s.toLowerCase() === trimmed.toLowerCase()
    );
    if (!exists) {
      setSizes((prev) => [...prev, trimmed]);
    } else {
      toast.info(`Size "${trimmed}" is already added.`);
    }
    setCustomSizeInput("");
  };

  const handleSelectAllPresets = () => {
    const presets = currentCategoryConfig.defaultSizes || [];
    setSizes((prev) => Array.from(new Set([...prev, ...presets])));
  };

  const handleAddStandardSize = () => {
    if (!sizes.includes("Standard")) {
      setSizes((prev) => [...prev, "Standard"]);
    }
  };

  const handleClearAllSizes = () => {
    setSizes([]);
  };

  // =====================================================
  // IMAGE VALIDATION & REMOVAL
  // =====================================================
  const handleImageChange = (file, setImage, inputRef) => {
    if (!file) return;

    if (!file.type || !file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file (PNG, JPG, WEBP).");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      toast.error(`Image size must be less than ${MAX_IMAGE_SIZE_MB}MB.`);
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setImage(file);
  };

  const handleRemoveImage = (setImage, inputRef) => {
    setImage(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  // =====================================================
  // RESET FORM
  // =====================================================
  const resetForm = () => {
    setName("");
    setDescription("");
    setPrice("");
    setCategory("Men");
    setSubCategory("Topwear");
    setIsCustomSubCategory(false);
    setCustomSubCategory("");

    setImage1(null);
    setImage2(null);
    setImage3(null);
    setImage4(null);

    setSizes(["M", "L", "XL"]);
    setCustomSizeInput("");
    setBestseller(false);
    setInStock(true);

    if (fileInput1Ref.current) fileInput1Ref.current.value = "";
    if (fileInput2Ref.current) fileInput2Ref.current.value = "";
    if (fileInput3Ref.current) fileInput3Ref.current.value = "";
    if (fileInput4Ref.current) fileInput4Ref.current.value = "";
  };

  // =====================================================
  // SUBMIT HANDLER
  // =====================================================
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!activeToken) {
      toast.error("Admin authentication token not found. Please log in.");
      return;
    }

    if (!name.trim()) {
      toast.error("Please enter a product title / name.");
      return;
    }

    if (!description.trim()) {
      toast.error("Please enter a product description.");
      return;
    }

    if (!image1 && !image2 && !image3 && !image4) {
      toast.error("Please upload at least one product image.");
      return;
    }

    const productPrice = Number(price);
    if (price === "" || !Number.isFinite(productPrice) || productPrice < 0) {
      toast.error("Please enter a valid non-negative product price.");
      return;
    }

    // Determine final sizes
    let finalSizes = sizes.filter(Boolean);
    if (finalSizes.length === 0) {
      finalSizes = ["Standard"];
    }

    // Determine final subCategory
    const finalSubCategory = isCustomSubCategory
      ? customSubCategory.trim() || "General"
      : subCategory;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("description", description.trim());
      formData.append("price", String(productPrice));
      formData.append("category", category);
      formData.append("subCategory", finalSubCategory);
      formData.append("brand", brand.trim());
      formData.append("bestseller", String(bestseller));
      formData.append("inStock", String(inStock));
      formData.append("sizes", JSON.stringify(finalSizes));

      if (image1) formData.append("image1", image1);
      if (image2) formData.append("image2", image2);
      if (image3) formData.append("image3", image3);
      if (image4) formData.append("image4", image4);

      const isLocalhost =
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1" ||
          window.location.hostname.startsWith("192.168."));
      const baseUrl = (
        !isLocalhost
          ? (backendUrl && !backendUrl.includes("localhost") ? backendUrl : "https://forever-ecommerce-kl7z.onrender.com")
          : (backendUrl || "http://localhost:5000")
      ).replace(/\/+$/, "");

      const response = await axios.post(`${baseUrl}/api/product/add`, formData, {
        headers: {
          token: activeToken,
          Authorization: `Bearer ${activeToken}`,
        },
      });

      if (response.data?.success) {
        toast.success(response.data?.message || "Product added successfully!");
        resetForm();
      } else {
        toast.error(response.data?.message || "Failed to add product.");
      }
    } catch (error) {
      console.error("Add Product Error:", error);

      if (error.response) {
        const status = error.response.status;
        const message =
          error.response.data?.message ||
          error.response.data?.error ||
          "Failed to add product.";
        toast.error(message);

        if (status === 401 || status === 403) {
          localStorage.removeItem("adminToken");
          window.dispatchEvent(new Event("storage"));
        }
      } else if (error.request) {
        toast.error("Backend server is not responding. Please check your backend connection on port 5000.");
      } else {
        toast.error(error.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // IMAGE UPLOAD SLOT COMPONENT
  // =====================================================
  const renderImageSlot = (imageState, preview, setImage, inputRef, id, labelNum) => {
    return (
      <div className="relative group flex flex-col items-center w-full sm:w-auto">
        <label
          htmlFor={id}
          className={`cursor-pointer block relative rounded-2xl overflow-hidden transition-all duration-200 border-2 border-dashed w-full sm:w-28 ${
            imageState
              ? "border-sky-400 bg-white shadow-sm ring-2 ring-sky-100"
              : "border-sky-200/90 hover:border-sky-500 bg-sky-50/40 hover:bg-sky-50/70"
          }`}
        >
          {preview ? (
            <img
              src={preview}
              alt={`Product preview ${labelNum}`}
              className="w-full h-28 sm:w-28 sm:h-28 object-cover transition-transform duration-200 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-28 sm:w-28 sm:h-28 flex flex-col items-center justify-center p-2 text-center">
              <img
                src={assets.upload_area}
                alt="Upload Placeholder"
                className="w-8 h-8 opacity-70 mb-1 object-contain"
              />
              <span className="text-[11px] font-semibold text-sky-700">
                Image {labelNum}
              </span>
              <span className="text-[9px] text-slate-400">Click to upload</span>
            </div>
          )}

          <input
            ref={inputRef}
            id={id}
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp,image/gif,image/avif"
            hidden
            onClick={(e) => {
              e.currentTarget.value = "";
            }}
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              handleImageChange(file, setImage, inputRef);
            }}
          />
        </label>

        {imageState && (
          <button
            type="button"
            onClick={() => handleRemoveImage(setImage, inputRef)}
            className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold transition shadow-sm active:scale-90"
            title={`Remove image ${labelNum}`}
            aria-label={`Remove image ${labelNum}`}
          >
            ✕
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-20 admin-fade-up">
      {/* ── HEADER BANNER ── */}
      <div className="mb-6 bg-gradient-to-r from-sky-50 via-white to-sky-50/60 p-4 sm:p-6 rounded-2xl border border-sky-100 shadow-sm shadow-sky-500/5 admin-card-lift">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100/70 text-sky-800 border border-sky-200 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
              Store Catalog Management
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight">
              Add New Product
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Add brand-new inventory items to your Forever store catalog.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-white text-xs font-semibold text-sky-700 border border-sky-100 shadow-xs">
              ⚡ 16 Store Categories Ready
            </span>
          </div>
        </div>
      </div>

      {/* ── MAIN PRODUCT FORM ── */}
      <form onSubmit={onSubmitHandler} className="space-y-5 sm:space-y-6">
        {/* =====================================================
            SECTION 1: PRODUCT IMAGES
        ===================================================== */}
        <div className="bg-white/95 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-sky-100 shadow-sm shadow-sky-500/5">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-xs">
              1
            </div>
            <h2 className="font-bold text-slate-800 text-sm sm:text-base">
              Product Images <span className="text-red-500">*</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mb-4 pl-9.5">
            Upload up to 4 high-resolution product photos (PNG, JPG, WEBP, up to 10MB each). At least one photo is required.
          </p>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-6 pt-1">
            {renderImageSlot(image1, preview1, setImage1, fileInput1Ref, "image1", 1)}
            {renderImageSlot(image2, preview2, setImage2, fileInput2Ref, "image2", 2)}
            {renderImageSlot(image3, preview3, setImage3, fileInput3Ref, "image3", 3)}
            {renderImageSlot(image4, preview4, setImage4, fileInput4Ref, "image4", 4)}
          </div>
        </div>

        {/* =====================================================
            SECTION 2: BASIC PRODUCT INFORMATION
        ===================================================== */}
        <div className="bg-white/95 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-sky-100 shadow-sm shadow-sky-500/5 space-y-4 sm:space-y-5">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-xs">
              2
            </div>
            <h2 className="font-bold text-slate-800 text-sm sm:text-base">
              Basic Information
            </h2>
          </div>

          {/* Product Name */}
          <div>
            <label className="block mb-1.5 font-semibold text-slate-700 text-xs uppercase tracking-wider">
              Product Title / Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. SAMSUNG Galaxy S25 5G / Men Slim Fit Denim Jacket / Xiaomi 43 inch 4K Smart TV"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 sm:py-3 border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition bg-white text-base sm:text-sm text-slate-800 font-medium placeholder:text-slate-400"
              required
            />
          </div>

          {/* Product Description */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-semibold text-slate-700 text-xs uppercase tracking-wider">
                Product Description <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400 font-medium">
                {description.length} characters
              </span>
            </div>
            <textarea
              placeholder="Provide a detailed description of specifications, materials, warranty, care instructions, and highlights..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 sm:py-3 border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition bg-white text-base sm:text-sm text-slate-800 min-h-[120px] placeholder:text-slate-400"
              required
            />
          </div>
        </div>

        {/* =====================================================
            SECTION 3: CATEGORY, SUBCATEGORY & PRICING
        ===================================================== */}
        <div className="bg-white/95 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-sky-100 shadow-sm shadow-sky-500/5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <h2 className="font-bold text-slate-800 text-sm sm:text-base">
              Classification & Pricing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Category Select */}
            <div>
              <label className="block mb-1.5 font-semibold text-slate-700 text-xs uppercase tracking-wider">
                Category <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 sm:py-3 border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition bg-white cursor-pointer text-base sm:text-sm font-semibold text-slate-800 appearance-none pr-9"
                >
                  {Object.keys(CATEGORY_CATALOG).map((catKey) => (
                    <option key={catKey} value={catKey}>
                      {CATEGORY_CATALOG[catKey].label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Sub Category Select */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-semibold text-slate-700 text-xs uppercase tracking-wider">
                  Sub Category <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsCustomSubCategory(!isCustomSubCategory)}
                  className="text-[11px] text-sky-600 hover:text-sky-700 hover:underline font-semibold"
                >
                  {isCustomSubCategory ? "Pick from list" : "+ Custom"}
                </button>
              </div>

              {isCustomSubCategory ? (
                <input
                  type="text"
                  placeholder="Enter custom subcategory..."
                  value={customSubCategory}
                  onChange={(e) => setCustomSubCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 sm:py-3 border border-sky-400 rounded-xl outline-none focus:ring-2 focus:ring-sky-100 transition bg-sky-50/30 text-base sm:text-sm font-medium text-slate-800"
                />
              ) : (
                <div className="relative">
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 sm:py-3 border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition bg-white cursor-pointer text-base sm:text-sm font-semibold text-slate-800 appearance-none pr-9"
                  >
                    {currentCategoryConfig.subCategories.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            {/* Price Input */}
            <div>
              <label className="block mb-1.5 font-semibold text-slate-700 text-xs uppercase tracking-wider">
                Price (INR) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-600 font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="e.g. 499 or 54299"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 sm:py-3 border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition bg-white text-base sm:text-sm font-bold text-slate-800"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            SECTION 4: SIZES & VARIANTS
        ===================================================== */}
        <div className="bg-white/95 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-sky-100 shadow-sm shadow-sky-500/5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sky-100/80 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-xs">
                4
              </div>
              <div>
                <h2 className="font-bold text-slate-800 text-sm sm:text-base">
                  Sizes & Product Variants <span className="text-red-500">*</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Select variants for {category} or add custom storage/sizes.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleSelectAllPresets}
                className="text-xs bg-sky-50 hover:bg-sky-100 text-sky-700 font-semibold px-3 py-1.5 rounded-lg border border-sky-200 transition"
              >
                Select All Presets
              </button>
              <button
                type="button"
                onClick={handleAddStandardSize}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-3 py-1.5 rounded-lg transition"
              >
                + Standard
              </button>
              {sizes.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllSizes}
                  className="text-xs text-red-500 hover:text-red-600 hover:underline font-medium px-1.5"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Brand (Official Partners / Custom) */}
          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-200/80 space-y-2.5">
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
              Brand (Official Partner / Custom)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <select
                value={BRAND_OPTIONS.includes(brand) ? brand : brand ? "__custom__" : ""}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val !== "__custom__") setBrand(val);
                }}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold bg-white outline-none focus:border-[#2874f0] cursor-pointer"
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
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="Or type brand name (e.g. Nike, Zara)"
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold bg-white outline-none focus:border-[#2874f0]"
              />
            </div>
          </div>

          {/* Preset Chips */}
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-2.5">
              Preset Options for {category}:
            </p>
            <div className="flex gap-2 flex-wrap">
              {getSizesForCategoryAndSub(category, subCategory).map((sizeOption) => {
                const isSelected = sizes.includes(sizeOption);
                return (
                  <button
                    key={sizeOption}
                    type="button"
                    onClick={() => toggleSize(sizeOption)}
                    className={`px-3.5 py-1.5 rounded-xl cursor-pointer text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-xs scale-[1.02]"
                        : "bg-sky-50/50 hover:bg-sky-100/70 text-slate-700 border border-sky-200/80"
                    }`}
                    aria-pressed={isSelected}
                  >
                    <span>{sizeOption}</span>
                    <span className="text-[10px] font-bold">
                      {isSelected ? "✓" : "+"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Size Addition */}
          <div className="pt-2">
            <p className="text-xs font-semibold text-slate-600 mb-1.5">
              Add Custom Specification (e.g. 1TB SSD, 65 inch, 500g):
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-md">
              <input
                type="text"
                placeholder="Type custom variant..."
                value={customSizeInput}
                onChange={(e) => setCustomSizeInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCustomSize();
                  }
                }}
                className="flex-1 px-3.5 py-2.5 sm:py-2 border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-base sm:text-xs bg-white text-slate-800"
              />
              <button
                type="button"
                onClick={handleAddCustomSize}
                className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-4 py-2.5 sm:py-2 rounded-xl transition shadow-xs active:scale-95 text-center"
              >
                Add Variant
              </button>
            </div>
          </div>

          {/* Current Selection Summary */}
          <div className="bg-sky-50/60 p-3.5 rounded-xl border border-sky-100">
            <p className="text-xs font-bold text-sky-800 mb-2">
              Selected Variants for this Product ({sizes.length}):
            </p>
            {sizes.length === 0 ? (
              <p className="text-xs text-amber-700 font-medium italic">
                ⚠️ No size selected. Please click a preset or add a custom size (e.g. "Standard").
              </p>
            ) : (
              <div className="flex gap-2 flex-wrap">
                {sizes.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 bg-white text-sky-800 text-xs font-bold px-3 py-1 rounded-lg border border-sky-200 shadow-2xs"
                  >
                    <span>{s}</span>
                    <button
                      type="button"
                      onClick={() => toggleSize(s)}
                      className="text-slate-400 hover:text-red-500 transition text-sm leading-none ml-0.5"
                      title={`Remove ${s}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* =====================================================
            SECTION 5: INVENTORY & BESTSELLER STATUS
        ===================================================== */}
        <div className="bg-white/95 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-sky-100 shadow-sm shadow-sky-500/5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center font-bold text-xs">
              5
            </div>
            <h2 className="font-bold text-slate-800 text-sm sm:text-base">
              Inventory & Feature Flags
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Stock Status Card */}
            <label
              htmlFor="inStock"
              className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                inStock
                  ? "bg-emerald-50/50 border-emerald-200 text-emerald-900"
                  : "bg-rose-50/50 border-rose-200 text-rose-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  id="inStock"
                  type="checkbox"
                  checked={inStock}
                  onChange={(e) => setInStock(e.target.checked)}
                  className="w-4 h-4 cursor-pointer accent-emerald-600 rounded"
                />
                <div>
                  <p className="text-sm font-bold">Stock Availability</p>
                  <p className="text-xs text-slate-500">
                    {inStock ? "Product is ready to be ordered" : "Marked as Out of Stock"}
                  </p>
                </div>
              </div>

              <span
                className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                  inStock
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {inStock ? "In Stock" : "Sold Out"}
              </span>
            </label>

            {/* Bestseller Card */}
            <label
              htmlFor="bestseller"
              className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                bestseller
                  ? "bg-amber-50/60 border-amber-200 text-amber-900"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  id="bestseller"
                  type="checkbox"
                  checked={bestseller}
                  onChange={(e) => setBestseller(e.target.checked)}
                  className="w-4 h-4 cursor-pointer accent-amber-500 rounded"
                />
                <div>
                  <p className="text-sm font-bold flex items-center gap-1.5">
                    <span>⭐ Bestseller Status</span>
                  </p>
                  <p className="text-xs text-slate-500">
                    Highlight in featured collection strips
                  </p>
                </div>
              </div>

              <span
                className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                  bestseller
                    ? "bg-amber-100 text-amber-800"
                    : "bg-slate-200/70 text-slate-600"
                }`}
              >
                {bestseller ? "Featured" : "Standard"}
              </span>
            </label>
          </div>
        </div>

        {/* =====================================================
            SECTION 6: SUBMIT & ACTIONS
        ===================================================== */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
          <button
            type="submit"
            disabled={loading}
            className={`w-full sm:w-auto min-w-[180px] py-3.5 sm:py-3 px-8 text-white text-sm font-bold rounded-xl transition duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer ${
              loading
                ? "bg-slate-400 cursor-not-allowed opacity-80"
                : "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-sky-500/20 active:scale-95"
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Adding Product...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                <span>Add Product</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetForm}
            disabled={loading}
            className="w-full sm:w-auto py-3.5 sm:py-3 px-6 text-slate-600 text-sm font-semibold rounded-xl border border-slate-200 hover:bg-slate-100 hover:text-slate-800 transition cursor-pointer disabled:opacity-50 text-center"
          >
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default Add;