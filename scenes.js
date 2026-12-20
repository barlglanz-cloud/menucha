// Menucha scenes: one drawn picture per part of Shabbos.
// Each function takes an id prefix (so two scenes can sit on the page during a crossfade)
// and returns an SVG string. Animated parts carry classes that the page's CSS animates.
(function () {
  const W = 600, H = 440;

  // ---- shared pieces ----
  const silverDefs = p => `
    <linearGradient id="${p}silver" x1="0" x2="1"><stop offset="0" stop-color="#7d726c"/><stop offset=".3" stop-color="#f4eee8"/><stop offset=".55" stop-color="#b9aea6"/><stop offset=".8" stop-color="#e6ddd5"/><stop offset="1" stop-color="#6f645e"/></linearGradient>
    <linearGradient id="${p}wax" x1="0" x2="1"><stop offset="0" stop-color="#e9dcc6"/><stop offset=".35" stop-color="#fffaf0"/><stop offset=".7" stop-color="#f3e8d4"/><stop offset="1" stop-color="#cdbfa6"/></linearGradient>
    <linearGradient id="${p}wine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b02e52"/><stop offset=".5" stop-color="#7a1534"/><stop offset="1" stop-color="#42081b"/></linearGradient>
    <radialGradient id="${p}flame" cx=".5" cy=".72" r=".62"><stop offset="0" stop-color="#fffdf2"/><stop offset=".28" stop-color="#ffe9a0"/><stop offset=".6" stop-color="#ffb648"/><stop offset=".85" stop-color="#ff8a24" stop-opacity=".85"/><stop offset="1" stop-color="#ff6a10" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd890" stop-opacity=".75"/><stop offset=".35" stop-color="#ffb35c" stop-opacity=".28"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff0c4" stop-opacity=".7"/><stop offset="1" stop-color="#fff0c4" stop-opacity="0"/></radialGradient>`;

  const flame = (p, x, y, s = 1, delay = 0) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <circle cx="0" cy="-22" r="34" fill="url(#${p}halo)" class="gl" style="animation-delay:${-delay * 1.3}s"/>
      <g class="fl" style="animation-delay:${-delay}s">
        <path d="M0 0 C-10 -8 -9 -24 0 -46 C9 -24 10 -8 0 0Z" fill="url(#${p}flame)"/>
        <path d="M0 -2 C-4.5 -7 -4.5 -16 0 -27 C4.5 -16 4.5 -7 0 -2Z" fill="#fffbea"/>
        <ellipse cx="0" cy="-3" rx="3.2" ry="4.5" fill="#7fb2ff" opacity=".55"/>
      </g>
      <path d="M0 2 L0 -6" stroke="#2b1a10" stroke-width="1.6" stroke-linecap="round"/>
    </g>`;

  // candle in a silver candlestick; h = visible wax height
  const candle = (p, x, base, h, lit, delay) => {
    const top = base - 30 - h;
    return `
    <ellipse cx="${x + 26}" cy="${base + 22}" rx="30" ry="5" fill="#3a1a1a" opacity=".22"/>
    <path d="M${x - 20} ${base + 18} h40 l-5 -8 h-30z" fill="url(#${p}silver)"/>
    <rect x="${x - 4}" y="${base - 22}" width="8" height="32" fill="url(#${p}silver)"/>
    <ellipse cx="${x}" cy="${base - 8}" rx="8" ry="3" fill="url(#${p}silver)"/>
    <path d="M${x - 16} ${base - 30} h32 c0 8 -7 10 -16 10 c-9 0 -16 -2 -16 -10z" fill="url(#${p}silver)"/>
    <rect x="${x - 10}" y="${top}" width="20" height="${h + 2}" fill="url(#${p}wax)"/>
    <ellipse cx="${x}" cy="${top}" rx="10" ry="3" fill="#fffaf0"/>
    ${h > 30 ? `<path d="M${x + 6} ${top + 1} q3 10 1 22 q-2 4 -3 0 q-1 -10 0 -20z" fill="#f6ecdb" opacity=".95"/>` : ""}
    ${lit ? flame(p, x, top - 1, 1, delay) : `<path d="M${x} ${top} q-1 -5 1 -9" stroke="#2b1a10" stroke-width="1.6" fill="none"/>`}`;
  };

  const kos = (p, x, base, s = 1) => `
    <g transform="translate(${x} ${base}) scale(${s})">
      <ellipse cx="26" cy="4" rx="34" ry="5" fill="#2a1414" opacity=".22"/>
      <ellipse cx="0" cy="0" rx="26" ry="6" fill="url(#${p}silver)"/>
      <path d="M-4 -2 h8 v-22 h-8z" fill="url(#${p}silver)"/>
      <ellipse cx="0" cy="-24" rx="7" ry="2.5" fill="url(#${p}silver)"/>
      <path d="M-30 -86 h60 c0 30 -12 54 -30 60 c-18 -6 -30 -30 -30 -60z" fill="url(#${p}silver)"/>
      <path d="M-26 -80 h52 c-2 24 -11 44 -26 50 c-15 -6 -24 -26 -26 -50z" fill="url(#${p}wine)" opacity=".9"/>
      <ellipse cx="0" cy="-80" rx="26" ry="4" fill="#5c0f27"/>
      <ellipse cx="-8" cy="-81" rx="9" ry="1.4" fill="#ff9fb8" opacity=".35"/>
      <path d="M-22 -82 c2 18 6 32 12 40" stroke="#fff" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/>
    </g>`;

  const windowFrame = (p, skyId, inner) => `
    <clipPath id="${p}win"><path d="M70 300 V150 A110 110 0 0 1 290 150 V300 Z"/></clipPath>
    <g clip-path="url(#${p}win)"><rect x="60" y="30" width="240" height="280" fill="url(#${skyId})"/>${inner}</g>
    <path d="M70 300 V150 A110 110 0 0 1 290 150 V300 Z" fill="none" stroke="#1d0d17" stroke-width="10"/>
    <path d="M180 40 V300 M70 190 H290" stroke="#1d0d17" stroke-width="6"/>
    <rect x="58" y="296" width="244" height="12" rx="2" fill="#4a2436"/>`;

  const houses = (lit, tone) => `
    <path d="M60 300 V262 l22 -16 l22 16 v-6 h26 v-14 l18 -12 l18 12 v26 h30 v-22 l24 -18 l24 18 v22 h40 V300Z" fill="${tone}"/>
    ${lit ? `<g fill="#ffcf7a"><rect x="76" y="268" width="7" height="8" class="tw" style="animation-delay:-1s"/><rect x="138" y="258" width="6" height="7" class="tw" style="animation-delay:-2.4s"/><rect x="198" y="268" width="7" height="8" class="tw"/><rect x="214" y="268" width="7" height="8" class="tw" style="animation-delay:-3.1s"/><rect x="262" y="276" width="6" height="7"/></g>` : ""}`;

  const cloth = (p, a, b, edge) => `
    <linearGradient id="${p}cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <rect x="0" y="306" width="${W}" height="134" fill="url(#${p}cloth)"/>
    <rect x="0" y="306" width="${W}" height="6" fill="${edge}"/>
    <g stroke="#5a4030" stroke-opacity=".07" stroke-width="2" fill="none">${[70, 160, 250, 340, 430, 520].map(x => `<path d="M${x} 312 q6 60 -4 128"/>`).join("")}</g>`;

  // sunlight landing on the wall as a slanted copy of the window, cross-bars included
  const projection = (p, pts, color, o) => {
    const [a, b, c, d] = pts, mid = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
    const top = mid(a, b, .5), bot = mid(d, c, .5), left = mid(a, d, .28), right = mid(b, c, .28);
    return `<linearGradient id="${p}proj" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="${o * .35}"/></linearGradient>
    <g class="beam"><path d="M${a} L${b} L${c} L${d}Z" fill="url(#${p}proj)"/>
    <path d="M${top} L${bot} M${left} L${right}" stroke="#000" stroke-opacity=".10" stroke-width="5"/></g>`;
  };
  const vignette = (p, c, o) => `
    <radialGradient id="${p}vig" cx=".55" cy=".42" r=".78"><stop offset=".55" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity="${o}"/></radialGradient>
    <rect width="${W}" height="${H}" fill="url(#${p}vig)"/>`;

  const svg = (cls, label, body) =>
    `<svg class="${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${body}</svg>`;

  // ---- Friday night ----
  const erev = p => svg("sc erev", "Shabbos candles lit on the table by a window at nightfall, with challah and a kiddush cup", `
    <defs>${silverDefs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26111f"/><stop offset=".7" stop-color="#3a1b2d"/><stop offset="1" stop-color="#2c1322"/></linearGradient>
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14133a"/><stop offset=".5" stop-color="#3a2352"/><stop offset=".85" stop-color="#a5574f"/><stop offset="1" stop-color="#d88a5f"/></linearGradient>
      <linearGradient id="${p}velvet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#97284b"/><stop offset="1" stop-color="#560f27"/></linearGradient>
      <linearGradient id="${p}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a35"/><stop offset="1" stop-color="#5c3720"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#${p}wall)"/>
    ${windowFrame(p, p + "sky", `
      <circle cx="236" cy="96" r="15" fill="#fff4d8"/><circle cx="243" cy="91" r="14" fill="#2f1f4c"/>
      <g fill="#fff4d6">${[[100, 80, 1.6, 0], [130, 60, 1.2, 1.2], [160, 110, 1, 2.1], [260, 150, 1.3, .6], [210, 70, 1, 3], [120, 130, 1.1, 1.8]].map(([x, y, r, d]) => `<circle cx="${x}" cy="${y}" r="${r}" class="tw" style="animation-delay:-${d}s"/>`).join("")}</g>
      <path d="M60 250 Q120 228 180 244 T300 236 V310 H60Z" fill="#3a2142"/>
      ${houses(true, "#1f1022")}`)}
    <ellipse cx="385" cy="150" rx="250" ry="200" fill="url(#${p}halo)" opacity=".7" class="gl"/>
    ${cloth(p, "#f5ecdf", "#dccdb7", "#fbf5ec")}
    <ellipse cx="385" cy="336" rx="230" ry="34" fill="url(#${p}pool)" class="gl" style="animation-delay:-.7s"/>
    ${candle(p, 355, 296, 118, true, 0)}${candle(p, 425, 296, 118, true, 1.7)}
    <rect x="40" y="390" width="270" height="16" rx="6" fill="url(#${p}wood)"/>
    <path d="M52 392 C52 336 104 318 175 318 C246 318 298 336 298 392Z" fill="url(#${p}velvet)"/>
    <path d="M52 392 C52 336 104 318 175 318 C246 318 298 336 298 392" fill="none" stroke="#f0c46a" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M80 384 C92 354 128 342 175 342 C222 342 258 354 270 384" fill="none" stroke="#f0c46a" stroke-width="1.4" opacity=".75"/>
    <path d="M60 330 C120 318 190 316 250 326" stroke="#fff" stroke-opacity=".12" stroke-width="6" fill="none"/>
    <text x="175" y="376" text-anchor="middle" font-family="Frank Ruhl Libre, serif" font-size="25" fill="#f3c86c">שבת קודש</text>
    <path d="M52 392 H298" stroke="#f0c46a" stroke-width="4" stroke-dasharray="2 3"/>
    ${kos(p, 515, 404)}
    <g class="specks" fill="#ffe3a6"><circle cx="360" cy="200" r="1.5"/><circle cx="395" cy="232" r="1.1"/><circle cx="440" cy="178" r="1.3"/><circle cx="330" cy="160" r="1"/><circle cx="410" cy="150" r="1.2"/><circle cx="455" cy="214" r="1"/></g>
    ${vignette(p, "#12060d", .6)}`);

  // ---- Shabbos morning ----
  const morning = p => svg("sc morning", "Morning light through the window onto the Shabbos table, with a steaming cholent pot and a glass of tea", `
    <defs>${silverDefs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d8bd"/><stop offset="1" stop-color="#cfb38d"/></linearGradient>
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb4e0"/><stop offset=".6" stop-color="#c9e2f2"/><stop offset="1" stop-color="#f3ecd9"/></linearGradient>
      <linearGradient id="${p}beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe9" stop-opacity=".55"/><stop offset="1" stop-color="#fffbe9" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}pot" x1="0" x2="1"><stop offset="0" stop-color="#2c1d1b"/><stop offset=".35" stop-color="#6a4a42"/><stop offset=".6" stop-color="#3b2825"/><stop offset="1" stop-color="#1d1312"/></linearGradient>
      <linearGradient id="${p}tea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9772c" stop-opacity=".9"/><stop offset="1" stop-color="#7a3a12"/></linearGradient>
      <linearGradient id="${p}book" x1="0" x2="1"><stop offset="0" stop-color="#3b1424"/><stop offset="1" stop-color="#5e2238"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#${p}wall)"/>
    ${windowFrame(p, p + "sky", `
      <g class="drift"><g fill="#fff" opacity=".9"><ellipse cx="110" cy="100" rx="34" ry="12"/><ellipse cx="132" cy="92" rx="22" ry="12"/><ellipse cx="230" cy="130" rx="40" ry="11"/><ellipse cx="252" cy="122" rx="20" ry="10"/></g></g>
      <path class="bird" d="M0 0 q6 -6 12 0 q6 -6 12 0" stroke="#3b3b4a" stroke-width="2" fill="none"/>
      <g fill="#7fa36a"><circle cx="90" cy="268" r="30"/><circle cx="130" cy="276" r="24"/><circle cx="250" cy="266" r="32"/></g>
      <path d="M60 282 Q150 270 300 284 V310 H60Z" fill="#9db985"/>`)}
    ${projection(p, [[352, 96], [500, 128], [500, 286], [352, 268]], "#fffbe9", .5)}
    ${cloth(p, "#fbf7ef", "#e6dccb", "#ffffff")}
    <path d="M200 312 L520 312 L600 360 L600 440 L260 440Z" fill="#fffbe9" opacity=".35"/>
    ${candle(p, 470, 296, 14, false)}${candle(p, 530, 296, 10, false)}
    <rect x="150" y="372" width="170" height="10" rx="2" fill="#9b958f"/>
    <ellipse cx="235" cy="384" rx="90" ry="7" fill="#3a2a22" opacity=".2"/>
    <path d="M168 372 V318 c0 -10 134 -10 134 0 V372 c0 8 -134 8 -134 0z" fill="url(#${p}pot)"/>
    <ellipse cx="235" cy="318" rx="67" ry="9" fill="#4a3330"/>
    <path d="M172 312 c0 -14 126 -14 126 0z" fill="url(#${p}pot)"/><rect x="226" y="294" width="18" height="8" rx="3" fill="#1d1312"/>
    <rect x="150" y="326" width="20" height="9" rx="4.5" fill="#2c1d1b"/><rect x="300" y="326" width="20" height="9" rx="4.5" fill="#2c1d1b"/>
    <path d="M176 326 c0 30 6 40 10 44" stroke="#fff" stroke-opacity=".18" stroke-width="5" fill="none"/>
    <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7">
      <path class="steam" d="M215 290 c-8 -12 8 -20 0 -32 c-8 -12 8 -20 0 -30"/>
      <path class="steam" style="animation-delay:-1.6s" d="M240 288 c-8 -12 8 -20 0 -32 c-8 -12 8 -20 0 -30"/>
      <path class="steam" style="animation-delay:-3.1s" d="M262 290 c-8 -12 8 -20 0 -32 c-8 -12 8 -20 0 -30"/></g>
    <ellipse cx="392" cy="392" rx="36" ry="5" fill="#3a2a22" opacity=".2"/>
    <ellipse cx="380" cy="390" rx="30" ry="5" fill="#e9e2da"/>
    <path d="M362 330 h36 l-4 58 h-28z" fill="#f3efe8" opacity=".5"/>
    <path d="M364 344 h32 l-3 42 h-26z" fill="url(#${p}tea)"/>
    <path d="M362 330 h36 l-4 58 h-28z" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/>
    <path d="M368 336 l3 46" stroke="#fff" stroke-width="3" opacity=".6"/>
    <g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"><path class="steam" style="animation-delay:-.8s" d="M376 322 c-5 -8 5 -14 0 -22"/><path class="steam" style="animation-delay:-2.3s" d="M386 324 c-5 -8 5 -14 0 -22"/></g>
    <path d="M420 400 l120 -6 l10 22 l-122 8z" fill="url(#${p}book)"/><path d="M424 404 l118 -6" stroke="#e8c06a" stroke-width="2"/>
    ${vignette(p, "#5a3a20", .35)}`);

  // ---- Shabbos afternoon (sun position follows the real time) ----
  const afternoon = p => {
    const d = new Date(), hr = d.getHours() + d.getMinutes() / 60;
    const t = Math.min(1, Math.max(0, (hr - 12) / 6));
    const sunY = 110 + t * 125, dim = (t * .28).toFixed(2);
    return svg("sc afternoon", "Low afternoon sun through the window onto the Shabbos table with challah, a kiddush cup and an open sefer", `
    <defs>${silverDefs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c48a57"/><stop offset="1" stop-color="#8e5534"/></linearGradient>
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d4f86"/><stop offset=".5" stop-color="#e48a62"/><stop offset="1" stop-color="#fbd08a"/></linearGradient>
      <radialGradient id="${p}sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d4"/><stop offset=".25" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}shaft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd890" stop-opacity=".5"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}crust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d88f3e"/><stop offset=".6" stop-color="#a45a1e"/><stop offset="1" stop-color="#6e3a14"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#${p}wall)"/>
    ${windowFrame(p, p + "sky", `
      <circle cx="200" cy="${sunY}" r="70" fill="url(#${p}sun)"/><circle cx="200" cy="${sunY}" r="18" fill="#fff3cf"/>
      <path d="M60 262 Q140 246 200 258 T300 250 V310 H60Z" fill="#6a3f4d"/>`)}
    ${projection(p, [[360, 150 + t * 40], [540, 120 + t * 40], [540, 270 + t * 20], [360, 292 + t * 10]], "#ffd890", .42)}
    <g class="motes" fill="#fff2c8">${[[350, 200], [410, 230], [470, 190], [520, 250], [380, 260], [560, 210]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * .4}" style="animation-delay:-${i * 1.7}s"/>`).join("")}</g>
    ${cloth(p, "#f3e4cc", "#d2b994", "#fbf0dd")}
    <g fill="#3a1d10" opacity=".22"><ellipse cx="300" cy="386" rx="120" ry="8"/><ellipse cx="560" cy="380" rx="70" ry="6"/></g>
    <rect x="90" y="372" width="240" height="14" rx="5" fill="#7a4a2a"/>
    <path d="M110 372 C110 334 150 322 210 322 C270 322 310 334 310 372Z" fill="url(#${p}crust)"/>
    <g fill="none" stroke="#7a3e12" stroke-width="2.5" opacity=".7">${[140, 175, 210, 245, 280].map(x => `<path d="M${x - 14} 368 q14 -40 28 0"/>`).join("")}</g>
    <path d="M128 340 C160 326 250 324 292 338" stroke="#ffe0a6" stroke-width="5" opacity=".45" fill="none" stroke-linecap="round"/>
    <path d="M280 360 l60 -30 l4 4 l-58 32z" fill="#cfc6bd"/><path d="M336 332 l16 -8 l3 4 l-15 8z" fill="#4a2c1c"/>
    ${kos(p, 470, 402, .9)}
    <path d="M520 404 l70 -12 l8 26 l-70 10z" fill="#f6ecd8"/><path d="M520 404 l-6 26 l64 -2 l8 -26z" fill="#efe2c9"/><path d="M558 398 v26" stroke="#c9b48e"/>
    <rect width="${W}" height="${H}" fill="#2b1420" opacity="${dim}"/>
    ${vignette(p, "#2a1208", .45)}`);
  };

  // ---- Motzei Shabbos ----
  const motzei = p => svg("sc motzei", "Havdalah at nightfall: a braided candle burning beside a kiddush cup and a besamim tower, with three stars in the window", `
    <defs>${silverDefs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121733"/><stop offset="1" stop-color="#232a52"/></linearGradient>
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04061a"/><stop offset=".7" stop-color="#121a42"/><stop offset="1" stop-color="#2b3264"/></linearGradient>
      <linearGradient id="${p}strandA" x1="0" x2="1"><stop offset="0" stop-color="#9fb8ff"/><stop offset=".5" stop-color="#e9efff"/><stop offset="1" stop-color="#6f8be0"/></linearGradient>
      <linearGradient id="${p}strandB" x1="0" x2="1"><stop offset="0" stop-color="#2f4fa8"/><stop offset=".5" stop-color="#5f84e6"/><stop offset="1" stop-color="#223b86"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#${p}wall)"/>
    ${windowFrame(p, p + "sky", `
      <g fill="#fff">${[[96, 70, .9], [150, 130, .8], [248, 64, .9], [270, 170, .7], [118, 190, .7]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="tw" style="animation-delay:-${i}s"/>`).join("")}
        <circle cx="130" cy="96" r="2.4" class="star3"/><circle cx="214" cy="118" r="2.4" class="star3" style="animation-delay:1.6s"/><circle cx="170" cy="72" r="2.4" class="star3" style="animation-delay:3.2s"/></g>
      ${houses(true, "#0b0f24")}`)}
    <ellipse cx="400" cy="170" rx="250" ry="210" fill="url(#${p}halo)" opacity=".85" class="gl"/>
    ${cloth(p, "#d9d6e6", "#a9a5c4", "#ecebf5")}
    <ellipse cx="400" cy="340" rx="230" ry="36" fill="url(#${p}pool)" class="gl" style="animation-delay:-1s"/>
    <ellipse cx="420" cy="398" rx="40" ry="5" fill="#0c0c20" opacity=".25"/>
    <path d="M392 396 h40 l-6 -10 h-28z" fill="url(#${p}silver)"/><rect x="406" y="300" width="12" height="88" fill="url(#${p}silver)"/>
    <path d="M384 300 h56 l-8 -12 h-40z" fill="url(#${p}silver)"/>
    <g transform="translate(412 288)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M-12 ${-i * 16} q12 -10 24 -16" stroke="url(#${p}${i % 2 ? "strandB" : "strandA"})" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M12 ${-i * 16 - 8} q-12 -10 -24 -16" stroke="url(#${p}${i % 2 ? "strandA" : "strandB"})" stroke-width="10" stroke-linecap="round" fill="none"/>`).join("")}</g>
    ${flame(p, 406, 152, 1.5, 0)}${flame(p, 420, 154, 1.3, 1.1)}
    ${kos(p, 280, 406, .95)}
    <ellipse cx="280" cy="410" rx="46" ry="7" fill="#b8b2c9"/><ellipse cx="296" cy="410" rx="12" ry="2" fill="#7a1534" opacity=".7"/>
    <g transform="translate(530 404)">
      <ellipse cx="18" cy="2" rx="30" ry="5" fill="#0c0c20" opacity=".25"/>
      <path d="M-14 0 h28 l-4 -8 h-20z" fill="url(#${p}silver)"/><rect x="-3" y="-30" width="6" height="22" fill="url(#${p}silver)"/>
      <path d="M-16 -30 h32 v-40 h-32z" fill="url(#${p}silver)"/>
      <g stroke="#6f645e" stroke-width="1.2" fill="none" opacity=".7"><path d="M-12 -38 h24 M-12 -50 h24 M-12 -62 h24 M-8 -30 v-40 M0 -30 v-40 M8 -30 v-40"/></g>
      <path d="M-18 -70 h36 l-18 -34z" fill="url(#${p}silver)"/><path d="M0 -104 v-14" stroke="#cfc6bd" stroke-width="2"/><path d="M0 -118 l12 4 l-12 4z" fill="#e8c06a"/>
      <g fill="none" stroke="#e8dcff" stroke-width="2" stroke-linecap="round" opacity=".55"><path class="wisp" d="M-6 -72 c-6 -10 6 -16 0 -26"/><path class="wisp" style="animation-delay:-2s" d="M6 -74 c-6 -10 6 -16 0 -26"/></g>
    </g>
    ${vignette(p, "#03040f", .6)}`);

  window.SCENES = {erev, morning, afternoon, motzei};
})();
