const express = require("express");

const {
  loginUser,
  registerUser,
  adminLogin,
  getUserProfile,
  updateProfile,
  updateAddress,
  changePassword,
} = require("../controllers/userController");
const authUser = require("../middleware/auth");
const upload = require("../middleware/multer");

const userRouter = express.Router();

const validateAuthBody = (req, res, next) => {
  const { email, password } = req.body || {};

  // Ensure email is a string
  if (email !== undefined && typeof email !== "string") {
    return res.status(400).json({
      success: false,
      message: "Email must be a string",
    });
  }

  // Ensure password is a string
  if (password !== undefined && typeof password !== "string") {
    return res.status(400).json({
      success: false,
      message: "Password must be a string",
    });
  }

  next();
};

const validateRegisterBody = (req, res, next) => {
  const { name, email, password } = req.body || {};

  // Ensure name is a string
  if (name !== undefined && typeof name !== "string") {
    return res.status(400).json({
      success: false,
      message: "Name must be a string",
    });
  }

  // Ensure email is a string
  if (email !== undefined && typeof email !== "string") {
    return res.status(400).json({
      success: false,
      message: "Email must be a string",
    });
  }

  // Ensure password is a string
  if (password !== undefined && typeof password !== "string") {
    return res.status(400).json({
      success: false,
      message: "Password must be a string",
    });
  }

  next();
};

// User Registration
userRouter.post("/register", validateRegisterBody, registerUser);

// User Login
userRouter.post("/login", validateAuthBody, loginUser);

// Admin Login (supports /admin and /admin/login)
userRouter.post("/admin", validateAuthBody, adminLogin);
userRouter.post("/admin/login", validateAuthBody, adminLogin);

// ── Profile Endpoints (User Protected) ──
userRouter.get("/profile", authUser, getUserProfile);
userRouter.post("/update-profile", authUser, updateProfile);
userRouter.post("/update-address", authUser, updateAddress);
userRouter.post("/change-password", authUser, changePassword);

// Avatar Upload Endpoint (Multipart file upload)
userRouter.post(
  "/upload-avatar",
  authUser,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No image file uploaded",
        });
      }

      // Generate accessible relative/absolute URL
      const imageUrl = `/uploads/${req.file.filename}`;

      // Update user document
      const userModel = require("../models/userModel");
      const user = await userModel
        .findByIdAndUpdate(
          req.userId,
          { $set: { profileImage: imageUrl } },
          { new: true }
        )
        .select("-password");

      return res.status(200).json({
        success: true,
        message: "Avatar uploaded successfully",
        imageUrl,
        user: {
          id: user._id,
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone || "",
          gender: user.gender || "",
          dob: user.dob || "",
          address: user.address || "",
          city: user.city || "",
          state: user.state || "",
          pincode: user.pincode || "",
          profileImage: user.profileImage || imageUrl,
        },
      });
    } catch (error) {
      console.error("Avatar Upload Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to upload avatar",
      });
    }
  }
);

module.exports = userRouter;
