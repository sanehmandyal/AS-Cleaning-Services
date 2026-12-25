const BASE_URL = "https://as-cleaning-services.vercel.app";

export const buildLocalBusinessSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "AS Full Home Deep Cleaning Service",
    image: `${BASE_URL}/images/services/deep-cleaning.jpg`,
    "@id": `${BASE_URL}/#organization`,
    url: BASE_URL,
    telephone: "+91-7337434538",
    email: "mdonlineservise786@gmail.com",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Samaspur Tigra Rd, Block F, Sector 57, Samaspur",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122003",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.4275,
      longitude: 77.0719,
    },
    areaServed: [
      { "@type": "City", name: "Gurugram" },
      { "@type": "Place", name: "Samaspur" },
      { "@type": "State", name: "Haryana" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [
      "https://wa.me/917337434538",
      "https://www.facebook.com/profile.php?id=61573370481076",
      "https://www.instagram.com/itz_sarkar_58/",
      "https://as-full-home.grexa.site/",
    ],
  };
};

export const buildServiceSchema = (service) => {
  if (!service) return null;
  const canonicalUrl = `${BASE_URL}/services/${service.slug || service.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in Gurugram, Haryana`,
    serviceType: service.title,
    description: service.description || service.shortDescription,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: "AS Full Home Deep Cleaning Service",
      telephone: "+91-7337434538",
      url: BASE_URL,
    },
    areaServed: [
      { "@type": "City", name: "Gurugram" },
      { "@type": "Place", name: "Samaspur" },
      { "@type": "State", name: "Haryana" },
    ],
    url: canonicalUrl,
    image: service.image?.startsWith("http")
      ? service.image
      : `${BASE_URL}${service.image}`,
  };
};

export const buildBreadcrumbSchema = (crumbs = []) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: crumb.url.startsWith("http") ? crumb.url : `${BASE_URL}${crumb.url}`,
    })),
  };
};

export const buildFaqSchema = (faqs = []) => {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
};

export const buildCityLocalBusinessSchema = (city) => {
  if (!city) return null;
  const canonicalUrl = `${BASE_URL}/locations/${city.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: `AS Full Home Deep Cleaning Service - ${city.name}`,
    image: `${BASE_URL}${city.heroImage || "/images/services/deep-cleaning.jpg"}`,
    "@id": `${canonicalUrl}/#organization`,
    url: canonicalUrl,
    telephone: "+91-7337434538",
    email: "mdonlineservise786@gmail.com",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: city.name,
      addressRegion: city.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: city.name,
    },
    description: city.metaDescription,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };
};

