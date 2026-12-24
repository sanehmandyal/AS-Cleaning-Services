const asyncHandler = require("express-async-handler");
const SiteSettings = require("../models/SiteSettings");

const defaultServiceAreas = [
  {
    name: "Gurugram (Sector 57 HQ)",
    state: "Haryana",
    region: "Delhi NCR",
    areasText:
      "Samaspur Tigra Rd, Sector 57, Sushant Lok, Golf Course Road, Sohna Road, DLF Phase 1-5, Nirvana Country",
    isActive: true,
  },
  {
    name: "Haryana",
    state: "Haryana",
    region: "Haryana Statewide",
    areasText: "Gurugram, Manesar, Faridabad, Panchkula, Ambala, Karnal, Panipat",
    isActive: true,
  },
  {
    name: "Ludhiana",
    state: "Punjab",
    region: "Central Punjab",
    areasText: "Model Town, Sarabha Nagar, BRS Nagar, Civil Lines, South City, Dugri",
    isActive: true,
  },
  {
    name: "Amb & Una",
    state: "Himachal Pradesh",
    region: "Una District",
    areasText: "Amb Town, Gagret Road, Una City, Rakkar Colony, Mehatpur",
    isActive: true,
  },
];

const defaultFaqs = [
  {
    question: "How do I book a home or office deep cleaning service?",
    answer:
      "You can submit a booking request online, message us directly on WhatsApp, or call our 24-hour helpline at 073374 34538.",
    category: "Booking",
  },
  {
    question: "What services does A S Full Home Deep Cleaning provide in Gurugram?",
    answer:
      "We specialize in Full Home Deep Cleaning, Sofa Cleaning, Bathroom Cleaning, Kitchen Deep Cleaning, Office Cleaning, Glass Cleaning, Floor Scrubbing, and Move-In / Move-Out Cleaning.",
    category: "Services",
  },
  {
    question: "Do I need to arrange any cleaning supplies or machinery?",
    answer:
      "No! Our team arrives equipped with commercial-grade scrubbing machines, extraction vacuums, and eco-safe cleaning solutions.",
    category: "Equipment",
  },
  {
    question: "Are you available on weekends and evenings?",
    answer:
      "Yes, we are open 24 hours a day, 7 days a week for both scheduled residential bookings and urgent commercial cleaning.",
    category: "Hours",
  },
];

// @desc    Get public site settings
// @route   GET /api/settings
// @access  Public
const getSiteSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne({ key: "default" });
  if (!settings) {
    settings = await SiteSettings.create({
      key: "default",
      serviceAreas: defaultServiceAreas,
      faqs: defaultFaqs,
    });
  }
  res.json({ success: true, data: settings });
});

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private/Admin
const updateSiteSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne({ key: "default" });
  if (!settings) {
    settings = new SiteSettings({ key: "default" });
  }

  const topFields = [
    "businessName",
    "tagline",
    "phone",
    "whatsappNumber",
    "email",
    "address",
    "businessHours",
    "googleRating",
    "googleReviewsCount",
    "googleBusinessUrl",
    "mapQuery",
  ];

  topFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      settings[field] = req.body[field];
    }
  });

  if (req.body.homepage && typeof req.body.homepage === "object") {
    settings.homepage = { ...settings.homepage.toObject(), ...req.body.homepage };
  }
  if (req.body.aboutPage && typeof req.body.aboutPage === "object") {
    settings.aboutPage = { ...settings.aboutPage.toObject(), ...req.body.aboutPage };
  }
  if (req.body.seo && typeof req.body.seo === "object") {
    settings.seo = { ...settings.seo.toObject(), ...req.body.seo };
  }
  if (req.body.socialLinks && typeof req.body.socialLinks === "object") {
    settings.socialLinks = { ...settings.socialLinks.toObject(), ...req.body.socialLinks };
  }
  if (Array.isArray(req.body.serviceAreas)) {
    settings.serviceAreas = req.body.serviceAreas;
  }
  if (Array.isArray(req.body.faqs)) {
    settings.faqs = req.body.faqs;
  }

  const updated = await settings.save();
  res.json({ success: true, data: updated });
});

module.exports = { getSiteSettings, updateSiteSettings };
