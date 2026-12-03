const express = require("express");
const adminAuth = require("../middleware/adminAuth");
const orderModel = require("../models/orderModel");
const productModel = require("../models/productModel");
const userModel = require("../models/userModel");
const couponModel = require("../models/couponModel");
const categoryModel = require("../models/categoryModel");
const reviewModel = require("../models/reviewModel");

const adminRouter = express.Router();

// ======================================================
// STRICT ADMIN AUTHORIZATION GUARD FOR ALL /api/admin/* ROUTES
// ======================================================
adminRouter.use(adminAuth);

// Seed default categories if collection is empty
const ensureDefaultCategories = async () => {
  const count = await categoryModel.countDocuments();
  if (count === 0) {
    await categoryModel.insertMany([
      {
        name: "Men",
        slug: "men",
        description: "Men's casual, formal, ethnic & activewear collections",
        subCategories: ["Topwear", "Bottomwear", "Winterwear", "Footwear"],
        active: true,
        featured: true,
      },
      {
        name: "Women",
        slug: "women",
        description: "Women's western, ethnic, seasonal & lifestyle fashion",
        subCategories: ["Topwear", "Bottomwear", "Winterwear", "Beauty"],
        active: true,
        featured: true,
      },
      {
        name: "Kids",
        slug: "kids",
        description: "Kids' apparel, playful essentials & comfortable everyday wear",
        subCategories: ["Topwear", "Bottomwear", "Winterwear", "Toys & Games"],
        active: true,
        featured: true,
      },
    ]);
  }
};

// Seed default coupons if collection is empty
const ensureDefaultCoupons = async () => {
  const count = await couponModel.countDocuments();
  if (count === 0) {
    await couponModel.insertMany([
      {
        code: "FOREVER10",
        type: "percent",
        value: 10,
        minOrder: 0,
        maxDiscount: 0,
        description: "10% instant discount on any order",
        active: true,
      },
      {
        code: "WELCOME20",
        type: "percent",
        value: 20,
        minOrder: 500,
        maxDiscount: 500,
        description: "20% off (up to ₹500) on orders ₹500+",
        active: true,
      },
      {
        code: "FLAT100",
        type: "flat",
        value: 100,
        minOrder: 499,
        maxDiscount: 100,
        description: "Flat ₹100 off on orders ₹499+",
        active: true,
      },
    ]);
  }
};

// Seed initial reviews if collection is empty
const ensureDefaultReviews = async () => {
  const count = await reviewModel.countDocuments();
  if (count === 0) {
    await reviewModel.insertMany([
      {
        productName: "Men Round Neck Pure Cotton T-shirt",
        customerName: "Aarav Sharma",
        customerEmail: "aarav@example.com",
        rating: 5,
        comment: "The fit and fabric quality exceeded my expectations! Delivered right on time.",
        status: "approved",
        verified: true,
      },
      {
        productName: "Women Round Neck Cotton Top",
        customerName: "Sneha Patel",
        customerEmail: "sneha@example.com",
        rating: 4,
        comment: "Really great value for money. Color is identical to the pictures.",
        status: "approved",
        verified: true,
      },
      {
        productName: "Kids Cotton Printed Tee",
        customerName: "Rahul Verma",
        customerEmail: "rahul@example.com",
        rating: 5,
        comment: "Super soft material and great stitching. Kids love wearing it.",
        status: "pending",
        verified: true,
      },
    ]);
  }
};

