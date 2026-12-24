import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSite } from "../context/SiteContext";
import SEOHead from "../components/SEOHead";
import { buildBreadcrumbSchema } from "../utils/seoSchema";

const Terms = () => {
  const { settings } = useSite();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Terms and Conditions", url: "/terms" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <SEOHead
        title="Terms and Conditions"
        description={`Terms and Conditions for booking cleaning services with ${settings.businessName} in Gurugram, Haryana.`}
        canonicalPath="/terms"
        schema={buildBreadcrumbSchema(breadcrumbs)}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-5">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              Legal Information
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Terms and Conditions
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {settings.businessName} • {settings.address}
            </p>
          </div>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">1. Booking & Confirmation</h2>
            <p>
              Submitting a booking form online creates a service request with status{" "}
              <strong>Pending</strong>. A booking is only confirmed once our team verifies crew availability and confirms the final scope, schedule, and quote with you via phone or WhatsApp.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">2. Site Access & Utilities</h2>
            <p>
              Customers are requested to ensure safe property access, running water, and standard electrical power points for scrubbing machines and extraction vacuums during the scheduled service window.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">3. Rescheduling & Cancellations</h2>
            <p>
              Please notify us at least a few hours prior to your scheduled time if you need to reschedule or cancel your booking by calling{" "}
              <span className="font-semibold text-slate-800">{settings.phone}</span>.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-bold text-slate-900">4. Service Quality Inspection</h2>
            <p>
              We encourage customers to inspect all cleaned areas upon completion before our crew departs so any touch-up requests can be addressed on the spot.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-100">
            <Link to="/booking" className="text-xs font-bold text-primary hover:underline">
              ← Proceed to Book a Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
