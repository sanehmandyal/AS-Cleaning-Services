import React from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { useSite } from "../context/SiteContext";
import { buildWhatsAppUrl, buildTelHref } from "../utils/mediaUrl";

const FloatingContact = () => {
  const { settings } = useSite();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I am interested in your cleaning services. Please share the details.`
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Call Floating Dial Button (Positioned over WhatsApp) */}
      <a
        href={buildTelHref(settings.phone)}
        className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 text-white w-12 h-12 rounded-full shadow-2xl border border-sky-400/40 transition-all hover:scale-110 active:scale-95 group shrink-0"
        title={`Call Helpline: ${settings.phone}`}
        aria-label={`Call Helpline: ${settings.phone}`}
      >
        <FaPhoneAlt size={16} className="text-white shrink-0 group-hover:rotate-12 transition-transform" />
      </a>

      {/* WhatsApp Floating Chat Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white h-12 px-5 rounded-full shadow-2xl border border-emerald-400/40 transition-all hover:scale-105 active:scale-95 group shrink-0"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={20} className="shrink-0" />
        <span className="text-xs sm:text-sm font-bold whitespace-nowrap">WhatsApp Us</span>
      </a>
    </div>
  );
};

export default FloatingContact;
