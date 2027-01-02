// src/prerender.jsx
// Writes each page as ready-made text, so search engines and AI tools can read it
// without running the website's code. Used only while building (see vite.config.js).
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Site } from "./App";
import { headFor } from "./components/SEO";
import { langOf, setLang } from "./i18n";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function headHtml(h) {
  const name = (n, c) => `<meta name="${n}" content="${esc(c)}" />`;
  const prop = (p, c) => `<meta property="${p}" content="${esc(c)}" />`;
  const alt = (l, url) => `<link rel="alternate" hreflang="${l}" href="${url}" />`;
  return [
    `<title>${esc(h.title)}</title>`,
    name("description", h.description),
    name("robots", h.robots),
    `<link rel="canonical" href="${h.canonical}" />`,
    alt("en", h.urls.en),
    alt("de", h.urls.de),
    alt("x-default", h.urls.en),
    prop("og:type", "website"),
    prop("og:site_name", "Ligpit"),
    prop("og:title", h.title),
    prop("og:description", h.description),
    prop("og:url", h.canonical),
    prop("og:locale", h.locale),
    prop("og:image", h.image),
    name("twitter:card", "summary_large_image"),
    name("twitter:image", h.image),
    name("twitter:title", h.title),
    name("twitter:description", h.description),
  ].join("\n    ");
}

export function render(path, template) {
  setLang(langOf(path));
  const h = headFor(path);
  const body = renderToString(<StaticRouter location={path}><Site /></StaticRouter>);
  // Netlify must read the request form only from public/forms.html, where all fields are listed
  const page = body.replace(/ (?:data-)?netlify(?:-honeypot|-recaptcha)?="[^"]*"/g, "");
  const clean = template
    .replace(/<!--[\s\S]*?-->\s*/g, "")
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta\s+(?:name="(?:description|robots|twitter:[^"]+)"|property="og:[^"]+")[\s\S]*?\/?>\s*/g, "");
  return clean
    .replace(/<html lang="[^"]*"/, () => `<html lang="${h.lang}"`)
    .replace("</head>", () => `  ${headHtml(h)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${page}</div>`);
}
