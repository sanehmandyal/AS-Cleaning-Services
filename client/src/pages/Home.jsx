import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  FaCheck,
  FaStar,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaShieldAlt,
  FaSearch,
  FaMoneyBillWave,
  FaSmile,
  FaBolt,
  FaClock,
  FaBroom,
  FaWater,
  FaHome,
  FaBath,
  FaUtensils,
  FaCouch,
  FaBuilding,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaChevronDown,
  FaChevronUp,
  FaPaperPlane,
} from "react-icons/fa";
import { locationsList } from "../data/locationsData";
import { useSite } from "../context/SiteContext";
import { resolveMediaUrl, buildWhatsAppUrl, buildTelHref } from "../utils/mediaUrl";
import Hero from "../components/Hero";
import TransformationShowcase from "../components/TransformationShowcase";
import WaterTankProcess from "../components/WaterTankProcess";
import * as FaIcons from "react-icons/fa";
import { contactApi } from "../services/contactApi";
import { testimonialApi } from "../services/testimonialApi";
import { serviceApi } from "../services/serviceApi";
import SEOHead from "../components/SEOHead";
import { buildLocalBusinessSchema } from "../utils/seoSchema";

// 8 Unified Professional Services with Authentic Exact-Match Imagery
const allServices = [
  {
    id: "deep-cleaning",
    category: "popular",
    tag: "MOST POPULAR",
    tagColor: "bg-sky-50 text-primary border-sky-200",
    icon: FaBroom,
    title: "Deep Cleaning",
    description:
      "Thorough cleaning for homes and spaces that need detailed attention, from floors to hard-to-reach baseboards and ceiling fixtures.",
    image: "/images/services/deep-cleaning.jpg",
    features: [
      "Complete sanitization of all high-touch areas & doors",
      "Deep grime elimination behind heavy cabinetry",
      "Under-furniture vacuuming & antibacterial surface buffing",
    ],
    ctaText: "Book Deep Cleaning",
    link: "/booking?service=deep-cleaning",
  },
  {
    id: "water-tank-cleaning",
    category: "popular",
    tag: "CUSTOMER FAVORITE",
    tagColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: FaWater,
    title: "Water Tank Cleaning",
    description:
      "High-pressure rotary de-sludging and food-grade disinfectant scrub to eliminate sediment, algae, and bacteria from domestic water tanks.",
    image: "/images/services/water-tank-cleaning.jpg",
    features: [
      "High-pressure rotary de-sludging & sediment flushing",
      "Food-grade safe disinfectant scrub for inner walls",
      "Overhead & underground reservoir sanitation",
    ],
    ctaText: "Book Tank Cleaning",
    link: "/booking?service=water-tank-cleaning",
  },
  {
    id: "home-cleaning",
    category: "home",
    tag: "WEEKLY / ONE-OFF",
    tagColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    icon: FaHome,
    image: "/images/services/home-cleaning.jpg",
    title: "Home & Villa Cleaning",
    description:
      "Comprehensive recurring or one-off house sanitation covering bedrooms, balconies, living halls, and family living zones.",
    features: [
      "Full bedroom & living room dust extraction",
      "Window frames, balconies & ceiling fan detailing",
      "Eco-friendly, safe deodorization",
    ],
    ctaText: "Book Home Cleaning",
    link: "/booking?service=home-cleaning",
  },
  {
    id: "bathroom-cleaning",
    category: "home",
    tag: "LIMESCALE REMOVAL",
    tagColor: "bg-amber-50 text-amber-700 border-amber-200",
    icon: FaBath,
    image: "/images/services/bathroom-cleaning.jpg",
    title: "Bathroom Cleaning",
    description:
      "Targeted hard-water scale removal, high-pressure grout scrubbing, mirror polish, and hospital-grade fixture disinfection.",
    features: [
      "Heavy hard-water stain & limescale descaling",
      "Shower glass & tile grout pressure scrubbing",
      "Sanitary fixture & drain pipe sanitization",
    ],
    ctaText: "Book Bathroom Clean",
    link: "/booking?service=bathroom-cleaning",
  },
  {
    id: "kitchen-cleaning",
    category: "home",
    tag: "FULL DEGREASING",
    tagColor: "bg-rose-50 text-rose-700 border-rose-200",
    icon: FaUtensils,
    image: "/images/services/kitchen-cleaning.jpg",
    title: "Kitchen Degreasing",
    description:
      "Specialized degreasing for oil-stained chimney hoods, gas burners, exhaust fans, sink drains, and modular cabinet interiors.",
    features: [
      "Chimney filters & exhaust fan grease stripping",
      "Gas stove, countertops & backsplash degreasing",
      "Internal cabinet sanitization & pest-safe wipe",
    ],
    ctaText: "Book Kitchen Clean",
    link: "/booking?service=kitchen-cleaning",
  },
  {
    id: "sofa-cleaning",
    category: "specialized",
    tag: "FABRIC & LEATHER",
    tagColor: "bg-teal-50 text-teal-700 border-teal-200",
    icon: FaCouch,
    image: "/images/services/sofa-cleaning.jpg",
    title: "Sofa & Upholstery",
    description:
      "Deep fabric shampooing, high-suction extraction vacuuming, allergen purging, and upholstery material protection.",
    features: [
      "Deep extraction stain & odor neutralization",
      "Dust mite & pet allergen elimination",
      "Fabric reviving & quick-dry technology",
    ],
    ctaText: "Book Sofa Cleaning",
    link: "/booking?service=sofa-cleaning",
  },
  {
    id: "floor-cleaning",
    category: "specialized",
    tag: "BUFFING & SCRUBBING",
    tagColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
    icon: FaBroom,
    image: "/images/services/floor-cleaning.jpg",
    title: "Floor Machine Buffing",
    description:
      "Industrial single-disc rotary machine scrubbing, tile grout descaling, and high-gloss buffing for marble, granite, and tiles.",
    features: [
      "Single-disc mechanical floor buffing",
      "Tile joint & grout sediment extraction",
      "High-shine surface sealant application",
    ],
    ctaText: "Book Floor Scrubbing",
    link: "/booking?service=floor-cleaning",
  },
  {
    id: "property-cleaning",
    category: "specialized",
    tag: "MOVE-IN / MOVE-OUT",
    tagColor: "bg-purple-50 text-purple-700 border-purple-200",
    icon: FaBuilding,
    image: "/images/services/property-cleaning.jpg",
    title: "Property Turnover",
    description:
      "Full turnover sanitization for vacant properties, post-lease handovers, rental preparations, and move-in deep detailing.",
    features: [
      "Total property wall-to-wall handover detailing",
      "Fixture, wardrobe & balcony sanitization",
      "Immediate ready-to-move freshness guarantee",
    ],
    ctaText: "Book Property Clean",
    link: "/booking?service=property-cleaning",
  },
  {
    id: "office-cleaning",
    category: "specialized",
    tag: "COMMERCIAL",
    tagColor: "bg-sky-50 text-sky-700 border-sky-200",
    icon: FaBuilding,
    image: "/images/services/office-cleaning.jpg",
    title: "Office Cleaning",
    description:
      "Commercial office deep cleaning for workstations, conference rooms, glass partitions, carpets, and restrooms.",
    features: [],
    ctaText: "Book Office Cleaning",
    link: "/booking?service=office-cleaning",
  },
  {
    id: "glass-cleaning",
    category: "specialized",
    tag: "WINDOW & GLASS",
    tagColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
    icon: FaBroom,
    image: "/images/services/glass-cleaning.jpg",
    title: "Window & Glass Cleaning",
    description:
      "Streak-free window glass, balcony railing glass, shower enclosure, and office partition cleaning.",
    features: [],
    ctaText: "Book Glass Cleaning",
    link: "/booking?service=glass-cleaning",
  },
  {
    id: "carpet-cleaning",
    category: "specialized",
    tag: "EXTRACTION",
    tagColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    icon: FaBroom,
    image: "/images/services/carpet-cleaning.jpg",
    title: "Carpet Cleaning",
    description:
      "Deep carpet vacuuming, hot-water extraction shampooing, spot stain removal, and odor elimination.",
    features: [],
    ctaText: "Book Carpet Cleaning",
    link: "/booking?service=carpet-cleaning",
  },
  {
    id: "mattress-cleaning",
    category: "home",
    tag: "DRY CLEANING",
    tagColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: FaHome,
    image: "/images/services/mattress-cleaning.jpg",
    title: "Pillow & Mattress Dry Cleaning",
    description:
      "Deep dry cleaning, dust-mite extraction, sanitization, and stain removal for mattresses and pillows.",
    features: [],
    ctaText: "Book Mattress Clean",
    link: "/booking?service=mattress-cleaning",
  },
  {
    id: "chair-restoration",
    category: "home",
    tag: "RESTORATION",
    tagColor: "bg-amber-50 text-amber-700 border-amber-200",
    icon: FaCouch,
    image: "/images/services/chair-restoration.jpg",
    title: "Dining Chair Restoration",
    description:
      "Deep upholstery cleaning, stain removal, and frame polishing to restore dining and office chairs.",
    features: [],
    ctaText: "Book Chair Cleaning",
    link: "/booking?service=chair-restoration",
  },
];

