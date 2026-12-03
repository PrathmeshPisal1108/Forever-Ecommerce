require("dotenv").config();
var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var mongoose = require("mongoose");
var cors = require("cors");
var dns = require("dns");

// ======================================================
// ROUTES
// ======================================================

var indexRouter = require("./routes/index");
var userRouter = require("./routes/userRoute");
var productRouter = require("./routes/productRoute");
var cartRouter = require("./routes/cartRoute");
var orderRouter = require("./routes/orderRoute");
var aiRouter = require("./routes/aiRoutes");
var adminRouter = require("./routes/adminRoute");

var app = express();

// Enable trust proxy for Render / Cloudflare reverse proxies
app.set("trust proxy", 1);

// ======================================================
// DNS RESOLUTION
// ======================================================

dns.setServers(["1.1.1.1", "1.0.0.1"]);

// ======================================================
// MONGODB CONNECTION
// ======================================================

mongoose
  .connect(
    process.env.MONGODB_URI || "mongodb+srv://user1:user1@cluster0.rfehctx.mongodb.net/Forever"
  )
  .then(() => {
    console.log("MongoDB Connection Success");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err.message);
  });

// ======================================================
// VIEW ENGINE
// ======================================================

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// ======================================================
// LOGGER
// ======================================================

app.use(logger("dev"));

// ======================================================
// CORS (OPTIMIZED FOR MOBILE PHONE, TABLET & DESKTOP WEBAPP)
// ======================================================

const allowedOrigins = [
  // Local development
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
  "http://localhost:5173",
  // Render deployments
  "https://forever-ecommerce-kl7z.onrender.com",
  "https://forever-frontend-ga63.onrender.com",
  "https://forever-admin-2m64.onrender.com",
  // Netlify deployments
  "https://forever-blog.netlify.app",
  "https://forever-admin-123.netlify.app",
  // Environment variables
  process.env.CLIENT_URL,
  process.env.ADMIN_URL,
].filter(Boolean);

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile native apps, curl, Postman, PWA)
    if (!origin) return callback(null, true);

    // Allow explicit matches, Render, Netlify, or local dev networks
    if (
      allowedOrigins.includes(origin) ||
      /\.onrender\.com$/.test(origin) ||
      /\.netlify\.app$/.test(origin) ||
      /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?$/.test(origin)
    ) {
      return callback(null, true);
    }

    // Fallback: allow all in production/development to prevent mobile blocking
    return callback(null, true);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "token", "X-Requested-With", "Accept"],
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

// ======================================================
// DEVICE DETECTION MIDDLEWARE (MOBILE / TABLET / DESKTOP)
// ======================================================

app.use((req, res, next) => {
  const ua = req.headers["user-agent"] || "";
  const isMobile = /mobile|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini/i.test(ua);
  const isTablet = /ipad|tablet|android(?!.*mobile)/i.test(ua);
  const isDesktop = !isMobile && !isTablet;

  req.clientDevice = {
    isMobile,
    isTablet,
    isDesktop,
    type: isMobile ? "mobile" : isTablet ? "tablet" : "desktop",
  };

  // Set PWA-friendly header
  res.setHeader("X-WebApp-Platform", req.clientDevice.type);
  next();
});

// ======================================================
// BODY PARSER
// ======================================================

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// ======================================================
// COOKIE PARSER
// ======================================================

app.use(cookieParser());

// ======================================================
// STATIC FILES (WITH CACHING FOR MOBILE SPEED)
// ======================================================

app.use(
  express.static(path.join(__dirname, "public"), {
    maxAge: "1d",
    etag: true,
  })
);

app.use(
  "/uploads",
  express.static(path.join(__dirname, "public", "uploads"), {
    maxAge: "7d",
    etag: true,
  })
);

// ======================================================
// MOUNT ROUTES
// ======================================================

app.use("/", indexRouter);
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/ai", aiRouter);
app.use("/api/admin", adminRouter);

// ======================================================
// 404 HANDLER - CATCH UNMATCHED ROUTES
// ======================================================

app.use(function (req, res, next) {
  // For API routes, return JSON directly
  if (req.originalUrl.startsWith("/api")) {
    return res.status(404).json({
      success: false,
      message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
  }

  // For non-API routes, pass to error handler to render the EJS error page
  next(createError(404));
});

// ======================================================
// ERROR HANDLER
// ======================================================

app.use(function (err, req, res, next) {
  const statusCode = err.status || 500;

  if (statusCode >= 500) {
    console.error("SERVER ERROR:", err);
  }

  // API routes — always return JSON
  if (req.originalUrl.startsWith("/api")) {
    return res.status(statusCode).json({
      success: false,
      message: err.message || "Server Error",
    });
  }

  // Non-API routes — render the EJS error page
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};
  res.status(statusCode);

  try {
    res.render("error");
  } catch (renderError) {
    console.error("Error page render failed:", renderError.message);
    res.type("text").send(err.message || "Internal Server Error");
  }
});

module.exports = app;
