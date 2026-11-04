const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: [true, "userId is required"],
      trim: true,
    },

    items: {
      type: Array,
      required: [true, "items are required"],
      default: [],
    },

    amount: {
      type: Number,
      required: [true, "amount is required"],
      min: [0, "Amount must be a non-negative number"],
    },

    address: {
      type: Object,
      required: [true, "address is required"],
    },

    status: {
      type: String,
      required: true,
      default: "Order Placed",
      trim: true,
      enum: [
        "Order Placed",
        "Packing",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
    },

    paymentMethod: {
      type: String,
      required: [true, "paymentMethod is required"],
      trim: true,
    },

    payment: {
      type: Boolean,
      required: true,
      default: false,
    },

    date: {
      type: Number,
      required: true,
      default: () => Date.now(),
    },
  },
  {
    minimize: false,
    timestamps: true,
  }
);

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);

module.exports = orderModel;

