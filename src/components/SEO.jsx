// src/components/SEO.jsx
//
// Route-specific SEO metadata for the Ligpit React app.
// Keeps titles, descriptions, canonical URLs, social metadata,
// and homepage LocalBusiness structured data synchronized with routing.

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { coreServices } from "../data/services";
import { langOf, plain, t } from "../i18n";

const SITE_URL = "https://ligpit.com";

const pageMeta = {
  "/": {
    title: "Cleaning Service Berlin | Home & Office Cleaning | Ligpit",
    description:
      "English-speaking home and office cleaning in Berlin, with light organizing, clear priorities and a clear price before you book.",
  },

  "/services": {
    title: "Cleaning Services Berlin | Home, Office & Organizing | Ligpit",
    description:
      "Standard, deep, move-out and office cleaning and light organizing in Berlin, with optional extras and clear prices.",
  },

  "/pricing": {
    title: "Cleaning Prices Berlin | From €30/hour | Ligpit",
    description:
      "English-speaking home and office cleaning in Berlin from €30/hour, minimum 3 hours. Deep and move-out cleaning €35/hour. We confirm the price before you book.",
  },

  "/how-it-works": {
    title: "How Ligpit Cleaning Works | Berlin Cleaning Service",
    description:
      "See how a Ligpit cleaning request works in Berlin, from your request and estimate to your confirmed date and visit.",
  },

  "/about": {
    title: "About Ligpit | Personal Cleaning Service Berlin",
    description:
      "Meet Lily, founder of Ligpit, and learn the practical, respectful approach behind personal home and office cleaning in Berlin.",
  },

  "/feedback": {
    title: "Client Feedback | Cleaning Service Berlin | Ligpit",
    description:
      "Read what clients in Berlin say about cleaning with Ligpit. Real clients, shared with their permission.",
  },

  "/faq": {
    title: "Cleaning Service Berlin FAQ | Ligpit",
    description:
      "Answers about Ligpit cleaning in Berlin, including services, prices, invoices, supplies, privacy and office cleaning.",
  },

  "/contact": {
    title: "Request Cleaning in Berlin | Ligpit Availability",
    description:
      "Request a date for home or office cleaning in Berlin. We usually reply within 24 hours.",
  },

  "/legal/impressum": {
    title: "Impressum | Ligpit Berlin",
    description:
      "Legal notice and business information for Ligpit, a home and office cleaning and light organizing service in Berlin.",
  },

  "/legal/privacy": {
    title: "Privacy Policy | Ligpit Berlin",
    description:
      "Read how Ligpit handles request, contact and website data for its home and office cleaning and light organizing service in Berlin.",
  },
};

const serviceMeta = {
  "standard-clean": {
    title: "Standard Cleaning Berlin | Homes & Offices | Ligpit",
    description:
      "Standard cleaning in Berlin for spaces that are already well kept. One-time or recurring.",
  },

  "first-reset-clean": {
    title: "Deep Cleaning Berlin | Homes & Offices | Ligpit",
    description:
      "Deep cleaning in Berlin for spaces that need catching up.",
  },

  "office-clean": {
    title: "Office Cleaning Berlin | Small Offices & Workspaces | Ligpit",
    description:
      "Office cleaning in Berlin for small offices, studios and workspaces. Your quote depends on size, access and timing.",
  },

  "light-organizing": {
    title: "Light Organizing Berlin | Homes & Offices | Ligpit",
    description:
      "Light organizing in Berlin for sorting, grouping, folding and practical everyday systems. Book alone or combine with cleaning.",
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
    title: "Page not found | Ligpit",
    description: "The link may be old or have a typing error. These pages may help.",
    missing: true,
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

// Tells Google which page is the English and which the German version
function setAlternates(urls) {
  document.head.querySelectorAll("link[rel=alternate][hreflang]").forEach((e) => e.remove());
  for (const [l, url] of [["en", urls.en], ["de", urls.de], ["x-default", urls.en]]) {
    const e = document.createElement("link");
    Object.assign(e, { rel: "alternate", hreflang: l, href: url });
    document.head.appendChild(e);
  }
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
      "English-speaking home and office cleaning in Berlin with light organizing and deep cleaning.",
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
          name: service.shortName,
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
    const lang = langOf(pathname);
    const normalizedPath = normalizePath(plain(pathname));
    const english = getMetaForPath(normalizedPath);
    const meta = { title: t(english.title), description: t(english.description) };
    const urls = { en: SITE_URL + normalizedPath, de: `${SITE_URL}/de${normalizedPath}` };

    const canonicalUrl = urls[lang];

    document.documentElement.lang = lang;
    document.title = meta.title;

    setMetaByName("description", meta.description);
    setMetaByName("robots", english.missing ? "noindex" : "index, follow");

    setCanonical(canonicalUrl);
    setAlternates(urls);

    setMetaByProperty("og:type", "website");
    setMetaByProperty("og:site_name", "Ligpit");
    setMetaByProperty("og:title", meta.title);
    setMetaByProperty("og:description", meta.description);
    setMetaByProperty("og:url", canonicalUrl);
    setMetaByProperty("og:locale", lang === "de" ? "de_DE" : "en_US");

    setMetaByProperty("og:image", `${SITE_URL}/share-2027.jpg`);

    setMetaByName("twitter:card", "summary_large_image");
    setMetaByName("twitter:image", `${SITE_URL}/share-2027.jpg`);
    setMetaByName("twitter:title", meta.title);
    setMetaByName("twitter:description", meta.description);

    setHomepageStructuredData(normalizedPath === "/");
  }, [pathname]);

  return null;
}