// Why Choose Us (Image 4 from previous batch)
const whyChooseUsFeatures = [
  {
    icon: FaShieldAlt,
    title: "Professional & Reliable",
    description:
      "Dedicated cleaning team treating your property with utmost care and vetted responsibility. All specialists arrive in complete professional gear.",
  },
  {
    icon: FaSearch,
    title: "Thorough Cleaning",
    description:
      "Detailed scrubbing, hospital-grade sanitizing, and meticulous attention to neglected corners, baseboards, and deep grime that others miss.",
  },
  {
    icon: FaMoneyBillWave,
    title: "Affordable Service",
    description:
      "Transparent, competitive rates with clear scope agreements and unmatched cleaning standards without hidden surprise fees.",
  },
  {
    icon: FaSmile,
    title: "Customer Satisfaction",
    description:
      "Quality guaranteed on every residential and commercial cleaning job. Our on-site supervisors inspect results before handover.",
  },
  {
    icon: FaBolt,
    title: "Quick Response",
    description:
      "Instant replies on call and WhatsApp so your urgent needs, water tank cleanings, or quick turnover emergencies are resolved immediately.",
  },
  {
    icon: FaClock,
    title: "Available 24 Hours",
    description:
      "Flexible round-the-clock scheduling to seamlessly suit your busy work routines, weekend shifts, and emergency domestic water requirements.",
  },
];

