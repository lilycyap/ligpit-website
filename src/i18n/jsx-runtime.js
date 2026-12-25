// src/i18n/jsx-runtime.js
// Vite uses this file to build every page (see vite.config.js).
// On German pages it swaps each English text for its German one and keeps links inside /de/.
import * as R from "react/jsx-runtime";
import { Link, NavLink, Navigate } from "react-router-dom";
import { getLang, t } from "./index";

const TEXT_PROPS = ["placeholder", "aria-label", "title", "alt"];
const all = (c) => (Array.isArray(c) ? c.map(t) : t(c));

function german(type, props) {
  if (typeof type === "string") {
    const p = { ...props };
    // keep the English value in the form, so every request arrives in the same words
    if (type === "option" && p.value === undefined) p.value = [].concat(p.children).join("");
    if (p.children !== undefined) p.children = all(p.children);
    for (const k of TEXT_PROPS) if (p[k]) p[k] = t(p[k]);
    if (type === "a" && p.href?.startsWith("https://wa.me/")) {
      const [url, text] = p.href.split("?text=");
      if (text) p.href = `${url}?text=${encodeURIComponent(t(decodeURIComponent(text)))}`;
    }
    return p;
  }
  if ([Link, NavLink, Navigate].includes(type)) {
    const p = { ...props };
    if (typeof p.to === "string" && p.to.startsWith("/")) p.to = `/de${p.to}`;
    if (p.children !== undefined) p.children = all(p.children);
    return p;
  }
  return type === R.Fragment && props.children !== undefined ? { ...props, children: all(props.children) } : props;
}

const wrap = (make) => (type, props, key) => make(type, getLang() === "de" ? german(type, props) : props, key);
export const jsx = wrap(R.jsx);
export const jsxs = wrap(R.jsxs);
export const Fragment = R.Fragment;
