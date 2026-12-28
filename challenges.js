(function () {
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

  const card = (id, o, art) => `<svg class="evidence-svg" viewBox="0 0 800 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(o.alt)}">
<defs><clipPath id="${id}-clip"><rect x="${MX}" y="${MY}" width="752" height="420" rx="14"/></clipPath></defs>
<rect width="800" height="650" fill="#17181c"/>
<circle cx="56" cy="52" r="28" fill="${o.color}"/>
${text(56, 61, o.name.charAt(0), 26, "#0b0b0d", 'text-anchor="middle" font-weight="700"')}
${text(100, 46, o.name, 24, "#f4f4f5", 'font-weight="700"')}
${text(100, 74, `${o.handle} · ${o.time}`, 18, "#8b8b95")}
${text(776, 48, o.tag || "POST", 14, "#8b8b95", 'text-anchor="end" letter-spacing="2" font-weight="600"')}
${o.lines.map((l, i) => text(24, 116 + i * 32, l, 23, "#e4e4e7")).join("")}
<g clip-path="url(#${id}-clip)"><g transform="translate(${MX} ${MY})">${art}</g></g>
<rect x="${MX}" y="${MY}" width="752" height="420" rx="14" fill="none" stroke="#2f3037"/>
${text(24, 626, o.stats, 18, "#8b8b95")}
${mono(776, 626, "SIMULATED TRAINING EXAMPLE", 12, "#6b6b75", 'text-anchor="end"')}
</svg>`;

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

  const plaza = () => `
<defs><linearGradient id="c3-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa6d8"/><stop offset="1" stop-color="#cfe6f4"/></linearGradient></defs>
<rect width="752" height="220" fill="url(#c3-sky)"/>
<circle cx="80" cy="62" r="30" fill="#fff3b0"/><circle cx="80" cy="62" r="46" fill="#fff3b0" opacity=".3"/>
<rect y="200" width="752" height="220" fill="#d8c9ac"/>
<g stroke="#bba987" stroke-width="2">${range(9).map((i) => `<path d="M376 200L${-240 + i * 155} 420"/>`).join("")}<path d="M0 240h752M0 300h752M0 372h752"/></g>
<g fill="#000" opacity=".32">
<path d="M150 318L178 318L370 372L340 384Z"/>
<path d="M352 300L400 300L200 352L170 340Z"/>
<path d="M588 322L616 322L640 416L606 416Z"/>
</g>
<path d="M150 318V120l14-22l14 22v198z" fill="#eee6d6"/><path d="M164 98l14 22v198h-14z" fill="#b9ad96"/>
<path d="M352 300V96q24-16 48 0v204h-14V150q-10-28-20 0v150z" fill="#e7ddc8"/>
<path d="M588 322V140h28v182z" fill="#eee6d6"/><rect x="578" y="126" width="48" height="16" fill="#cabd9f"/><circle cx="602" cy="104" r="22" fill="#8a6f45"/>
<rect x="454" y="84" width="96" height="156" fill="#c6b697"/><path d="M472 240v-90q30-48 60 0v90z" fill="#cfe6f4"/>
${person(280, 318, 0.75, "#3d4f75")}${person(490, 306, 0.68, "#96424a", "#8d5f46")}
<ellipse cx="268" cy="392" rx="46" ry="9" fill="#000" opacity=".3" transform="rotate(18 280 390)"/>`;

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

  const infographic = () => `
<rect width="752" height="420" fill="#f4f1e8"/>
<rect width="752" height="76" fill="#14324a"/>
${text(32, 48, "HARBOR CITY RECYCLING: COLLAPSE?", 28, "#fff", 'font-weight="800"')}
${text(32, 118, "Share of household waste recycled", 20, "#374151", 'font-weight="600"')}
${[["2022", 38, 340], ["2023", 40, 358], ["2024", 41, 367]].map((r, i) => `${text(32, 164 + i * 52, r[0], 20, "#374151")}<rect x="100" y="${142 + i * 52}" width="${r[2]}" height="30" fill="#4b7f9f"/>${text(112 + r[2], 165 + i * 52, `${r[1]}%`, 22, "#14324a", 'font-weight="700"')}`).join("")}
${text(32, 320, "2025", 20, "#374151")}<rect x="100" y="298" width="376" height="30" fill="#c2410c"/>
<text x="488" y="324" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#b91c1c">12%</text>
${text(32, 376, "Source: Harbor City Sanitation Dept., Annual Report 2025, p. 14", 15, "#6b7280")}
${text(32, 402, "Graphic by @CityTruthDaily", 13, "#9ca3af")}`;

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
${text(108, 405, "Council opens public comment on downtown bus lane pilot  •  Vote expected in spring", 16, "#e5e7eb")}`;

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

  const wildfire = () => `
<defs><linearGradient id="c10-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2316"/><stop offset=".6" stop-color="#d9641e"/><stop offset="1" stop-color="#ffb55a"/></linearGradient></defs>
<rect width="752" height="420" fill="url(#c10-sky)"/>
<circle cx="560" cy="112" r="30" fill="#ff5a36"/>
<g fill="#3b2a27" opacity=".55"><ellipse cx="150" cy="80" rx="190" ry="54"/><ellipse cx="300" cy="140" rx="170" ry="44"/><ellipse cx="90" cy="160" rx="110" ry="50"/></g>
<path d="M0 300L130 180L240 270L390 150L520 280L640 200L752 270V420H0Z" fill="#2a1a17"/>
<path d="M120 200l30 26l22 8M390 160l26 34l34 24" stroke="#ff8a1f" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M280 420L362 290h30L500 420Z" fill="#3f3a3a"/><path d="M376 300v18M377 336v24M379 378v34" stroke="#f6d365" stroke-width="5"/>
<rect x="110" y="286" width="8" height="90" fill="#8b8b8b"/><rect x="240" y="286" width="8" height="90" fill="#8b8b8b"/>
<rect x="84" y="242" width="194" height="70" rx="6" fill="#14603a" stroke="#fff" stroke-width="3"/>
${text(181, 270, "SR-88 NORTH", 18, "#fff", 'text-anchor="middle" font-weight="700"')}
${text(181, 298, "Alder Pass  4 mi", 18, "#fff", 'text-anchor="middle"')}
<g transform="translate(540 330)"><rect width="110" height="44" rx="10" fill="#1f2937"/><rect x="18" y="-22" width="70" height="28" rx="8" fill="#374151"/><circle cx="24" cy="46" r="13" fill="#0a0a0a"/><circle cx="86" cy="46" r="13" fill="#0a0a0a"/><rect x="36" y="18" width="42" height="15" fill="#f4f4f5"/>${mono(57, 30, "ORX·214", 9, "#111", 'text-anchor="middle"')}</g>`;

  const queue = () => `
<rect width="752" height="420" fill="#8fa9c4"/>
<rect x="40" y="30" width="672" height="290" fill="#d8d0c0"/>
${range(6).map((i) => `<rect x="${74 + i * 108}" y="54" width="62" height="54" fill="#54677f"/>`).join("")}
<rect x="190" y="130" width="372" height="72" fill="#171717" stroke="#facc15" stroke-width="5"/>
${text(376, 160, "THE NORTHERN LIGHTS — LIVE", 20, "#fde68a", 'text-anchor="middle" font-weight="800"')}
${text(376, 188, "TICKETS ON SALE SAT 9AM", 19, "#fff", 'text-anchor="middle" font-weight="700"')}
<rect x="80" y="214" width="130" height="106" fill="#31445c"/>${text(145, 234, "CIVIC BANK", 17, "#fff", 'text-anchor="middle" font-weight="800"')}${text(145, 252, "Closed weekends", 13, "#cbd5e1", 'text-anchor="middle"')}
<rect x="540" y="214" width="120" height="106" fill="#3a2b22"/>${text(600, 244, "BOX OFFICE", 16, "#fde68a", 'text-anchor="middle" font-weight="800"')}
<rect y="320" width="752" height="100" fill="#66676d"/>
${range(9).map((i) => person(130 + i * 56, 266 + (i % 2) * 8, 0.82, ["#2f6f62", "#7c3a58", "#35518c", "#8a5a1f"][i % 4], ["#c99a7b", "#8d5f46", "#e0b79a"][i % 3])).join("")}
<path d="M172 352h46v30h-46z" fill="#dc2626"/><path d="M340 360q22-22 44 0v24h-44z" fill="#1d4ed8"/>`;

  const drill = () => `
<rect width="752" height="200" fill="#9db4c9"/>
<rect x="60" y="56" width="420" height="200" fill="#b9b2a6"/>
${range(10).map((i) => `<rect x="${86 + (i % 5) * 78}" y="${80 + Math.floor(i / 5) * 62}" width="46" height="40" fill="#46586d"/>`).join("")}
<rect y="256" width="752" height="164" fill="#4b4d53"/>
<path d="M522 250v-88l74-42l74 42v88z" fill="#f4d03f"/><path d="M560 250v-58q36-30 72 0v58z" fill="#3a3a3a"/>
${[150, 270, 390].map((x) => `${person(x, 236, 1.1, "#eab308", "#cbd5e1")}<rect x="${x - 17}" y="236" width="34" height="17" rx="6" fill="#111827"/>`).join("")}
<rect x="248" y="296" width="44" height="22" fill="#fff"/>${text(270, 312, "EVAL", 14, "#111", 'text-anchor="middle" font-weight="800"')}
<g transform="translate(470 290)"><rect width="200" height="56" fill="#fff" stroke="#111" stroke-width="3"/>${text(100, 26, "EXERCISE AREA", 18, "#b91c1c", 'text-anchor="middle" font-weight="800"')}${text(100, 46, "County readiness drill", 14, "#111", 'text-anchor="middle"')}</g>
${[60, 130, 350, 420, 700].map((x) => `<path d="M${x} 396l16-46l16 46z" fill="#f97316"/><rect x="${x + 8}" y="370" width="17" height="6" fill="#fff"/>`).join("")}`;

  const hs = (x, y, title, detail) => ({ x, y, title, detail });
  const mp = (x, y, title, detail) => hs(x + MX, y + MY, title, detail);

  const make = (o) => ({ ...o, svg: card(o.id, o.post, o.art()) });

  window.CATEGORIES = {
    visual: "Visual Artifacts",
    quote: "Quote Manipulation",
    framing: "Misleading Framing"
  };

  window.VERDICTS = {
    authentic: { label: "Authentic", short: "Real media, fairly presented", icon: "shield-check" },
    synthetic: { label: "AI-Synthetic", short: "Pixels, words or numbers were fabricated or altered", icon: "bot" },
    misleading: { label: "Misleading Context", short: "Real material, deceptive presentation", icon: "triangle-alert" }
  };

  window.MODULES = [
    { id: "visual", title: "Module 1: Read the Pixels", blurb: "Text, reflections, shadows, and one real oddity.", ids: ["v1", "v2", "v4", "v3"] },
    { id: "quote", title: "Module 2: Words Under Glass", blurb: "Doctored figures, fake chyrons, trimmed quotes, bent charts.", ids: ["q1", "q2", "q3", "q4"] },
    { id: "framing", title: "Module 3: True Picture, False Story", blurb: "Genuine images wearing the wrong date, place or caption.", ids: ["f1", "f2", "f3", "f4"] }
  ];

  window.CHALLENGES = [
    make({
      id: "v1", category: "visual", verdict: "synthetic", title: "The Bread Giveaway",
      post: { name: "Eastside Updates", handle: "@eastside_now", time: "2h", color: "#22d3ee", lines: ["Volunteers handing out free bread at Eastgate Market", "this morning. Faith in people restored!"], stats: "♡ 24.1K    ↻ 8,302    💬 611", alt: "A social post showing volunteers at a market stall with bread, shop signs behind them" },
      art: garbledSign,
      exif: [["Camera", "Not recorded"], ["Lens", "Not recorded"], ["Captured", "Not recorded"], ["Software", "Not recorded"], ["File", "1536 × 1024 PNG"], ["C2PA", "No Content Credentials"]],
      wire: [["Local desk", "No bread giveaway listed on the Eastgate Market events calendar this month."], ["Image search", "No earlier copies found. No photographer is credited anywhere."]],
      hotspots: [
        mp(170, 90, "Letter-like shapes, no word", "The main shop sign has strokes that resemble letters but spell nothing. Image generators can produce texture that looks like writing."),
        mp(466, 159, "Mirrored and foreign glyphs", "The second sign mixes reversed characters into otherwise English words. A painted sign would not do this by accident."),
        mp(232, 278, "Six-fingered hand", "Count the fingers at the left edge of the table. Anatomy errors are a classic tell, though newer generators make them less often.")
      ],
      lesson: "Zoom into background text and hands first. A missing provenance record proves nothing by itself, but it removes a reason to trust."
    }),
    make({
      id: "v2", category: "visual", verdict: "synthetic", title: "Mirror Lake Boathouse",
      post: { name: "Wander Frames", handle: "@wanderframes", time: "5h", color: "#f59e0b", lines: ["Woke up at 5am for this shot of the old boathouse.", "Zero edits. Nature is unreal."], stats: "♡ 91.7K    ↻ 12.4K    💬 1,940", alt: "A red boathouse and flag beside a lake with their reflections" },
      art: boathouse,
      exif: [["Camera", "“ProShot X” (unknown model)"], ["Lens", "0 mm f/0.0"], ["Captured", "Not recorded"], ["Software", "Not recorded"], ["File", "2048 × 1152 JPEG"], ["C2PA", "No Content Credentials"]],
      wire: [["Image search", "No matching boathouse found in mapping or travel photo archives."], ["Account history", "Account is nine days old and posts only dramatic landscapes."]],
      hotspots: [
        mp(332, 282, "Windows do not match", "The building has four windows but its reflection shows three, in different positions. Still water mirrors geometry point for point."),
        mp(431, 398, "A chimney that only exists in water", "The reflection includes a chimney that the real roof does not have."),
        mp(590, 300, "The flag vanished", "A tall flagpole stands at the water’s edge yet casts no reflection at all.")
      ],
      lesson: "Trace vertical lines from objects down into water or glass. Every reflected feature needs a source directly above it."
    }),
    make({
      id: "v3", category: "visual", verdict: "synthetic", title: "The Lost Plaza",
      post: { name: "Hidden Atlas", handle: "@hidden.atlas", time: "1d", color: "#a78bfa", lines: ["This ancient plaza was just reopened after 80 years.", "Why is nobody talking about it?"], stats: "♡ 57.3K    ↻ 19.8K    💬 2,205", alt: "A sunlit stone plaza with an obelisk, arch, statue column and two visitors" },
      art: plaza,
      exif: [["Camera", "Not recorded"], ["Lens", "Not recorded"], ["Captured", "Not recorded"], ["Software", "diffusion-render 4.2"], ["File", "1792 × 1024 WEBP"], ["C2PA", "No Content Credentials"]],
      wire: [["Heritage register", "No plaza reopening recorded by any heritage body in the simulated archive."], ["Image search", "Earliest copy is a post in an AI art community."]],
      hotspots: [
        mp(270, 355, "Shadows point right", "With one sun at upper left, this shadow direction is plausible on its own."),
        mp(235, 338, "Shadows point left", "The arch beside it throws its shadow toward the sun. One light source cannot do both."),
        mp(502, 250, "A building with no shadow", "This solid block has no shadow and no contact darkening, so it seems pasted onto the ground.")
      ],
      lesson: "Outdoors there is one sun. Compare shadow directions across several objects; wildly opposing angles are physically impossible on flat ground."
    }),
    make({
      id: "v4", category: "visual", verdict: "authentic", title: "Three Suns Over the Valley",
      post: { name: "Nadia Reyes", handle: "@nreyes_photo", time: "3h", color: "#10b981", lines: ["THREE suns over Pine Hollow just now?! I have never", "seen anything like this. −18°C and worth it."], stats: "♡ 6,214    ↻ 1,108    💬 342", alt: "A winter sky with a sun, a ring of light and a bright spot on each side above snow" },
      art: sundogs,
      exif: [["Camera", "Sony α7 IV"], ["Lens", "20 mm f/1.8"], ["Exposure", "1/4000 s · f/8 · ISO 100"], ["Captured", "Today 08:47 local"], ["GPS", "Pine Hollow valley"], ["C2PA", "Signed at capture · signature valid"]],
      wire: [["Weather station", "Pine Hollow 08:45: −18 °C, thin cirrostratus, ice crystals reported."], ["Other witnesses", "Four unrelated accounts posted the same display from different angles."]],
      hotspots: [
        mp(200, 220, "Sun dog at the sun’s height", "Parhelia are real. Plate-shaped ice crystals bend light about 22° to each side, level with the sun."),
        mp(560, 220, "Red side faces the sun", "Both bright spots are reddish on the inner edge and pale outward, as refraction predicts."),
        mp(376, 46, "The 22° halo", "The faint ring passes through both spots. The physics is consistent and matches the weather record.")
      ],
      lesson: "Strange is not the same as fake. Check whether a known natural effect explains it, then look for independent witnesses and intact provenance."
    }),
    make({
      id: "q1", category: "quote", verdict: "synthetic", title: "The Recycling Collapse",
      post: { name: "City Truth Daily", handle: "@CityTruthDaily", time: "6h", color: "#fb7185", lines: ["They spent MILLIONS and recycling crashed to 12%.", "Share before this gets taken down."], stats: "♡ 18.9K    ↻ 14.2K    💬 3,017", alt: "An infographic showing recycling rates by year with 2025 labelled twelve percent" },
      art: infographic,
      exif: [["Type", "Exported graphic"], ["Created", "6 hours ago"], ["Software", "Generic image editor"], ["Layers", "Text layer re-saved twice"], ["C2PA", "No Content Credentials"]],
      wire: [["Primary source", "Sanitation Dept. Annual Report 2025, p. 14: “Household recycling rate: 42%.”"], ["Department notice", "No correction or revision has been issued to that figure."]],
      hotspots: [
        mp(515, 312, "Number does not match the source", "The cited report says 42%, not 12%."),
        mp(430, 312, "Bar length gives it away", "The 2025 bar is the longest on the chart, which fits about 42%. A 12% bar would be under a third as long."),
        mp(515, 345, "Different typeface", "Only the dramatic figure is set in a serif font. Mismatched type often marks an edited label.")
      ],
      lesson: "Open the cited source and find the number. Then check that the picture’s proportions agree with its own labels."
    }),
    make({
      id: "q2", category: "quote", verdict: "synthetic", title: "Car Ban by Friday",
      post: { name: "Real Talk Rick", handle: "@realtalk_rick", time: "1h", color: "#facc15", lines: ["They didn’t even give us a vote!! It’s on the news", "RIGHT NOW. Screenshot this."], stats: "♡ 11.2K    ↻ 9,870    💬 4,551", alt: "A television news screenshot with a breaking banner about a car ban" },
      art: chyron,
      exif: [["Type", "Screenshot"], ["Created", "1 hour ago"], ["Software", "Mobile markup editor"], ["Source video", "None attached"], ["C2PA", "No Content Credentials"]],
      wire: [["Broadcaster log", "Meridian 18:04 banner read: “COUNCIL WEIGHS DOWNTOWN BUS LANE PILOT.”"], ["Council agenda", "Public comment on a bus lane pilot. No private car ban proposed."]],
      hotspots: [
        mp(380, 342, "Wrong font in the banner", "The headline uses a serif face unlike the rest of the station graphics."),
        mp(330, 399, "Ticker tells another story", "The crawl describes a bus lane pilot and a spring vote, contradicting the banner."),
        mp(96, 297, "Screenshot without a clip", "A still image of a broadcast is easy to edit. Look for the actual video on the outlet’s own channel.")
      ],
      lesson: "Never trust a screenshot of a headline. Find it on the publisher’s own site or video archive."
    }),
    make({
      id: "q3", category: "quote", verdict: "misleading", title: "Closing the Library",
      post: { name: "Northfield Watchdog", handle: "@nf_watchdog", time: "8h", color: "#f59e0b", lines: ["She said it out loud. Your kids lose their library.", "Remember this in November."], stats: "♡ 7,430    ↻ 5,906    💬 1,288", alt: "A quote card attributing a statement about closing the library to a mayor" },
      art: quoteCard,
      exif: [["Type", "Quote graphic"], ["Created", "8 hours ago"], ["Software", "Design template tool"], ["Source clip", "2 seconds of a 58-minute meeting"], ["C2PA", "No Content Credentials"]],
      wire: [["Official transcript 00:41:17", "“We will close the library for two weekends in April to repair the roof, and then reopen with longer hours.”"], ["City notice", "Roof repair closure scheduled for April 12–13 and 19–20."]],
      hotspots: [
        mp(632, 158, "Period where the sentence continued", "The quote is cut mid-sentence and given a full stop, turning a two-weekend repair into a permanent closure."),
        mp(235, 364, "A two-second clip", "An extremely short excerpt from a long meeting is a cue to find what came before and after.")
      ],
      lesson: "The words can be real and the meaning false. Read the full sentence, and the ones around it."
    }),
    make({
      id: "q4", category: "quote", verdict: "misleading", title: "Burglaries Explode",
      post: { name: "Lakeport Alert", handle: "@lakeport_alert", time: "4h", color: "#f43f5e", lines: ["Look at this chart. The city is out of control.", "Lock your doors."], stats: "♡ 9,015    ↻ 6,488    💬 977", alt: "A bar chart headlined burglaries explode comparing 2024 and 2025" },
      art: chart,
      exif: [["Type", "Chart export"], ["Created", "4 hours ago"], ["Software", "Spreadsheet application"], ["Data file", "Not attached"], ["C2PA", "No Content Credentials"]],
      wire: [["Police summary", "Burglaries: 412 in 2024, 431 in 2025, up 4.6%. Ten-year average: 520."], ["Context", "Lakeport’s population grew 3.9% over the same year."]],
      hotspots: [
        mp(60, 340, "Axis starts at 405", "Cutting off the bottom makes a 4.6% rise look nearly four times taller."),
        mp(330, 46, "Loaded headline", "“Explode” describes a change that is close to population growth."),
        mp(395, 385, "Missing history", "Only two years are shown. Both are well below the ten-year average.")
      ],
      lesson: "Check where the axis begins, work out the percentage change, and ask what years were left out."
    }),
    make({
      id: "f1", category: "framing", verdict: "misleading", title: "Millbrook Underwater",
      post: { name: "Storm Watch Live", handle: "@stormwatch_live", time: "12m", color: "#38bdf8", lines: ["BREAKING: Millbrook is underwater RIGHT NOW.", "Pray for them. Share to warn others."], stats: "♡ 33.6K    ↻ 27.1K    💬 2,864", alt: "A flooded main street with a stranded car, a rescue raft and a fair poster" },
      art: flood,
      exif: [["Camera", "Canon EOS 80D"], ["Lens", "24 mm f/2.8"], ["Captured", "2019-06-18 14:22"], ["GPS", "Millbrook, Main St"], ["C2PA", "No Content Credentials"]],
      wire: [["River gauge", "Millbrook River today: 1.1 m, well below the 3.0 m flood stage."], ["Archive", "Same photograph published 19 June 2019 by the Millbrook Courier."]],
      hotspots: [
        mp(597, 184, "Poster dates the scene", "The fair poster reads June 2019."),
        mp(600, 72, "Summer scene, winter post", "The post claims a flood happening now, but the gauge is normal and the picture is years old.")
      ],
      lesson: "Reverse-image search dramatic disaster photos. Old pictures resurface whenever a new storm is in the news."
    }),
    make({
      id: "f2", category: "framing", verdict: "misleading", title: "Fire at Cedar Falls",
      post: { name: "Cedar Falls Scanner", handle: "@cf_scanner", time: "25m", color: "#fb923c", lines: ["Fire has reached the edge of Cedar Falls!!", "This is the view from Route 12. Evacuate NOW."], stats: "♡ 4,882    ↻ 7,341    💬 803", alt: "An orange smoky sky over burning hills with a highway sign and a car" },
      art: wildfire,
      exif: [["Camera", "Apple iPhone 14"], ["Lens", "6.86 mm f/1.8"], ["Captured", "Last September 18:05"], ["GPS", "Stripped on upload"], ["C2PA", "No Content Credentials"]],
      wire: [["Fire agency", "No active fire within 200 km of Cedar Falls. No evacuation orders."], ["Archive", "Photo matches coverage of the Alder Pass fire last September, in another region."]],
      hotspots: [
        mp(181, 276, "The sign names another road", "The sign says SR-88 toward Alder Pass, not Route 12 near Cedar Falls."),
        mp(597, 355, "Out-of-area plate", "The plate format is a regional clue worth checking, though one car alone proves little.")
      ],
      lesson: "Read road signs, plates and skylines. Confirm evacuation claims only with the official emergency agency."
    }),
    make({
      id: "f3", category: "framing", verdict: "misleading", title: "The Bank Run",
      post: { name: "Market Panic", handle: "@market_panic", time: "40m", color: "#c084fc", lines: ["Huge line outside Civic Bank. People are pulling", "everything out. Get your money NOW."], stats: "♡ 15.3K    ↻ 13.0K    💬 2,431", alt: "A long queue of people on a pavement below a theatre marquee and beside a bank" },
      art: queue,
      exif: [["Camera", "Google Pixel 8"], ["Lens", "6.9 mm f/1.7"], ["Captured", "Saturday 08:12"], ["GPS", "Civic Square"], ["C2PA", "Signed at capture · signature valid"]],
      wire: [["Venue notice", "Northern Lights tickets released Saturday 9:00. Fans queued from dawn."], ["Bank regulator", "No unusual withdrawals or service disruption at Civic Bank."]],
      hotspots: [
        mp(376, 165, "The marquee explains the queue", "Tickets go on sale Saturday at 9, and the photo was taken Saturday at 8:12."),
        mp(145, 244, "The bank is closed", "The sign says closed weekends. Nobody is withdrawing money."),
        mp(560, 300, "Line leads elsewhere", "The queue runs toward the box office, not the bank door.")
      ],
      lesson: "Valid Content Credentials can confirm when and how a photo was captured. They cannot confirm that a caption tells the truth."
    }),
    make({
      id: "f4", category: "framing", verdict: "misleading", title: "Chemical Disaster Downtown",
      post: { name: "Unfiltered County", handle: "@unfiltered_cty", time: "18m", color: "#f87171", lines: ["Hazmat crews EVERYWHERE downtown. Chemical leak.", "Why is the media silent?"], stats: "♡ 8,221    ↻ 10.5K    💬 1,672", alt: "People in yellow protective suits near a decontamination tent, cones and a sign" },
      art: drill,
      exif: [["Camera", "Samsung Galaxy S23"], ["Lens", "6.3 mm f/1.8"], ["Captured", "Today 10:31"], ["GPS", "County Services Building"], ["C2PA", "No Content Credentials"]],
      wire: [["County notice", "Issued last week: full-scale hazmat readiness exercise today, 09:00 to 13:00."], ["Emergency line", "No shelter-in-place or evacuation alert has been issued."]],
      hotspots: [
        mp(570, 316, "The sign says exercise", "The posted notice identifies a county readiness drill. The caption leaves it out."),
        mp(270, 307, "Evaluator badge", "A tag reading EVAL marks someone scoring a training exercise."),
        mp(376, 30, "“Media silent” bait", "A real incident would trigger official alerts. The claim of a cover-up pushes you to share before checking.")
      ],
      lesson: "Look for signs, badges and scheduled notices. Urgency plus a cover-up claim is a reason to slow down."
    })
  ];
})();
