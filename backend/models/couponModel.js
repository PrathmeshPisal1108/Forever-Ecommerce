const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["percent", "flat"],
      default: "percent",
    },
    value: {
      type: Number,
      required: true,
      min: 1,
    },
    minOrder: {
      type: Number,
      default: 0,
    },
    maxDiscount: {
      type: Number,
      default: 0,
    },
    description: {
      type: String,
      default: "",
    },
    active: {
      type: Boolean,
      default: true,
    },
    expiresAt: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const couponModel =
  mongoose.models.coupon || mongoose.model("coupon", couponSchema);

module.exports = couponModel;
