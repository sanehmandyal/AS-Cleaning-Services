import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSite } from "../context/SiteContext";
import SEOHead from "../components/SEOHead";
import { buildBreadcrumbSchema } from "../utils/seoSchema";

const PrivacyPolicy = () => {
  const { settings } = useSite();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy-policy" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <SEOHead
        title="Privacy Policy"
        description={`Privacy Policy for ${settings.businessName}. Learn how we handle your booking, contact, and inquiry information responsibly.`}
        canonicalPath="/privacy-policy"
        schema={buildBreadcrumbSchema(breadcrumbs)}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-5">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              Legal Information
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {settings.businessName} • {settings.address}
            </p>
          </div>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              When you submit a cleaning booking request or contact inquiry on our website, we collect your name, phone number, email address, property address, preferred date and time, and service notes solely to coordinate your requested cleaning service.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">2. How We Use Your Information</h2>
            <p>
              We use your contact details to confirm service availability, dispatch our cleaning crew to your location, share status updates via phone or WhatsApp, and respond to support questions. We never sell or rent your personal contact information to third parties.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">3. Data Storage & Security</h2>
            <p>
              Booking and inquiry records are stored securely in our database with restricted administrator access. You may request correction or deletion of your booking or contact records at any time by calling{" "}
              <span className="font-semibold text-slate-800">{settings.phone}</span>.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">4. Contact Us</h2>
            <p>
              For any privacy questions, contact{" "}
              <span className="font-semibold text-slate-800">{settings.businessName}</span> at{" "}
              <span className="font-semibold text-slate-800">{settings.address}</span> or call{" "}
              <span className="font-semibold text-slate-800">{settings.phone}</span>.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-100">
            <Link to="/contact" className="text-xs font-bold text-primary hover:underline">
              ← Back to Contact Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
