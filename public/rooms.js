// "What gets cleaned?" - the room pictures on the homepage, the Services page and the Standard and Deep cleaning pages.
// To change a text, edit the words in ROOMS below: [left/right, up/down, English, German].
// "standard" is always cleaned. "deep" is added with deep cleaning.
(() => {
  const floor = ["Vacuum and mop the floor", "Boden saugen und wischen"];
  const frames = ["Doors, frames, switches, baseboards", "Türen, Rahmen, Schalter, Fußleisten"];
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const p = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const f = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const wood = "#9C7B53", wood2 = "#AD8A5F", dark = "#5b4a36", ink = "#2B2B2B", ivory = "#F2EFEA", cream = "#E9E4DA", olive = "#4E5845", teal = "#47756A", gold = "#B8965A", sky = "#D3DEDD";
  const base = r(0, 0, 720, 330, "#646F59") + r(0, 326, 720, 18, cream) + r(0, 342, 720, 98, "#BFA684") + p("M0 344H720", "#cfc7b8", 3) + p("M0 374H720M0 406H720M120 344V374M430 344V374M260 374V406M600 374V406M90 406V440M380 406V440", "#A98F6D", 2);
  const door = (x) => r(x, 76, 110, 268, cream) + r(x + 10, 86, 90, 258, ivory) + r(x + 22, 104, 66, 92, "#e3ddd1", 2) + r(x + 22, 214, 66, 104, "#e3ddd1", 2) + r(x + 82, 200, 12, 6, ink, 3);
  const sw = (x) => r(x, 196, 18, 26, ivory, 3) + r(x + 5, 202, 8, 14, "#d6d1c7", 2);
  const dirt = (s) => `<g class="lr-dirt">${s}</g>`, open = (s) => `<g class="lr-open">${s}</g>`, shut = (s) => `<g class="lr-shut">${s}</g>`;
  const handles = (x) => r(x, 204, 5, 34, ink, 2);
  const ROOMS = [
    { name: ["Bedroom", "Schlafzimmer"],
      art: base + door(18) + sw(142)
        + r(196, 176, 250, 150, wood, 8) + r(206, 186, 230, 90, wood2, 5)
        + r(196, 344, 250, 14, "#8d7656") + dirt(f("M224 350q8 -9 18 -2q10 -7 16 3zM372 351q10 -10 20 -2q8 -5 14 3z", "#6d5d45"))
        + r(204, 324, 12, 32, dark) + r(426, 324, 12, 32, dark) + r(196, 276, 250, 54, "#EEE8DC", 8)
        + r(216, 244, 92, 42, ivory, 14) + r(334, 244, 92, 42, ivory, 14) + f("M192 292Q320 276 450 292V332H192Z", olive) + f("M192 292Q320 276 450 292V304Q320 288 192 304Z", "#6F7A63")
        + r(466, 268, 74, 10, wood) + r(472, 278, 62, 64, wood2, 2) + r(496, 306, 14, 6, ink, 2) + r(486, 262, 30, 6, ink, 3) + r(499, 226, 4, 38, ink) + f("M484 226H518L510 196H492Z", "#EFE3C8")
        + `<ellipse cx="503" cy="116" rx="40" ry="52" fill="${cream}"/><ellipse cx="503" cy="116" rx="33" ry="45" fill="${sky}"/>` + p("M486 128L512 92M498 138L522 106", "#fff", 4)
        + r(566, 60, 142, 284, wood, 3) + shut(r(572, 68, 63, 268, wood2, 2) + r(639, 68, 63, 268, wood2, 2) + handles(626) + handles(643))
        + open(r(572, 68, 130, 268, "#6b5539") + p("M578 98H696", "#d6d1c7", 4) + [600, 624, 672].map((x) => p(`M${x} 98v8l-14 14h28l-14 -14`, ivory, 3)).join("") + r(572, 226, 130, 7, wood2) + r(572, 282, 130, 7, wood2) + f("M572 68L552 58V350L572 336Z", wood2) + f("M702 68L718 58V350L702 336Z", wood2)),
      standard: [[320, 300, "Make or change the bed", "Bett machen oder beziehen"], [546, 254, "Dust surfaces", "Oberflächen abstauben"], [503, 116, "Mirror", "Spiegel"], [130, 398, ...floor]],
      deep: [[320, 362, "Under the bed, behind light furniture", "Unter dem Bett, hinter leichten Möbeln"], [637, 200, "Inside empty wardrobes and drawers", "Leere Schränke und Schubladen innen"], [73, 152, ...frames]] },
    { name: ["Living room", "Wohnzimmer"],
      art: base
        + r(30, 84, 150, 260, wood, 3) + [94, 178, 262].map((y) => r(40, y, 130, 74, "#7d6242")).join("")
        + dirt(f("M36 84q14 -10 30 -2q20 -9 38 0q22 -8 40 0q14 -5 28 2z", "#cfc7b8"))
        + r(48, 116, 14, 52, teal, 1) + r(64, 108, 18, 60, ivory, 1) + r(84, 122, 14, 46, gold, 1) + r(120, 138, 34, 30, olive, 4)
        + r(54, 214, 50, 10, ivory, 1) + r(50, 226, 58, 12, teal, 1) + r(120, 194, 16, 58, ink, 1) + r(138, 200, 18, 52, gold, 1) + r(48, 286, 114, 50, wood2, 3) + r(98, 308, 14, 6, ink, 2)
        + r(294, 54, 118, 116, cream) + r(302, 62, 102, 100, olive) + p("M353 146V92M353 120Q330 112 328 90Q348 94 353 120M353 108Q374 102 378 78Q358 82 353 108", ivory, 4)
        + f("M210 384H510L540 424H180Z", "#E3DCCF") + p("M222 392H498L520 416H200Z", "#6F7A63", 3)
        + r(226, 216, 270, 90, "#DCD3C3", 20) + r(244, 284, 234, 50, "#DCD3C3", 4) + r(248, 272, 226, 44, "#EEE8DC", 10) + p("M361 276V312", "#cfc5b4", 3)
        + r(212, 246, 42, 82, "#E6DECF", 14) + r(468, 246, 42, 82, "#E6DECF", 14) + r(236, 326, 12, 28, dark) + r(474, 326, 12, 28, dark)
        + dirt(f("M268 316h6v4h-6zM300 314h5v5h-5zM420 316h7v4h-7zM446 314h5v5h-5z", dark))
        + `<g transform="rotate(-6 288 246)">${r(258, 216, 60, 58, olive, 10)}</g><g transform="rotate(7 440 246)">${r(410, 216, 60, 58, gold, 10)}</g>`
        + r(552, 344, 48, 7, ink, 3) + r(574, 150, 5, 196, ink) + f("M548 150H604L592 96H560Z", "#EFE3C8") + door(612),
      standard: [[106, 214, "Dust surfaces", "Oberflächen abstauben"], [362, 246, "Vacuum the sofa", "Sofa absaugen"], [360, 404, ...floor]],
      deep: [[362, 304, "Under the sofa cushions", "Unter den Sofakissen"], [106, 66, "On top of tall furniture", "Oben auf hohen Möbeln"], [545, 322, "Behind light furniture", "Hinter leichten Möbeln"], [667, 152, ...frames]] },
    { name: ["Kitchen", "Küche"],
      art: base + r(24, 138, 516, 88, cream) + p("M24 160H540M24 182H540M24 204H540M68 138V226M112 138V226M156 138V226M200 138V226M244 138V226M288 138V226M332 138V226M376 138V226M420 138V226M464 138V226M508 138V226", "#d0c8ba", 2)
        + dirt(`<g fill="#b98a3a" opacity=".75">${[[262,172,7],[276,160,5],[300,170,8],[318,158,5],[326,178,6],[250,188,4],[338,194,4],[288,184,4]].map(([x,y,s])=>`<circle cx="${x}" cy="${y}" r="${s}"/>`).join("")}</g>`)
        + r(24, 42, 200, 96, wood, 3) + shut(r(30, 48, 92, 84, wood2, 2) + r(126, 48, 92, 84, wood2, 2) + r(110, 112, 6, 14, ink, 2) + r(132, 112, 6, 14, ink, 2))
        + open(r(30, 48, 188, 84, "#6b5539") + r(30, 88, 188, 6, wood2) + f("M30 48L10 40V146L30 132Z", wood2) + f("M218 48L238 40V146L218 132Z", wood2))
        + r(350, 42, 190, 96, wood, 3) + r(356, 48, 87, 84, wood2, 2) + r(447, 48, 87, 84, wood2, 2) + r(431, 112, 6, 14, ink, 2) + r(453, 112, 6, 14, ink, 2)
        + f("M244 118H330L314 80V42H260V80Z", "#d6d1c7") + r(240, 116, 94, 12, "#b9b3a7", 2)
        + r(24, 236, 516, 98, wood) + r(30, 246, 106, 84, wood2, 2) + r(140, 246, 98, 38, wood2, 2) + r(140, 288, 98, 42, wood2, 2) + r(342, 246, 94, 84, wood2, 2) + r(440, 246, 94, 84, wood2, 2) + r(176, 262, 26, 5, ink, 2) + r(176, 304, 26, 5, ink, 2) + r(122, 262, 5, 24, ink, 2) + r(424, 262, 5, 24, ink, 2) + r(446, 262, 5, 24, ink, 2)
        + r(244, 236, 92, 98, "#d6d1c7") + r(254, 262, 72, 58, ink, 4) + r(262, 270, 56, 42, "#4a4a4a", 3) + r(256, 250, 68, 5, "#8c877d", 2)
        + r(16, 224, 532, 13, ivory, 2) + r(252, 220, 32, 5, ink, 2) + r(296, 220, 32, 5, ink, 2) + r(258, 194, 28, 26, teal, 4) + r(284, 200, 20, 5, ink, 2)
        + r(402, 222, 84, 8, "#8c877d", 3) + p("M444 222V188Q444 174 458 174Q470 174 470 188", "#8c877d", 6)
        + f("M52 224q-4 -26 14 -30q18 4 14 30z", gold) + r(172, 194, 34, 30, "#9C7B53", 2)
        + r(562, 84, 96, 258, "#e3ddd1", 6) + p("M562 176H658", "#bdb6a9", 3) + r(570, 134, 5, 30, ink, 2) + r(570, 190, 5, 44, ink, 2)
        + r(676, 70, 44, 274, cream) + r(686, 80, 34, 264, ivory),
      standard: [[112, 214, "Worktop", "Arbeitsfläche"], [444, 236, "Sink", "Spüle"], [616, 220, "Cabinets and appliances, outside", "Schränke und Geräte außen"], [130, 398, ...floor]],
      deep: [[290, 162, "Grease on tiles and stove", "Fett an Fliesen und Herd"], [124, 88, "Inside empty cabinets and drawers", "Leere Schränke und Schubladen innen"], [694, 150, ...frames]] },
    { name: ["Bathroom", "Bad"],
      art: base + r(0, 110, 720, 220, cream) + p("M0 154H720M0 198H720M0 242H720M0 286H720M60 110V326M120 110V326M180 110V326M240 110V326M300 110V326M360 110V326M420 110V326M480 110V326M540 110V326M600 110V326M660 110V326", "#cfc7b8", 3)
        + dirt(p("M366 154H414M360 160V192M420 160V192M366 198H414M426 198H470M420 204V236", "#a39a80", 4))
        + r(0, 70, 48, 274, cream) + r(0, 80, 38, 264, ivory) + r(16, 200, 14, 6, ink, 3)
        + r(94, 74, 132, 118, wood, 4) + r(102, 82, 116, 102, sky, 2) + p("M122 146L162 98M140 160L190 104", "#fff", 5)
        + r(88, 238, 144, 16, "#fff", 6) + r(100, 254, 120, 82, wood2, 3) + p("M160 256V334", wood, 3) + r(148, 284, 5, 20, ink, 2) + r(167, 284, 5, 20, ink, 2) + p("M160 238V218Q160 208 172 208H180", "#8c877d", 7)
        + r(276, 208, 74, 66, "#fff", 8) + r(300, 200, 26, 9, "#b9b3a7", 3) + f("M270 276H356Q356 316 330 322V346H296V322Q270 316 270 276Z", "#fff") + r(266, 268, 94, 12, "#e3ddd1", 6)
        + r(436, 250, 256, 16, "#fff", 8) + f("M446 266H682Q680 332 640 336H488Q448 332 446 266Z", "#fff") + r(484, 334, 18, 12, "#b9b3a7", 3) + r(626, 334, 18, 12, "#b9b3a7", 3)
        + p("M650 250V72Q650 58 636 58H606", "#8c877d", 6) + f("M584 62H628L620 48H592Z", "#8c877d") + r(638, 208, 26, 12, "#8c877d", 4)
        + dirt(f("M586 64q4 14 8 0zM602 64q4 18 9 0zM616 64q4 12 8 0zM636 222q6 20 12 0zM652 222q4 14 8 0z", "#fff"))
        + r(452, 236, 14, 16, teal, 3) + r(470, 228, 14, 24, gold, 3),
      standard: [[313, 296, "Toilet", "Toilette"], [160, 134, "Sink and mirror", "Waschbecken und Spiegel"], [560, 292, "Shower and bathtub", "Dusche und Badewanne"], [130, 398, ...floor]],
      deep: [[606, 98, "Limescale", "Kalk"], [390, 176, "Wall tiles and grout", "Wandfliesen und Fugen"], [24, 150, ...frames]] },
  ];
  const WORDS = {
    en: { kind: "Type of cleaning", s: ["Standard cleaning", "Already well kept"], d: ["Deep cleaning", "Needs catching up"], room: "Room", inS: "Always cleaned", inD: "Deep cleaning adds", no: "Extras: oven, fridge, inside windows, balcony and tidying." },
    de: { kind: "Art der Reinigung", s: ["Standardreinigung", "Bereits gepflegt"], d: ["Grundreinigung", "Einiges nachzuholen"], room: "Raum", inS: "Immer dabei", inD: "Bei der Grundreinigung zusätzlich", no: "Extras: Backofen, Kühlschrank, Fenster innen, Balkon und Aufräumen." },
  };
  const CSS = `
l-rooms{display:block;margin-top:28px;color:#2B2B2B;--g:#B8965A}
.lr-kind{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:560px}
.lr-kind button{padding:13px 18px;border:1.5px solid #a9a397;border-radius:6px;background:#fff;color:inherit;text-align:left;font:400 14px/1.4 Montserrat,sans-serif;cursor:pointer}
.lr-kind b{display:block;font-size:16px;font-weight:600}.lr-kind button:hover{border-color:#2B2B2B}
.lr-kind button[aria-pressed=true]{background:#47756A;border-color:#47756A;color:#fff}
.lr-kind button.dk[aria-pressed=true]{background:var(--g);border-color:var(--g);color:#1f1f1f}
.lr-tabs{display:flex;flex-wrap:wrap;gap:4px 24px;margin:22px 0 14px}
.lr-tabs button{min-height:44px;padding:4px 0;border:0;border-bottom:3px solid transparent;background:none;color:#5b5953;font:500 15px Montserrat,sans-serif;cursor:pointer}
.lr-tabs button:hover{color:#2B2B2B}.lr-tabs button[aria-pressed=true]{border-color:#2B2B2B;color:#2B2B2B;font-weight:600}
.lr-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:20px clamp(24px,4vw,52px);align-items:start}
.lr-grid svg{display:block;width:100%;height:auto;border-radius:6px}
.lr-grid h3{font:600 15px/1.4 Montserrat,sans-serif;letter-spacing:0;margin:0 0 6px}.lr-grid ol+h3{margin-top:20px}
.lr-grid ol{list-style:none;margin:0;padding:0}
.lr-grid li{display:flex;gap:12px;align-items:center;padding:5px 0;font-size:16px;line-height:1.35}
.lr-grid li i{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:600 14px/1 Montserrat,sans-serif;background:#47756A;color:#fff}
.lr-grid li.dp i{background:var(--g);color:#1f1f1f}
.lr-no{margin:18px 0 0;font-size:14px;color:#5b5953}
.lr-pin text{font:600 25px Montserrat,sans-serif;text-anchor:middle}
.lr-dirt,.lr-open,.lr-shut{transition:opacity .45s}.lr-open{opacity:0}.deep .lr-dirt,.deep .lr-shut{opacity:0}.deep .lr-open{opacity:1}
@media(prefers-reduced-motion:reduce){.lr-dirt,.lr-open,.lr-shut{transition:none}}
@media(max-width:760px){.lr-grid{grid-template-columns:1fr}.lr-tabs{justify-content:space-between;gap:0 10px}.lr-tabs button{font-size:14px}.lr-kind button{padding:11px 13px;font-size:13px}.lr-kind b{font-size:14.5px}}`;
  class Rooms extends HTMLElement {
    connectedCallback() {
      if (!document.getElementById("lr-css")) { const s = document.createElement("style"); s.id = "lr-css"; s.textContent = CSS; document.head.append(s); }
      this.deep = this.getAttribute("mode") === "deep"; this.room = 0; this.draw();
    }
    draw() {
      const de = this.getAttribute("lang") === "de" ? 1 : 0, w = WORDS[de ? "de" : "en"], R = ROOMS[this.room], n = R.standard.length;
      const pin = (x, y, k, dp) => `<g class="lr-pin" transform="translate(${x} ${y})"><circle r="23" fill="${dp ? "#B8965A" : "#47756A"}" stroke="#fff" stroke-width="4"/><text y="9" fill="${dp ? "#1f1f1f" : "#fff"}">${k}</text></g>`;
      const li = (a, k, dp) => `<li class="${dp ? "dp" : ""}"><i>${k}</i>${a[2 + de]}</li>`;
      const kind = (t, on, c) => `<button type="button" class="${c}" aria-pressed="${on}" data-k="${c}"><b>${t[0]}</b>${t[1]}</button>`;
      this.innerHTML = `<div class="lr-kind" role="group" aria-label="${w.kind}">${kind(w.s, !this.deep, "sk")}${kind(w.d, this.deep, "dk")}</div>
<div class="lr-tabs" role="group" aria-label="${w.room}">${ROOMS.map((x, i) => `<button type="button" data-r="${i}" aria-pressed="${i === this.room}">${x.name[de]}</button>`).join("")}</div>
<div class="lr-grid"><svg viewBox="0 0 720 440" aria-hidden="true" class="${this.deep ? "deep" : ""}">${R.art}${R.standard.map((a, i) => pin(a[0], a[1], i + 1)).join("")}${this.deep ? R.deep.map((a, i) => pin(a[0], a[1], n + i + 1, 1)).join("") : ""}</svg>
<div aria-live="polite"><h3>${w.inS}</h3><ol>${R.standard.map((a, i) => li(a, i + 1)).join("")}</ol>${this.deep ? `<h3>${w.inD}</h3><ol>${R.deep.map((a, i) => li(a, n + i + 1, 1)).join("")}</ol>` : ""}<p class="lr-no">${w.no}</p></div></div>`;
      this.querySelectorAll("button").forEach((b) => (b.onclick = () => {
        if (b.dataset.r) this.room = +b.dataset.r; else this.deep = b.dataset.k === "dk";
        this.draw(); this.querySelector(b.dataset.r ? `[data-r="${b.dataset.r}"]` : `[data-k="${b.dataset.k}"]`).focus({ preventScroll: true });
      }));
    }
  }
  customElements.define("l-rooms", Rooms);
})();
