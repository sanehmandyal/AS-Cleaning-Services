const mongoose = require("mongoose");

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: "default", unique: true },
    businessName: { type: String, default: "AS Full Home Deep Cleaning Service" },
    tagline: { type: String, default: "Clean Spaces • Healthy Lives" },
    phone: { type: String, default: "073374 34538" },
    whatsappNumber: { type: String, default: "917337434538" },
    email: { type: String, default: "mdonlineservise786@gmail.com" },
    address: {
      type: String,
      default: "Samaspur Tigra Rd, Block F, Sector 57, Gurugram, Samaspur, Haryana 122003",
    },
    businessHours: { type: String, default: "Open 24 hours" },
    googleRating: { type: String, default: "4.8" },
    googleReviewsCount: { type: String, default: "60" },
    googleBusinessUrl: {
      type: String,
      default: "https://as-full-home.grexa.site/",
    },
    mapQuery: {
      type: String,
      default: "Samaspur+Tigra+Rd,+Block+F,+Sector+57,+Gurugram,+Haryana+122003",
    },
    homepage: {
      heroBadge: { type: String, default: "Open 24 Hours • Dispatch Ready" },
      heroTitle: {
        type: String,
        default: "Professional Home Cleaning Services You Can Trust",
      },
      heroSubtitle: {
        type: String,
        default:
          "AS Full Home Deep Cleaning Service provides home and office deep cleaning services in Gurugram. Specializing in sofa, bathroom, kitchen, office, glass, floor scrubbing, and move-in/move-out cleaning.",
      },
      aboutHeading: {
        type: String,
        default: "Trusted Local Cleaning Specialists Dedicated to Absolute Precision",
      },
      aboutText1: {
        type: String,
        default:
          "At AS Full Home Deep Cleaning Service, we believe that an immaculate environment directly fosters family well-being and peace of mind. Every member of our cleaning crew undergoes thorough background verification and intensive skills development.",
      },
      aboutText2: {
        type: String,
        default:
          "We deploy eco-safe, non-toxic sanitizing agents that are safe for pets, children, and elderly residents. From descaling difficult bathroom salts to intensive kitchen degreasing and upholstery extraction, we clean every corner thoroughly.",
      },
      heroImage: { type: String, default: "/images/services/home-cleaning.jpg" },
      aboutImage: { type: String, default: "/images/services/property-cleaning.jpg" },
      stat1Value: { type: String, default: "100%" },
      stat1Label: { type: String, default: "Verified Staff" },
      stat2Value: { type: String, default: "24/7" },
      stat2Label: { type: String, default: "Support & Call" },
    },
    aboutPage: {
      bannerTitle: { type: String, default: "About AS Full Home Deep Cleaning Service" },
      bannerSubtitle: {
        type: String,
        default:
          "Committed to providing cleaner, healthier living and working environments across Gurugram, Haryana.",
      },
      storyHeading: {
        type: String,
        default: "Dedicated to Spotless Homes & Offices Across Gurugram",
      },
      storyText1: {
        type: String,
        default:
          "Based at Sector 57, Samaspur, Gurugram, AS Full Home Deep Cleaning Service delivers thorough residential and commercial cleaning tailored to your property.",
      },
      storyText2: {
        type: String,
        default:
          "Our trained teams use commercial-grade scrubbing machines, extraction vacuums, and non-toxic disinfectants to restore shine and hygiene.",
      },
    },
    seo: {
      defaultTitle: {
        type: String,
        default: "AS Full Home Deep Cleaning Service | Home Deep Cleaning Services in Gurugram",
      },
      defaultDescription: {
        type: String,
        default:
          "AS Full Home Deep Cleaning Service provides professional home and office deep cleaning services in Gurugram, Haryana (Sector 57, Samaspur). Sofa, bathroom, kitchen, office, glass, floor scrubbing & move-in/move-out cleaning. Open 24 hours: 073374 34538.",
      },
      defaultKeywords: {
        type: String,
        default:
          "Home Deep Cleaning Services in Gurugram, Full Home Deep Cleaning Gurugram, Sofa Cleaning Services Gurugram, Bathroom Cleaning Gurugram, Kitchen Deep Cleaning Gurugram, Office Cleaning Services Gurugram, Glass Cleaning Gurugram, Move-In Move-Out Cleaning Gurugram",
      },
    },
    socialLinks: {
      facebook: {
        type: String,
        default: "https://www.facebook.com/profile.php?id=61573370481076",
      },
      instagram: {
        type: String,
        default: "https://www.instagram.com/itz_sarkar_58/",
      },
      twitter: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
    serviceAreas: [
      {
        name: { type: String, required: true },
        state: { type: String, default: "Haryana" },
        region: { type: String, default: "Gurugram" },
        areasText: { type: String, default: "" },
        isActive: { type: Boolean, default: true },
      },
    ],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
        category: { type: String, default: "General" },
      },
    ],
    transformations: [
      {
        title: { type: String, required: true },
        tagline: { type: String, default: "" },
        image: { type: String, required: true },
        beforeText: { type: String, default: "" },
        afterText: { type: String, default: "" },
        serviceLink: { type: String, default: "/booking" },
        time: { type: String, default: "1-2 Hours" },
        highlight: { type: String, default: "Professional Deep Clean" },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
