const express = require("express");

const {
  addToCart,
  getUserCart,
  updateCart,
} = require("../controllers/cartController");

const authUser = require("../middleware/auth");

const cartRouter = express.Router();

// Get user cart
cartRouter.post("/get", authUser, getUserCart);
cartRouter.get("/get", authUser, getUserCart);

// Add product to user cart
cartRouter.post("/add", authUser, addToCart);

// Update product quantity in user cart
cartRouter.post("/update", authUser, updateCart);

module.exports = cartRouter;

