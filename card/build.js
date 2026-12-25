// card/build.js - makes the digital business card from card/config.js.
// update-card.bat runs this file. It writes public/card and public/de/card. You don't need to change it.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { contact as c, path, text } from "./config.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const icon = {
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.7 13.5c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-1.7-.8-2.8-2-3.6-3.4-.1-.3-.1-.4.1-.6l.5-.6c.1-.2.2-.4.1-.6-.1-.2-.5-1.3-.7-1.8-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2 0 1.3 1 2.6 1.1 2.8.1.2 1.9 3 4.6 4.1 2.7 1.1 2.7.7 3.2.7.5 0 1.5-.6 1.7-1.1.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z"/><path d="M3.2 20.8l1.3-4.4a8.9 8.9 0 1 1 3.3 3.2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  prices: line('<path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2ZM9 8.5h6M9 12.5h6"/>'),
  request: line('<path d="M4 6.5h16v13.5H4ZM4 10.5h16M8 3.5v4M16 3.5v4"/>'),
  save: line('<circle cx="10" cy="8" r="3.8"/><path d="M3 20c.6-3.8 3.3-5.8 7-5.8 1.4 0 2.6.3 3.7.8M18 14.5v6M15 17.5h6"/>'),
  mail: line('<path d="M3.5 6h17v12.5h-17ZM3.8 6.4l8.2 6.4 8.2-6.4"/>'),
  instagram: line('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="12" cy="12" r="3.8"/><path d="M17 7h.01" stroke-width="2.4"/>'),
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.16 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34V22c4.78-.78 8.44-4.94 8.44-9.94Z"/></svg>',
  reviews: line('<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8Z"/>'),
};
function line(d) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

const css = `
@font-face{font-family:Cormorant;font-weight:500;font-display:swap;src:url(/fonts/cormorant-500.woff2) format("woff2")}
@font-face{font-family:Montserrat;font-weight:100 900;font-display:swap;src:url(/fonts/montserrat.woff2) format("woff2")}
:root{--wall:#646F59;--beige:#F2EFEA;--ink:#2B2B2B;--soft:#5b5953;--line:#d6d1c7;--gold:#B8965A;--teal:#47756A;--tealD:#386057}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;background:var(--beige);color:var(--ink);font:400 15px/1.5 Montserrat,system-ui,sans-serif}
a{color:inherit}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.top{background:var(--wall);color:#fff;padding:14px 20px 20px}
.in{width:100%;max-width:420px;margin:0 auto}
.bar{display:flex;align-items:center;justify-content:space-between}
.logo{display:block;padding:4px 0}.logo img{display:block;height:44px;width:auto}
.lang{display:flex;border:1px solid rgba(255,255,255,.6);border-radius:99px;padding:2px;font-size:13px;font-weight:600}
.lang>*{display:grid;place-items:center;min-width:44px;height:44px;border-radius:99px;text-decoration:none}
.lang [aria-current]{background:var(--beige);color:var(--ink)}
h1{margin:14px 0 0;font:500 clamp(36px,10.6vw,46px)/.98 Cormorant,Georgia,serif;letter-spacing:-.01em}
h1 span{display:block}
.what{margin:10px 0 0;font-weight:600;text-wrap:balance}
main{flex:1;padding:16px 20px 8px;border-top:4px solid var(--gold)}
.intro{margin:0 0 14px;text-wrap:balance;font:500 20px/1.24 Cormorant,Georgia,serif}.intro span{display:block;text-wrap:balance}
.btn{display:flex;align-items:center;gap:14px;min-height:54px;padding:9px 20px;margin-top:10px;border:1.5px solid var(--ink);border-radius:99px;font-weight:600;font-size:16px;line-height:1.25;text-decoration:none}
svg{flex:none;width:24px;height:24px}
.main{margin-top:0;background:var(--teal);border-color:var(--teal);color:#fff}.main:hover{background:var(--tealD);border-color:var(--tealD)}
.btn:not(.main):hover{background:#fff}
.note{margin:12px 0 0;font-size:14px;color:var(--soft)}
.two{display:grid;grid-template-columns:1fr 1fr;margin-top:16px;border-block:1px solid var(--line)}
.two a{display:flex;align-items:center;justify-content:center;gap:9px;min-height:54px;padding:6px 4px;font-weight:600;font-size:14px;line-height:1.25;text-decoration:none}
.two a+a{border-left:1px solid var(--line)}.two a:hover{text-decoration:underline;text-underline-offset:4px}.two svg{width:21px;height:21px}
.social{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 26px;list-style:none;margin:8px 0 0;padding:0}
.social a{display:flex;align-items:center;gap:9px;min-height:48px;font-size:14px;font-weight:500;text-decoration:none}.social a:hover{text-decoration:underline;text-underline-offset:4px}.social svg{width:22px;height:22px;color:var(--wall)}
footer{padding:8px 20px 20px;font-size:13px;color:var(--soft)}
footer .in{display:flex;flex-wrap:wrap;justify-content:center;gap:0 22px;text-align:center}
footer p{flex-basis:100%;margin:0}
footer a{display:inline-flex;align-items:center;min-height:44px;text-underline-offset:4px}.plain{text-decoration:none;color:var(--ink)}.plain:hover{text-decoration:underline}footer i{flex-basis:100%}
@media(max-width:374px){.btn{font-size:15px;padding-inline:16px;gap:12px}}
@media(max-width:359px){.two a{font-size:13px;gap:6px}}
@media(min-width:900px){
body{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto 1fr}
.top{grid-row:1/5;padding:40px 6vw;display:flex;border-right:4px solid var(--gold)}
.top .in{max-width:520px;margin:0 0 0 auto;display:flex;flex-direction:column}
.logo img{height:58px}h1{margin-top:auto;font-size:clamp(56px,5.6vw,84px)}.what{font-size:18px;margin:18px 0 auto}
main{grid-row:2;grid-column:2;border-top:0;padding:40px 6vw 8px}
main .in,footer .in{max-width:460px;margin-left:0;margin-right:auto}
.intro{font-size:25px;margin-bottom:26px}
footer{grid-row:3;grid-column:2;padding:8px 6vw 40px}}
`.replace(/\n/g, "");

