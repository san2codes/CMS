const express = require("express");
const router = express.Router();

const {
  getPageBySlug,
  getPublicPages,
} = require("../controllers/pageController");

router.get("/pages/:slug", getPageBySlug);
router.get("/pages", getPublicPages);

module.exports = router;
