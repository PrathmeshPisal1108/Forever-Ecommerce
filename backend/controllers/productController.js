const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const { v2: cloudinary } = require("cloudinary");
const mongoose = require("mongoose");
const fs = require("fs");
const productModel = require("../models/productModel");
const stockOverrideModel = require("../models/stockOverrideModel");
const deletedProductModel = require("../models/deletedProductModel");

const uploadDir = path.resolve(__dirname, "../public/uploads");

try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
} catch (err) {
  console.error("Upload directory check:", err.message);
}

const cloudinaryCloudName = String(
  process.env.CLOUDINARY_CLOUD_NAME ||
    process.env.CLOUDINARY_NAME ||
    ""
)
  .replace(/^["']+|["']+$/g, "")
  .trim();

const cloudinaryApiKey = String(process.env.CLOUDINARY_API_KEY || "")
  .replace(/^["']+|["']+$/g, "")
  .trim();

const cloudinaryApiSecret = String(process.env.CLOUDINARY_API_SECRET || "")
  .replace(/^["']+|["']+$/g, "")
  .trim();

let hasCloudinary = false;

if (
  cloudinaryCloudName &&
  cloudinaryApiKey &&
  cloudinaryApiSecret &&
  cloudinaryCloudName !== "ejyauigu" &&
  !cloudinaryCloudName.includes("placeholder")
) {
  try {
    cloudinary.config({
      cloud_name: cloudinaryCloudName,
      api_key: cloudinaryApiKey,
      api_secret: cloudinaryApiSecret,
      secure: true,
    });

    cloudinary.api
      .ping()
      .then(() => {
        hasCloudinary = true;
        console.log("✅ Cloudinary connected:", cloudinaryCloudName);
      })
      .catch(() => {
        hasCloudinary = false;
        console.log("ℹ️ Using local image storage (/uploads/).");
      });
  } catch {
    hasCloudinary = false;
  }
} else {
  console.log("ℹ️ Cloudinary not configured — storing uploaded images persistently in MongoDB (base64 data URI).");
}

// Persist an uploaded image file permanently:
// 1. Prefer Cloudinary secure URL when configured.
// 2. Fallback to a MongoDB-stored base64 data URI so images survive Render restarts/redeploys.
// 3. Final fallback to local /uploads/ path only if reading the file fails.
const persistUploadedImage = async (file) => {
  if (!file) return "";

  if (hasCloudinary && file.path) {
    try {
      const result = await cloudinary.uploader.upload(file.path, {
        resource_type: "image",
        folder: "products",
      });
      if (result && result.secure_url) {
        return result.secure_url;
      }
    } catch (cloudErr) {
      console.warn("Cloudinary upload failed, falling back to MongoDB data URI:", cloudErr?.message || cloudErr);
      hasCloudinary = false;
    }
  }

  if (file.path) {
    try {
      const fileBuffer = fs.readFileSync(file.path);
      const mimeType =
        file.mimetype && /^image\//i.test(file.mimetype)
          ? file.mimetype
          : "image/jpeg";
      const dataUri = `data:${mimeType};base64,${fileBuffer.toString("base64")}`;
      try {
        fs.unlinkSync(file.path);
      } catch {
        // ignore temp cleanup failure
      }
      return dataUri;
    } catch (readErr) {
      console.warn("Base64 conversion failed, falling back to /uploads/ path:", readErr?.message || readErr);
    }
  }

  if (file.filename) return `/uploads/${file.filename}`;
  if (file.path) return `/uploads/${path.basename(file.path)}`;
  return "";
};

// =====================================================
// DEFAULT CATALOG PRODUCTS FOR RESTORE / SEED
// =====================================================
const DEFAULT_PRODUCTS = [
  {
    name: "Women Round Neck Cotton Top",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 100,
    image: ["/uploads/p_img1.png"],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 200,
    image: ["/uploads/p_img2_1.png", "/uploads/p_img2_2.png", "/uploads/p_img2_3.png", "/uploads/p_img2_4.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["M", "L", "XL"],
    bestseller: true,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 220,
    image: ["/uploads/p_img3.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "L", "XL"],
    bestseller: true,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 110,
    image: ["/uploads/p_img4.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    bestseller: true,
  },
  {
    name: "Women Round Neck Cotton Top",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 130,
    image: ["/uploads/p_img5.png"],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["M", "L", "XL"],
    bestseller: true,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 140,
    image: ["/uploads/p_img6.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "L", "XL"],
    bestseller: true,
  },
  {
    name: "Men Tapered Fit Flat-Front Trousers",
    description: "A tailored flat-front trouser designed for contemporary comfort, breathability, and versatile style.",
    price: 190,
    image: ["/uploads/p_img7.png"],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "Classic crewneck cotton t-shirt with premium finish and ultra-soft feel for everyday casual comfort.",
    price: 140,
    image: ["/uploads/p_img8.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "Vibrant and comfortable girls' top crafted from breathable cotton for all-day ease.",
    price: 100,
    image: ["/uploads/p_img9.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Tapered Fit Flat-Front Trousers",
    description: "Modern tapered fit trousers suitable for casual, business-casual, and formal styling.",
    price: 110,
    image: ["/uploads/p_img10.png"],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "Breathable and stretch-fit crewneck t-shirt made of high-quality combed cotton.",
    price: 120,
    image: ["/uploads/p_img11.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: false,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "Premium cotton t-shirt engineered for optimal breathability and shape retention.",
    price: 150,
    image: ["/uploads/p_img12.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Round Neck Cotton Top",
    description: "Stylish everyday round neck top for women offering unmatched softness and contemporary cut.",
    price: 130,
    image: ["/uploads/p_img13.png"],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Boy Round Neck Pure Cotton T-shirt",
    description: "Durable and breathable boys' cotton t-shirt with playful designs and comfortable fit.",
    price: 160,
    image: ["/uploads/p_img14.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Tapered Fit Flat-Front Trousers",
    description: "Clean-line regular tapered trousers featuring comfortable flex fabric and tailored seams.",
    price: 140,
    image: ["/uploads/p_img15.png"],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "Easy-to-wear girls' top that blends comfort and style for any season.",
    price: 170,
    image: ["/uploads/p_img16.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Tapered Fit Flat-Front Trousers",
    description: "Contemporary lightweight trousers designed for sharp styling and long-lasting durability.",
    price: 150,
    image: ["/uploads/p_img17.png"],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Boy Round Neck Pure Cotton T-shirt",
    description: "Kids essential soft cotton t-shirt with reinforced stitching.",
    price: 180,
    image: ["/uploads/p_img18.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Boy Round Neck Pure Cotton T-shirt",
    description: "Active lifestyle cotton t-shirt for boys with comfortable fit.",
    price: 160,
    image: ["/uploads/p_img19.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Palazzo Pants with Waist Belt",
    description: "Flowy and elegant wide-leg palazzo pants with matching waist tie belt.",
    price: 190,
    image: ["/uploads/p_img20.png"],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Cosy winter jacket with front zipper and insulated lining for chilly days.",
    price: 170,
    image: ["/uploads/p_img21.png"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Palazzo Pants with Waist Belt",
    description: "Premium breathable palazzo pants designed for all-day chic relaxation.",
    price: 200,
    image: ["/uploads/p_img22.png"],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Boy Round Neck Pure Cotton T-shirt",
    description: "Classic essential cotton tee for boys with ribbed neckline.",
    price: 180,
    image: ["/uploads/p_img23.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Boy Round Neck Pure Cotton T-shirt",
    description: "Youth regular fit cotton t-shirt with soft hand feel.",
    price: 210,
    image: ["/uploads/p_img24.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "Charming casual girls' top crafted from breathable cotton weave.",
    price: 190,
    image: ["/uploads/p_img25.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Warm and trendy zip-up outerwear tailored for urban winter fashion.",
    price: 220,
    image: ["/uploads/p_img26.png"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "Soft touch cotton top for girls with bright colors and easy stretch.",
    price: 200,
    image: ["/uploads/p_img27.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Timeless trucker-style denim jacket with metallic buttons and dual chest pockets.",
    price: 230,
    image: ["/uploads/p_img28.png"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Round Neck Cotton Top",
    description: "Versatile basic top for women, perfect for layering or solo wear.",
    price: 210,
    image: ["/uploads/p_img29.png"],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "Casual comfort top for young girls featuring lightweight fabric.",
    price: 240,
    image: ["/uploads/p_img30.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "Everyday basic crewneck tee in premium pre-shrunk cotton fabric.",
    price: 220,
    image: ["/uploads/p_img31.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Rugged denim jacket crafted with premium heavy cotton wash.",
    price: 250,
    image: ["/uploads/p_img32.png"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "Everyday staple tee for girls with vibrant style and comfort.",
    price: 230,
    image: ["/uploads/p_img33.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Lightweight hooded zip jacket for wind and cold protection.",
    price: 260,
    image: ["/uploads/p_img34.png"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Modern fleece-lined thermal jacket for chilly weather comfort.",
    price: 240,
    image: ["/uploads/p_img35.png"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Sporty aesthetic jacket with zippered pockets and adjustable hem.",
    price: 270,
    image: ["/uploads/p_img36.png"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Round Neck Cotton Top",
    description: "Soft-spun modal cotton blend top designed for luxurious touch.",
    price: 250,
    image: ["/uploads/p_img37.png"],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "Breathable moisture-wicking men's shirt with solid color design.",
    price: 280,
    image: ["/uploads/p_img38.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Printed Pure Cotton T-shirt",
    description: "Graphic printed t-shirt with modern typography and durable prints.",
    price: 260,
    image: ["/uploads/p_img39.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Distressed style denim outerwear for a bold, adventurous aesthetic.",
    price: 290,
    image: ["/uploads/p_img40.png"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "Tailored crewneck t-shirt with athletic fit and clean stitch lines.",
    price: 270,
    image: ["/uploads/p_img41.png"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Boy Round Neck Pure Cotton T-shirt",
    description: "Comfortable playtime t-shirt for boys in breathable organic cotton.",
    price: 300,
    image: ["/uploads/p_img42.png"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Kid Tapered Slim Fit Trousers",
    description: "Stretchy comfortable trousers for active kids with elastic waistband.",
    price: 280,
    image: ["/uploads/p_img43.png"],
    category: "Kids",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Quilted insulated jacket designed for cold morning commutes.",
    price: 310,
    image: ["/uploads/p_img44.png"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Dark wash denim jacket with button flap chest pockets.",
    price: 290,
    image: ["/uploads/p_img45.png"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Vintage wash trucker jacket designed with reinforced stitching.",
    price: 320,
    image: ["/uploads/p_img46.png"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Kid Tapered Slim Fit Trousers",
    description: "Smart casual bottomwear for children made with stretch cotton twill.",
    price: 300,
    image: ["/uploads/p_img47.png"],
    category: "Kids",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Urban utility denim jacket with relaxed shoulders and heavy-duty buttons.",
    price: 330,
    image: ["/uploads/p_img48.png"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Kid Tapered Slim Fit Trousers",
    description: "Versatile casual trousers tailored for kids everyday wear.",
    price: 310,
    image: ["/uploads/p_img49.png"],
    category: "Kids",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Kid Tapered Slim Fit Trousers",
    description: "Flat-front cotton pants with adjustable inner waist strap for growing kids.",
    price: 340,
    image: ["/uploads/p_img50.png"],
    category: "Kids",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Softshell waterproof winter jacket with sleek contemporary silhouette.",
    price: 320,
    image: ["/uploads/p_img51.png"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Classic sherpa-collared denim jacket providing optimum warmth in style.",
    price: 350,
    image: ["/uploads/p_img52.png"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
];

// =====================================================
// HELPER - PARSE SIZES
// =====================================================
const parseSizes = (sizes) => {
  if (!sizes) return ["S", "M", "L", "XL"];

  let parsedSizes = [];

  if (Array.isArray(sizes)) {
    parsedSizes = sizes;
  } else if (typeof sizes === "string") {
    const trimmedSizes = sizes.trim();
    if (!trimmedSizes) return ["S", "M", "L", "XL"];

    try {
      const parsed = JSON.parse(trimmedSizes);
      if (Array.isArray(parsed)) {
        parsedSizes = parsed;
      } else if (typeof parsed === "string" || typeof parsed === "number") {
        parsedSizes = [parsed];
      }
    } catch {
      parsedSizes = trimmedSizes.split(",");
    }
  }

  const cleanList = [
    ...new Set(
      parsedSizes
        .map((size) => {
          if (typeof size === "string" || typeof size === "number") {
            return String(size).trim();
          }
          return null;
        })
        .filter(Boolean)
    ),
  ];

  return cleanList.length > 0 ? cleanList : ["S", "M", "L", "XL"];
};

// =====================================================
// HELPER - GET MULTER FILES
// =====================================================
const getProductImages = (req) => {
  const files = req.files || {};
  return [
    ...(files.image1 || []),
    ...(files.image2 || []),
    ...(files.image3 || []),
    ...(files.image4 || []),
  ].filter(Boolean);
};

// =====================================================
// HELPER - NORMALIZE PRODUCT IMAGES
// =====================================================
const normalizeProductImages = (images) => {
  const rawList = Array.isArray(images)
    ? images
    : typeof images === "string" && images.trim()
    ? [images]
    : [];

  return rawList
    .filter(Boolean)
    .map((img) => {
      if (typeof img !== "string") return img;
      if (
        img.startsWith("http://") ||
        img.startsWith("https://") ||
        img.startsWith("data:") ||
        img.startsWith("blob:") ||
        img.startsWith("/static/") ||
        img.startsWith("static/")
      ) {
        return img;
      }
      let clean = img.replace(/\\/g, "/").replace(/^\/+/, "");
      if (!clean.startsWith("uploads/")) {
        clean = `uploads/${clean}`;
      }
      return `/${clean}`;
    });
};

// =====================================================
// RESTORE / SEED PRODUCTS (Restores all catalog products to MongoDB)
// =====================================================
const restoreProducts = async (req, res) => {
  try {
    const currentCount = await productModel.countDocuments();

    // Check if we should force re-seed
    const force = req.query?.force === "true" || req.body?.force === true;

    if (currentCount > 0 && !force) {
      const existing = await productModel.find({}).sort({ date: -1 }).lean();
      return res.status(200).json({
        success: true,
        message: `Database already has ${currentCount} products. Use force=true to re-seed.`,
        count: existing.length,
        products: existing.map((p) => ({
          ...p,
          image: normalizeProductImages(p.image),
          sizes: parseSizes(p.sizes),
        })),
      });
    }

    if (force) {
      await productModel.deleteMany({});
    }

    // Insert all default catalog products with current timestamp
    const now = Date.now();
    const seedDocs = DEFAULT_PRODUCTS.map((prod, idx) => ({
      ...prod,
      date: now - idx * 10000,
    }));

    const inserted = await productModel.insertMany(seedDocs);

    const formatted = inserted.map((p) => ({
      ...p.toObject(),
      image: normalizeProductImages(p.image),
      sizes: parseSizes(p.sizes),
    }));

    return res.status(200).json({
      success: true,
      message: `Successfully restored ${inserted.length} catalog products.`,
      count: formatted.length,
      products: formatted,
    });
  } catch (error) {
    console.error("Restore Products Error:", error.message, error.stack);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to restore products",
    });
  }
};

// =====================================================
// ADD PRODUCT
// =====================================================
const addProduct = async (req, res) => {
  const uploadedFiles = getProductImages(req);

  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      brand,
      sizes,
      bestseller,
      inStock,
    } = req.body;

    // 1. Validations
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product name is required",
      });
    }

    if (typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product description is required",
      });
    }

    if (price === undefined || price === null || price === "") {
      return res.status(400).json({
        success: false,
        message: "Product price is required",
      });
    }

    const numericPrice = Number(price);
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Product price must be a valid non-negative number",
      });
    }

    if (typeof category !== "string" || !category.trim()) {
      return res.status(400).json({
        success: false,
        message: "Product category is required",
      });
    }

    const finalSubCategory =
      typeof subCategory === "string" && subCategory.trim()
        ? subCategory.trim()
        : "General";

    const parsedSizes = parseSizes(sizes);

    if (uploadedFiles.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one product image is required",
      });
    }

    // 2. Process & permanently persist Images (Cloudinary -> MongoDB base64 data URI)
    const imagesUrl = [];
    for (const file of uploadedFiles) {
      const storedUrl = await persistUploadedImage(file);
      if (storedUrl) imagesUrl.push(storedUrl);
    }

    if (imagesUrl.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Failed to process product images",
      });
    }

    // 3. Save Product to MongoDB
    const productData = {
      name: name.trim(),
      description: description.trim(),
      category: category.trim(),
      subCategory: finalSubCategory,
      brand: brand ? String(brand).trim() : "",
      price: numericPrice,
      sizes: parsedSizes,
      bestseller:
        bestseller === true ||
        bestseller === "true" ||
        bestseller === 1 ||
        bestseller === "1",
      inStock:
        inStock === undefined
          ? true
          : inStock === true ||
            inStock === "true" ||
            inStock === 1 ||
            inStock === "1",
      image: imagesUrl,
      date: Date.now(),
    };

    const product = await productModel.create(productData);

    return res.status(201).json({
      success: true,
      message: "Product Added Successfully",
      product,
      data: product,
    });
  } catch (error) {
    console.error("Add Product Error:", error.message, error.stack);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to add product",
    });
  }
};

// =====================================================
// LIST PRODUCTS (With Auto-Restore if DB is empty)
// =====================================================
const listProducts = async (req, res) => {
  try {
    let rawProducts = await productModel.find({}).sort({ date: -1 }).lean();

    // Auto-seed default products if MongoDB is completely empty
    if (!rawProducts || rawProducts.length === 0) {
      try {
        const now = Date.now();
        const seedDocs = DEFAULT_PRODUCTS.map((prod, idx) => ({
          ...prod,
          date: now - idx * 10000,
        }));
        rawProducts = await productModel.insertMany(seedDocs);
        console.log(`✅ Auto-restored ${rawProducts.length} default products in database.`);
      } catch (seedErr) {
        console.warn("Auto-restore fallback error:", seedErr.message);
      }
    }

    const products = (rawProducts || []).map((p) => {
      const item = p.toObject ? p.toObject() : p;
      return {
        ...item,
        image: normalizeProductImages(item.image),
        sizes: parseSizes(item.sizes),
      };
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
      data: products,
    });
  } catch (error) {
    console.error("List Products Error:", error.message, error.stack);

    // If MongoDB error, return default catalog products as safe fallback
    const fallbackProducts = DEFAULT_PRODUCTS.map((p, idx) => ({
      _id: `fallback_${idx}`,
      ...p,
      image: normalizeProductImages(p.image),
      sizes: parseSizes(p.sizes),
      date: Date.now(),
    }));

    return res.status(200).json({
      success: true,
      count: fallbackProducts.length,
      products: fallbackProducts,
      data: fallbackProducts,
      fallback: true,
    });
  }
};

// =====================================================
// REMOVE PRODUCT
// =====================================================
const removeProduct = async (req, res) => {
  try {
    const id = req.body?.id || req.body?.productId || req.params?.id;
    const productName = req.body?.name || req.body?.productName || "";

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const cleanId = String(id).replace(/^["']+|["']+$/g, "").trim();
    let deletedDoc = null;

    if (mongoose.Types.ObjectId.isValid(cleanId)) {
      deletedDoc = await productModel.findByIdAndDelete(cleanId);
    }

    // Record in deletedProductModel so asset-catalog items and deleted DB items stay removed on storefront
    const nameToStore = (deletedDoc?.name || productName || "").trim();
    await deletedProductModel.findOneAndUpdate(
      { productId: cleanId },
      { productId: cleanId, productName: nameToStore },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Product Removed Successfully",
    });
  } catch (error) {
    console.error("Remove Product Error:", error.message, error.stack);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to remove product",
    });
  }
};

// =====================================================
// GET SINGLE PRODUCT
// =====================================================
const singleProduct = async (req, res) => {
  try {
    const productId =
      req.params?.id || req.query?.id || req.body?.productId || req.body?.id;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const cleanId = String(productId).replace(/^["']+|["']+$/g, "").trim();

    if (!mongoose.Types.ObjectId.isValid(cleanId)) {
      // Fallback search in DEFAULT_PRODUCTS by index or name
      const fallbackIdx = parseInt(cleanId.replace(/\D/g, ""), 10);
      if (!isNaN(fallbackIdx) && DEFAULT_PRODUCTS[fallbackIdx]) {
        const item = DEFAULT_PRODUCTS[fallbackIdx];
        return res.status(200).json({
          success: true,
          product: {
            _id: cleanId,
            ...item,
            image: normalizeProductImages(item.image),
            sizes: parseSizes(item.sizes),
          },
        });
      }

      return res.status(400).json({
        success: false,
        message: `Invalid product ID format: "${cleanId}"`,
      });
    }

    const product = await productModel.findById(cleanId).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const formattedProduct = {
      ...product,
      image: normalizeProductImages(product.image),
      sizes: parseSizes(product.sizes),
    };

    return res.status(200).json({
      success: true,
      product: formattedProduct,
      data: formattedProduct,
    });
  } catch (error) {
    console.error("Single Product Error:", error.message, error.stack);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID format",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch product",
    });
  }
};

// =====================================================
// UPDATE PRODUCT STOCK STATUS (IN STOCK / OUT OF STOCK)
// Works for both MongoDB products AND collection/asset-only products.
// MongoDB products: updates inStock field directly on the productModel.
// Asset-only products: persists override in stockOverrideModel.
// =====================================================
const updateProductStock = async (req, res) => {
  try {
    const id = req.body?.id || req.body?.productId || req.params?.id;
    const productName = req.body?.name || req.body?.productName || "";
    const inStock = req.body?.inStock;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const cleanId = String(id).replace(/^["']+|["']+$/g, "").trim();

    // Try to find in MongoDB
    let mongoProduct = null;
    if (mongoose.Types.ObjectId.isValid(cleanId)) {
      mongoProduct = await productModel.findById(cleanId);
    }

    // Determine the new stock status
    let newStockStatus;
    if (inStock !== undefined) {
      newStockStatus =
        inStock === true || inStock === "true" || inStock === 1 || inStock === "1";
    } else if (mongoProduct) {
      newStockStatus = !mongoProduct.inStock;
    } else {
      // For asset-only: read current override to toggle
      const existingOverride = await stockOverrideModel
        .findOne({ productId: cleanId })
        .lean();
      newStockStatus = existingOverride ? !existingOverride.inStock : false;
    }

    // 1. Update MongoDB product if it exists
    if (mongoProduct) {
      mongoProduct.inStock = newStockStatus;
      await mongoProduct.save();
    }

    // 2. Always persist to stockOverrideModel so asset-only products are also tracked
    //    and so the storefront can fetch authoritative overrides in one call.
    await stockOverrideModel.findOneAndUpdate(
      { productId: cleanId },
      { productId: cleanId, productName: productName || mongoProduct?.name || "", inStock: newStockStatus },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.status(200).json({
      success: true,
      message: `Product marked as ${newStockStatus ? "In Stock" : "Out of Stock"}`,
      inStock: newStockStatus,
      product: mongoProduct || { _id: cleanId, inStock: newStockStatus },
    });
  } catch (error) {
    console.error("Update Stock Error:", error.message, error.stack);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update product stock status",
    });
  }
};

// =====================================================
// GET ALL STOCK OVERRIDES (PUBLIC — used by storefront on load)
// Returns a flat map { productId: inStock } for quick lookup
// =====================================================
const getStockOverrides = async (req, res) => {
  try {
    const overrides = await stockOverrideModel.find({}).lean();
    const overrideMap = {};
    overrides.forEach((o) => {
      overrideMap[String(o.productId)] = Boolean(o.inStock);
    });
    return res.status(200).json({
      success: true,
      overrides: overrideMap,
    });
  } catch (error) {
    console.error("Get Stock Overrides Error:", error.message);
    return res.status(200).json({
      success: true,
      overrides: {},
    });
  }
};

// =====================================================
// 8. UPDATE PRODUCT DETAILS & IMAGES (Admin Protected)
// =====================================================
const updateProduct = async (req, res) => {
  try {
    const {
      id,
      _id,
      name,
      description,
      price,
      category,
      subCategory,
      brand,
      sizes,
      bestseller,
      inStock,
      existingImages,
    } = req.body || {};

    const targetId = id || _id;
    if (!targetId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const updateFields = {};
    if (name !== undefined) updateFields.name = String(name).trim();
    if (description !== undefined) updateFields.description = String(description).trim();
    if (price !== undefined && price !== "" && !isNaN(Number(price))) {
      updateFields.price = Number(price);
    }
    if (category !== undefined) updateFields.category = String(category).trim();
    if (subCategory !== undefined) updateFields.subCategory = String(subCategory).trim();
    if (brand !== undefined) updateFields.brand = String(brand).trim();
    if (sizes !== undefined) updateFields.sizes = parseSizes(sizes);
    if (bestseller !== undefined) {
      updateFields.bestseller = bestseller === true || bestseller === "true";
    }
    if (inStock !== undefined) {
      updateFields.inStock = inStock === true || inStock === "true";
    }

    // Handle Image Updates (existingImages slots + newly uploaded image1..image4)
    let keptSlots = null;
    if (existingImages !== undefined) {
      try {
        keptSlots = Array.isArray(existingImages)
          ? existingImages
          : JSON.parse(existingImages);
      } catch {
        keptSlots = null;
      }
    }

    const filesObj = req.files || {};
    const slotNames = ["image1", "image2", "image3", "image4"];
    const hasUploadedFiles = slotNames.some((key) => filesObj[key] && filesObj[key][0]);

    if (keptSlots !== null || hasUploadedFiles) {
      const finalImages = [];
      for (let i = 0; i < slotNames.length; i++) {
        const slotKey = slotNames[i];
        const uploadedFile = filesObj[slotKey] && filesObj[slotKey][0];

        if (uploadedFile) {
          const uploadedUrl = await persistUploadedImage(uploadedFile);
          if (uploadedUrl) finalImages.push(uploadedUrl);
        } else if (keptSlots && keptSlots[i]) {
          finalImages.push(keptSlots[i]);
        }
      }

      if (finalImages.length > 0) {
        updateFields.image = finalImages;
      }
    }

    let updated = null;

    if (mongoose.Types.ObjectId.isValid(String(targetId))) {
      updated = await productModel.findByIdAndUpdate(
        targetId,
        { $set: updateFields },
        { new: true }
      );
    }

    // Fallback for asset-catalog items (non-ObjectId IDs like "aaa1"):
    // Update by exact name if present, otherwise create a new DB record so edits & uploaded images persist!
    if (!updated && updateFields.name) {
      const existingByName = await productModel.findOne({ name: updateFields.name });
      if (existingByName) {
        updated = await productModel.findByIdAndUpdate(
          existingByName._id,
          { $set: updateFields },
          { new: true }
        );
      } else {
        updated = await productModel.create({
          name: updateFields.name,
          description: updateFields.description || "Forever collection product",
          price: updateFields.price !== undefined ? updateFields.price : 0,
          category: updateFields.category || "Men",
          subCategory: updateFields.subCategory || "Topwear",
          sizes: updateFields.sizes || ["S", "M", "L", "XL", "XXL"],
          bestseller: Boolean(updateFields.bestseller),
          inStock: updateFields.inStock !== undefined ? updateFields.inStock : true,
          image: Array.isArray(updateFields.image) ? updateFields.image : [],
          date: Date.now(),
        });
      }
    }

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Product not found in database",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updated,
    });
  } catch (error) {
    console.error("Update Product Error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update product",
    });
  }
};

// =====================================================
// GET ALL DELETED PRODUCT IDS & NAMES (PUBLIC)
// =====================================================
const getDeletedProducts = async (req, res) => {
  try {
    const docs = await deletedProductModel.find({}).lean();
    const deletedIds = docs.map((d) => String(d.productId)).filter(Boolean);
    const deletedNames = docs
      .map((d) => String(d.productName || "").trim().toLowerCase())
      .filter(Boolean);
    return res.status(200).json({
      success: true,
      deletedIds,
      deletedNames,
    });
  } catch (error) {
    return res.status(200).json({
      success: true,
      deletedIds: [],
      deletedNames: [],
    });
  }
};

// =====================================================
// EXPORTS
// =====================================================
module.exports = {
  listProducts,
  addProduct,
  updateProduct,
  removeProduct,
  getDeletedProducts,
  updateProductStock,
  getStockOverrides,
  singleProduct,
  restoreProducts,
  seedProducts: restoreProducts,
  DEFAULT_PRODUCTS,
  parseSizes,
};

