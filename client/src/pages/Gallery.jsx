import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaImages, FaTimes, FaPhoneAlt, FaWhatsapp, FaCalendarAlt } from "react-icons/fa";
import { galleryApi } from "../services/galleryApi";
import { useSite } from "../context/SiteContext";
import { resolveMediaUrl, buildWhatsAppUrl, buildTelHref } from "../utils/mediaUrl";
import { Spinner } from "../components/UIState";
import SEOHead from "../components/SEOHead";
import { buildBreadcrumbSchema } from "../utils/seoSchema";

const fallbackShowcase = [
  {
    _id: "ref-1",
    title: "Full Home Deep Cleaning",
    category: "Full Home Deep Cleaning",
    imageUrl: "/images/services/deep-cleaning.jpg",
    altText: "Residential living room deep cleaning service in Gurugram",
    description: "Reference illustration of residential deep cleaning and surface sanitization.",
    isReference: true,
  },
  {
    _id: "ref-2",
    title: "Sofa & Upholstery Extraction",
    category: "Sofa Cleaning",
    imageUrl: "/images/services/sofa-cleaning.jpg",
    altText: "Upholstery and sofa deep cleaning extraction",
    description: "Reference illustration of fabric sofa shampooing and stain extraction.",
    isReference: true,
  },
  {
    _id: "ref-3",
    title: "Bathroom Descaling & Hygiene",
    category: "Bathroom Cleaning",
    imageUrl: "/images/services/bathroom-cleaning.jpg",
    altText: "Bathroom tile and fixture descaling cleaning",
    description: "Reference illustration of hard-water tile and chrome fixture descaling.",
    isReference: true,
  },
  {
    _id: "ref-4",
    title: "Kitchen Deep Degreasing",
    category: "Kitchen Deep Cleaning",
    imageUrl: "/images/services/kitchen-cleaning.jpg",
    altText: "Kitchen counter, chimney and cabinet degreasing service",
    description: "Reference illustration of kitchen countertop, chimney, and cabinet cleaning.",
    isReference: true,
  },
  {
    _id: "ref-5",
    title: "Floor Scrubbing & Machine Buffing",
    category: "Floor Scrubbing",
    imageUrl: "/images/services/floor-cleaning.jpg",
    altText: "Single-disc floor scrubbing and polishing service",
    description: "Reference illustration of rotary machine floor scrubbing.",
    isReference: true,
  },
  {
    _id: "ref-6",
    title: "Move-In / Move-Out Property Cleaning",
    category: "Move-In / Move-Out Cleaning",
    imageUrl: "/images/services/property-cleaning.jpg",
    altText: "Empty apartment move-in and move-out deep cleaning",
    description: "Reference illustration of vacant apartment and villa turnover cleaning.",
    isReference: true,
  },
  {
    _id: "ref-7",
    title: "Office & Workspace Deep Cleaning",
    category: "Office Cleaning",
    imageUrl: "/images/services/office-cleaning.jpg",
    altText: "Commercial office workstations and conference room cleaning",
    description: "Reference illustration of corporate office sanitization and upkeep.",
    isReference: true,
  },
  {
    _id: "ref-8",
    title: "Window & Glass Partition Cleaning",
    category: "Glass Cleaning",
    imageUrl: "/images/services/glass-cleaning.jpg",
    altText: "Streak-free window glass and partition cleaning",
    description: "Reference illustration of interior and balcony glass cleaning.",
    isReference: true,
  },
];

const Gallery = () => {
  const { settings } = useSite();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    galleryApi
      .getAll()
      .then((res) => {
        if (res.data?.data && res.data.data.length > 0) {
          setItems(res.data.data);
        } else {
          setItems(fallbackShowcase);
        }
      })
      .catch(() => setItems(fallbackShowcase))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["all", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];
  const filtered =
    activeCategory === "all" ? items : items.filter((i) => i.category === activeCategory);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Gallery", url: "/gallery" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <SEOHead
        title="Our Work & Cleaning Gallery"
        description={`Browse cleaning service photographs and project gallery from ${settings.businessName} in Gurugram, Haryana.`}
        canonicalPath="/gallery"
        schema={buildBreadcrumbSchema(breadcrumbs)}
      />

      <section className="relative bg-slate-900 py-16 sm:py-20 text-white text-center px-4">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">
            <FaImages /> Service Gallery
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3 tracking-tight">
            Our Cleaning Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Explore our residential, office, sofa, kitchen, bathroom, glass, and floor cleaning standards across Gurugram.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat === "all" ? "All Categories" : cat}
            </button>
          ))}
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item._id}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-xs hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={resolveMediaUrl(item.imageUrl)}
                    alt={item.altText || item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "/images/services/deep-cleaning.jpg";
                    }}
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">{item.title}</h3>
                  {item.description && (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Ready to Book a Cleaning?</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Call {settings.phone} or message us on WhatsApp for a free estimate in Gurugram.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildTelHref(settings.phone)}
              className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl"
            >
              <FaPhoneAlt size={11} /> Call {settings.phone}
            </a>
            <a
              href={buildWhatsAppUrl(
                settings.whatsappNumber,
                `Hello ${settings.businessName}, I am interested in your cleaning services. Please share the details.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#16A34A] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl"
            >
              <FaWhatsapp size={15} /> WhatsApp
            </a>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl"
            >
              <FaCalendarAlt size={12} /> Book Online
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-100 max-h-[70vh] overflow-hidden">
              <img
                src={resolveMediaUrl(selectedItem.imageUrl)}
                alt={selectedItem.altText || selectedItem.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900"
                aria-label="Close preview"
              >
                <FaTimes />
              </button>
            </div>
            <div className="p-5">
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                {selectedItem.category}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1">{selectedItem.title}</h3>
              {selectedItem.description && (
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                  {selectedItem.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
