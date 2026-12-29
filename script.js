(function () {
"use strict";

const SANS = "Inter, system-ui, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, monospace";
const MX = 24;
const MY = 170;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const text = (x, y, str, size, fill, extra = "") =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" fill="${fill}" ${extra}>${esc(str)}</text>`;

const mono = (x, y, str, size, fill, extra = "") =>
  `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" fill="${fill}" ${extra}>${esc(str)}</text>`;

const range = (n) => Array.from({ length: n }, (_, i) => i);

const person = (x, y, s, body, skin = "#c99a7b") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 96 Q-32 34 0 32 Q32 34 30 96 Z" fill="${body}"/><rect x="-7" y="20" width="14" height="16" fill="${skin}"/><circle cx="0" cy="8" r="18" fill="${skin}"/><path d="M-19 8 Q-18 -18 0 -16 Q20 -16 19 6 Q8 -6 -19 8Z" fill="#2b2320"/></g>`;

const garbledSign = () => `
<rect width="752" height="420" fill="#33405a"/>
<rect y="0" width="752" height="150" fill="#56688c"/>
<rect x="20" y="40" width="300" height="250" fill="#8a5a46"/>
<rect x="340" y="20" width="392" height="270" fill="#6f7687"/>
${range(5).map((i) => `<rect x="${360 + i * 74}" y="44" width="48" height="62" fill="#c9d6ea" opacity=".7"/>`).join("")}
<rect x="40" y="62" width="260" height="56" rx="4" fill="#1f2937"/>
<g stroke="#f5e6c8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M62 104V76h12q11 0 6 8q-3 5-14 5q22-2 17 8q-3 8-21 7"/>
<path d="M96 104l12-29l11 28M101 93h13"/>
<path d="M134 76v28M135 92l17-15M140 89l14 16"/>
<path d="M170 76h18M170 76v28M170 89h12M184 89q9 6-2 15"/>
<path d="M202 77l10 13l7-15M212 90q4 9-5 15"/>
<path d="M236 76q22-3 12 14q-6 8 5 14M236 76l-2 28"/>
<path d="M268 77h14l-14 14h13l-9 13"/>
</g>
<g transform="translate(372 138)"><rect width="190" height="42" fill="#e9e3d2"/>${mono(12, 29, "FRƎSH LOΛꟻS", 22, "#7a1f1f", 'font-weight="700"')}</g>
<path d="M0 186h752l-24 40H24z" fill="#b83b3b"/>
${range(9).map((i) => `<path d="M${24 + i * 82} 226l20-40h41l-20 40z" fill="#f1e8da"/>`).join("")}
<rect y="300" width="752" height="120" fill="#2a2a2f"/>
<rect x="110" y="290" width="520" height="26" fill="#a87b4f"/>
${range(9).map((i) => `<ellipse cx="${145 + i * 55}" cy="286" rx="26" ry="15" fill="#d9a05b"/><path d="M${130 + i * 55} 282l9 8M${145 + i * 55} 278l9 10" stroke="#8d5a26" stroke-width="3"/>`).join("")}
${person(200, 204, 1.05, "#2f6f62")}${person(380, 212, 1, "#c2763d", "#8d5f46")}${person(545, 206, 1.05, "#54508c", "#e0b79a")}
<rect x="110" y="316" width="520" height="104" fill="#7c5636"/>
<rect x="250" y="338" width="240" height="52" rx="6" fill="#f4f1ea"/>
${text(370, 372, "COMMUNITY BREAD DAY", 18, "#3b2a1d", 'text-anchor="middle" font-weight="700"')}
<g fill="#c99a7b"><circle cx="232" cy="290" r="11"/>${range(6).map((i) => `<rect x="${224 + i * 4}" y="270" width="3.4" height="20" rx="1.7" transform="rotate(${-28 + i * 11} 232 290)"/>`).join("")}</g>`;

const boathouse = () => {
  const house = (windows) => `
<rect x="250" y="120" width="230" height="100" fill="#a4473a"/>
<path d="M232 122L365 55L498 122Z" fill="#3b3f4a"/>
${windows.map((x) => `<rect x="${x}" y="146" width="34" height="38" fill="#ffd98a"/><path d="M${x + 17} 146v38M${x} 165h34" stroke="#5a2a20" stroke-width="3"/>`).join("")}
<rect x="345" y="170" width="40" height="50" fill="#4a2a20"/>`;
  return `
<defs><linearGradient id="c2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b7fb4"/><stop offset="1" stop-color="#f2c59b"/></linearGradient></defs>
<rect width="752" height="220" fill="url(#c2-sky)"/>
<path d="M0 220V150L90 90L170 160L270 100L360 190L520 130L610 70L752 160V220Z" fill="#40586b"/>
${house([272, 318, 396, 440])}
<rect x="560" y="70" width="6" height="150" fill="#d9d9de"/>
<path d="M566 72h58l-14 18l14 18h-58z" fill="#d4453f"/>
${range(6).map((i) => `<path d="M${50 + i * 28} 220l16-${58 + (i % 3) * 18}l16 ${58 + (i % 3) * 18}z" fill="#24453a"/>`).join("")}
<rect y="220" width="752" height="200" fill="#4d6e93"/>
<g opacity=".72" transform="translate(0 440) scale(1 -1)">
${house([282, 362, 430])}
<rect x="420" y="25" width="22" height="75" fill="#3b3f4a"/>
${range(6).map((i) => `<path d="M${50 + i * 28} 220l16-${58 + (i % 3) * 18}l16 ${58 + (i % 3) * 18}z" fill="#24453a"/>`).join("")}
</g>
<g stroke="#cfe0f2" stroke-width="2" opacity=".28">${range(12).map((i) => `<path d="M${(i * 97) % 520} ${238 + i * 15}h${90 + ((i * 41) % 120)}"/>`).join("")}</g>
<path d="M200 220h340v12H200z" fill="#6d5138"/>`;
};

const sundogs = () => `
<defs>
<linearGradient id="c4-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6ca6"/><stop offset="1" stop-color="#e8d7c4"/></linearGradient>
<radialGradient id="c4-sun"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff6cf"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>
<linearGradient id="c4-dl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fd0ff" stop-opacity="0"/><stop offset=".45" stop-color="#fff"/><stop offset=".75" stop-color="#ffd36b"/><stop offset="1" stop-color="#e2603f"/></linearGradient>
<linearGradient id="c4-dr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#8fd0ff" stop-opacity="0"/><stop offset=".45" stop-color="#fff"/><stop offset=".75" stop-color="#ffd36b"/><stop offset="1" stop-color="#e2603f"/></linearGradient>
</defs>
<rect width="752" height="420" fill="url(#c4-sky)"/>
<circle cx="376" cy="220" r="176" fill="none" stroke="#fff" stroke-width="7" opacity=".38"/>
<circle cx="376" cy="220" r="80" fill="url(#c4-sun)"/><circle cx="376" cy="220" r="22" fill="#fffdf0"/>
<ellipse cx="200" cy="220" rx="36" ry="17" fill="url(#c4-dr)"/>
<ellipse cx="552" cy="220" rx="36" ry="17" fill="url(#c4-dl)"/>
<path d="M0 220h752" stroke="#fff" stroke-width="2" opacity=".18"/>
<path d="M0 330Q130 292 260 322T520 312T752 326V420H0Z" fill="#e9eef6"/>
<path d="M0 366Q190 338 380 372T752 362V420H0Z" fill="#cfd9e8"/>
${[70, 108, 140, 636, 668, 712].map((x, i) => `<path d="M${x} 340l18-${48 + (i % 3) * 14}l18 ${48 + (i % 3) * 14}z" fill="#27424a"/>`).join("")}
${person(330, 322, 0.62, "#b33c35")}
<path d="M338 380l130 26" stroke="#8c9bb5" stroke-width="12" stroke-linecap="round" opacity=".55"/>
<path d="M112 342l96 30M672 342l-96 30" stroke="#8c9bb5" stroke-width="10" stroke-linecap="round" opacity=".45"/>`;

const chyron = () => `
<rect width="752" height="420" fill="#0f1b33"/>
<rect x="420" y="34" width="300" height="210" fill="#1d3563"/>
<g fill="#7fa4dd">${range(8).map((i) => `<rect x="${434 + i * 35}" y="${210 - ((i * 47) % 110)}" width="26" height="${30 + ((i * 47) % 110)}"/>`).join("")}</g>
${person(220, 90, 2.3, "#2c2f3a")}
<path d="M204 166l16 14l16-14l-8 52h-16z" fill="#a62d38"/>
<rect x="24" y="22" width="230" height="40" fill="#b91c1c"/>${text(38, 50, "MERIDIAN NEWS 24", 20, "#fff", 'font-weight="800"')}
<rect x="24" y="280" width="140" height="34" fill="#facc15"/>${text(34, 304, "BREAKING", 20, "#111", 'font-weight="800"')}
<rect x="24" y="314" width="704" height="56" fill="#fff"/>
<text x="38" y="353" font-family="'Times New Roman', Georgia, serif" font-size="29" font-weight="700" fill="#111">CITY TO BAN ALL PRIVATE CARS BY FRIDAY</text>
<rect y="378" width="752" height="42" fill="#111827"/>
<rect y="378" width="92" height="42" fill="#b91c1c"/>${mono(14, 405, "18:04", 17, "#fff")}
${text(108, 405, "Council opens public comment on downtown bus lane pilot  •  Vote in spring", 16, "#e5e7eb")}`;

const quoteCard = () => `
<rect width="752" height="420" fill="#111827"/>
<rect width="14" height="420" fill="#f59e0b"/>
<text x="52" y="118" font-family="Georgia, serif" font-size="130" fill="#f59e0b">“</text>
${text(62, 172, "We will close the library.", 48, "#fff", 'font-weight="800"')}
<circle cx="92" cy="272" r="38" fill="#374151"/>${person(92, 260, 0.62, "#1f2937", "#8d5f46")}
${text(150, 264, "Mayor Dana Okafor", 25, "#f4f4f5", 'font-weight="700"')}
${text(150, 296, "Northfield City Council meeting, March 3", 19, "#9ca3af")}
${mono(62, 370, "clip 00:41:17 – 00:41:19", 17, "#6b7280")}
${text(722, 396, "NORTHFIELD WATCHDOG", 16, "#f59e0b", 'text-anchor="end" font-weight="800"')}`;

const chart = () => `
<rect width="752" height="420" fill="#18090b"/>
${text(32, 58, "BURGLARIES EXPLODE", 40, "#fb7185", 'font-weight="900"')}
${text(32, 90, "Reported burglaries, Lakeport", 19, "#d4d4d8")}
<g stroke="#4b2a30" stroke-width="1">${range(4).map((i) => `<path d="M88 ${130 + i * 70}H720"/>`).join("")}</g>
${["435", "425", "415", "405"].map((v, i) => mono(72, 136 + i * 70, v, 17, "#a1a1aa", 'text-anchor="end"')).join("")}
<rect x="190" y="291" width="150" height="49" fill="#71717a"/>
<rect x="450" y="158" width="150" height="182" fill="#f43f5e"/>
${text(265, 280, "412", 24, "#fff", 'text-anchor="middle" font-weight="700"')}
${text(525, 146, "431", 24, "#fff", 'text-anchor="middle" font-weight="700"')}
${text(265, 372, "2024", 20, "#d4d4d8", 'text-anchor="middle"')}
${text(525, 372, "2025", 20, "#d4d4d8", 'text-anchor="middle"')}
${text(32, 404, "Data: Lakeport Police annual summary", 14, "#71717a")}`;

const flood = () => `
<rect width="752" height="200" fill="#7b8794"/>
<rect x="30" y="50" width="200" height="220" fill="#8d6a56"/><rect x="250" y="84" width="220" height="186" fill="#a7a08f"/><rect x="494" y="36" width="230" height="234" fill="#6d7a72"/>
${range(9).map((i) => `<rect x="${52 + (i % 3) * 58}" y="${74 + Math.floor(i / 3) * 56}" width="36" height="36" fill="#d5dde6" opacity=".75"/>`).join("")}
<rect x="262" y="104" width="196" height="40" fill="#1f3b57"/>${text(360, 131, "MILLBROOK HARDWARE", 16, "#fff", 'text-anchor="middle" font-weight="700"')}
<rect x="522" y="96" width="150" height="112" fill="#fdf3c4"/>
${text(597, 128, "MILLBROOK", 18, "#7c2d12", 'text-anchor="middle" font-weight="800"')}
${text(597, 154, "SUMMER FAIR", 18, "#7c2d12", 'text-anchor="middle" font-weight="800"')}
${text(597, 188, "JUNE 2019", 20, "#b91c1c", 'text-anchor="middle" font-weight="800"')}
<rect y="262" width="752" height="158" fill="#6f6250"/>
<g stroke="#b3a48b" stroke-width="3" opacity=".55">${range(10).map((i) => `<path d="M${(i * 131) % 640} ${280 + i * 13}q30-9 60 0t60 0"/>`).join("")}</g>
<g transform="translate(120 252)"><path d="M0 70V40l40-8l30-32h100l40 34l36 8v28z" fill="#b63a3a"/><path d="M80 8h40v26H56zM130 8h34l28 26h-62z" fill="#c8d6e2"/></g>
<path d="M110 312q40-10 80 0t80 0t80 0t60 0v30H110z" fill="#6f6250"/>
<path d="M500 330q70-22 140 0l-20 24H522z" fill="#e3a21a"/>${person(560, 270, 0.75, "#2563eb")}`;

const roadNotice = () => `
<rect width="752" height="420" fill="#e8eef3"/>
<path d="M0 250Q180 220 376 250T752 240V330Q560 350 376 325T0 345Z" fill="#8cc0e8"/>
<g stroke="#b7c2cc" stroke-width="26" fill="none"><path d="M0 130H752"/><path d="M230 0V420"/><path d="M540 0V420"/></g>
<path d="M230 130H540V420" stroke="#2563eb" stroke-width="9" stroke-dasharray="18 12" fill="none"/>
<path d="M230 130V420" stroke="#2563eb" stroke-width="9" stroke-dasharray="18 12" fill="none" opacity=".25"/>
<g transform="translate(230 286)"><circle r="34" fill="#dc2626"/><path d="M-15-15L15 15M15-15L-15 15" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>
${text(248, 40, "Oak Street", 22, "#334155", 'font-weight="700"')}
${text(558, 40, "Mill Road", 22, "#334155", 'font-weight="700"')}
${text(20, 112, "Main Street", 20, "#334155", 'font-weight="700"')}
<rect x="300" y="166" width="216" height="62" rx="10" fill="#fff" stroke="#2563eb" stroke-width="3"/>
${text(408, 192, "DETOUR", 20, "#1d4ed8", 'text-anchor="middle" font-weight="800"')}
${text(408, 216, "Use Mill Road", 18, "#0f172a", 'text-anchor="middle"')}
<rect x="24" y="356" width="360" height="48" rx="8" fill="#0f172a"/>
${text(40, 387, "Bridge closed Sat–Sun, 7am–6pm", 19, "#fff", 'font-weight="600"')}`;

const gummyVideo = () => `
<rect width="752" height="420" fill="#c7d2da"/>
<rect x="30" y="30" width="180" height="250" fill="#8d9aa8"/>
${range(5).map((i) => `<path d="M30 ${72 + i * 42}h180" stroke="#64748b" stroke-width="6"/>`).join("")}
<path d="M236 420Q238 262 376 250Q514 262 516 420Z" fill="#f8fafc"/>
<path d="M340 256l36 74l36-74z" fill="#3b82a0"/>
<rect x="352" y="214" width="48" height="46" fill="#d9a98a"/>
<ellipse cx="376" cy="160" rx="66" ry="78" fill="#e3b596"/>
<path d="M306 150Q300 70 380 74Q450 74 446 160Q420 108 376 110Q330 108 306 150Z" fill="#9ca3af"/>
<path d="M340 152h24M390 150h24" stroke="#3f2d25" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="370" cy="208" rx="24" ry="9" fill="#8f3f45"/><ellipse cx="388" cy="217" rx="24" ry="8" fill="#8f3f45" opacity=".4"/>
<circle cx="307" cy="182" r="9" fill="#facc15"/>
<path d="M452 120q14 40-6 92" stroke="#e3b596" stroke-width="7" opacity=".55" fill="none"/>
<rect x="418" y="316" width="86" height="34" fill="#fff" stroke="#1e3a8a" stroke-width="3"/>
<text x="461" y="340" font-family="${SANS}" font-size="19" font-weight="800" fill="#1e3a8a" text-anchor="middle">DꓤR. MꓷE</text>
<g transform="translate(560 120)"><rect width="140" height="190" rx="16" fill="#7c3aed"/><rect x="14" y="-22" width="112" height="28" rx="6" fill="#4c1d95"/>${text(70, 74, "MEMORY", 24, "#fff", 'text-anchor="middle" font-weight="800"')}${text(70, 104, "GUMMIES", 22, "#ddd6fe", 'text-anchor="middle" font-weight="700"')}${range(5).map((i) => `<circle cx="${30 + i * 20}" cy="150" r="11" fill="#f472b6"/>`).join("")}</g>
<rect x="24" y="330" width="330" height="44" rx="6" fill="#111827" opacity=".9"/>
${text(38, 359, "“I reversed memory loss in 7 days”", 18, "#fff", 'font-weight="600"')}
<path d="M28 396h696" stroke="#475569" stroke-width="6"/><path d="M28 396h250" stroke="#ef4444" stroke-width="6"/><circle cx="278" cy="396" r="9" fill="#ef4444"/>`;

const voiceNote = () => `
<rect width="752" height="420" fill="#0b1220"/>
<circle cx="70" cy="62" r="34" fill="#475569"/>${text(70, 74, "?", 34, "#fff", 'text-anchor="middle" font-weight="800"')}
${text(122, 56, "Unknown number", 24, "#f8fafc", 'font-weight="700"')}
${text(122, 84, "“It’s Tyler” · first message from this number", 18, "#94a3b8")}
<rect x="28" y="120" width="696" height="112" rx="24" fill="#1e293b"/>
<circle cx="84" cy="176" r="30" fill="#3b82f6"/><path d="M76 162l22 14l-22 14z" fill="#fff"/>
${range(48).map((i) => `<rect x="${136 + i * 11}" y="${156 + (i % 4) * 3}" width="6" height="${40 - (i % 4) * 6}" rx="3" fill="#7dd3fc"/>`).join("")}
${mono(704, 220, "0:19", 15, "#94a3b8", 'text-anchor="end"')}
${text(34, 266, "Words in the recording:", 17, "#94a3b8")}
${text(34, 302, "“Grandma, it’s me. I’m in trouble and I need help today.", 21, "#e2e8f0")}
${text(34, 334, "Please buy $900 in gift cards and send me the numbers.", 21, "#e2e8f0")}
${text(34, 366, "Don’t tell Mom or Dad. I’m too embarrassed.”", 21, "#e2e8f0")}`;

const closingSale = () => `
<rect width="752" height="420" fill="#a9c4d9"/>
<rect x="70" y="40" width="612" height="310" fill="#8a4b35"/>
<rect x="110" y="66" width="532" height="62" fill="#f3e7c9"/>
${text(376, 108, "HARPER & SONS WOODCRAFT", 30, "#3f2a17", 'text-anchor="middle" font-weight="800"')}
<rect x="110" y="152" width="200" height="164" fill="#d6ecf7"/><rect x="442" y="152" width="200" height="164" fill="#d6ecf7"/>
<rect x="336" y="162" width="80" height="188" fill="#2f4a3a"/>
<g fill="#7c5230"><path d="M140 250h130v14H140zM150 264h10v44h-10zM250 264h10v44h-10z"/><path d="M482 220h12v88h-12zM482 262h66v12h-66zM536 274h12v34h-12z"/></g>
<rect y="350" width="752" height="70" fill="#6b7078"/>
<rect x="346" y="240" width="60" height="26" fill="#fff"/>${text(376, 258, "OPEN", 17, "#15803d", 'text-anchor="middle" font-weight="800"')}
<g transform="rotate(-6 376 330)"><rect x="96" y="292" width="560" height="72" fill="#dc2626"/>${text(376, 340, "90% OFF · ENDS TONIGHT", 38, "#fff", 'text-anchor="middle" font-weight="900"')}</g>`;

const textAlert = () => `
<rect width="752" height="420" fill="#eef2f7"/>
<rect width="752" height="86" fill="#fff"/>
<circle cx="52" cy="43" r="26" fill="#0f766e"/>${text(52, 52, "P", 26, "#fff", 'text-anchor="middle" font-weight="800"')}
${text(92, 40, "Pine Credit Union", 23, "#0f172a", 'font-weight="700"')}
${text(92, 66, "Saved contact · 24862 · messages since 2021", 16, "#64748b")}
<rect x="28" y="112" width="620" height="92" rx="18" fill="#fff"/>
${text(48, 148, "Your March statement is ready. Sign in the way you", 20, "#0f172a")}
${text(48, 178, "usually do to view it.", 20, "#0f172a")}
<rect x="28" y="226" width="640" height="154" rx="18" fill="#fff"/>
${text(48, 262, "Safety reminder: scam texts are going around. We will", 20, "#0f172a")}
${text(48, 292, "never ask for your password or a code by text or phone.", 20, "#0f172a")}
${text(48, 322, "Not sure about a message? Call the number printed on", 20, "#0f172a")}
${text(48, 352, "the back of your card.", 20, "#0f172a")}`;

const card = (id, o, art) => `<svg class="evidence-svg" viewBox="0 0 800 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(o.alt)}">
<defs><clipPath id="${id}-clip"><rect x="${MX}" y="${MY}" width="752" height="420" rx="14"/></clipPath></defs>
<rect width="800" height="650" style="fill:var(--post-bg)"/>
<circle cx="56" cy="52" r="28" fill="${o.color}"/>
${text(56, 61, o.name.charAt(0), 26, "#0b0b0d", 'text-anchor="middle" font-weight="700"')}
${text(100, 46, o.name, 24, "", 'font-weight="700" style="fill:var(--post-text)"')}
${text(100, 74, `${o.handle} · ${o.time}`, 18, "", 'style="fill:var(--post-muted)"')}
${o.lines.map((l, i) => text(24, 116 + i * 32, l, 23, "", 'style="fill:var(--post-text)"')).join("")}
<g clip-path="url(#${id}-clip)"><g transform="translate(${MX} ${MY})">${art}</g></g>
<rect x="${MX}" y="${MY}" width="752" height="420" rx="14" fill="none" style="stroke:var(--post-line)"/>
${text(24, 626, o.stats, 18, "", 'style="fill:var(--post-muted)"')}
${mono(776, 626, "PRACTICE EXAMPLE · NOT REAL", 13, "", 'text-anchor="end" style="fill:var(--post-muted)"')}
</svg>`;

const spot = (x, y, title, detail) => ({ x: x + MX, y: y + MY, title, detail });
const make = (o) => ({ ...o, svg: card(o.id, o.post, o.art()) });

const VERDICTS = {
  authentic: { label: "Authentic", short: "Real, and shown honestly", help: "The picture and words are genuine and the post does not twist them." },
  synthetic: { label: "AI-Synthetic", short: "Made by AI or faked", help: "Something was invented or altered: a picture, a voice, words or numbers. AI means artificial intelligence, computer programs that can create realistic content." },
  misleading: { label: "Misleading Context", short: "Real material, false story", help: "The material is genuine, but the date, place, caption or cropping gives a wrong idea." }
};

const CATEGORIES = {
  social: { label: "Viral Social Media", blurb: "Amazing photos that everyone is sharing." },
  news: { label: "Breaking News & Quotes", blurb: "Headlines, quotes, charts and public notices." },
  scams: { label: "Everyday Scams", blurb: "Fake experts, urgent messages and too-good deals." }
};

const QUICK_CHECK = ["social-bread", "social-sundogs", "news-library"];

const CASES = [
  make({
    id: "social-bread", category: "social", verdict: "synthetic", title: "The Bread Giveaway",
    post: { name: "Eastside Updates", handle: "@eastside_now", time: "2h", color: "#38bdf8", lines: ["Volunteers handing out free bread at Eastgate Market", "this morning. Faith in people restored!"], stats: "♡ 24.1K    ↻ 8,302    💬 611", alt: "Social post with volunteers at a market bread stall and shop signs behind them" },
    art: garbledSign,
    info: [["Camera used", "Not recorded"], ["Date taken", "Not recorded"], ["Editing app", "Not recorded"], ["Proof of origin", "None attached"]],
    sources: [["Market events calendar", "No bread giveaway is listed this month."], ["Picture search", "No earlier copies, and no photographer is named anywhere."]],
    hint: "Look closely at the writing in the background, then at the hands.",
    clues: [spot(170, 90, "The sign spells nothing", "The shapes look like letters but do not make a word. AI picture tools can draw something that only looks like writing."), spot(466, 159, "Backwards letters", "A painted shop sign would not mix reversed letters into its words."), spot(232, 278, "Too many fingers", "Count the fingers at the edge of the table. Newer AI tools make this mistake less often, but it is still worth checking.")],
    tip: "Zoom in on background signs and hands before you share a heart-warming photo."
  }),
  make({
    id: "social-boathouse", category: "social", verdict: "synthetic", title: "Mirror Lake Boathouse",
    post: { name: "Wander Frames", handle: "@wanderframes", time: "5h", color: "#f59e0b", lines: ["Woke up at 5am for this shot of the old boathouse.", "Zero edits. Nature is unreal."], stats: "♡ 91.7K    ↻ 12.4K    💬 1,940", alt: "Red boathouse and flag beside a lake with their reflections" },
    art: boathouse,
    info: [["Camera used", "A model that does not seem to exist"], ["Date taken", "Not recorded"], ["Editing app", "Not recorded"], ["Proof of origin", "None attached"]],
    sources: [["Map and travel photos", "No matching boathouse was found."], ["Account history", "The account is nine days old and posts only dramatic scenery."]],
    hint: "Still water works like a mirror. Compare the top half with the bottom half, piece by piece.",
    clues: [spot(332, 282, "Windows do not match", "The house has four windows but the reflection shows three, in different places."), spot(431, 398, "A chimney only in the water", "The reflection has a chimney that the real roof does not."), spot(590, 300, "The flag is missing", "The tall flagpole has no reflection at all.")],
    tip: "Check reflections: everything in the mirror needs a matching object above it."
  }),
  make({
    id: "social-sundogs", category: "social", verdict: "authentic", title: "Three Suns Over the Valley",
    post: { name: "Nadia Reyes", handle: "@nreyes_photo", time: "3h", color: "#10b981", lines: ["THREE suns over Pine Hollow just now?! I have never", "seen anything like this. −18°C and worth it."], stats: "♡ 6,214    ↻ 1,108    💬 342", alt: "Winter sky with a sun, a ring of light and a bright spot on each side" },
    art: sundogs,
    info: [["Camera used", "Sony mirrorless camera"], ["Date taken", "Today, 8:47 in the morning"], ["Location", "Pine Hollow valley"], ["Proof of origin", "Signed by the camera, and the signature checks out"]],
    sources: [["Weather station", "Pine Hollow, 8:45: very cold, thin high cloud, ice crystals in the air."], ["Other witnesses", "Four unrelated people posted the same sight from different spots."]],
    hint: "Strange is not the same as fake. Check the weather and whether other people saw it.",
    clues: [spot(200, 220, "A real sky effect", "These are called sun dogs. Flat ice crystals bend sunlight and make bright spots level with the sun."), spot(560, 220, "Colors in the right order", "Both spots are reddish on the side facing the sun, as real sun dogs are."), spot(376, 46, "The ring of light", "The faint halo passes through both spots and fits the icy weather.")],
    tip: "Before calling something fake, look for a natural explanation and independent witnesses."
  }),
  make({
    id: "social-flood", category: "social", verdict: "misleading", title: "Millbrook Underwater",
    post: { name: "Storm Watch Live", handle: "@stormwatch_live", time: "12m", color: "#38bdf8", lines: ["BREAKING: Millbrook is underwater RIGHT NOW.", "Pray for them. Share to warn others."], stats: "♡ 33.6K    ↻ 27.1K    💬 2,864", alt: "Flooded street with a stranded car, a raft and a summer fair poster" },
    art: flood,
    info: [["Camera used", "Canon camera"], ["Date taken", "June 18, 2019"], ["Location", "Main Street, Millbrook"], ["Proof of origin", "None attached"]],
    sources: [["River level today", "Normal, far below flood level."], ["Newspaper archive", "The same photo ran in the Millbrook Courier on June 19, 2019."]],
    hint: "The photo may be genuine. Ask when it was taken.",
    clues: [spot(597, 184, "The poster gives the date", "The summer fair poster says June 2019."), spot(600, 72, "Old photo, new claim", "The post says the flood is happening now, but today’s river is normal.")],
    tip: "Old disaster photos come back with every new storm. Check the date first."
  }),
  make({
    id: "news-carban", category: "news", verdict: "synthetic", title: "Car Ban by Friday",
    post: { name: "Real Talk Rick", handle: "@realtalk_rick", time: "1h", color: "#facc15", lines: ["They didn’t even give us a vote!! It’s on the news", "RIGHT NOW. Screenshot this."], stats: "♡ 11.2K    ↻ 9,870    💬 4,551", alt: "Television news screenshot with a banner about a car ban" },
    art: chyron,
    info: [["File type", "Screenshot, not a video"], ["Made", "1 hour ago"], ["Editing app", "Phone markup tool"], ["Proof of origin", "None attached"]],
    sources: [["The TV station’s own record", "The 6:04 banner read: “Council weighs downtown bus lane pilot.”"], ["City council agenda", "A bus lane trial is up for comment. No car ban was proposed."]],
    hint: "Compare the big headline with the small scrolling text under it.",
    clues: [spot(380, 342, "A different style of lettering", "The big headline does not match the rest of the station’s graphics."), spot(330, 399, "The ticker disagrees", "The scrolling line talks about a bus lane and a vote in spring."), spot(96, 297, "Only a still picture", "Screenshots are easy to edit. Look for the real clip on the station’s own site.")],
    tip: "Find a headline on the publisher’s own website before believing a screenshot."
  }),
  make({
    id: "news-library", category: "news", verdict: "misleading", title: "Closing the Library",
    post: { name: "Northfield Watchdog", handle: "@nf_watchdog", time: "8h", color: "#f59e0b", lines: ["She said it out loud. Your kids lose their library.", "Remember this in November."], stats: "♡ 7,430    ↻ 5,906    💬 1,288", alt: "Quote graphic saying a mayor will close the library" },
    art: quoteCard,
    info: [["File type", "Designed quote graphic"], ["Made", "8 hours ago"], ["Taken from", "2 seconds of a 58-minute meeting"], ["Proof of origin", "None attached"]],
    sources: [["Full meeting transcript", "“We will close the library for two weekends in April to repair the roof, and then reopen with longer hours.”"], ["City notice", "Roof repair closures are scheduled for two April weekends."]],
    hint: "Did she finish her sentence? Find the full quote.",
    clues: [spot(632, 158, "The sentence was cut short", "A period was added where she kept talking, turning a short repair into a permanent closure."), spot(235, 364, "A two-second clip", "A tiny piece of a long meeting is a reason to check what came before and after.")],
    tip: "Read the whole sentence around any shocking quote."
  }),
  make({
    id: "news-burglary", category: "news", verdict: "misleading", title: "Burglaries Explode",
    post: { name: "Lakeport Alert", handle: "@lakeport_alert", time: "4h", color: "#fb7185", lines: ["Look at this chart. The city is out of control.", "Lock your doors."], stats: "♡ 9,015    ↻ 6,488    💬 977", alt: "Bar chart headlined burglaries explode comparing two years" },
    art: chart,
    info: [["File type", "Chart picture"], ["Made", "4 hours ago"], ["Numbers attached", "No"], ["Proof of origin", "None attached"]],
    sources: [["Police yearly summary", "412 burglaries in 2024 and 431 in 2025, a rise of under 5%. The ten-year average is 520."], ["Population", "The town grew by about 4% in the same year."]],
    hint: "Look at the number at the bottom of the side scale.",
    clues: [spot(60, 340, "The scale starts at 405", "Cutting off the bottom makes a small rise look several times taller."), spot(330, 46, "A dramatic headline", "“Explode” describes a rise about the same size as population growth."), spot(395, 385, "Years left out", "Only two years are shown, and both are well below the usual level.")],
    tip: "Check where a chart’s scale starts before reacting to tall bars."
  }),
  make({
    id: "news-bridge", category: "news", verdict: "authentic", title: "Bridge Closure Notice",
    post: { name: "Harbor City Public Works", handle: "@harborcity_works", time: "1d", color: "#60a5fa", lines: ["Oak Street bridge closes this weekend for repairs.", "Please use Mill Road. Details on our website."], stats: "♡ 212    ↻ 148    💬 19", alt: "Road map showing a closed bridge and a marked detour" },
    art: roadNotice,
    info: [["File type", "Map graphic from the city"], ["Posted", "Yesterday"], ["Account", "Listed on the city’s website, open since 2012"], ["Proof of origin", "Signed by the city, and the signature checks out"]],
    sources: [["City website", "The same closure, dates and detour are listed."], ["Local newspaper", "Reported the planned repairs two weeks ago."]],
    hint: "Think about who posted it, how calm it is, and whether you can confirm it elsewhere.",
    clues: [spot(232, 286, "Specific and checkable", "It names the street, the days and the hours, all of which can be confirmed."), spot(516, 170, "Helpful, not alarming", "It offers a detour and does not push anyone to react or share."), spot(394, 380, "Matches the official site", "The city’s own website lists the same details.")],
    tip: "Real notices tend to be specific, calm and confirmed by the official website."
  }),
  make({
    id: "scam-gummies", category: "scams", verdict: "synthetic", title: "The Miracle Doctor",
    post: { name: "Health Secrets Daily", handle: "Sponsored", time: "Ad", color: "#c084fc", lines: ["Top doctor reveals what pharmacies won’t tell you.", "Order before this video is banned!"], stats: "♡ 4,118    ↻ 2,977    💬 820", alt: "Video advert of a person in a white coat promoting memory gummies" },
    art: gummyVideo,
    info: [["File type", "Video advert"], ["Advertiser", "Page created last week"], ["Editing app", "Face and voice generator"], ["Proof of origin", "None attached"]],
    sources: [["Doctor licence search", "No doctor matches this name or face."], ["Health regulator", "No approved gummy reverses memory loss."]],
    hint: "Watch the mouth, the edges of the face and the name badge.",
    clues: [spot(384, 214, "Doubled lips", "The mouth has a ghost edge, a common sign of a face that was animated by software."), spot(452, 165, "A smeared face edge", "Skin color bleeds past the cheek into the background."), spot(461, 333, "A scrambled badge", "The letters on the name badge are not real."), spot(190, 352, "A miracle promise", "Claims to fix a serious health problem in days are a major warning sign.")],
    tip: "Do not buy health products from a video ad. Ask a pharmacist or doctor."
  }),
  make({
    id: "scam-voice", category: "scams", verdict: "synthetic", title: "Grandma, It’s Me",
    post: { name: "Family group share", handle: "Forwarded to you", time: "10m", color: "#f87171", lines: ["Mom just got this voice message. It sounds exactly", "like Tyler! Should she send the money?"], stats: "Voice message · 0:19", alt: "Voice message from an unknown number asking for gift cards" },
    art: voiceNote,
    info: [["Sender", "Unknown number, never contacted you before"], ["File type", "Voice recording"], ["Sound check", "A practice tool flags a computer-made voice"], ["Proof of origin", "None attached"]],
    sources: [["Call Tyler’s usual number", "He answers. He is at home and sent nothing."], ["Consumer protection advice", "Requests for gift cards and secrecy are standard scam tactics."]],
    hint: "Set aside how the voice sounds. What is it asking you to do?",
    clues: [spot(420, 58, "A new number", "Call the person on the number you already have."), spot(690, 328, "Gift cards", "Real emergencies are not paid with gift card numbers."), spot(600, 362, "Keep it secret", "Secrecy stops you from checking with someone who would spot the trick."), spot(400, 176, "A voice can be copied", "Software can imitate a voice from a short recording. A familiar sound is not proof.")],
    tip: "Agree on a family code word, and call back on a number you already know."
  }),
  make({
    id: "scam-sale", category: "scams", verdict: "misleading", title: "The Closing-Down Sale",
    post: { name: "Marlow Sale Outlet", handle: "Sponsored", time: "Ad", color: "#fbbf24", lines: ["After 40 years our family shop is closing. Everything", "must go. Thank you for supporting us."], stats: "♡ 2,340    ↻ 1,205    💬 388", alt: "Wood furniture shop front with an open sign and a large discount banner" },
    art: closingSale,
    info: [["Picture", "Unaltered photo of a shop, with a banner added"], ["Date taken", "Two years ago"], ["Advertiser", "Page created this month, based abroad"], ["Proof of origin", "None attached"]],
    sources: [["Harper & Sons Woodcraft", "The real shop is open, has no sale and does not run this page."], ["Website records", "The sale website was registered three weeks ago."]],
    hint: "Compare the name on the building with the name of the seller.",
    clues: [spot(376, 96, "Someone else’s shop", "The sign says Harper & Sons, but the seller is Marlow Sale Outlet."), spot(376, 253, "Still open", "The real business shows an ordinary open sign."), spot(376, 328, "Pressure to hurry", "A huge discount that ends tonight is meant to stop you checking.")],
    tip: "Search the shop’s name yourself before paying a stranger’s advert."
  }),
  make({
    id: "scam-alert", category: "scams", verdict: "authentic", title: "The Credit Union Reminder",
    post: { name: "A friend asks", handle: "Shared screenshot", time: "1h", color: "#2dd4bf", lines: ["Is this a scam? My bank sent it and now", "I don’t trust anything."], stats: "Text messages", alt: "Text message thread from a saved credit union contact with a safety reminder" },
    art: textAlert,
    info: [["Sender", "Saved number, matching past messages since 2021"], ["Links in message", "None"], ["Asks you for", "Nothing"], ["Proof of origin", "Text messages carry none"]],
    sources: [["Credit union website", "The same safety reminder and short number are published there."], ["Phone the number on the card", "Staff confirm they sent it to all members."]],
    hint: "Does it ask you to click, pay or reveal anything?",
    clues: [spot(520, 60, "A long-standing thread", "It arrived in the same conversation as years of ordinary messages. That helps, but senders can be faked."), spot(690, 292, "Asks for nothing", "There is no link, no payment and no request for a code."), spot(460, 354, "Invites you to verify", "It sends you to a number you already hold, which scammers avoid.")],
    tip: "Not every message is a scam. Confirm it using contact details you already trust."
  })
];

const CASE_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c]));

