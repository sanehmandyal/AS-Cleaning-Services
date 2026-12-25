import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useSite } from "../context/SiteContext";
import { serviceApi } from "../services/serviceApi";
import { locationsList } from "../data/locationsData";
import { buildWhatsAppUrl, buildTelHref } from "../utils/mediaUrl";
import Logo from "./Logo";

const defaultFooterServices = [
  { slug: "deep-cleaning", title: "Deep Cleaning" },
  { slug: "home-cleaning", title: "Home & Villa Cleaning" },
  { slug: "bathroom-cleaning", title: "Bathroom Cleaning" },
  { slug: "kitchen-cleaning", title: "Kitchen Degreasing" },
  { slug: "sofa-cleaning", title: "Sofa & Upholstery" },
  { slug: "office-cleaning", title: "Office Cleaning" },
];

const Footer = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const { settings } = useSite();
  const [footerServices, setFooterServices] = useState(defaultFooterServices);
  const year = new Date().getFullYear();

  useEffect(() => {
    serviceApi
      .getAll()
      .then((res) => {
        if (res.data?.data && res.data.data.length > 0) {
          const filtered = res.data.data.filter(
            (s) => !s.slug?.includes("water-tank") && !s.title?.toLowerCase().includes("water tank")
          );
          if (filtered.length > 0) {
            setFooterServices(
              filtered.slice(0, 6).map((s) => ({
                slug: s.slug || s._id,
                title: s.title,
              }))
            );
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-36 sm:pb-32 lg:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & About */}
          <div className="space-y-4">
            <Logo variant="light" size="normal" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-2">
              Professional, reliable and eco-friendly cleaning solutions for homes,
              offices, and commercial properties. Clean Spaces. Healthy Lives.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {[
                { icon: FaFacebookF, href: settings.socialLinks?.facebook, label: "Facebook" },
                { icon: FaInstagram, href: settings.socialLinks?.instagram, label: "Instagram" },
                { icon: FaTwitter, href: settings.socialLinks?.twitter, label: "Twitter" },
                { icon: FaLinkedinIn, href: settings.socialLinks?.linkedin, label: "LinkedIn" },
              ]
                .filter((s) => Boolean(s.href && s.href !== "#"))
                .map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:bg-primary hover:text-white text-xs font-medium transition-colors"
                  >
                    <s.icon size={11} />
                    <span>{s.label}</span>
                  </a>
                ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About Our Company
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-primary transition-colors">
                  Get a Free Quote
                </Link>
              </li>
              <li>
                {isAuthenticated && isAdmin ? (
                  <Link
                    to="/admin"
                    className="text-sky-400 hover:text-sky-300 font-semibold transition-colors inline-flex items-center gap-1.5"
                    title="Admin Management Console"
                  >
                    <span>⚡ Admin Console</span>
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    className="text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1.5"
                    title="Admin Login Portal"
                  >
                    <span>🔒 Staff / Admin Login</span>
                  </Link>
                )}
              </li>
            </ul>
          </div>

          {/* Column 3: Cleaning Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {footerServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact & Dispatch
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-primary shrink-0" />
                <a href={buildTelHref(settings.phone)} className="hover:text-white font-semibold transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-[#16A34A] shrink-0 text-base" />
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsappNumber,
                    `Hello ${settings.businessName}, I am interested in your cleaning services. Please share the details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Booking: {settings.phone}
                </a>
              </li>
              {settings.email && (
                <li className="flex items-center gap-3">
                  <FaEnvelope className="text-primary shrink-0" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-0.5 shrink-0" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="text-primary shrink-0" />
                <span>{settings.businessHours} • 7 Days a Week</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Locations Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                Service Locations & Cities We Serve
              </h5>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Doorstep professional home, office, sofa, kitchen, bathroom &amp; deep cleaning across Haryana, Gurugram &amp; Samaspur
              </p>
            </div>
            <Link
              to="/locations"
              className="text-xs font-semibold text-primary hover:text-sky-300 transition-colors inline-flex items-center gap-1 shrink-0"
            >
              <span>View All Locations</span>
              <FaArrowRight size={10} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {locationsList.map((loc) => (
              <Link
                key={loc.slug}
                to={`/locations/${loc.slug}`}
                className="bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1.5 text-xs font-medium"
              >
                <FaMapMarkerAlt size={9} className="text-sky-400" />
                <span>{loc.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Positioned completely away from bottom-right floating buttons */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {year} {settings.businessName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors border-l border-slate-700 pl-4">
              Terms &amp; Conditions
            </Link>
            {isAuthenticated && isAdmin ? (
              <Link
                to="/admin"
                className="text-primary hover:text-sky-300 font-semibold transition-colors inline-flex items-center gap-1 border-l border-slate-700 pl-4"
                title="Admin Management Console"
              >
                ⚡ Admin Console
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1 border-l border-slate-700 pl-4"
                title="Admin Login Portal"
              >
                🔒 Admin Access
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
