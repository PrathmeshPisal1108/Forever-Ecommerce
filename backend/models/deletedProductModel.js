const mongoose = require("mongoose");

const deletedProductSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true, unique: true, trim: true },
    productName: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const deletedProductModel =
  mongoose.models.deletedproduct ||
  mongoose.model("deletedproduct", deletedProductSchema);

module.exports = deletedProductModel;
