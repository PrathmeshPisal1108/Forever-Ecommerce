const mongoose = require("mongoose");
const orderModel = require("../models/orderModel");
const userModel = require("../models/userModel");
const productModel = require("../models/productModel");
const Stripe = require("stripe");
const Razorpay = require("razorpay");

const currency = "inr";
const deliveryCharge = 10;

// Calculate authoritative server-side order amount using MongoDB product records where available
const calculateVerifiedOrderAmount = async (items) => {
  let subtotal = 0;

  for (const item of items) {
    const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
    const rawId = String(item.productId || item._id || "").trim();
    let unitPrice = Number(item.price);

    if (rawId && mongoose.Types.ObjectId.isValid(rawId)) {
      const dbProduct = await productModel.findById(rawId).lean();
      if (dbProduct) {
        if (dbProduct.inStock === false) {
          throw new Error(`Product "${dbProduct.name}" is currently out of stock`);
        }
        unitPrice = Number(dbProduct.price);
      }
    }

    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      throw new Error(`Invalid price for product: ${item.name || rawId}`);
    }

    subtotal += unitPrice * qty;
  }

  return Number((subtotal + deliveryCharge).toFixed(2));
};

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

const razorpayInstance =
  process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
    ? new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
      })
    : null;

// ======================================================
// PLACE ORDER - COD
// ======================================================
const placeOrder = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;
    const { items, amount, address } = req.body;

    if (!userId || !items || !address) {
      return res.status(400).json({
        success: false,
        message: "userId, items and address are required",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required",
      });
    }

    if (amount === undefined || amount === null || Number(amount) < 0) {
      return res.status(400).json({
        success: false,
        message: "Valid order amount is required",
      });
    }

    const verifiedAmount = await calculateVerifiedOrderAmount(items);

    const orderData = {
      userId,
      items,
      address,
      amount: verifiedAmount,
      paymentMethod: req.body.paymentMethod || "COD",
      payment: Boolean(req.body.paymentStatus === "paid" || req.body.payment),
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    // Clear user's cart in database
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    return res.status(201).json({
      success: true,
      message: "Order Placed",
      order: newOrder,
    });
  } catch (error) {
    console.error("Place COD Order Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to place order",
    });
  }
};

// ======================================================
// PLACE ORDER - STRIPE
// ======================================================
const placeOrderStripe = async (req, res) => {
  try {
    if (!stripe) {
      return res.status(500).json({
        success: false,
        message: "Stripe configuration is missing",
      });
    }

    const userId = req.userId || req.body.userId;
    const { items, amount, address } = req.body;

    const origin =
      req.headers.origin || req.headers.referer || "http://localhost:3000";

    if (!userId || !items || !address) {
      return res.status(400).json({
        success: false,
        message: "userId, items and address are required",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required",
      });
    }

    const orderAmount = Number(amount);

    if (Number.isNaN(orderAmount) || orderAmount < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order amount",
      });
    }

    // ================= ORDER DATA =================
    const orderData = {
      userId,
      items,
      address,
      amount: orderAmount,
      paymentMethod: "Stripe",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    // ================= STRIPE ITEMS =================
    const line_items = items.map((item) => {
      const itemPrice = Number(item.price);

      if (Number.isNaN(itemPrice) || itemPrice < 0) {
        throw new Error(`Invalid price for product: ${item.name}`);
      }

      return {
        price_data: {
          currency: currency,
          product_data: {
            name: item.name || "Product",
          },
          unit_amount: Math.round(itemPrice * 100),
        },
        quantity: Number(item.quantity) || 1,
      };
    });

    // Delivery charges
    line_items.push({
      price_data: {
        currency: currency,
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: deliveryCharge * 100,
      },
      quantity: 1,
    });

    // ================= CREATE STRIPE SESSION =================
    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      line_items,
      mode: "payment",
      metadata: {
        orderId: newOrder._id.toString(),
        userId: userId.toString(),
      },
    });

    return res.status(200).json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    console.error("Stripe Order Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create Stripe order",
    });
  }
};

