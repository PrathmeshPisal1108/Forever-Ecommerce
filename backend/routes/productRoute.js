const express = require("express");

const {
  listProducts,
  addProduct,
  updateProduct,
  removeProduct,
  getDeletedProducts,
  updateProductStock,
  getStockOverrides,
  singleProduct,
  restoreProducts,
} = require("../controllers/productController");

const upload = require("../middleware/multer");
const adminAuth = require("../middleware/adminAuth");

const productRouter = express.Router();

// ======================================================
// HELPER - MULTER ERROR HANDLER
// ======================================================
const handleMulterUpload = (req, res, next) => {
  const multerUpload = upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]);

  multerUpload(req, res, (err) => {
    if (err) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "Image file size must be less than 10 MB",
        });
      }

      if (err.code === "LIMIT_FILE_COUNT") {
        return res.status(400).json({
          success: false,
          message: "Maximum 4 product images allowed",
        });
      }

      if (err.code === "LIMIT_UNEXPECTED_FILE") {
        return res.status(400).json({
          success: false,
          message:
            "Unexpected file field. Use image1, image2, image3, or image4",
        });
      }

      return res.status(400).json({
        success: false,
        message:
          err.message ||
          "Only image files (JPG, JPEG, PNG, WEBP, GIF, AVIF) are allowed",
      });
    }

    next();
  });
};

// ======================================================
// ADMIN PRODUCT ROUTES
// ======================================================

// Add new product with image uploads
productRouter.post("/add", adminAuth, handleMulterUpload, addProduct);

// Update existing product details & images
productRouter.post("/update", adminAuth, handleMulterUpload, updateProduct);

// Remove product (supports POST and DELETE)
productRouter.post("/remove", adminAuth, removeProduct);
productRouter.delete("/remove/:id", adminAuth, removeProduct);

// Update / Toggle product stock status (Available / Out of Stock)
productRouter.post("/stock", adminAuth, updateProductStock);
productRouter.post("/update-stock", adminAuth, updateProductStock);
productRouter.post("/toggle-stock", adminAuth, updateProductStock);

// Restore / Seed default products (Admin only)
productRouter.get("/restore", adminAuth, restoreProducts);
productRouter.post("/restore", adminAuth, restoreProducts);
productRouter.get("/seed", adminAuth, restoreProducts);
productRouter.post("/seed", adminAuth, restoreProducts);

// ======================================================
// PUBLIC PRODUCT ROUTES
// ======================================================

// List all products (supports GET and POST)
productRouter.get("/list", listProducts);
productRouter.post("/list", listProducts);

// Get single product details (supports POST, GET query, and GET params)
productRouter.post("/single", singleProduct);
productRouter.get("/single", singleProduct);
productRouter.get("/single/:id", singleProduct);

// ======================================================
// STOCK OVERRIDES & DELETED PRODUCTS — PUBLIC (storefront fetches on load)
// ======================================================
productRouter.get("/stock-overrides", getStockOverrides);
productRouter.get("/deleted", getDeletedProducts);

module.exports = productRouter;
