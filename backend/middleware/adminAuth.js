const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "prathmesh";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

const adminAuth = async (req, res, next) => {
  try {
    
    const headerToken = req.headers.token || req.headers["admin-token"] || req.headers.admintoken;
    const authHeader = req.headers.authorization || req.headers.Authorization;

    let authToken = headerToken;

    if (!authToken && authHeader) {
      if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
        authToken = authHeader.split(" ")[1];
      } else {
        authToken = authHeader;
      }
    }

    // 2. Validate token presence
    if (!authToken) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Login Again",
      });
    }

    // Strip any accidental surrounding quotes (e.g. from JSON.stringify in localStorage)
    if (typeof authToken === "string") {
      authToken = authToken.replace(/^["']|["']$/g, "").trim();
    }

    // 3. Verify JWT token (ignoreExpiration so admin tokens never expire)
    const decoded = jwt.verify(authToken, JWT_SECRET, { ignoreExpiration: true });

    // 4. Validate admin credentials (supports object payload, role, email, string tokens)
    const adminEmailNormalized = ADMIN_EMAIL.toLowerCase().trim();
    const isObject = typeof decoded === "object" && decoded !== null;

    const isValidRole = isObject && (decoded.role === "admin" || decoded.isAdmin === true);
    const isValidEmail =
      isObject &&
      decoded.email &&
      String(decoded.email).toLowerCase().trim() === adminEmailNormalized;
    const isValidStringToken =
      typeof decoded === "string" &&
      (decoded.trim() === (ADMIN_EMAIL + ADMIN_PASSWORD).trim() ||
        decoded.trim() === ADMIN_EMAIL.trim());

    if (!isValidRole && !isValidEmail && !isValidStringToken) {
      return res.status(403).json({
        success: false,
        message: "Not Authorized. Admin access required",
      });
    }

    // 5. Attach decoded admin info to request
    req.admin = decoded;
    req.adminEmail = typeof decoded === "object" ? decoded.email : ADMIN_EMAIL;
    req.adminRole = "admin";

    next();
  } catch (error) {
    console.error("Admin Auth Middleware Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired admin token. Please login again.",
    });
  }
};

module.exports = adminAuth;

