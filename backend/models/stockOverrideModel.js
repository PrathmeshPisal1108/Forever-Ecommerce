const mongoose = require("mongoose");

const stockOverrideSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: [true, "Product ID is required"],
      unique: true,
      trim: true,
      index: true,
    },
    productName: {
      type: String,
      trim: true,
      default: "",
    },
    inStock: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const stockOverrideModel =
  mongoose.models.stockOverride ||
  mongoose.model("stockOverride", stockOverrideSchema);

module.exports = stockOverrideModel;
