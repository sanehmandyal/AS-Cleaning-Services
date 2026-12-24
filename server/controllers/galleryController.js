const fs = require("fs");
const path = require("path");
const asyncHandler = require("express-async-handler");
const GalleryItem = require("../models/GalleryItem");

// @desc    Get gallery items
// @route   GET /api/gallery
// @access  Public
const getGalleryItems = asyncHandler(async (req, res) => {
  const filter = req.query.all === "true" ? {} : { isActive: true };
  if (req.query.category && req.query.category !== "all") {
    filter.category = req.query.category;
  }
  const items = await GalleryItem.find(filter).sort({ isFeatured: -1, createdAt: -1 });
  res.json({ success: true, count: items.length, data: items });
});

// @desc    Create gallery item
// @route   POST /api/gallery
// @access  Private/Admin
const createGalleryItem = asyncHandler(async (req, res) => {
  const { title, imageUrl, altText, description, category, serviceSlug, isFeatured, isActive } =
    req.body;

  if (!title || !imageUrl) {
    res.status(400);
    throw new Error("Title and image are required");
  }

  const item = await GalleryItem.create({
    title,
    imageUrl,
    altText: altText || title,
    description: description || "",
    category: category || "Full Home Deep Cleaning",
    serviceSlug: serviceSlug || "",
    isFeatured: Boolean(isFeatured),
    isActive: isActive !== false,
  });

  res.status(201).json({ success: true, data: item });
});

// @desc    Update gallery item
// @route   PUT /api/gallery/:id
// @access  Private/Admin
const updateGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error("Gallery item not found");
  }

  const fields = [
    "title",
    "imageUrl",
    "altText",
    "description",
    "category",
    "serviceSlug",
    "isFeatured",
    "isActive",
  ];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) item[f] = req.body[f];
  });

  const updated = await item.save();
  res.json({ success: true, data: updated });
});

// @desc    Delete gallery item
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error("Gallery item not found");
  }

  if (item.imageUrl && item.imageUrl.startsWith("/uploads/")) {
    const filePath = path.join(__dirname, "..", item.imageUrl);
    if (fs.existsSync(filePath)) {
      fs.unlink(filePath, () => {});
    }
  }

  await item.deleteOne();
  res.json({ success: true, message: "Gallery item deleted" });
});

module.exports = {
  getGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
};