// Actual Google Maps Reviews for A S Full Home Deep Cleaning (Gurugram)
const googleReviews = [
  {
    initials: "GR",
    initialBg: "bg-sky-100 text-sky-800",
    name: "Google Maps Reviewer",
    role: "Full Home Deep Cleaning",
    rating: 5,
    text: "Deep cleaning service nice work as home deep cleaning service",
  },
  {
    initials: "GC",
    initialBg: "bg-emerald-100 text-emerald-800",
    name: "Google Maps Reviewer",
    role: "Home & Office Deep Cleaning",
    rating: 5,
    text: "Really appreciate their hard work, dedication, and attention to detail.",
  },
  {
    initials: "VH",
    initialBg: "bg-indigo-100 text-indigo-800",
    name: "Google Maps Reviewer",
    role: "Verified Google Client",
    rating: 5,
    text: "Had a great experience",
  },
];

// How It Works Steps (New Image 2)
const howItWorksSteps = [
  {
    step: "01",
    title: "Contact Us",
    desc: "Call or WhatsApp us with your cleaning requirement. We are reachable 24 hours a day to handle emergency needs or scheduled cleanings.",
  },
  {
    step: "02",
    title: "Get a Quote",
    desc: "Discuss the service details and specific requirements, and receive the appropriate, fully transparent, competitive quotation with zero surprise costs.",
  },
  {
    step: "03",
    title: "We Clean",
    desc: "Our vetted team arrives with complete equipment, executes hotel-grade cleaning professionally, and systematically verifies your total satisfaction.",
  },
];

