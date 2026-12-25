// src/i18n/index.js
// English pages: ligpit.com/about     German pages: ligpit.com/de/about
// The English text is written in the pages. The German text for each sentence is in src/i18n/de.js.
import de from "./de";

export const HOME = { en: "/", de: "/de/" };

let lang = "en";
export const setLang = (l) => { lang = l; };
export const getLang = () => lang;
export const langOf = (pathname) => (/^\/de(\/|$)/.test(pathname) ? "de" : "en");
export const plain = (pathname) => pathname.replace(/^\/de(?=\/|$)/, "") || "/";

// Prices are written as "€#" in de.js, so a new price does not need a new translation.
const PRICE = /€(\d+(?:\.\d+)?)/g;
const norm = (s) => s.replace(PRICE, "€#");

// Combined answers in the form summary, such as "Apartment · 2nd floor · Elevator: Yes"
function parts(core) {
  const label = core.match(/^(Elevator|Flexible): ([\s\S]+)$/);
  if (label) return `${de[label[1]]}: ${de[label[2]] ?? label[2]}`;
  if (core.includes(" · ")) return core.split(" · ").map((x) => de[x] ?? parts(x) ?? x).join(" · ");
  const out = core.split(", ").map((x) => de[x]);
  if (out.length > 1 && out.every(Boolean)) return out.join(", ");
}

export function t(text) {
  if (lang !== "de" || typeof text !== "string") return text;
  const [, before, core, after] = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!core) return text;
  let found = de[norm(core)];
  if (found === undefined) found = parts(core);
  if (found === undefined) {
    if (typeof window !== "undefined" && window.__missing && /[A-Za-z]{2}/.test(core)) window.__missing.add(core);
    return text;
  }
  const prices = [...core.matchAll(PRICE)].map((m) => m[1].replace(".", ","));
  return before + found.replace(/#/g, () => prices.shift()) + after;
}
