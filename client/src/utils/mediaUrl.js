/**
 * Resolves a stored image path (e.g. "/uploads/photo.jpg" or "/images/...")
 * so uploaded backend images render across all environments and devices.
 */
export const resolveMediaUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
    return url;
  }
  if (url.startsWith("/uploads/") || url.startsWith("/api/upload/")) {
    const apiBase = import.meta.env.VITE_API_URL || "/api";
    if (apiBase.startsWith("http")) {
      const origin = apiBase.replace(/\/api\/?$/, "");
      return `${origin}${url}`;
    }
    return url;
  }
  return url;
};

/**
 * Formats a phone/WhatsApp number to digits only (adding 91 if 10-digit Indian number)
 * and builds a properly encoded WhatsApp chat URL.
 */
export const buildWhatsAppUrl = (rawNumber, message = "") => {
  const digits = String(rawNumber || "917337434538").replace(/\D/g, "");
  let normalized = digits;
  if (normalized.startsWith("0") && normalized.length === 11) {
    normalized = `91${normalized.slice(1)}`;
  } else if (normalized.length === 10) {
    normalized = `91${normalized}`;
  }
  if (!normalized) normalized = "917337434538";
  return message
    ? `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${normalized}`;
};

export const buildTelHref = (rawPhone) => {
  const cleaned = String(rawPhone || "07337434538").replace(/[^\d+]/g, "");
  return `tel:${cleaned || "07337434538"}`;
};