// ======================================================
// VERIFY STRIPE
// ======================================================
const verifyStripe = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;
    const { orderId, success } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (success === "true" || success === true) {
      await orderModel.findByIdAndUpdate(orderId, {
        payment: true,
      });

      const effectiveUserId = userId || order.userId;
      if (effectiveUserId) {
        await userModel.findByIdAndUpdate(effectiveUserId, {
          cartData: {},
        });
      }

      return res.status(200).json({
        success: true,
        message: "Payment Successful",
      });
    }

    // Payment failed
    await orderModel.findByIdAndDelete(orderId);

    return res.status(200).json({
      success: false,
      message: "Payment Failed",
    });
  } catch (error) {
    console.error("Stripe Verification Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Stripe verification failed",
    });
  }
};

// ======================================================
// PLACE ORDER - RAZORPAY
// ======================================================
const placeOrderRazorpay = async (req, res) => {
  try {
    if (!razorpayInstance) {
      return res.status(500).json({
        success: false,
        message: "Razorpay configuration is missing",
      });
    }

    const userId = req.userId || req.body.userId;
    const { items, amount, address } = req.body;

    if (!userId || !items || !address) {
      return res.status(400).json({
        success: false,
        message: "userId, items and address are required",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required",
      });
    }

    const orderAmount = Number(amount);

    if (Number.isNaN(orderAmount) || orderAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order amount",
      });
    }

    // ================= SAVE ORDER =================
    const orderData = {
      userId,
      items,
      address,
      amount: orderAmount,
      paymentMethod: "Razorpay",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    // ================= RAZORPAY OPTIONS =================
    const options = {
      amount: Math.round(orderAmount * 100),
      currency: currency.toUpperCase(),
      receipt: newOrder._id.toString(),
    };

    const order = await razorpayInstance.orders.create(options);

    return res.status(200).json({
      success: true,
      order,
      orderId: newOrder._id,
      key: process.env.RAZORPAY_KEY_ID || "",
    });
  } catch (error) {
    console.error("Razorpay Order Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create Razorpay order",
    });
  }
};

// ======================================================
// VERIFY RAZORPAY
// ======================================================
const verifyRazorpay = async (req, res) => {
  try {
    if (!razorpayInstance) {
      return res.status(500).json({
        success: false,
        message: "Razorpay configuration is missing",
      });
    }

    const userId = req.userId || req.body.userId;
    const { razorpay_order_id } = req.body;

    if (!razorpay_order_id) {
      return res.status(400).json({
        success: false,
        message: "Razorpay order ID is required",
      });
    }

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (orderInfo.status === "paid") {
      const orderId = orderInfo.receipt;

      const order = await orderModel.findByIdAndUpdate(orderId, {
        payment: true,
      });

      const effectiveUserId = userId || (order ? order.userId : null);
      if (effectiveUserId) {
        await userModel.findByIdAndUpdate(effectiveUserId, {
          cartData: {},
        });
      }

      return res.status(200).json({
        success: true,
        message: "Payment Successful",
      });
    }

    return res.status(400).json({
      success: false,
      message: "Payment Failed",
    });
  } catch (error) {
    console.error("Razorpay Verification Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Razorpay verification failed",
    });
  }
};

// ======================================================
// ALL ORDERS - ADMIN
// ======================================================
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ date: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("All Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch orders",
    });
  }
};

// ======================================================
// USER ORDERS
// ======================================================
const userOrders = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const orders = await orderModel.find({ userId }).sort({ date: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("User Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch user orders",
    });
  }
};

// ======================================================
// UPDATE ORDER STATUS - ADMIN
// ======================================================
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Order status is required",
      });
    }

    const allowedStatuses = [
      "Order Placed",
      "Packing",
      "Shipped",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const updatedOrder = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true, runValidators: true },
    );

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Status Updated",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Update Status Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update order status",
    });
  }
};

// ======================================================
// EXPORT
// ======================================================
module.exports = {
  verifyRazorpay,
  verifyStripe,
  placeOrder,
  placeOrderStripe,
  placeOrderRazorpay,
  allOrders,
  userOrders,
  updateStatus,
};
