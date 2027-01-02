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
    title: "Home Cleaning Berlin | Standard Cleaning | Ligpit",
    description:
      "English-speaking home cleaning in Berlin for spaces that are already well kept. €30 per hour, 3 hours minimum. See what is cleaned in each room.",
  },

  "first-reset-clean": {
    title: "Deep Cleaning Berlin | Apartments & Offices | Ligpit",
    description:
      "English-speaking deep cleaning in Berlin for apartments and offices that need catching up. €35 per hour. See what is cleaned in each room.",
  },

  "move-out-clean": {
    title: "Move-Out Cleaning Berlin | Before the Key Handover | Ligpit",
    description:
      "English-speaking move-out and end-of-tenancy cleaning in Berlin for empty apartments before the handover. €35 per hour. Trash removal is not included.",
  },

  "office-clean": {
    title: "Office Cleaning Berlin | Small Offices & Workspaces | Ligpit",
    description:
      "Office cleaning in Berlin for small offices, studios and workspaces. Your quote depends on size, access and timing.",
  },

  "light-organizing": {
    title: "Home Organizer Berlin | Light Organizing | Ligpit",
    description:
      "English-speaking home organizer in Berlin. Light organizing for wardrobes, drawers, shelves and desks. €35 per hour, alone or together with cleaning.",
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

// Title, description and addresses of a page. Used in the browser (below)
// and when the ready-made pages are written (src/prerender.jsx).
export function headFor(pathname) {
  const lang = langOf(pathname);
  const path = normalizePath(plain(pathname));
  const english = getMetaForPath(path);
  const urls = { en: SITE_URL + path, de: `${SITE_URL}/de${path}` };

  return {
    lang,
    path,
    urls,
    canonical: urls[lang],
    title: t(english.title),
    description: t(english.description),
    robots: english.missing ? "noindex" : "index, follow",
    locale: lang === "de" ? "de_DE" : "en_US",
    image: `${SITE_URL}/share-2027.jpg`,
  };
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const head = headFor(pathname);

    document.documentElement.lang = head.lang;
    document.title = head.title;

    setMetaByName("description", head.description);
    setMetaByName("robots", head.robots);

    setCanonical(head.canonical);
    setAlternates(head.urls);

    setMetaByProperty("og:type", "website");
    setMetaByProperty("og:site_name", "Ligpit");
    setMetaByProperty("og:title", head.title);
    setMetaByProperty("og:description", head.description);
    setMetaByProperty("og:url", head.canonical);
    setMetaByProperty("og:locale", head.locale);
    setMetaByProperty("og:image", head.image);

    setMetaByName("twitter:card", "summary_large_image");
    setMetaByName("twitter:image", head.image);
    setMetaByName("twitter:title", head.title);
    setMetaByName("twitter:description", head.description);

    setHomepageStructuredData(head.path === "/");
  }, [pathname]);

  return null;
}