const STORE_KEY = "rvs-trainer-v2";

const emptyState = () => ({ cases: {}, points: 0, streak: 0, best: 0, coached: false, theme: "dark", largeText: false });

const count = (v) => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);

function sanitize(raw) {
  const state = emptyState();
  if (!raw || typeof raw !== "object") return state;
  state.points = count(raw.points);
  state.streak = count(raw.streak);
  state.best = count(raw.best);
  state.coached = raw.coached === true;
  state.theme = raw.theme === "light" ? "light" : "dark";
  state.largeText = raw.largeText === true;
  Object.entries(raw.cases || {}).forEach(([id, r]) => {
    if (r && typeof r.first === "boolean" && typeof r.latest === "boolean") {
      state.cases[id] = { first: r.first, latest: r.latest, tries: Math.max(1, count(r.tries)) };
    }
  });
  return state;
}

function loadState() {
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORE_KEY)));
  } catch {
    return emptyState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function scoreFor(confidence, correct) {
  const p = confidence / 100;
  return correct ? 40 + Math.round(400 * (0.25 - (1 - p) ** 2)) : Math.round(400 * (0.25 - p * p));
}

const createSession = (name, ids) => ({ name, ids, index: 0, results: [] });

function recordAnswer(state, session, item, choice, confidence, usedHint) {
  const correct = choice === item.verdict;
  const before = state.points;
  state.points = Math.max(0, state.points + scoreFor(confidence, correct));
  state.streak = correct ? state.streak + 1 : 0;
  state.best = Math.max(state.best, state.streak);
  const prior = state.cases[item.id];
  state.cases[item.id] = { first: prior ? prior.first : correct, latest: correct, tries: prior ? prior.tries + 1 : 1 };
  const result = { id: item.id, category: item.category, choice, confidence, correct, usedHint, points: state.points - before, repeat: Boolean(prior), first: prior ? prior.first : correct };
  session.results.push(result);
  return result;
}

const percent = (list, pick) => (list.length ? Math.round((list.filter(pick).length / list.length) * 100) : 0);

function growth(results) {
  const repeats = results.filter((r) => r.repeat);
  if (repeats.length) {
    return { kind: "repeat", size: repeats.length, before: percent(repeats, (r) => r.first), after: percent(repeats, (r) => r.correct) };
  }
  const half = Math.floor(results.length / 2);
  if (half < 2) return { kind: "none", size: results.length, before: 0, after: 0 };
  return { kind: "halves", size: half, before: percent(results.slice(0, half), (r) => r.correct), after: percent(results.slice(-half), (r) => r.correct) };
}

function calibration(results) {
  if (!results.length) return "";
  const sure = results.reduce((sum, r) => sum + r.confidence, 0) / results.length;
  const right = percent(results, (r) => r.correct);
  if (sure - right > 15) return "You felt surer than your results showed. Pause and check one more clue before deciding.";
  if (right - sure > 15) return "You did better than you expected. You can trust your checks a little more.";
  return "Your confidence matched your results well.";
}

function summarize(session, caseById) {
  const results = session.results;
  const missed = results.find((r) => !r.correct);
  return {
    total: results.length,
    right: results.filter((r) => r.correct).length,
    accuracy: percent(results, (r) => r.correct),
    points: results.reduce((sum, r) => sum + r.points, 0),
    growth: growth(results),
    calibration: calibration(results),
    takeaway: missed ? caseById[missed.id].tip : "Keep the habit: check the source before you share, even when something looks right."
  };
}

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createCarousel(root) {
  const track = root.querySelector(".slides");
  const slides = Array.from(track.children);
  const dots = root.querySelector(".dots");
  const pauseButton = root.querySelector("[data-carousel=pause]");
  let index = 0;
  let timer = 0;
  let hovering = false;
  let focused = false;
  let stopped = reducedMotion();
  let active = true;

  dots.innerHTML = slides.map((_, i) => `<button type="button" class="dot" data-slide="${i}" aria-label="Show slide ${i + 1}"></button>`).join("");

  function schedule() {
    clearTimeout(timer);
    pauseButton.textContent = stopped ? "Play slides" : "Pause slides";
    if (stopped || hovering || focused || !active) return;
    timer = setTimeout(() => go(index + 1), 7000);
  }

  function go(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((s, i) => {
      s.inert = i !== index;
      s.setAttribute("aria-hidden", String(i !== index));
    });
    Array.from(dots.children).forEach((d, i) => d.setAttribute("aria-current", String(i === index)));
    schedule();
  }

  root.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-slide]");
    if (dot) return go(Number(dot.dataset.slide));
    const control = e.target.closest("[data-carousel]");
    if (!control) return;
    if (control.dataset.carousel === "prev") go(index - 1);
    else if (control.dataset.carousel === "next") go(index + 1);
    else {
      stopped = !stopped;
      focused = false;
      hovering = false;
      schedule();
    }
  });
  root.addEventListener("pointerenter", () => { hovering = true; schedule(); });
  root.addEventListener("pointerleave", () => { hovering = false; schedule(); });
  root.addEventListener("focusin", (e) => { focused = e.target.matches(":focus-visible"); schedule(); });
  root.addEventListener("focusout", () => { focused = false; schedule(); });
  go(0);
  return { setActive(value) { active = value; schedule(); } };
}

