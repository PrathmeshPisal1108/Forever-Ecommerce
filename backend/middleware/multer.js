const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure upload directory exists
const uploadDir = path.join(__dirname, "../public/uploads");

try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
} catch (err) {
  console.error("Failed to create upload directory:", err);
}

// Configure disk storage
const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, uploadDir);
  },

  filename: function (req, file, callback) {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const baseName = path
      .basename(file.originalname || "image", ext)
      .replace(/[^a-zA-Z0-9]/g, "-")
      .slice(0, 30);
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

    callback(null, `${baseName}-${uniqueSuffix}${ext || ".jpg"}`);
  },
});

// Validate image file types
const fileFilter = function (req, file, callback) {
  const allowedExtensions = /\.(jpe?g|png|webp|gif|avif)$/i;
  const allowedMimetypes = /^image\/(jpe?g|png|webp|gif|avif|pjpeg)$/i;

  const ext = path.extname(file.originalname || "").toLowerCase();
  const isExtValid = allowedExtensions.test(ext);
  const isMimeValid = allowedMimetypes.test(file.mimetype);

  if (isExtValid || isMimeValid) {
    callback(null, true);
  } else {
    callback(
      new Error("Only image files (JPG, JPEG, PNG, WEBP, GIF, AVIF) are allowed!")
    );
  }
};

// Create multer instance
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB per image
    files: 10,
  },
});

module.exports = upload;

