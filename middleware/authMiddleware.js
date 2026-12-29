const jwt = require("jsonwebtoken");
const User = require("../models/User");

function createToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || "campus-secret-key",
    { expiresIn: "7d" }
  );
}

async function injectUserFromToken(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      res.locals.user = null;
      return next();
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "campus-secret-key");
    const user = await User.findById(decoded.id).select("-password");
    res.locals.user = user || null;
    req.user = user || null;
    return next();
  } catch (error) {
    res.locals.user = null;
    return next();
  }
}

function protect(req, res, next) {
  if (!req.user) {
    return res.redirect("/login");
  }
  return next();
}

function protectApi(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  return next();
}

function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).send("Forbidden");
  }
  return next();
}

module.exports = {
  createToken,
  injectUserFromToken,
  protect,
  protectApi,
  adminOnly
};
