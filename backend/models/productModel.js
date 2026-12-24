const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Product price must be a non-negative number"],
    },

    image: {
      type: [String],
      required: [true, "Product image is required"],
      default: [],
    },

    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },

    subCategory: {
      type: String,
      required: [true, "Product sub-category is required"],
      trim: true,
      default: "General",
    },

    brand: {
      type: String,
      trim: true,
      default: "",
    },

    sizes: {
      type: [String],
      required: [true, "Product sizes are required"],
      default: [],
    },

    bestseller: {
      type: Boolean,
      default: false,
    },

    inStock: {
      type: Boolean,
      default: true,
    },

    model3D: {
      type: String,
      trim: true,
      default: "",
    },

    has3DModel: {
      type: Boolean,
      default: false,
    },

    date: {
      type: Number,
      required: true,
      default: () => Date.now(),
    },
  },
  {
    timestamps: true,
  }
);

// Optional index for faster sorting & filtering
productSchema.index({ category: 1, subCategory: 1 });
productSchema.index({ date: -1 });

const productModel =
  mongoose.models.product || mongoose.model("product", productSchema);

module.exports = productModel;