// ======================================================
// 1. DASHBOARD & ANALYTICS
// ======================================================
adminRouter.get("/dashboard", async (req, res) => {
  try {
    const [orders, products, totalCustomers] = await Promise.all([
      orderModel.find({}).sort({ date: -1 }),
      productModel.find({}),
      userModel.countDocuments(),
    ]);

    let totalRevenue = 0;
    let totalUnitsSold = 0;
    const statusBreakdown = {};
    const productSalesMap = {};
    const categoryRevenueMap = {};
    const dailyRevenueMap = {};

    orders.forEach((order) => {
      const status = order.status || "Order Placed";
      statusBreakdown[status] = (statusBreakdown[status] || 0) + 1;

      if (status !== "Cancelled") {
        const amt = Number(order.amount || 0);
        totalRevenue += amt;

        const dateObj = new Date(order.date || order.createdAt || Date.now());
        const dayKey = !isNaN(dateObj.getTime())
          ? dateObj.toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
          : "Recent";
        dailyRevenueMap[dayKey] = (dailyRevenueMap[dayKey] || 0) + amt;
      }

      if (Array.isArray(order.items)) {
        order.items.forEach((item) => {
          const qty = Number(item.quantity || 1);
          const itemRev = Number(item.price || 0) * qty;
          if (status !== "Cancelled") {
            totalUnitsSold += qty;
          }
          const name = item.name || "Product";
          if (!productSalesMap[name]) {
            productSalesMap[name] = {
              name,
              units: 0,
              revenue: 0,
              category: item.category || "General",
            };
          }
          productSalesMap[name].units += qty;
          productSalesMap[name].revenue += itemRev;

          const cat = item.category || "General";
          categoryRevenueMap[cat] = (categoryRevenueMap[cat] || 0) + itemRev;
        });
      }
    });

    const popularProducts = Object.values(productSalesMap)
      .sort((a, b) => b.units - a.units)
      .slice(0, 6);

    const revenueTrend = Object.entries(dailyRevenueMap)
      .slice(0, 7)
      .reverse()
      .map(([label, revenue]) => ({ label, revenue }));

    return res.status(200).json({
      success: true,
      stats: {
        totalRevenue,
        totalSales: totalUnitsSold,
        totalOrders: orders.length,
        totalCustomers,
        totalProducts: products.length,
        statusBreakdown,
        popularProducts,
        categoryRevenue: categoryRevenueMap,
        revenueTrend,
        recentOrders: orders.slice(0, 8),
      },
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load dashboard stats",
    });
  }
});

// ======================================================
// 2. REGISTERED CUSTOMERS
// ======================================================
adminRouter.get("/customers", async (req, res) => {
  try {
    const [users, orders] = await Promise.all([
      userModel.find({}).select("-password").sort({ createdAt: -1 }),
      orderModel.find({}),
    ]);

    const orderStatsByUser = {};
    orders.forEach((order) => {
      const uid = String(order.userId || "");
      if (!uid) return;
      if (!orderStatsByUser[uid]) {
        orderStatsByUser[uid] = { count: 0, spent: 0 };
      }
      orderStatsByUser[uid].count += 1;
      if (order.status !== "Cancelled") {
        orderStatsByUser[uid].spent += Number(order.amount || 0);
      }
    });

    const customers = users.map((u) => {
      const st = orderStatsByUser[String(u._id)] || { count: 0, spent: 0 };
      return {
        _id: u._id,
        name: u.name,
        email: u.email,
        phone: u.phone || "",
        city: u.city || "",
        state: u.state || "",
        ordersCount: st.count,
        totalSpent: st.spent,
        createdAt: u.createdAt,
      };
    });

    return res.status(200).json({
      success: true,
      customers,
    });
  } catch (error) {
    console.error("Admin Customers Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch customers",
    });
  }
});

// ======================================================
// 3. CATEGORIES (Men, Women, Kids & Custom)
// ======================================================
adminRouter.get("/categories", async (req, res) => {
  try {
    await ensureDefaultCategories();
    const [categories, products] = await Promise.all([
      categoryModel.find({}).sort({ createdAt: 1 }),
      productModel.find({}),
    ]);

    const enriched = categories.map((cat) => {
      const productCount = products.filter(
        (p) =>
          String(p.category || "").trim().toLowerCase() ===
          String(cat.name || "").trim().toLowerCase()
      ).length;
      return {
        ...cat.toObject(),
        productCount,
      };
    });

    return res.status(200).json({
      success: true,
      categories: enriched,
    });
  } catch (error) {
    console.error("Admin Categories Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load categories",
    });
  }
});

