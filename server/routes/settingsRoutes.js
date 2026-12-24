const express = require("express");
const router = express.Router();
const { getSiteSettings, updateSiteSettings } = require("../controllers/settingsController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

router.route("/").get(getSiteSettings).put(protect, admin, updateSiteSettings);

module.exports = router;
