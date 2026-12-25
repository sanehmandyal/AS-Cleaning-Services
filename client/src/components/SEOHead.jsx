import { useEffect } from "react";
import { useSite } from "../context/SiteContext";

const BASE_URL = "https://as-cleaning-services.vercel.app";
const DEFAULT_TITLE = "AS Full Deep Home Cleaning Service | Gurugram, Haryana";
const DEFAULT_DESC =
  "AS Full Deep Home Cleaning Service provides professional home and office deep cleaning services in Gurugram, Haryana (Sector 57, Samaspur). Sofa, bathroom, kitchen, office, glass, floor scrubbing & move-in/move-out cleaning. Open 24 hours: 073374 34538.";
const DEFAULT_IMAGE = `${BASE_URL}/images/services/deep-cleaning.jpg`;

/**
 * Helper to get or create a <meta> or <link> tag
 */
const setMetaTag = (attrName, attrValue, content) => {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const setCanonicalLink = (url) => {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", url);
};

const setJsonLdSchema = (schemaData) => {
  let script = document.head.querySelector('script[id="seo-schema"]');
  if (!schemaData) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement("script");
    script.setAttribute("id", "seo-schema");
    script.setAttribute("type", "application/ld+json");
    document.head.appendChild(script);
  }
  try {
    script.textContent = JSON.stringify(schemaData);
  } catch (err) {
    console.error("Schema serialization error:", err);
  }
};

const SEOHead = ({
  title,
  description,
  canonicalPath = "",
  keywords,
  ogImage = DEFAULT_IMAGE,
  ogType = "website",
  schema = null,
}) => {
  const { settings } = useSite();
  const resolvedDesc = description || settings.seo?.defaultDescription || DEFAULT_DESC;
  const resolvedKeywords =
    keywords ||
    settings.seo?.defaultKeywords ||
    "Home Deep Cleaning Services in Gurugram, Full Home Deep Cleaning Gurugram";
  const resolvedBizName = settings.businessName || "AS Full Deep Home Cleaning Service";

  useEffect(() => {
    // 1. Document Title
    const fullTitle = title
      ? `${title} | ${resolvedBizName}`
      : settings.seo?.defaultTitle || DEFAULT_TITLE;
    document.title = fullTitle;

    // 2. Primary Meta Tags
    setMetaTag("name", "description", resolvedDesc);
    setMetaTag("name", "keywords", resolvedKeywords);

    // 3. Canonical URL
    const canonicalUrl = `${BASE_URL}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`;
    setCanonicalLink(canonicalUrl);

    // 4. Open Graph Tags
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", resolvedDesc);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:type", ogType);
    setMetaTag("property", "og:image", ogImage.startsWith("http") ? ogImage : `${BASE_URL}${ogImage}`);
    setMetaTag("property", "og:site_name", resolvedBizName);

    // 5. Twitter Card Tags
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", resolvedDesc);
    setMetaTag("name", "twitter:image", ogImage.startsWith("http") ? ogImage : `${BASE_URL}${ogImage}`);

    // 6. Schema.org JSON-LD
    if (schema) {
      setJsonLdSchema(schema);
    }

    return () => {
      // Optional cleanup on component unmount
    };
  }, [title, resolvedDesc, canonicalPath, resolvedKeywords, ogImage, ogType, schema, resolvedBizName, settings]);

  return null;
};

export default SEOHead;