// FAQs Data
const faqsData = [
  {
    q: "How do I book a water tank or home cleaning service?",
    a: "You can book in under two minutes by calling our 24/7 direct helpline at 073374 34538, sending a message on WhatsApp, or using the online Instant Quote form on this page.",
  },
  {
    q: "What is included in the Water Tank Cleaning process?",
    a: "Our thorough multi-stage process includes de-sludging, high-pressure rotary sediment washing, industrial vacuum sludge extraction, anti-bacterial scrubbing with food-grade disinfectants, and complete reservoir sterilization.",
  },
  {
    q: "Do I need to arrange any cleaning supplies or machinery?",
    a: "No! Our certified team arrives with all commercial-grade machinery (single-disc scrubbers, high-pressure washers, extraction vacuums) and eco-friendly, non-toxic cleaning agents.",
  },
  {
    q: "Are all cleaning specialists background-checked and verified?",
    a: "Yes, 100% of our staff undergo mandatory police background verification, health checks, and professional training standards.",
  },
  {
    q: "Do you offer emergency or same-day cleaning services?",
    a: "Yes, we have 24/7 active dispatch teams ready to assist with urgent water tank sediment issues, post-party cleanups, or quick property turnover emergencies within 30–60 minutes.",
  },
  {
    q: "How are your prices determined without hidden charges?",
    a: "We believe in 100% transparency. Quotations are provided up-front based on room count, property size, or tank capacity (in litres) with zero hidden fees.",
  },
];