adminRouter.post("/categories", async (req, res) => {
  try {
    const { id, name, description, subCategories, active, featured } = req.body || {};
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }

    const cleanName = name.trim();
    const slug = cleanName.toLowerCase().replace(/\s+/g, "-");
    const parsedSubs = Array.isArray(subCategories)
      ? subCategories
      : typeof subCategories === "string"
      ? subCategories
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : ["Topwear", "Bottomwear", "Winterwear"];

    if (id) {
      const updated = await categoryModel.findByIdAndUpdate(
        id,
        {
          name: cleanName,
          slug,
          description: description || "",
          subCategories: parsedSubs,
          active: active !== undefined ? Boolean(active) : true,
          featured: featured !== undefined ? Boolean(featured) : true,
        },
        { new: true }
      );
      return res.status(200).json({
        success: true,
        message: "Category updated successfully",
        category: updated,
      });
    }

    const created = await categoryModel.create({
      name: cleanName,
      slug,
      description: description || "",
      subCategories: parsedSubs,
      active: active !== undefined ? Boolean(active) : true,
      featured: featured !== undefined ? Boolean(featured) : true,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      category: created,
    });
  } catch (error) {
    console.error("Save Category Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to save category",
    });
  }
});

adminRouter.delete("/categories/:id", async (req, res) => {
  try {
    await categoryModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete category",
    });
  }
});

// ======================================================
// 4. COUPONS & DISCOUNTS
// ======================================================
adminRouter.get("/coupons", async (req, res) => {
  try {
    await ensureDefaultCoupons();
    const coupons = await couponModel.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, coupons });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load coupons",
    });
  }
});

adminRouter.post("/coupons", async (req, res) => {
  try {
    const { code, type, value, minOrder, maxDiscount, description, expiresAt } =
      req.body || {};

    if (!code || !String(code).trim()) {
      return res.status(400).json({ success: false, message: "Coupon code is required" });
    }
    const numValue = Number(value);
    if (!Number.isFinite(numValue) || numValue <= 0) {
      return res.status(400).json({ success: false, message: "Valid discount value is required" });
    }

    const cleanCode = String(code).trim().toUpperCase();
    const existing = await couponModel.findOne({ code: cleanCode });
    if (existing) {
      return res.status(400).json({ success: false, message: "Coupon code already exists" });
    }

    const coupon = await couponModel.create({
      code: cleanCode,
      type: type === "flat" ? "flat" : "percent",
      value: numValue,
      minOrder: Number(minOrder) || 0,
      maxDiscount: Number(maxDiscount) || 0,
      description: description || "",
      expiresAt: expiresAt || "",
      active: true,
    });

    return res.status(201).json({
      success: true,
      message: `Coupon ${cleanCode} created!`,
      coupon,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create coupon",
    });
  }
});

adminRouter.post("/coupons/toggle", async (req, res) => {
  try {
    const { id, active } = req.body || {};
    const updated = await couponModel.findByIdAndUpdate(
      id,
      { active: Boolean(active) },
      { new: true }
    );
    return res.status(200).json({
      success: true,
      message: "Coupon status updated",
      coupon: updated,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update coupon",
    });
  }
});

adminRouter.delete("/coupons/:id", async (req, res) => {
  try {
    await couponModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Coupon deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete coupon",
    });
  }
});

// ======================================================
// 5. CUSTOMER REVIEWS MODERATION
// ======================================================
adminRouter.get("/reviews", async (req, res) => {
  try {
    await ensureDefaultReviews();
    const reviews = await reviewModel.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, reviews });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to load reviews",
    });
  }
});

adminRouter.post("/reviews/status", async (req, res) => {
  try {
    const { id, status } = req.body || {};
    if (!["approved", "pending", "hidden"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid review status" });
    }
    const updated = await reviewModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    return res.status(200).json({
      success: true,
      message: `Review marked as ${status}`,
      review: updated,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update review",
    });
  }
});

adminRouter.delete("/reviews/:id", async (req, res) => {
  try {
    await reviewModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete review",
    });
  }
});

module.exports = adminRouter;
