// src/components/AboutArt.jsx
// The drawings on the "Our story" page, in the same style as the homepage room.
const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const p = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const f = (d, c) => `<path d="${d}" fill="${c}"/>`;
const at = (x, y, s, a = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
const wood = "#9C7B53", wood2 = "#AD8A5F", dark = "#5b4a36", ink = "#2B2B2B", ivory = "#F2EFEA", cream = "#E9E4DA", olive = "#4E5845", sage = "#6F7A63", teal = "#47756A", gold = "#B8965A";

const base = (w, h, fl) => r(0, 0, w, h, "#646F59") + r(0, fl - 18, w, 18, cream) + p(`M0 ${fl}H${w}`, "#cfc7b8", 3) + r(0, fl + 1, w, h - fl, "#BFA684") + p(`M0 ${fl + 32}H${w}M${w * 0.22} ${fl + 2}V${fl + 32}M${w * 0.68} ${fl + 2}V${fl + 32}M${w * 0.45} ${fl + 32}V${h}M${w * 0.86} ${fl + 32}V${h}`, "#A98F6D", 2);
const mug = (c) => r(-12, -24, 24, 24, c, 4) + p("M12 -18q11 0 11 7t-11 7", c, 4);
const plant = f("M0 -30C-6 -60 -30 -68 -36 -88C-12 -84 0 -60 0 -30ZM0 -30C6 -62 26 -72 34 -92C38 -66 16 -46 0 -30ZM0 -30C-4 -70 -8 -88 2 -112C14 -88 8 -62 0 -30Z", "#3E4A37") + f("M-20 -34H20L15 0H-15Z", cream);
const mop = p("M8 -20L-6 -215", wood, 7) + f("M-4 -40Q10 -56 22 -38L28 -4H-8Z", ivory) + f("M-30 -50H34L28 0H-24Z", "#7F9A93") + p("M-30 -50Q2 -86 34 -50", ink, 3);
const shoe = f("M-26 0V-16Q-14 -20 -8 -14Q6 -10 20 -8Q28 -6 28 0Z", ink) + r(-26, -3, 54, 5, cream, 2);
const cushion = (c) => f("M-30 -28Q0 -35 30 -28Q35 0 30 28Q0 35 -30 28Q-35 0 -30 -28Z", c);

const home = r(0, 0, 560, 420, "#59644F") + r(0, 322, 560, 18, "#DAD3C5") + p("M0 340H560", "#bfb6a5", 3) + r(0, 341, 560, 79, "#B0987A") + p("M0 372H560M124 342V372M380 342V372M252 372V420M482 372V420", "#977F60", 2)
  // front door with shoes
  + r(20, 84, 104, 258, cream, 2) + r(30, 94, 84, 248, teal) + r(42, 110, 60, 88, "#386057", 3) + r(42, 216, 60, 104, "#386057", 3) + r(94, 212, 12, 6, gold, 3)
  // evening window
  + r(196, 56, 156, 132, cream, 2) + r(206, 66, 136, 112, "#2F4250") + `<circle cx="312" cy="92" r="12" fill="#F0E3BE"/>` + r(206, 140, 136, 38, "#25323B") + [[218, 122, 26], [250, 132, 22], [282, 116, 28], [316, 130, 20]].map(([x, y, w]) => r(x, y, w, 178 - y, "#25323B")).join("") + [[224, 130], [234, 146], [256, 142], [288, 126], [298, 144], [322, 140]].map(([x, y]) => r(x, y, 6, 8, "#E8C77E")).join("") + r(271, 66, 7, 112, cream) + r(188, 186, 172, 8, cream, 2)
  // lamp light, lamp
  + `<g transform="translate(20 0)">` + `<ellipse cx="486" cy="190" rx="150" ry="150" fill="#F0DDA8" opacity=".10"/><ellipse cx="486" cy="180" rx="96" ry="100" fill="#F0DDA8" opacity=".14"/>`
  + f("M452 164H520L548 342H424Z", "rgba(240,221,168,.16)") + r(483, 160, 6, 208, ink) + r(456, 364, 60, 8, ink, 4) + f("M458 104H514L530 166H442Z", "#F7E7B8") + "</g>"
  // rug, sofa
  + `<g transform="translate(22 0)">` + f("M178 382H440L468 412H150Z", "#E3DCCF") + p("M190 389H428L446 406H170Z", sage, 3)
  + r(176, 226, 262, 92, "#DCD3C3", 20) + r(192, 298, 230, 50, "#DCD3C3", 4) + r(196, 284, 222, 46, "#EEE8DC", 10) + p("M307 290V326", "#cfc5b4", 3) + r(160, 258, 44, 86, "#E6DECF", 15) + r(410, 258, 44, 86, "#E6DECF", 15) + r(184, 342, 12, 26, dark) + r(418, 342, 12, 26, dark)
  + at(240, 256, cushion(olive), -6, 0.95) + at(376, 256, cushion(gold), 7, 0.95) + "</g>"
  // mop and bucket, as on the homepage
  + at(150, 394, mop, 0, 0.88)
  + at(58, 372, shoe) + at(66, 388, shoe);

const office = base(560, 420, 340)
  // window with open blinds
  + r(36, 44, 236, 178, cream, 2) + r(46, 54, 216, 158, "#D3DEDD") + r(46, 158, 216, 54, "#C9B79B") + [[60, 128, 40], [108, 142, 34], [152, 120, 44], [204, 136, 46]].map(([x, y, w]) => r(x, y, w, 212 - y, "#B5A285") + [0, 1].map((n) => r(x + 7 + n * 16, y + 14, 8, 11, "#E9E4DA")).join("")).join("") + r(150, 54, 8, 158, cream) + r(40, 50, 228, 10, ivory, 2) + [64, 72, 80].map((y) => r(46, y, 216, 3, ivory)).join("") + r(28, 220, 252, 9, cream, 2)
  + f("M96 341L300 341L356 420H60Z", "rgba(255,255,255,.12)")
  // picture
  + r(420, 52, 96, 112, cream, 2) + r(429, 61, 78, 94, olive) + p("M468 144V88M468 120Q446 112 444 90Q464 94 468 120M468 106Q488 100 492 78Q472 82 468 106", ivory, 4)
  // screen, desk with a clear top
  + r(326, 196, 116, 76, ink, 5) + r(333, 203, 102, 62, "#7F9A93", 2) + r(379, 272, 10, 18, ink) + r(358, 286, 52, 7, ink, 3) + r(456, 270, 24, 23, ivory, 4) + p("M480 276q10 0 10 6t-10 6", ivory, 4)
  + r(262, 292, 260, 13, wood, 2) + r(452, 305, 62, 70, wood2, 2) + r(476, 320, 16, 5, ink, 2) + r(476, 344, 16, 5, ink, 2) + r(272, 305, 11, 80, dark) + r(501, 375, 11, 12, dark) + r(456, 375, 11, 12, dark)
  // chair
  + r(322, 262, 78, 66, teal, 12) + r(314, 330, 94, 16, "#386057", 8) + r(357, 344, 8, 38, ink) + p("M330 398L361 380L392 398M361 380V400", ink, 7) + [330, 361, 392].map((x) => `<circle cx="${x}" cy="402" r="6" fill="${ink}"/>`).join("")
  + at(196, 384, plant, 0, 1.55);

const lived = base(400, 260, 204)
  + r(262, 34, 74, 88, cream) + r(269, 41, 60, 74, olive) + p("M299 104V66M299 84Q282 78 280 62Q296 66 299 84M299 76Q314 72 317 54Q302 58 299 76", ivory, 3)
  + r(56, 112, 214, 78, "#DCD3C3", 18) + r(70, 168, 186, 42, "#DCD3C3", 4) + r(74, 158, 178, 40, "#EEE8DC", 9) + r(42, 138, 38, 72, "#E6DECF", 13) + r(246, 138, 38, 72, "#E6DECF", 13) + r(62, 208, 11, 20, dark) + r(253, 208, 11, 20, dark)
  + at(112, 132, cushion(olive), -14, 0.85) + f("M176 108Q206 98 236 110L240 186Q226 196 214 186Q200 198 186 186Q176 192 172 182Z", teal) + p("M182 128Q206 118 236 130M180 148Q206 138 238 150M178 168Q206 158 239 170", "#7F9A93", 4)
  + r(316, 172, 62, 8, wood, 2) + r(322, 180, 6, 46, dark) + r(366, 180, 6, 46, dark) + at(338, 172, mug(ivory), 0, 0.8) + at(352, 168, r(0, -5, 26, 6, gold, 1), -7);

const priv = base(400, 260, 204)
  + r(142, 26, 116, 104, cream, 2) + r(150, 34, 100, 88, ivory)
  + r(168, 62, 64, 42, ink, 6) + r(186, 54, 22, 10, ink, 2) + `<circle cx="200" cy="83" r="14" fill="${cream}"/><circle cx="200" cy="83" r="8" fill="${teal}"/>` + p("M164 112L236 46", ivory, 11) + p("M164 112L236 46", "#A5523F", 5)
  + r(72, 156, 256, 62, wood, 4) + r(80, 163, 116, 48, wood2, 2) + r(204, 163, 116, 48, wood2, 2) + r(182, 183, 7, 9, ink, 2) + r(211, 183, 7, 9, ink, 2) + r(88, 218, 10, 12, dark) + r(302, 218, 10, 12, dark)
  + at(104, 156, r(-18, -44, 36, 44, gold, 2) + r(-13, -39, 26, 34, ivory) + `<circle cx="-4" cy="-23" r="5" fill="${sage}"/><circle cx="6" cy="-20" r="4" fill="${teal}"/>` + f("M-13 -5Q-4 -18 4 -9Q10 -16 13 -5Z", sage))
  + at(288, 156, plant, 0, 0.62);

const tick = (x, y) => p(`M${x} ${y}l6 6l12 -13`, teal, 5);
const agreed = base(400, 260, 204)
  + r(128, 16, 144, 178, wood, 6) + r(138, 30, 124, 154, "#fff", 2) + r(172, 8, 56, 20, ink, 5)
  + [66, 108, 150].map((y) => tick(152, y)).join("")
  + f("M197 64H227L223 84H201Z", sage) + p("M200 63Q212 40 224 63", sage, 3)
  + `<circle cx="212" cy="108" r="14" fill="none" stroke="${sage}" stroke-width="5"/>` + p("M212 100V108L218 112", sage, 4)
  + `<text x="201" y="162" font-family="Montserrat,sans-serif" font-weight="600" font-size="34" fill="${sage}">€</text>`
  + r(286, 176, 74, 8, wood, 2) + r(294, 184, 6, 46, dark) + r(346, 184, 6, 46, dark) + at(322, 176, mug(ivory), 0, 0.9) + at(66, 232, plant, 0, 1.15);

const dot = (n, x, y) => `<circle cx="${x}" cy="${y}" r="25" fill="${gold}" stroke="${ivory}" stroke-width="3"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="600" font-size="26" fill="${ink}">${n}</text>`;
const key = `<circle cx="0" cy="12" r="10" fill="none" stroke="${gold}" stroke-width="6"/>` + p("M0 24V56M0 44H9M0 54H11", gold, 6);
const door = base(680, 520, 436)
  // door
  + r(262, 74, 172, 364, cream, 2) + r(276, 88, 144, 350, teal) + r(294, 108, 108, 120, "#386057", 3) + r(294, 250, 108, 158, "#386057", 3) + `<circle cx="348" cy="168" r="6" fill="${cream}"/>` + r(388, 244, 22, 8, gold, 4) + `<circle cx="408" cy="248" r="7" fill="${gold}"/>`
  + f("M258 452H438L462 484H234Z", olive) + p("M264 462H432M254 474H444", sage, 3)
  // 1 certificate
  + r(58, 66, 140, 106, wood, 2) + r(67, 75, 122, 88, "#fff") + p("M88 96H168M82 112H174M82 124H150", "#c9c2b4", 4) + f("M160 140l-7 26l10 -6l10 6l-7 -26z", teal) + `<circle cx="163" cy="138" r="13" fill="${gold}"/>`
  // 4 apron
  + r(82, 212, 76, 8, wood, 3) + p("M106 246Q104 224 120 222Q136 224 134 246", ivory, 5) + f("M100 244H140L146 280Q166 284 168 296L164 380H76L72 296Q74 284 94 280Z", ivory) + r(96, 306, 48, 34, "#DCD3C3", 3) + p("M120 306V340", "#cfc5b4", 3)
  // 2 umbrella
  + p("M218 452V330Q218 316 230 316Q240 318 238 328", dark, 6) + f("M206 350Q218 336 230 350L225 436H211Z", gold) + p("M218 346V430", "#8f7342", 2) + f("M194 392H242L236 456H200Z", cream) + p("M196 408H240", "#cfc7b8", 4)
  // 3 keys
  + r(480, 96, 132, 24, wood, 4) + [506, 546, 586].map((x) => r(x - 3, 114, 6, 12, ink, 2)).join("") + at(506, 122, key) + at(546, 122, key + f("M-13 60h26v26h-26z", "none")) + at(586, 126, r(-14, 0, 28, 40, ivory, 3) + p("M-7 14H7M-7 22H7M-7 30H3", "#c9c2b4", 3))
  // 5 letters on a console
  + r(462, 322, 176, 12, wood, 2) + r(472, 334, 156, 34, wood2, 2) + r(544, 346, 14, 7, ink, 2) + r(474, 368, 10, 86, dark) + r(616, 368, 10, 86, dark)
  + at(520, 322, r(-36, -58, 72, 48, ivory, 2) + p("M-34 -56L0 -30L34 -56", "#c9c2b4", 3), -7) + at(534, 322, r(-36, -48, 72, 48, "#fff", 2) + p("M-34 -46L0 -20L34 -46", "#c9c2b4", 3) + `<circle cx="0" cy="-19" r="7" fill="${teal}"/>`) + at(604, 322, plant, 0, 0.72)
  + dot(1, 54, 66) + dot(2, 216, 284) + dot(3, 468, 92) + dot(4, 58, 262) + dot(5, 466, 292);

const ART = {
  home: ["0 0 560 420", home, "A calm living room in the evening, freshly cleaned, with a mop and bucket by the sofa"],
  office: ["0 0 560 420", office, "A bright, clean office with a clear desk"],
  lived: ["0 0 400 260", lived, "A sofa with a blanket and a mug beside it"],
  priv: ["0 0 400 260", priv, "A crossed-out camera above a family picture"],
  agreed: ["0 0 400 260", agreed, "A list with ticks next to tasks, hours and price"],
  door: ["0 0 680 520", door, "A front door with a certificate, an umbrella, keys, an apron and letters"],
};

export function Art({ name }) {
  const [box, html, label] = ART[name];
  return <svg className="l-art" viewBox={box} role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: html }} />;
}