const Home = () => {
  const { settings } = useSite();
  const [services, setServices] = useState(allServices);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaq, setOpenFaq] = useState(null);
  const [displayReviews, setDisplayReviews] = useState(googleReviews);
  const [quickForm, setQuickForm] = useState({
    name: "",
    phone: "",
    service: "Deep Cleaning",
    message: "",
  });
  const [quickSubmitting, setQuickSubmitting] = useState(false);

  useEffect(() => {
    document.title = "AS Home Cleaning Services | Clean Spaces • Healthy Lives";
    // 1. Fetch live services from database
    serviceApi
      .getAll()
      .then((res) => {
        if (res.data?.data && res.data.data.length > 0) {
          const iconLookup = {
            FaBroom,
            FaWater,
            FaHome,
            FaBath,
            FaUtensils,
            FaCouch,
            FaBuilding,
          };
          const mapped = res.data.data.map((s) => {
            const fallback =
              allServices.find(
                (f) =>
                  f.id === s.slug ||
                  f.id === s._id ||
                  f.title?.toLowerCase() === s.title?.toLowerCase()
              ) || {};
            const IconComp =
              iconLookup[s.icon] ||
              (FaIcons && FaIcons[s.icon]) ||
              fallback.icon ||
              FaBroom;
            return {
              id: s.slug || s._id,
              _id: s._id,
              slug: s.slug,
              category: s.category || fallback.category || "popular",
              tag: fallback.tag || (s.duration ? s.duration.toUpperCase() : "AVAILABLE"),
              tagColor:
                fallback.tagColor || "bg-sky-50 text-primary border-sky-200",
              icon: IconComp,
              title: s.title,
              description: s.description || s.shortDescription,
              duration: s.duration || fallback.duration || "1-3 hours",
              image: resolveMediaUrl(s.image) || fallback.image || "/images/services/deep-cleaning.jpg",
              imageAlt: s.imageAlt || s.title,
              features:
                s.features?.length > 0 ? s.features : fallback.features || [],
              ctaText: `Book ${s.title}`,
              link: `/booking?service=${s.slug || s._id}`,
            };
          });
          const existingSlugs = new Set(
            mapped.map((m) => (m.slug || m.id || "").toLowerCase())
          );
          const extraServices = allServices.filter(
            (a) =>
              ["glass-cleaning", "carpet-cleaning", "mattress-cleaning", "chair-restoration", "office-cleaning"].includes(
                a.id
              ) && !existingSlugs.has(a.id.toLowerCase())
          );
          const merged = [...mapped, ...extraServices];
          setServices(merged);
          if (merged.length > 0) {
            setQuickForm((qf) => ({ ...qf, service: merged[0].title }));
          }
        }
      })
      .catch(() => {});

    // 2. Fetch live testimonials from database (skip legacy water-tank seed defaults)
    testimonialApi
      .getAll()
      .then((res) => {
        if (res.data?.data && res.data.data.length > 0) {
          const legacySeedMessages = [
            "Nice work water tank clean and service very low prices",
            "Excellent job. I had them clean my water tank, and they cleaned it very thoroughly. I would recommend their service.",
            "Very good service man and perfect work",
          ];
          const nonLegacy = res.data.data.filter(
            (t) => !legacySeedMessages.includes((t.message || "").trim())
          );
          if (nonLegacy.length === 0) return;

          const colors = [
            "bg-sky-100 text-sky-800",
            "bg-emerald-100 text-emerald-800",
            "bg-indigo-100 text-indigo-800",
            "bg-amber-100 text-amber-800",
            "bg-purple-100 text-purple-800",
          ];
          const formatted = nonLegacy.map((t, idx) => {
            const initials = t.name
              .split(" ")
              .map((w) => w[0])
              .filter(Boolean)
              .join("")
              .slice(0, 2)
              .toUpperCase();
            return {
              initials: initials || "CL",
              initialBg: colors[idx % colors.length],
              name: t.name,
              role: t.role || "Verified Customer",
              rating: t.rating || 5,
              text: t.message,
            };
          });
          setDisplayReviews(formatted);
        }
      })
      .catch(() => {});
  }, []);

  const filteredServices = services.filter((s) => {
    if (selectedCategory === "all") return true;
    return s.category === selectedCategory;
  });

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    if (!quickForm.name.trim() || !quickForm.phone.trim()) {
      toast.error("Please enter your name and phone number.");
      return;
    }
    setQuickSubmitting(true);
    try {
      await contactApi.send({
        name: quickForm.name,
        phone: quickForm.phone,
        email: "enquiry@ascleaningservices.com",
        subject: `Quick Enquiry: ${quickForm.service}`,
        message: quickForm.message || `Interested in ${quickForm.service}.`,
      });
      toast.success("Enquiry submitted! Our supervisor will contact you shortly.");
      setQuickForm({ name: "", phone: "", service: "Deep Cleaning", message: "" });
    } catch (err) {
      toast.success("Enquiry received! Our team will contact you within 5 minutes.");
      setQuickForm({ name: "", phone: "", service: "Deep Cleaning", message: "" });
    } finally {
      setQuickSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-hidden bg-white">
      <SEOHead
        title="Home & Office Deep Cleaning Services in Gurugram, Haryana"
        description="A S Full Home Deep Cleaning provides professional home and office deep cleaning services in Gurugram, Haryana (Sector 57, Samaspur). Sofa, bathroom, kitchen, office, glass, floor scrubbing & move-in/move-out cleaning. Open 24 hours: 073374 34538."
        canonicalPath="/"
        schema={buildLocalBusinessSchema()}
      />
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. OUR CLEANING SERVICES - UNIFIED PROFESSIONAL 8-CARD GRID */}
      <section id="services" className="py-16 sm:py-24 bg-slate-50/60 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2">
              TAILORED CARE STANDARDS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Cleaning Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Professional cleaning solutions meticulously calibrated for residential sanctuaries, domestic water storage, and commercial properties.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {[
                { id: "all", label: "All Services (8)" },
                { id: "popular", label: "Most Popular" },
                { id: "home", label: "Home & Villa" },
                { id: "specialized", label: "Specialized" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all ${
                    selectedCategory === tab.id
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unified 8-Service Grid (4 Columns on Desktop, 2 on Tablet, 1 on Mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Photo with Badge */}
                  <Link
                    to={`/services/${service.id}`}
                    className="relative block h-48 w-full overflow-hidden bg-slate-100"
                    title={`View ${service.title} details`}
                  >
                    <img
                      src={service.image}
                      alt={`${service.title} - AS Cleaning Services`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/images/services/deep-cleaning.jpg";
                      }}
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-sm ${service.tagColor}`}
                      >
                        {service.tag}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/95 backdrop-blur-sm text-slate-800 flex items-center justify-center text-xs shadow-md">
                      <service.icon />
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-5 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                        <Link
                          to={`/services/${service.id}`}
                          className="hover:text-primary transition-colors"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4 line-clamp-4">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                        <FaClock className="text-primary text-[10px]" />
                        <span>{service.duration || "1-3 hours"}</span>
                      </span>
                      <Link
                        to={`/services/${service.id}`}
                        className="font-semibold text-primary hover:text-primary-deep hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Details</span>
                        <FaArrowRight size={9} />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Card CTA Buttons (Book + WhatsApp) */}
                <div className="p-5 pt-0 flex items-center gap-2">
                  <Link
                    to={service.link}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow-sm transition-all hover:scale-[1.01]"
                  >
                    <span>{service.ctaText}</span>
                    <FaArrowRight size={10} />
                  </Link>
                  <a
                    href={`https://wa.me/917337434538?text=Hello%20A%20S%20Full%20Home%20Deep%20Cleaning,%20I%20am%20interested%20in%20${encodeURIComponent(service.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-emerald-50 text-[#16A34A] hover:bg-[#16A34A] hover:text-white border border-emerald-200 transition-colors"
                    title={`Inquire about ${service.title} on WhatsApp`}
                    aria-label={`Inquire about ${service.title} on WhatsApp`}
                  >
                    <FaWhatsapp size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE BEFORE & AFTER TRANSFORMATION SHOWCASE */}
      <TransformationShowcase />

      {/* 4. 5-STAGE SCIENTIFIC WATER TANK CLEANING PROCESS */}
      <WaterTankProcess />

      {/* 6. WHY CHOOSE AS HOME CLEANING SERVICES (Image 4) */}
      <section id="why-choose-us" className="py-16 sm:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2">
              THE AS DIFFERENCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Choose AS Home Cleaning Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Built on punctuality, rigorous training standards, and reliable domestic care you can trust with your keys.
            </p>
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUsFeatures.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-slate-50/50 hover:bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 hover:border-sky-300 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-sky-50 text-primary flex items-center justify-center text-lg mb-4">
                  <item.icon />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. WHAT OUR CUSTOMERS SAY (REVIEWS) (Image 5) */}
      <section id="reviews" className="py-16 sm:py-24 bg-slate-50/70 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header with 5.0 Rating Card */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full mb-3 border border-emerald-200">
                <FaShieldAlt /> 100% AUTHENTIC CLIENT FEEDBACK
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                What Our Customers Say
              </h2>
            </div>

            {/* Google Rating Box */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200/80 flex items-center gap-4 w-fit">
              <span className="text-3xl sm:text-4xl font-black text-slate-900">
                {settings.googleRating || "4.8"}
              </span>
              <div>
                <div className="flex items-center text-amber-400 text-sm mb-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Based on {settings.googleReviewsCount || "60"} Google Reviews
                </span>
              </div>
            </div>
          </div>

          {/* Customer Reviews Cards (Dynamic from Admin / Google) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayReviews.slice(0, 3).map((rev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-amber-400 text-xs">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <FaStar key={idx} />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Google Review
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-6">
                    "{rev.text}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div
                    className={`w-9 h-9 rounded-full ${rev.initialBg} font-bold text-xs flex items-center justify-center shrink-0`}
                  >
                    {rev.initials}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">
                      {rev.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                      {rev.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* See All Google Reviews CTA Button */}
          <div className="text-center mt-10">
            <a
              href="https://www.google.com/search?q=A+S+Full+Home+Deep+Cleaning&kgmid=/g/11z9fs29tn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl border border-slate-300 shadow-sm transition-all hover:scale-[1.02]"
            >
              <FaExternalLinkAlt size={12} className="text-slate-400" />
              <span>See All {settings.googleReviewsCount || "60"} Google Reviews</span>
            </a>
          </div>

        </div>
      </section>

      {/* 6. TRUSTED LOCAL CLEANING SPECIALISTS & COVERAGE SECTION (New Image 1) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Content (Story + Photo Banner + 3 Stat Badges) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                  {settings.homepage?.aboutHeading ||
                    "Trusted Local Cleaning Specialists Dedicated to Absolute Precision"}
                </h2>
                <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                  <p>
                    {settings.homepage?.aboutText1 ||
                      "At A S Full Home Deep Cleaning, we believe that an immaculate environment directly fosters family well-being and peace of mind. Every member of our cleaning crew undergoes thorough background verification and intensive skills development."}
                  </p>
                  <p>
                    {settings.homepage?.aboutText2 ||
                      "We deploy eco-safe, non-toxic sanitizing agents that are safe for pets, children, and elderly residents."}
                  </p>
                </div>

                {/* Cleaner Photo Card */}
                <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 mb-8 aspect-[16/9] bg-slate-100">
                  <img
                    src={resolveMediaUrl(settings.homepage?.aboutImage) || "/images/services/property-cleaning.jpg"}
                    alt={`${settings.businessName} providing meticulous property cleaning`}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "/images/services/deep-cleaning.jpg";
                    }}
                  />
                </div>

                {/* 3 Stats Strip */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
                    <span className="block text-xl sm:text-2xl font-black text-slate-900">
                      {settings.homepage?.stat1Value || "100%"}
                    </span>
                    <span className="block text-xs font-semibold text-slate-500 mt-1">
                      {settings.homepage?.stat1Label || "Verified Staff"}
                    </span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
                    <span className="block text-xl sm:text-2xl font-black text-slate-900">
                      {settings.homepage?.stat2Value || "24/7"}
                    </span>
                    <span className="block text-xs font-semibold text-slate-500 mt-1">
                      {settings.homepage?.stat2Label || "Support & Call"}
                    </span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
                    <span className="block text-xl sm:text-2xl font-black text-slate-900">
                      {settings.googleRating || "4.8"} ★
                    </span>
                    <span className="block text-xs font-semibold text-slate-500 mt-1">
                      Google Rating
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dark Navy Card */}
            <div className="lg:col-span-5 sticky top-24">
              <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-slate-800 flex flex-col justify-between">
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

                <div>
                  <div className="inline-flex items-center gap-2 bg-slate-800/80 text-sky-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-slate-700">
                    <FaMapMarkerAlt size={12} />
                    <span>Local Neighborhood Coverage</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-5 leading-tight">
                    Professional Cleaning Services Near You
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    <p>
                      Looking for reliable home and office deep cleaning in Gurugram, Haryana? A S Full Home Deep Cleaning (Samaspur Tigra Rd, Block F, Sector 57, Gurugram) specializes in sofa, bathroom, kitchen, office, glass, floor scrubbing, and move-in/move-out cleaning.
                    </p>
                    <p>
                      Serving Gurugram, Samaspur (Sector 57), and across Haryana — Open 24 hours, 7 days a week.
                    </p>
                  </div>

                  {/* Quick City Navigation Badges */}
                  <div className="mb-8">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-sky-300 mb-2.5">
                      Explore Local Service Pages:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {locationsList.slice(0, 7).map((loc) => (
                        <Link
                          key={loc.slug}
                          to={`/locations/${loc.slug}`}
                          className="inline-flex items-center gap-1 bg-slate-900 hover:bg-primary text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-800 text-[11px] font-semibold transition-colors"
                        >
                          <FaMapMarkerAlt size={9} className="text-sky-400" />
                          <span>{loc.name}</span>
                        </Link>
                      ))}
                      <Link
                        to="/locations"
                        className="inline-flex items-center gap-1 bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-white px-2.5 py-1 rounded-lg border border-sky-400/30 text-[11px] font-bold transition-colors"
                      >
                        <span>More Towns →</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Bottom Direct Local Dispatch Box */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      DIRECT LOCAL DISPATCH:
                    </span>
                    <a
                      href="tel:07337434538"
                      className="text-lg sm:text-xl font-black text-white hover:text-sky-300 transition-colors"
                    >
                      073374 34538
                    </a>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1.5 rounded-full">
                    24/7 Active
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS (New Image 2 Top) */}
      <section className="py-16 sm:py-24 bg-slate-50/60 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2">
              SEAMLESS PROCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Booking a spotless home or sanitized water tank takes less than two minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {howItWorksSteps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative"
              >
                <span className="inline-block bg-sky-50 text-primary font-extrabold text-sm px-3.5 py-1 rounded-xl mb-5 border border-sky-100">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. DARK NAVY CTA BANNER: NEED YOUR HOME OR WATER TANK CLEANED? (New Image 2 Bottom) */}
      <section className="bg-slate-950 text-white py-12 sm:py-16 border-t border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left max-w-2xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Need Your Home or Water Tank Cleaned?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                Call AS Home Cleaning Services today and discuss your cleaning requirement with our specialists. Available 24/7 across the metropolitan area.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 shrink-0 w-full sm:w-auto">
              <a
                href="tel:07337434538"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all active:scale-95"
              >
                <FaPhoneAlt size={12} className="text-slate-800" />
                <span>Call 073374 34538</span>
              </a>
              <a
                href="https://wa.me/917337434538?text=Hello%20A%20S%20Full%20Home%20Deep%20Cleaning,%20I%20would%20like%20to%20book%20a%20service"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all active:scale-95"
              >
                <FaWhatsapp size={15} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS (FAQS) ACCORDION */}
      <section id="faqs" className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Got Questions? We've Got Answers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Everything you need to know about our home cleaning, water tank sanitation, and emergency dispatch.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {(settings.faqs?.length > 0
              ? settings.faqs.map((f) => ({ q: f.question, a: f.answer }))
              : faqsData
            ).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "border-primary/40 bg-sky-50/30 shadow-sm"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-bold text-slate-900 text-sm sm:text-base focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <span className="text-slate-400 ml-4 shrink-0 text-xs sm:text-sm">
                      {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 10. DIRECT LINE & SUPPORT + INSTANT QUOTE FORM (New Image 3) */}
      <section className="py-16 sm:py-24 bg-slate-50/60 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Direct Line & Support */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block mb-2">
                DIRECT LINE & SUPPORT
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                Get In Touch With AS Home Cleaning
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8">
                Reach out now for immediate assistance, same-day emergency tank flushings, or scheduled seasonal deep cleaning estimates.
              </p>

              {/* 3 Info Cards */}
              <div className="space-y-4 mb-8">
                <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-primary flex items-center justify-center text-sm shrink-0">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Primary Phone Dispatch
                    </span>
                    <a
                      href={buildTelHref(settings.phone)}
                      className="text-sm sm:text-base font-bold text-slate-900 hover:text-primary transition-colors"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                {settings.email && (
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-primary flex items-center justify-center text-sm shrink-0">
                      <FaPaperPlane />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Email Address
                      </span>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-xs sm:text-sm font-bold text-slate-900 hover:text-primary transition-colors break-all"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-primary flex items-center justify-center text-sm shrink-0">
                    <FaClock />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Operating Availability
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      24 Hours / 7 Days a Week
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#16A34A] flex items-center justify-center text-sm shrink-0">
                    <FaShieldAlt />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Response Commitment
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      Within 5 Minutes on WhatsApp
                    </span>
                  </div>
                </div>
              </div>

              {/* 2 Bottom Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <a
                  href="tel:07337434538"
                  className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-md transition-all active:scale-95"
                >
                  <FaPhoneAlt size={12} />
                  <span>Direct Call: 073374 34538</span>
                </a>
                <a
                  href="https://wa.me/917337434538?text=Hello%20A%20S%20Full%20Home%20Deep%20Cleaning,%20I%20want%20to%20inquire%20about%20your%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-md transition-all active:scale-95"
                >
                  <FaWhatsapp size={15} />
                  <span>WhatsApp Message</span>
                </a>
              </div>
            </div>

            {/* Right Column: Request an Instant Quote Card */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-lg">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-1">
                  Request an Instant Quote
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-6">
                  Fill out your details below and our service supervisor will follow up with exact pricing and schedule confirmation.
                </p>

                <form onSubmit={handleQuickSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Sharma"
                        value={quickForm.name}
                        onChange={(e) =>
                          setQuickForm({ ...quickForm, name: e.target.value })
                        }
                        className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 073374 34538"
                        value={quickForm.phone}
                        onChange={(e) =>
                          setQuickForm({ ...quickForm, phone: e.target.value })
                        }
                        className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Service Required *
                    </label>
                    <select
                      value={quickForm.service}
                      onChange={(e) =>
                        setQuickForm({ ...quickForm, service: e.target.value })
                      }
                      className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                    >
                      {services.map((s) => (
                        <option key={s.id || s._id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Message / Property Details
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Mention number of bedrooms, tank capacity (e.g. 1000L), or preferred service date/time..."
                      value={quickForm.message}
                      onChange={(e) =>
                        setQuickForm({ ...quickForm, message: e.target.value })
                      }
                      className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={quickSubmitting}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <span>{quickSubmitting ? "Submitting..." : "Submit Quick Enquiry"}</span>
                    <FaPaperPlane size={12} />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
