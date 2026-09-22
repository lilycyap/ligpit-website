// src/components/SEO.jsx
//
// Route-specific SEO metadata for the Ligpit React app.
// Keeps titles, descriptions, canonical URLs, social metadata,
// and homepage LocalBusiness structured data synchronized with routing.

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { coreServices } from "../data/services";

const SITE_URL = "https://ligpit.com";

const pageMeta = {
  "/": {
    title: "Cleaning Service Berlin | Home & Office Cleaning | Ligpit",
    description:
      "English-speaking home and office cleaning in Berlin, with light organizing, clear priorities and personal estimates before booking.",
  },

  "/services": {
    title: "Cleaning Services Berlin | Home, Office & Organizing | Ligpit",
    description:
      "Explore Ligpit home cleaning, First Reset, office cleaning and light organizing in Berlin, with optional add-ons and personal estimates.",
  },

  "/pricing": {
    title: "Cleaning Estimates Berlin | Pricing Factors | Ligpit",
    description:
      "See how Ligpit prepares cleaning estimates in Berlin based on space, condition, scope, access, timing, frequency, supplies and travel.",
  },

  "/how-it-works": {
    title: "How Ligpit Cleaning Works | Berlin Cleaning Service",
    description:
      "See how a Ligpit cleaning request works in Berlin, from inquiry and estimate review to confirmed priorities, session day and follow-up.",
  },

  "/about": {
    title: "About Ligpit | Personal Cleaning Service Berlin",
    description:
      "Meet Lily, founder of Ligpit, and learn the practical, respectful approach behind personal home and office cleaning in Berlin.",
  },

  "/faq": {
    title: "Cleaning Service Berlin FAQ | Ligpit",
    description:
      "Answers about Ligpit cleaning in Berlin, including services, estimates, invoices, supplies, access, privacy, scheduling and office cleaning.",
  },

  "/contact": {
    title: "Request Cleaning in Berlin | Ligpit Availability",
    description:
      "Request Ligpit cleaning availability in Berlin. Share your space, priorities, timing and access details for a personal estimate.",
  },

  "/legal/impressum": {
    title: "Impressum | Ligpit Berlin",
    description:
      "Legal notice and business information for Ligpit, a home and office cleaning and light organizing service in Berlin.",
  },

  "/legal/privacy": {
    title: "Privacy Policy | Ligpit Berlin",
    description:
      "Read how Ligpit handles inquiry, contact and website data for its home and office cleaning and light organizing service in Berlin.",
  },
};

const serviceMeta = {
  "home-clean": {
    title: "Home Cleaning Berlin | Regular & One-Time Cleaning | Ligpit",
    description:
      "English-speaking home cleaning in Berlin for apartments and houses. Regular or one-time support, clear priorities and a personal estimate before booking.",
  },

  "first-reset-clean": {
    title: "First Reset Cleaning Berlin | Catch-Up Home Cleaning | Ligpit",
    description:
      "First Reset cleaning in Berlin for first visits, catch-up cleaning and homes needing extra attention before regular maintenance.",
  },

  "office-clean": {
    title: "Office Cleaning Berlin | Small Offices & Workspaces | Ligpit",
    description:
      "Office cleaning in Berlin for small offices, studios and workspaces. Scope, access, frequency and timing are reviewed before a custom quote.",
  },

  "light-organizing": {
    title: "Home Organizing Berlin | Light Organizing Support | Ligpit",
    description:
      "Light home organizing in Berlin for sorting, grouping, folding and practical everyday systems. Book alone or combine with cleaning.",
  },
};

function normalizePath(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.replace(/\/+$/, "");
}

function getMetaForPath(pathname) {
  if (pageMeta[pathname]) {
    return pageMeta[pathname];
  }

  if (pathname.startsWith("/services/")) {
    const serviceId = pathname.split("/")[2];

    if (serviceMeta[serviceId]) {
      return serviceMeta[serviceId];
    }

    const service = coreServices.find((item) => item.id === serviceId);

    if (service) {
      return {
        title: `${service.shortName} in Berlin | Ligpit`,
        description: service.summary,
      };
    }
  }

  return {
    title: "Ligpit | Home & Office Cleaning in Berlin",
    description:
      "Personal home and office cleaning in Berlin with light organizing, clear priorities and personal estimates before booking.",
  };
}

function setMetaByName(name, content) {
  let element = document.head.querySelector(`meta[name="${name}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("name", name);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setMetaByProperty(property, content) {
  let element = document.head.querySelector(
    `meta[property="${property}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("property", property);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", url);
}

function setHomepageStructuredData(enabled) {
  const scriptId = "ligpit-local-business-schema";
  const existing = document.getElementById(scriptId);

  if (!enabled) {
    existing?.remove();
    return;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Ligpit",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    description:
      "English-speaking home and office cleaning in Berlin with light organizing and First Reset support.",
    telephone: "+4915158845018",
    email: "hello@ligpit.com",
    founder: {
      "@type": "Person",
      name: "Lily Yap",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kottbusser Damm 29-30, c/o Maier, Hinterhaus 1. OG",
      postalCode: "10967",
      addressLocality: "Berlin",
      addressCountry: "DE",
    },
    areaServed: {
      "@type": "City",
      name: "Berlin",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ligpit services",
      itemListElement: coreServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
          areaServed: {
            "@type": "City",
            name: "Berlin",
          },
        },
      })),
    },
  };

  const script = existing || document.createElement("script");
  script.id = scriptId;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);

  if (!existing) {
    document.head.appendChild(script);
  }
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = normalizePath(pathname);
    const meta = getMetaForPath(normalizedPath);

    const canonicalUrl =
      normalizedPath === "/"
        ? `${SITE_URL}/`
        : `${SITE_URL}${normalizedPath}`;

    document.title = meta.title;

    setMetaByName("description", meta.description);
    setMetaByName("robots", "index, follow");

    setCanonical(canonicalUrl);

    setMetaByProperty("og:type", "website");
    setMetaByProperty("og:site_name", "Ligpit");
    setMetaByProperty("og:title", meta.title);
    setMetaByProperty("og:description", meta.description);
    setMetaByProperty("og:url", canonicalUrl);
    setMetaByProperty("og:locale", "en_US");

    setMetaByName("twitter:card", "summary");
    setMetaByName("twitter:title", meta.title);
    setMetaByName("twitter:description", meta.description);

    setHomepageStructuredData(normalizedPath === "/");
  }, [pathname]);

  return null;
}