function page(l) {
  const t = text[l];
  const d = l === "de" ? "/de" : "";
  const url = (x) => `${c.website}${x === "de" ? "/de" : ""}/${path}`;
  const out = (href, name, label) => `<li><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icon[name]}${label}</a></li>`;
  const lines = (a) => a.map((x) => `<span>${esc(x)}</span>`).join(" ");
  const lang = [["en", "EN", "English"], ["de", "DE", "Deutsch"]]
    .map(([x, s, n]) => (x === l ? `<span aria-current="true">${s}</span>` : `<a href="${x === "de" ? "/de" : ""}/${path}" lang="${x}" hreflang="${x}" aria-label="${n}">${s}</a>`))
    .join("");
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#646F59">
<link rel="canonical" href="${url(l)}">
<link rel="alternate" hreflang="en" href="${url("en")}">
<link rel="alternate" hreflang="de" href="${url("de")}">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="preload" href="/fonts/cormorant-500.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${url(l)}">
<meta property="og:image" content="${c.website}/share-2027.jpg">
<style>${css}</style>
</head>
<body>
<header class="top"><div class="in">
<div class="bar"><a class="logo" href="${d}/"><img src="/logo-reverse.png" width="893" height="337" alt="${esc(c.business)}"></a><nav class="lang" aria-label="${t.language}">${lang}</nav></div>
<h1>${lines(t.motto)}</h1>
<p class="what">${esc(t.what)}</p>
</div></header>
<main><div class="in">
<p class="intro">${lines(t.intro)}</p>
<a class="btn main" href="https://wa.me/${c.phone.replace("+", "")}?text=${encodeURIComponent(t.message)}">${icon.whatsapp}${esc(t.whatsapp)}</a>
<a class="btn" href="${d}/pricing">${icon.prices}${esc(t.prices)}</a>
<a class="btn" href="${d}/contact">${icon.request}${esc(t.request)}</a>
${t.note ? `<p class="note">${esc(t.note)}</p>\n` : ""}<div class="two"><a href="/${path}/ligpit.vcf">${icon.save}${esc(t.save)}</a><a href="mailto:${c.email}?subject=${encodeURIComponent(t.subject)}">${icon.mail}${esc(t.mail)}</a></div>
<ul class="social" aria-label="${t.follow}">${out(c.instagram, "instagram", "Instagram")}${out(c.facebook, "facebook", "Facebook")}${c.googleReviews ? out(c.googleReviews, "reviews", esc(t.reviews)) : ""}</ul>
</div></main>
<footer><div class="in"><p>${esc(t.founder)}</p><a class="plain" href="tel:${c.phone}">${c.phoneShown}</a><a class="plain" href="mailto:${c.email}">${c.email}</a><i></i><a href="${d}/">${c.website.replace("https://", "")}</a><a href="${d}/legal/impressum">Impressum</a><a href="${d}/legal/privacy">${esc(t.privacy)}</a></div></footer>
</body>
</html>
`;
}

// Contact file for iPhone and Android (vCard 3.0)
export const vcf = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  `N:${c.lastName};${c.firstName};;;`,
  `FN:${c.firstName} ${c.lastName}`,
  `ORG:${c.business}`,
  `TITLE:${c.role}`,
  `TEL;TYPE=CELL,VOICE,PREF:${c.phone}`,
  `EMAIL;TYPE=INTERNET,WORK,PREF:${c.email}`,
  `ADR;TYPE=WORK:;;;${c.city};;;${c.country}`,
  `URL:${c.website}`,
  `item1.URL:${c.instagram}`,
  "item1.X-ABLabel:Instagram",
  `item2.URL:${c.facebook}`,
  "item2.X-ABLabel:Facebook",
  "END:VCARD",
  "",
].join("\r\n");

export function buildCard(dist = fileURLToPath(new URL("../public", import.meta.url))) {
  for (const [dir, l] of [[path, "en"], [`de/${path}`, "de"]]) {
    mkdirSync(`${dist}/${dir}`, { recursive: true });
    writeFileSync(`${dist}/${dir}/index.html`, page(l));
  }
  writeFileSync(`${dist}/${path}/ligpit.vcf`, vcf);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildCard();
  console.log("Done. The business card is updated. Now commit and push in GitHub Desktop.");
}
