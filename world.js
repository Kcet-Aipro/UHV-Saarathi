/* The village by the sea. Fifteen things are faded until their stop is explored. Original drawing.
   box = [x, y, width, height] used for the close-up when something returns. */
const WORLD = [
  { box: [90, 372, 220, 160], t: ["The bus stop bench, with neighbours on it", "அண்டை வீட்டார் அமர்ந்த பேருந்து நிறுத்த இருக்கை", "Bus stop bench, neighbours-ஓட"] },
  { box: [310, 366, 150, 166], t: ["The signpost", "வழிகாட்டிப் பலகை", "Signpost"] },
  { box: [430, 316, 240, 210], t: ["The home, and its three cooking stones", "வீடும் அதன் மூன்று அடுப்புக் கற்களும்", "வீடும் மூணு அடுப்புக் கல்லும்"] },
  { box: [1080, 76, 230, 210], t: ["The lighthouse, steady all night", "இரவெல்லாம் நிலைத்து ஒளிரும் கலங்கரை விளக்கம்", "Night முழுக்க steady-யா இருக்கிற lighthouse"] },
  { box: [650, 396, 150, 130], t: ["The village well", "ஊர்க் கிணறு", "ஊர் கிணறு"] },
  { box: [790, 318, 220, 206], t: ["The old neem tree, and its birdsong", "பழைய வேப்பமரமும் அதன் பறவைக் குரல்களும்", "பழைய வேப்பமரமும் பறவை சத்தமும்"] },
  { box: [40, 262, 330, 120], t: ["The green paddy field", "பசுமையான நெல் வயல்", "பச்சை நெல் வயல்"] },
  { box: [640, 246, 180, 110], t: ["The bridge", "பாலம்", "பாலம்"] },
  { box: [540, 244, 480, 120], t: ["The river, clear again", "மீண்டும் தெளிந்த ஆறு", "மறுபடி clear-ஆன ஆறு"] },
  { box: [1000, 376, 170, 150], t: ["The tea stall, open to all", "அனைவருக்குமான தேநீர்க் கடை", "எல்லாருக்குமான டீக்கடை"] },
  { box: [230, 30, 320, 190], t: ["Kites flying side by side", "அருகருகே பறக்கும் பட்டங்கள்", "பக்கத்துல பக்கத்துல பறக்கிற பட்டம்"] },
  { box: [1160, 356, 190, 170], t: ["The school", "பள்ளிக்கூடம்", "School"] },
  { box: [1330, 262, 170, 264], t: ["Palms, and the fishing boats", "பனைகளும் மீன்பிடிப் படகுகளும்", "பனைமரம், மீன்பிடி படகு"] },
  { box: [480, 270, 480, 150], t: ["A string of lights, joining every house", "எல்லா வீடுகளையும் இணைக்கும் விளக்குத் தோரணம்", "எல்லா வீட்டையும் connect பண்ற விளக்கு தோரணம்"] },
  { box: [1270, 60, 220, 200], t: ["The sun, over the sea", "கடல் மேல் கதிரவன்", "கடல் மேல சூரியன்"] }
];
const mix = (a, b, p) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - p) + parseInt(b.substr(i, 2), 16) * p).toString(16).padStart(2, "0")).join("");
function worldSvg(back, lamps, opt) {
  opt = opt || {};
  const c = back.length, p = .18 + .82 * c / 15, I = "#1c1436";
  const man = (x, y, sh, sk, hair) => `<g transform="translate(${x} ${y})"><path d="M-13 44q0-26 13-26t13 26z" fill="${sh}"/><circle cy="8" r="10" fill="${sk}"/><path d="M-10 7q0-13 10-12t10 12q-10-7-20 0z" fill="${hair}"/>${hair === "#2a1530" ? `<path d="M-10 6q-3 16 2 20M10 6q3 16-2 20" stroke="${hair}" stroke-width="5" fill="none"/>` : ""}</g>`;
  const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0q5-70 0-140h9q-1 70 5 140z" fill="#7a4a24"/><g fill="#2f8f4e">${[-172, -140, -112, -84, -56, -28, 4].map(r => `<path transform="translate(0 -138) rotate(${r})" d="M0 0q34-22 78 6-40-6-78 2z"/>`).join("")}</g></g>`;
  const boat = (x, y, col) => `<g transform="translate(${x} ${y})"><path d="M-42 0H42L28 16H-30z" fill="${col}"/><path d="M-2 0V-46L28-6H2z" fill="#fff1cf"/><path d="M-2 0V-46" stroke="${I}" stroke-width="3"/></g>`;
  const kite = (x, y, col, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-34L26 0 0 34-26 0z" fill="${col}"/><path d="M0-34V34M-26 0H26" stroke="#fff" stroke-width="2.5"/><path d="M0 34q14 24-4 44t6 40" stroke="${col}" stroke-width="3" fill="none"/></g>`;
  const A = [
    `<path d="M112 520V392" stroke="${I}" stroke-width="6"/><circle cx="112" cy="388" r="15" fill="#ffc629"/><path d="M150 486h140v10H150zM162 496v26M278 496v26" fill="#8a4a22" stroke="#8a4a22" stroke-width="7"/><path d="M150 462h140" stroke="#8a4a22" stroke-width="7"/>${man(190, 444, "#00798c", "#8a5230", "#1c1025")}${man(246, 444, "#d93a2b", "#c98a5a", "#2a1530")}`,
    `<path d="M382 526V386" stroke="#6b3a1a" stroke-width="10"/><path d="M340 392h78l18 15-18 15h-78z" fill="#d93a2b"/><path d="M424 434h-74l-18 14 18 14h74z" fill="#00798c"/><path d="M352 407h50M366 448h46" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M462 420h150v100H462z" fill="#fff1cf"/><path d="M612 420h28v100h-28z" fill="#e2c98f"/><path d="M440 424l58-72h112l50 72z" fill="#c4532e"/><path d="M610 352l50 72h-34l-42-72z" fill="#9c3c1e"/><path d="M520 452h40v68h-40z" fill="#6b3a1a"/><path d="M476 448h28v28h-28z" fill="#ffc629"/><path d="M576 448h26v28h-26z" fill="#ffc629"/><g transform="translate(486 520)"><circle cx="-26" cy="0" r="8" fill="#5b5470"/><circle cy="2" r="8" fill="#7a7290"/><circle cx="26" cy="0" r="8" fill="#5b5470"/><path d="M-26-10q-6-24 26-24t26 24q-26 10-52 0z" fill="#6b2a18"/><path d="M-6-40q-10-12 2-22t0-22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></g>`,
    `<path d="M1086 276q40-36 104-34t92 34z" fill="#7d6a58"/><path d="M1166 250l10-122h34l10 122z" fill="#fff"/><path d="M1172 178l2-24h38l2 24zM1168 226l2-24h46l2 24z" fill="#d93a2b"/><path d="M1170 106h46v22h-46z" fill="#ffc629"/><path d="M1164 106l29-22 29 22z" fill="${I}"/><path d="M1216 108l94-26v64l-94-22zM1170 108l-88-18v52l88-18z" fill="#ffe98a" opacity=".55"/>`,
    `<path d="M668 476h112v44q-56 14-112 0z" fill="#a08c7a"/><path d="M724 476h56v44q-28 8-56 7z" fill="#85705f"/><ellipse cx="724" cy="476" rx="56" ry="13" fill="#5a4a3e"/><ellipse cx="724" cy="478" rx="44" ry="8" fill="#38b0c4"/><path d="M676 474V416M772 474V416M668 418h112" stroke="#6b3a1a" stroke-width="8"/><path d="M724 420v30" stroke="${I}" stroke-width="2.5"/><path d="M714 450h20l-3 18h-14z" fill="#d93a2b"/>`,
    `<path d="M884 522q8-70-4-110h34q-8 44 8 110z" fill="#6b3a1a"/><g fill="#2f8f4e"><circle cx="850" cy="396" r="46"/><circle cx="944" cy="398" r="48"/><circle cx="896" cy="366" r="50"/></g><path d="M896 316a50 50 0 0148 40 48 48 0 01-6 90q-46 8-60-30 30-50 18-100z" fill="#24733e"/><g stroke="${I}" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M806 344q9-10 16 0 8-10 17 0M970 336q8-9 14 0 8-9 15 0"/></g><circle cx="862" cy="386" r="7" fill="#d93a2b"/><circle cx="930" cy="376" r="7" fill="#ffc629"/>`,
    `<path d="M40 300q160-26 326-10l-20 80q-150-10-290 8z" fill="#4fae57"/>${[0, 1, 2, 3].map(r => `<path d="M${46 + r * 3} ${312 + r * 17}q150-20 ${306 - r * 8}-6" stroke="#a6dc6a" stroke-width="7" fill="none" stroke-dasharray="5 9"/>`).join("")}`,
    `<path d="M650 330q80-86 164 0h-24q-56-50-116 0z" fill="#a8623a"/><path d="M646 318q84-80 172 0" stroke="#6b3a1a" stroke-width="7" fill="none"/><path d="M676 296v24M704 280v24M732 274v24M760 280v24M788 298v24" stroke="#6b3a1a" stroke-width="5"/>`,
    `<path d="M560 252q40 40 130 50t170 14 170 34v26q-110-24-190-26t-190-24-140-74z" fill="#38b0c4"/><path d="M640 298q50 14 100 16M850 326q60 6 110 20" stroke="#d6f6f8" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#ff8fb0"><path d="M842 340q10-16 20 0zM930 350q9-14 18 0z"/></g>`,
    `<path d="M1018 440h130v80h-130z" fill="#8a4a22"/><path d="M1018 480h130v10h-130z" fill="#5f3013"/><path d="M1006 402h154l10 40h-174z" fill="#ffc629"/><path d="M1032 402h26l-4 40h-28zM1084 402h26l4 40h-28zM1136 402h24l10 40h-28z" fill="#d93a2b"/>${man(1062, 442, "#fff1cf", "#a9673c", "#dcdbe4")}<path d="M1100 480v-18h22v18z" fill="#c9c6d6"/><path d="M1106 456q-5-8 2-14" stroke="#fff" stroke-width="3" fill="none"/>`,
    kite(300, 88, "#d93a2b", -14) + kite(394, 74, "#00798c", 6) + kite(484, 96, "#ffc629", 18),
    `<path d="M1176 424h160v96h-160z" fill="#ffd9a8"/><path d="M1166 426l90-48 90 48z" fill="#00798c"/><path d="M1240 470h32v50h-32z" fill="#6b3a1a"/><path d="M1192 446h30v26h-30zM1290 446h30v26h-30z" fill="#bfeaf0"/><path d="M1256 378v-22" stroke="${I}" stroke-width="4"/><circle cx="1256" cy="408" r="9" fill="#ffc629"/>`,
    boat(1376, 312, "#d93a2b") + boat(1456, 342, "#6b3fa0") + palm(1392, 522, .98) + palm(1452, 524, .76),
    `<path d="M490 372q80 50 150 22t130 10 130-10" stroke="${I}" stroke-width="2.5" fill="none"/>${[[510, 386], [546, 400], [584, 404], [622, 400], [660, 390], [698, 390], [736, 398], [774, 404], [812, 406], [850, 402], [886, 396]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 7}" r="8" fill="${["#ffc629", "#ff7f6b", "#6fd6dc"][i % 3]}"/>`).join("")}`,
    `<circle cx="1392" cy="160" r="50" fill="#ffcf3a"/><g stroke="#ffcf3a" stroke-width="8" stroke-linecap="round">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<path transform="rotate(${a} 1392 160)" d="M1392 96v-16"/>`).join("")}</g>`
  ];
  const order = [14, 3, 10, 8, 7, 6, 12, 2, 13, 5, 4, 11, 9, 1, 0], lampXY = [[80, 60], [160, 120], [600, 70], [690, 130], [780, 60], [880, 120], [970, 60], [1050, 140], [560, 170], [40, 160], [840, 190], [640, 200], [1010, 210], [190, 200]];
  const box = opt.only ? WORLD[opt.only - 1].box : [0, 0, 1500, 600];
  const it = i => { const n = i + 1, on = back.includes(n), lab = `${n}. ${L3(WORLD[i].t)}`, g = `<g class="${on ? "on" : "ghost"}${opt.pop === n ? " pop" : ""}"><title>${lab}</title>${A[i]}</g>`; return !opt.only && opt.open.includes(n) ? `<a href="#stop-${n}" aria-label="${lab}">${g}</a>` : g; };
  return `<svg class="world" viewBox="${box.join(" ")}" role="${opt.only ? "img" : "group"}" aria-label="${opt.only ? L3(WORLD[opt.only - 1].t) : opt.label}">
<rect width="1500" height="600" fill="${mix("#8f8aa3", "#ffb36b", p)}"/><path d="M0 0h1500v110q-750 70-1500 0z" fill="${mix("#7d7893", "#ffd257", p)}"/>
<path d="M0 262q150-70 320-26t330-10 330 24H0z" fill="${mix("#77728c", "#c9705a", p)}"/><path d="M960 250h540v170H960z" fill="${mix("#6c7486", "#1795ab", p)}"/><path d="M1010 290h120M1180 312h140M1080 346h90M1240 276h80" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/>
<path d="M0 250h1000q40 60 30 120 200 20 470 14v216H0z" fill="${mix("#8c8794", "#8cc66a", p)}"/><path d="M1000 376q220 24 500 8v216H960q60-120 40-224z" fill="${mix("#9a96a3", "#f3d08a", p)}"/>
${order.map(it).join("")}
<path d="M0 526h1500v74H0z" fill="${mix("#5d5870", "#4b4163", p)}"/><path d="M0 563h1500" stroke="#ffe9b0" stroke-width="5" stroke-dasharray="46 40"/>
${lampXY.slice(0, lamps).map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-14-20h28l6 34q-20 10-40 0z" fill="#ff8a3d"/><path d="M-8-14h16l3 24q-11 5-22 0z" fill="#ffe27a"/></g>`).join("")}
${opt.only ? "" : `<g class="minibus" style="transform:translateX(${c * 88}px)"><path d="M20 500q0-14 14-14h100q16 0 20 16l6 30v14H20z" fill="#d93a2b"/><path d="M30 496h26v20H30zM62 496h26v20H62zM94 496h26v20H94zM126 496h12q8 0 10 8l3 12h-25z" fill="#ffe9b0"/><path d="M20 524h140" stroke="#fff1cf" stroke-width="5"/><circle cx="52" cy="548" r="13" fill="${I}"/><circle cx="130" cy="548" r="13" fill="${I}"/><circle cx="52" cy="548" r="5" fill="#fff"/><circle cx="130" cy="548" r="5" fill="#fff"/></g>`}</svg>`;
}