function createMarquee(root, items) {
  const list = items.map(([kind, message]) => `<li><b>${kind}</b>${message}</li>`).join("");
  root.querySelector(".ticker-track").innerHTML = `<ul>${list}</ul><ul aria-hidden="true">${list}</ul>`;
  const button = root.querySelector("button");
  button.addEventListener("click", () => {
    const paused = root.classList.toggle("paused");
    button.textContent = paused ? "Play" : "Pause";
  });
}

function createLens({ stage, lens, content, zoom, toggle, onUse }) {
  let on = false;
  let position = null;

  function hide() {
    position = null;
    lens.hidden = true;
  }

  function move(x, y, touch = false) {
    if (!on) return;
    const width = stage.clientWidth;
    position = { x: clamp(x, 0, width), y: clamp(y, 0, stage.clientHeight) };
    lens.hidden = false;
    const size = lens.offsetWidth;
    const centre = size / 2 - lens.clientLeft;
    const scale = Number(zoom.value);
    lens.style.left = `${position.x - size / 2}px`;
    lens.style.top = `${position.y - size / 2 - (touch ? size * 0.65 : 0)}px`;
    content.style.width = `${width}px`;
    content.style.transform = `translate(${centre - position.x * scale}px, ${centre - position.y * scale}px) scale(${scale})`;
    onUse();
  }

  function set(value) {
    on = value;
    toggle.setAttribute("aria-pressed", String(value));
    stage.classList.toggle("lens-on", value);
    if (!value) hide();
  }

  function fromPointer(e) {
    const box = stage.getBoundingClientRect();
    move(e.clientX - box.left - stage.clientLeft, e.clientY - box.top - stage.clientTop, e.pointerType === "touch");
  }

  stage.addEventListener("pointermove", fromPointer);
  stage.addEventListener("pointerdown", fromPointer);
  stage.addEventListener("pointerleave", hide);
  stage.addEventListener("pointercancel", hide);
  stage.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") hide(); });
  stage.addEventListener("blur", hide);
  stage.addEventListener("keydown", (e) => {
    const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (e.key === "Escape") return hide();
    if (!moves[e.key] || !on || e.target !== stage) return;
    e.preventDefault();
    const from = position || { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
    move(from.x + moves[e.key][0] * 18, from.y + moves[e.key][1] * 18);
  });
  zoom.addEventListener("input", () => { if (position) move(position.x, position.y); });
  window.addEventListener("resize", hide);

  return {
    toggle: () => set(!on),
    set,
    reset(svg) {
      content.innerHTML = svg;
      hide();
    },
    hide
  };
}

function createTooltips(tip) {
  let owner = null;
  const hide = () => {
    tip.hidden = true;
    if (owner) owner.removeAttribute("aria-describedby");
    owner = null;
  };
  const show = (target) => {
    hide();
    owner = target;
    const host = target.closest("dialog") || document.body;
    host.appendChild(tip);
    tip.textContent = target.dataset.tip;
    tip.hidden = false;
    target.setAttribute("aria-describedby", tip.id);
    const box = target.getBoundingClientRect();
    const own = tip.getBoundingClientRect();
    tip.style.left = `${clamp(box.left + box.width / 2 - own.width / 2, 8, document.documentElement.clientWidth - own.width - 8)}px`;
    tip.style.top = `${box.top - own.height - 8 > 8 ? box.top - own.height - 8 : box.bottom + 8}px`;
  };
  const find = (e) => e.target.closest && e.target.closest("[data-tip]");
  document.addEventListener("pointerover", (e) => { const t = find(e); if (t && e.pointerType === "mouse") show(t); });
  document.addEventListener("pointerout", (e) => { if (find(e) && e.pointerType === "mouse") hide(); });
  document.addEventListener("focusin", (e) => { const t = find(e); if (t) show(t); });
  document.addEventListener("focusout", hide);
  document.addEventListener("click", (e) => { const t = find(e); if (t) show(t); else hide(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", hide, { passive: true });
}

function createCoach(box) {
  const steps = [
    ["zoom", "tool-zoom", "Turn on the Zoom Lens, then move over the picture."],
    ["info", "tool-info", "Open Photo & File Info to see when and how it was made."],
    ["source", "tool-source", "Open Original Source Check to compare it with trusted records."],
    ["answer", "verdict-form", "Now choose your answer and how sure you are."]
  ];
  let done = new Set();
  let running = false;

  function paint() {
    $$(".coach-target").forEach((el) => el.classList.remove("coach-target"));
    box.hidden = !running;
    if (!running) return;
    const current = steps.find(([key]) => !done.has(key)) || steps[steps.length - 1];
    box.querySelector("ol").innerHTML = steps.map(([key, , label]) => `<li class="${done.has(key) ? "done" : key === current[0] ? "current" : ""}">${label}</li>`).join("");
    $(`#${current[1]}`).classList.add("coach-target");
  }

  return {
    start() { done = new Set(); running = true; paint(); },
    stop() { running = false; paint(); },
    mark(key) { if (running && !done.has(key)) { done.add(key); paint(); } }
  };
}

function createHint(button, output) {
  let used = false;
  button.addEventListener("click", () => {
    used = true;
    output.textContent = button.dataset.hint;
    output.hidden = false;
    button.setAttribute("aria-expanded", "true");
  });
  return {
    reset(text) {
      used = false;
      button.dataset.hint = text;
      output.hidden = true;
      button.setAttribute("aria-expanded", "false");
    },
    used: () => used
  };
}

function createBreakdown({ pins, callout }) {
  let item = null;

  function open(i) {
    if (!item || !item.clues[i]) return;
    Array.from(pins.children).forEach((p, n) => p.setAttribute("aria-expanded", String(n === i)));
    callout.innerHTML = `<p class="eyebrow">Clue ${i + 1} of ${item.clues.length}</p><h3>${item.clues[i].title}</h3><p>${item.clues[i].detail}</p>`;
    callout.hidden = false;
  }

  pins.addEventListener("pointerover", (e) => {
    const pin = e.target.closest("[data-pin]");
    if (pin && e.pointerType === "mouse") open(Number(pin.dataset.pin));
  });

  return {
    open,
    clear() {
      item = null;
      pins.innerHTML = "";
      callout.hidden = true;
    },
    show(current) {
      item = current;
      pins.innerHTML = current.clues.map((c, i) => `<button type="button" class="pin tone-${current.verdict}" style="left:${c.x / 8}%;top:${c.y / 6.5}%" data-pin="${i}" aria-expanded="false" aria-label="Clue ${i + 1}: ${c.title}"><span>${i + 1}</span></button>`).join("");
      open(0);
    }
  };
}

const TIPS = [
  ["TIP", "Check background signs and reflections for warped letters."],
  ["FACT", "Real photos are often shared with the wrong date or place."],
  ["TIP", "A familiar voice is not proof. Call back on a number you know."],
  ["FACT", "Screenshots of headlines are easy to edit."],
  ["TIP", "Read where a chart’s scale starts."],
  ["TIP", "If a post makes you angry or afraid, pause before sharing."],
  ["FACT", "Not everything surprising is fake. Check before you dismiss it."]
];

const SESSION_NAMES = { quick: "Quick 3-Case Check", all: "All 12 Cases" };

let state = loadState();
let session = null;
let choice = null;
let answered = false;

const persist = () => { if (!saveState(state)) toast("Your progress could not be saved in this browser."); };

const carousel = createCarousel($("#hero"));
createMarquee($("#ticker"), TIPS);
createTooltips($("#tooltip"));
const coach = createCoach($("#coach"));
const hint = createHint($("#hint-button"), $("#hint-text"));
const breakdown = createBreakdown({ pins: $("#pins"), callout: $("#callout") });
const lens = createLens({ stage: $("#stage"), lens: $("#lens"), content: $("#lens-content"), zoom: $("#zoom"), toggle: $("#tool-zoom"), onUse: () => coach.mark("zoom") });

let toastTimer = 0;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

function applyPreferences() {
  const root = document.documentElement;
  root.dataset.theme = state.theme;
  root.classList.toggle("large-text", state.largeText);
  const light = state.theme === "light";
  $("#theme-toggle").setAttribute("aria-pressed", String(light));
  $("#theme-label").textContent = light ? "Dark mode" : "Light mode";
  $("#text-toggle").setAttribute("aria-pressed", String(state.largeText));
  $('meta[name="theme-color"]').content = light ? "#f8fafc" : "#05080f";
  lens.hide();
}

function showView(name) {
  $$(".view").forEach((v) => (v.hidden = v.id !== `view-${name}`));
  carousel.setActive(name === "home");
  if (name !== "home") $$("[data-section]").forEach((a) => a.removeAttribute("aria-current"));
}

function goSection(id) {
  session = null;
  coach.stop();
  renderLibrary();
  showView("home");
  const target = id === "top" ? null : $(`#${id}`);
  if (target) target.scrollIntoView();
  else window.scrollTo({ top: 0, behavior: "instant" });
  $$("[data-section]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.section === id));
}

function renderLibrary() {
  $("#library").innerHTML = CASES.map((c, i) => {
    const record = state.cases[c.id];
    const status = record ? (record.latest ? "Solved" : "Try again") : "Not tried";
    return `<li><button type="button" class="case ${record ? (record.latest ? "solved" : "missed") : ""}" data-case="${c.id}"><span class="mono">Case ${i + 1}</span><strong>${record ? c.title : CATEGORIES[c.category].label}</strong><span>${status}</span></button></li>`;
  }).join("");
  const tried = Object.entries(state.cases).filter(([id]) => CASE_BY_ID[id]).map(([, r]) => r);
  $("#progress-line").textContent = tried.length
    ? `${tried.length} of ${CASES.length} cases tried · ${percent(tried, (r) => r.latest)}% correct on latest tries · ${state.points} points · best streak ${state.best}`
    : "Your progress will appear here and stays on this device.";
}

function start(name, ids) {
  session = createSession(name, ids);
  showView("play");
  openCase();
}

function startMode(mode) {
  if (mode === "quick") return start(SESSION_NAMES.quick, QUICK_CHECK);
  if (mode === "all") return start(SESSION_NAMES.all, CASES.map((c) => c.id));
  start(CATEGORIES[mode].label, CASES.filter((c) => c.category === mode).map((c) => c.id));
}

const currentCase = () => CASE_BY_ID[session.ids[session.index]];

function openCase() {
  const item = currentCase();
  choice = null;
  answered = false;
  breakdown.clear();
  $("#evidence").innerHTML = item.svg;
  lens.reset(item.svg);
  lens.set(!window.matchMedia("(pointer: coarse)").matches);
  hint.reset(item.hint);
  $("#session-name").textContent = `${session.name} · case ${session.index + 1} of ${session.ids.length}`;
  $("#case-title").textContent = "Is this post what it claims to be?";
  $("#session-progress span").style.width = `${(session.index / session.ids.length) * 100}%`;
  $("#verdict-form").hidden = false;
  $("#debrief").hidden = true;
  $("#hint-box").hidden = false;
  $("#submit").disabled = true;
  $$("[data-verdict]").forEach((b) => b.setAttribute("aria-pressed", "false"));
  paintStakes();
  if (session.index === 0 && !state.coached) coach.start();
  else coach.stop();
  window.scrollTo({ top: 0, behavior: "instant" });
  $("#case-title").focus({ preventScroll: true });
}

function choose(key) {
  if (!session || answered) return;
  choice = key;
  $$("[data-verdict]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.verdict === key)));
  $("#submit").disabled = false;
}

function paintStakes() {
  const sure = Number($("#confidence").value);
  $("#confidence-value").textContent = `${sure}% sure`;
  $("#stakes").textContent = `If right: +${scoreFor(sure, true)} points. If wrong: ${scoreFor(sure, false)} points.`;
}

function submit() {
  if (!choice || answered) return;
  const item = currentCase();
  const result = recordAnswer(state, session, item, choice, Number($("#confidence").value), hint.used());
  answered = true;
  state.coached = true;
  persist();
  coach.stop();
  lens.set(false);
  breakdown.show(item);
  $("#case-title").textContent = item.title;
  $("#verdict-form").hidden = true;
  $("#hint-box").hidden = true;
  const last = session.index === session.ids.length - 1;
  $("#debrief").innerHTML = `
<div class="result tone-${item.verdict}"><p class="eyebrow">${result.correct ? "You got it" : "Not this time"}</p><h2>${VERDICTS[item.verdict].label}</h2><p>${VERDICTS[item.verdict].short}.</p><p class="muted">You chose ${VERDICTS[result.choice].label} at ${result.confidence}% sure.</p><p class="mono">${result.points >= 0 ? "+" : ""}${result.points} points</p></div>
<h3>What gave it away</h3>
<ol class="clues">${item.clues.map((c, i) => `<li><button type="button" data-pin="${i}"><b>${i + 1}</b><span>${c.title}</span></button></li>`).join("")}</ol>
<p class="takeaway"><strong>Remember:</strong> ${item.tip}</p>
<button type="button" class="btn primary block" data-action="next" id="next-button">${last ? "See my results" : "Next case"}</button>`;
  $("#debrief").hidden = false;
  $("#next-button").focus({ preventScroll: true });
}

function next() {
  if (!session || !answered) return;
  session.index += 1;
  if (session.index < session.ids.length) openCase();
  else showSummary();
}

function showSummary() {
  const s = summarize(session, CASE_BY_ID);
  const g = s.growth;
  const headline = g.kind === "none" ? "Play again to measure it" : g.after === g.before ? `Holding steady at ${g.after}%` : `Accuracy ${g.after > g.before ? "rose" : "fell"} from ${g.before}% to ${g.after}%`;
  const note = {
    repeat: `Compares your very first try with today’s try on the ${g.size} case${g.size === 1 ? "" : "s"} you had seen before. Remembering answers can raise this.`,
    halves: `Compares your first ${g.size} answer${g.size === 1 ? "" : "s"} with your last ${g.size} in this session. Cases differ, so treat it as a rough guide.`,
    none: "This set is too short to compare on the first try. Choose Practice these again to see your first and second tries side by side."
  }[g.kind];
  const bar = (label, value) => `<div class="meter"><div><span>${label}</span><span class="mono">${value}%</span></div><div class="bar"><span style="width:${value}%"></span></div></div>`;
  const ids = session.ids;
  const name = session.name;
  $("#summary").innerHTML = `
<p class="eyebrow">Training Results Card · ${name}</p>
<h1 id="summary-title" tabindex="-1">${s.right} of ${s.total} correct</h1>
<div class="result-grid">
<div class="stat"><span>Accuracy</span><strong class="mono">${s.accuracy}%</strong><p class="muted">${s.points >= 0 ? "+" : ""}${s.points} points this session</p></div>
<div class="stat"><span>Skill growth</span><strong>${headline}</strong>${g.kind === "none" ? "" : bar("First attempts", g.before) + bar("Latest attempts", g.after)}<p class="muted">${note}</p></div>
</div>
<p class="takeaway"><strong>Your takeaway:</strong> ${s.takeaway}</p>
<p>${s.calibration}</p>
<div class="actions"><button type="button" class="btn primary" id="again">Practice these again</button><button type="button" class="btn" data-section="practice">Choose another set</button></div>`;
  $("#again").addEventListener("click", () => start(name, ids));
  showView("summary");
  window.scrollTo({ top: 0, behavior: "instant" });
  $("#summary-title").focus({ preventScroll: true });
}

function openDialog(id) {
  lens.hide();
  const dialog = $(id);
  if (!dialog.open) dialog.showModal();
}

function openRecords(dialogId, listId, rows, key) {
  $(listId).innerHTML = rows.map(([label, value]) => `<div class="record"><dt>${label}</dt><dd>${value}</dd></div>`).join("");
  coach.mark(key);
  openDialog(dialogId);
}

const actions = {
  theme: () => { state.theme = state.theme === "dark" ? "light" : "dark"; applyPreferences(); persist(); },
  "large-text": () => { state.largeText = !state.largeText; applyPreferences(); persist(); },
  help: () => openDialog("#help-dialog"),
  zoom: () => lens.toggle(),
  info: () => openRecords("#info-dialog", "#info-list", currentCase().info, "info"),
  source: () => openRecords("#source-dialog", "#source-list", currentCase().sources, "source"),
  next,
  exit: () => goSection("practice"),
  "skip-guide": () => { coach.stop(); state.coached = true; persist(); },
  "ask-reset": () => openDialog("#reset-dialog"),
  reset: () => {
    state = { ...emptyState(), theme: state.theme, largeText: state.largeText };
    persist();
    renderLibrary();
    $("#reset-dialog").close();
    toast("Your progress was cleared.");
  }
};

document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action],[data-section],[data-mode],[data-case],[data-verdict],[data-pin],[data-close]");
  if (!target) return;
  const data = target.dataset;
  if ("close" in data) return target.closest("dialog").close();
  if (data.action) return actions[data.action]();
  if (data.section) { e.preventDefault(); return goSection(data.section); }
  if (data.mode) return startMode(data.mode);
  if (data.case) return start("Single Case", [data.case]);
  if (data.verdict) return choose(data.verdict);
  if (data.pin !== undefined) return breakdown.open(Number(data.pin));
});

$$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));
$("#verdict-form").addEventListener("submit", (e) => { e.preventDefault(); submit(); });
$("#confidence").addEventListener("input", paintStakes);

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || $("#view-play").hidden || document.querySelector("dialog[open]")) return;
  const index = ["1", "2", "3"].indexOf(e.key);
  if (index >= 0) choose(Object.keys(VERDICTS)[index]);
});

$("#verdicts").innerHTML = Object.entries(VERDICTS).map(([key, v], i) =>
  `<div class="verdict-row tone-${key}"><button type="button" class="verdict" data-verdict="${key}" aria-pressed="false"><strong>${i + 1}. ${v.label}</strong><span>${v.short}</span></button><button type="button" class="help-dot" data-tip="${v.help}" aria-label="What does ${v.label} mean?">?</button></div>`
).join("");

applyPreferences();
renderLibrary();
showView("home");
})();
