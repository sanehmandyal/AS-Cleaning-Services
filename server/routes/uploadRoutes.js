const path = require("path");
const express = require("express");
const multer = require("multer");
const MediaAsset = require("../models/MediaAsset");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const router = express.Router();

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif/;
  const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
  const mimeOk = allowed.test(file.mimetype);
  if (extOk && mimeOk) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, PNG, WebP, and GIF images are allowed"));
  }
};

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

// @desc    Upload an image from device and persist in MongoDB
// @route   POST /api/upload
// @access  Private/Admin
router.post("/", protect, admin, upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image file uploaded" });
    }
    const asset = await MediaAsset.create({
      filename: req.file.originalname,
      mimetype: req.file.mimetype,
      data: req.file.buffer,
      size: req.file.size,
    });

    res.status(201).json({
      success: true,
      data: {
        id: asset._id,
        url: `/api/upload/${asset._id}`,
        filename: asset.filename,
      },
    });
  } catch (err) {
    next(err);
  }
});

// @desc    Serve uploaded image from MongoDB
// @route   GET /api/upload/:id
// @access  Public
router.get("/:id", async (req, res, next) => {
  try {
    const asset = await MediaAsset.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }
    res.set("Content-Type", asset.mimetype);
    res.set("Cache-Control", "public, max-age=31536000, immutable");
    res.send(asset.data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
