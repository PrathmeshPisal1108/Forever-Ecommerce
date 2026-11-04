const userModel = require("../models/userModel");

// ADD PRODUCT TO USER CART
const addToCart = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;
    const { itemId, size } = req.body;

    // Validate required fields
    if (!userId || !itemId || !size) {
      return res.status(400).json({
        success: false,
        message: "userId, itemId and size are required",
      });
    }

    // Find user
    const userData = await userModel.findById(userId);

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Get existing cart (safely parse to avoid Mongoose reference/proxy issues)
    let cartData = userData.cartData
      ? JSON.parse(JSON.stringify(userData.cartData))
      : {};

    // Update cart items
    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    // Update database
    await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });

    return res.status(200).json({
      success: true,
      message: "Added To Cart",
      cartData,
    });
  } catch (error) {
    console.error("Add To Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to add product to cart",
    });
  }
};

// UPDATE USER CART
const updateCart = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;
    const { itemId, size, quantity } = req.body;

    // Validate required fields
    if (
      !userId ||
      !itemId ||
      !size ||
      quantity === undefined ||
      quantity === null
    ) {
      return res.status(400).json({
        success: false,
        message: "userId, itemId, size and quantity are required",
      });
    }

    // Validate quantity
    const newQuantity = Number(quantity);

    if (isNaN(newQuantity) || newQuantity < 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a valid number greater than or equal to 0",
      });
    }

    // Find user
    const userData = await userModel.findById(userId);

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Get existing cart safely
    let cartData = userData.cartData
      ? JSON.parse(JSON.stringify(userData.cartData))
      : {};

    // Quantity 0 = remove size
    if (newQuantity === 0) {
      if (cartData[itemId]) {
        delete cartData[itemId][size];

        // If no sizes remain, remove product
        if (Object.keys(cartData[itemId]).length === 0) {
          delete cartData[itemId];
        }
      }
    } else {
      if (!cartData[itemId]) {
        cartData[itemId] = {};
      }
      cartData[itemId][size] = newQuantity;
    }

    // Update database
    await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });

    return res.status(200).json({
      success: true,
      message: "Cart Updated",
      cartData,
    });
  } catch (error) {
    console.error("Update Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update cart",
    });
  }
};

// GET USER CART
const getUserCart = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;

    // Validate userId
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required",
      });
    }

    // Find user
    const userData = await userModel.findById(userId);

    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const cartData = userData.cartData || {};

    return res.status(200).json({
      success: true,
      cartData,
    });
  } catch (error) {
    console.error("Get User Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to get cart",
    });
  }
};

module.exports = { addToCart, updateCart, getUserCart };
