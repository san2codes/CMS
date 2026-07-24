const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");
const asyncHandler = require("../utils/asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    const error = new Error("Not authorized. No token provided.");
    error.statusCode = 401;
    throw error;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const admin = await Admin.findById(decoded.id).select("-password");

  if (!admin) {
    const error = new Error("Admin not found");
    error.statusCode = 401;
    throw error;
  }

  req.admin = admin;

  next();
});

module.exports = protect;
