const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "prathmesh";

const authUser = async (req, res, next) => {
  try {
    // 1. Extract token from various possible header locations
    const headerToken =
      req.headers.token ||
      req.headers["auth-token"] ||
      req.headers["x-auth-token"];
    const authHeader = req.headers.authorization || req.headers.Authorization;

    let authToken = headerToken || null;

    if (!authToken && authHeader) {
      if (
        typeof authHeader === "string" &&
        authHeader.startsWith("Bearer ")
      ) {
        authToken = authHeader.slice(7);
      } else if (typeof authHeader === "string") {
        authToken = authHeader;
      }
    }

    // 2. Validate token presence
    if (!authToken || typeof authToken !== "string") {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }

    // 3. Clean token - strip accidental quotes and whitespace
    authToken = authToken.replace(/^["']+|["']+$/g, "").trim();

    if (!authToken) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }

    // 4. Verify JWT token
    let decoded;
    try {
      decoded = jwt.verify(authToken, JWT_SECRET);
    } catch (jwtError) {
      if (jwtError.name === "TokenExpiredError") {
        return res.status(401).json({
          success: false,
          message: "Token has expired. Please login again.",
        });
      }
      return res.status(401).json({
        success: false,
        message: "Invalid token. Please login again.",
      });
    }

    // 5. Extract userId from payload
    let userId = null;
    if (typeof decoded === "object" && decoded !== null) {
      userId = decoded.id || decoded._id || null;
    } else if (typeof decoded === "string") {
      userId = decoded;
    }

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Invalid token payload. Please login again.",
      });
    }

    userId = String(userId);
    req.userId = userId;
    req.user = decoded;

    if (!req.body) {
      req.body = {};
    }
    req.body.userId = userId;

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Authentication failed. Please login again.",
    });
  }
};

module.exports = authUser;

