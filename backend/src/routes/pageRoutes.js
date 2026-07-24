const express = require("express");
const protect = require("../middleware/authMiddleware");
const router = express.Router();

const {
  createPage,
  getAllPages,
  getPageBySlug,
  updatePage,
  getPageById,
  deletePage,
} = require("../controllers/pageController");

router.post("/", protect, createPage);
router.get("/", getAllPages);
router.get("/id/:id", getPageById);
router.get("/:slug", getPageBySlug);
router.put("/:id", protect, updatePage);
router.delete("/:id", protect, deletePage);

module.exports = router;
