import React, { createContext, useContext, useEffect, useState } from "react";
import { settingsApi } from "../services/settingsApi";

export const defaultSiteSettings = {
  businessName: "AS Full Home Deep Cleaning Service",
  tagline: "Clean Spaces • Healthy Lives",
  phone: "073374 34538",
  whatsappNumber: "917337434538",
  email: "mdonlineservise786@gmail.com",
  address: "Samaspur Tigra Rd, Block F, Sector 57, Gurugram, Samaspur, Haryana 122003",
  businessHours: "Open 24 hours",
  googleRating: "4.8",
  googleReviewsCount: "60",
  googleBusinessUrl: "https://as-full-home.grexa.site/",
  mapQuery: "Samaspur+Tigra+Rd,+Block+F,+Sector+57,+Gurugram,+Haryana+122003",
  homepage: {
    heroBadge: "Open 24 Hours • Dispatch Ready",
    heroTitle: "Professional Home Cleaning Services You Can Trust",
    heroSubtitle:
      "AS Full Home Deep Cleaning Service provides home and office deep cleaning services in Gurugram. Specializing in sofa, bathroom, kitchen, office, glass, floor scrubbing, and move-in/move-out cleaning.",
    aboutHeading: "Trusted Local Cleaning Specialists Dedicated to Absolute Precision",
    aboutText1:
      "At AS Full Home Deep Cleaning Service, we believe that an immaculate environment directly fosters family well-being and peace of mind. Every member of our cleaning crew undergoes thorough background verification and intensive skills development.",
    aboutText2:
      "We deploy eco-safe, non-toxic sanitizing agents that are safe for pets, children, and elderly residents. From descaling difficult bathroom salts to intensive kitchen degreasing and upholstery extraction, we clean every corner thoroughly.",
    heroImage: "/images/services/home-cleaning.jpg",
    aboutImage: "/images/services/property-cleaning.jpg",
    stat1Value: "100%",
    stat1Label: "Verified Staff",
    stat2Value: "24/7",
    stat2Label: "Support & Call",
  },
  aboutPage: {
    bannerTitle: "About AS Full Home Deep Cleaning Service",
    bannerSubtitle:
      "Committed to providing cleaner, healthier living and working environments across Gurugram, Haryana.",
    storyHeading: "Dedicated to Spotless Homes & Offices Across Gurugram",
    storyText1:
      "Based at Sector 57, Samaspur, Gurugram, AS Full Home Deep Cleaning Service delivers thorough residential and commercial cleaning tailored to your property.",
    storyText2:
      "Our trained teams use commercial-grade scrubbing machines, extraction vacuums, and non-toxic disinfectants to restore shine and hygiene.",
  },
  seo: {
    defaultTitle: "AS Full Home Deep Cleaning Service | Home Deep Cleaning Services in Gurugram",
    defaultDescription:
      "AS Full Home Deep Cleaning Service provides professional home and office deep cleaning services in Gurugram, Haryana (Sector 57, Samaspur). Sofa, bathroom, kitchen, office, glass, floor scrubbing & move-in/move-out cleaning. Open 24 hours: 073374 34538.",
    defaultKeywords:
      "Home Deep Cleaning Services in Gurugram, Full Home Deep Cleaning Gurugram, Sofa Cleaning Services Gurugram, Bathroom Cleaning Gurugram, Kitchen Deep Cleaning Gurugram, Office Cleaning Services Gurugram, Glass Cleaning Gurugram, Move-In Move-Out Cleaning Gurugram",
  },
  socialLinks: {
    facebook: "https://www.facebook.com/profile.php?id=61573370481076",
    instagram: "https://www.instagram.com/itz_sarkar_58/",
    twitter: "",
    linkedin: "",
    youtube: "",
  },
  serviceAreas: [
    {
      name: "Gurugram (Sector 57 HQ)",
      state: "Haryana",
      region: "Gurugram NCR",
      areasText:
        "Samaspur Tigra Rd, Sector 57, Sushant Lok, Golf Course Road, Sohna Road, DLF Phase 1-5, Nirvana Country",
      isActive: true,
    },
    {
      name: "Samaspur",
      state: "Haryana",
      region: "Sector 57, Gurugram",
      areasText:
        "Samaspur Tigra Rd, Block F Sector 57, Tigra, Wazirabad, Mayfield Garden, Artemis Hospital Road",
      isActive: true,
    },
    {
      name: "Haryana",
      state: "Haryana",
      region: "Haryana Statewide",
      areasText: "Gurugram, Samaspur, Manesar, Faridabad, Panchkula, Ambala, Karnal, Panipat",
      isActive: true,
    },
  ],
  faqs: [
    {
      question: "How do I book a home or office deep cleaning service?",
      answer:
        "You can submit a booking request online, message us directly on WhatsApp, or call our 24-hour helpline at 073374 34538.",
      category: "Booking",
    },
    {
      question: "What services does AS Full Home Deep Cleaning Service provide in Gurugram?",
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
  ],
  transformations: [],
};

const SiteContext = createContext({
  settings: defaultSiteSettings,
  loadingSettings: false,
  refreshSettings: async () => {},
});

const mergeNonEmpty = (base = {}, incoming = {}) => {
  const result = { ...base };
  Object.keys(incoming || {}).forEach((key) => {
    const val = incoming[key];
    if (typeof val === "string") {
      if (val.trim() !== "") result[key] = val;
    } else if (val !== undefined && val !== null) {
      result[key] = val;
    }
  });
  return result;
};

export const SiteProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSiteSettings);
  const [loadingSettings, setLoadingSettings] = useState(true);

  const refreshSettings = async () => {
    try {
      const res = await settingsApi.get();
      if (res.data?.data) {
        const remote = res.data.data;
        setSettings((prev) => ({
          ...mergeNonEmpty(prev, remote),
          homepage: mergeNonEmpty(prev.homepage, remote.homepage),
          aboutPage: mergeNonEmpty(prev.aboutPage, remote.aboutPage),
          seo: mergeNonEmpty(prev.seo, remote.seo),
          socialLinks: mergeNonEmpty(prev.socialLinks, remote.socialLinks),
          serviceAreas:
            Array.isArray(remote.serviceAreas) && remote.serviceAreas.length > 0
              ? remote.serviceAreas
              : prev.serviceAreas,
          faqs:
            Array.isArray(remote.faqs) && remote.faqs.length > 0 ? remote.faqs : prev.faqs,
          transformations: Array.isArray(remote.transformations)
            ? remote.transformations
            : prev.transformations,
        }));
      }
    } catch (err) {
      // Keep safe defaults if API is unavailable
    } finally {
      setLoadingSettings(false);
    }
  };

  useEffect(() => {
    refreshSettings();
  }, []);

  return (
    <SiteContext.Provider value={{ settings, loadingSettings, refreshSettings }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => useContext(SiteContext);
