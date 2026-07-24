const Page = require("../models/Page");
const asyncHandler = require("../utils/asyncHandler");

// Create Page
const createPage = async (req, res) => {
  try {
    const existingPage = await Page.findOne({
      slug: req.body.slug,
    });

    if (existingPage) {
      const error = new Error("Slug already exists");
      error.statusCode = 400;
      throw error;
    }
    const page = await Page.create(req.body);

    res.status(201).json({
      success: true,
      message: "Page created successfully",
      data: page,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Pages
const getAllPages = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "" } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const query = {};

    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    const totalItems = await Page.countDocuments(query);

    const pages = await Page.find(query)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: pages,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalItems / limit),
        totalItems,
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Page
const getPageBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const page = await Page.findOne({ slug });

  if (!page) {
    const error = new Error("Page not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    data: page,
  });
});

const getPageById = asyncHandler(async (req, res) => {
  const page = await Page.findById(req.params.id);

  if (!page) {
    res.status(404);
    throw new Error("Page not found");
  }

  res.json(page);
});

// Update Page
const updatePage = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const page = await Page.findById(id);

  if (!page) {
    const error = new Error("Page not found");
    error.statusCode = 404;
    throw error;
  }

  const existingSlug = await Page.findOne({
    slug: req.body.slug,
    _id: { $ne: id },
  });

  if (existingSlug) {
    const error = new Error("Slug already exists");
    error.statusCode = 400;
    throw error;
  }

  const updatedPage = await Page.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: "Page updated successfully",
    data: updatedPage,
  });
});

// Delete Page
const deletePage = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const page = await Page.findById(id);

  if (!page) {
    const error = new Error("Page not found");
    error.statusCode = 404;
    throw error;
  }

  await page.deleteOne();

  res.status(200).json({
    success: true,
    message: "Page deleted successfully",
  });
});

// Get Public Pages
const getPublicPages = async (req, res) => {
  try {
    const pages = await Page.find()
      .select("title slug blocks")
      .sort({ title: 1 });

    res.status(200).json({
      success: true,
      data: pages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  createPage,
  getAllPages,
  getPageBySlug,
  getPageById,
  getPublicPages,
  updatePage,
  deletePage,
};
