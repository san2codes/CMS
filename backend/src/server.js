const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const publicRoutes = require("./routes/publicRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const app = express();
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

const pageRoutes = require("./routes/pageRoutes");
const errorHandler = require("./middleware/errorMiddleware");

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CMS Backend is running 🚀",
  });
});
app.use("/api/v1/pages", pageRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/public", publicRoutes);
app.use("/api/v1/upload", uploadRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
