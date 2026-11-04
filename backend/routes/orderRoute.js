const express = require("express");

const {
  placeOrder,
  placeOrderStripe,
  placeOrderRazorpay,
  allOrders,
  userOrders,
  updateStatus,
  verifyStripe,
  verifyRazorpay,
} = require("../controllers/orderController");

const adminAuth = require("../middleware/adminAuth");
const authUser = require("../middleware/auth");

const orderRouter = express.Router();

// ======================================================
// ADMIN ORDER FEATURES
// ======================================================

// Get all orders for admin (supports POST & GET)
orderRouter.post("/list", adminAuth, allOrders);
orderRouter.get("/list", adminAuth, allOrders);

// Update order status (Admin)
orderRouter.post("/status", adminAuth, updateStatus);

// ======================================================
// PAYMENT & ORDER CREATION (USER)
// ======================================================

// Place COD order
orderRouter.post("/place", authUser, placeOrder);

// Place Stripe order
orderRouter.post("/stripe", authUser, placeOrderStripe);

// Place Razorpay order
orderRouter.post("/razorpay", authUser, placeOrderRazorpay);

// ======================================================
// USER ORDERS & PAYMENT VERIFICATION
// ======================================================

// Get user orders (supports POST & GET)
orderRouter.post("/userorders", authUser, userOrders);
orderRouter.get("/userorders", authUser, userOrders);

// Verify Stripe payment
orderRouter.post("/verifyStripe", authUser, verifyStripe);

// Verify Razorpay payment
orderRouter.post("/verifyRazorpay", authUser, verifyRazorpay);

module.exports = orderRouter;

