/* Monopoli Digit — ilustrasi SVG (maskot, kota, dadu, ikon, ornamen) */
(function () {
  const MD = (window.MD = window.MD || {});
  const BROWN = '#604C3B';
  const GREEN = '#244C3B';
  const GOLD = '#E9B94F';
  const CREAM = '#F7EEDB';

  /* ---------- Maskot (viewBox 100x100) ---------- */
  const mascots = {
    komodo: `
      <ellipse cx="50" cy="54" rx="36" ry="30" fill="#5F8247"/>
      <ellipse cx="50" cy="68" rx="24" ry="16" fill="#86A863"/>
      <circle cx="42" cy="70" r="2.2" fill="${BROWN}"/><circle cx="58" cy="70" r="2.2" fill="${BROWN}"/>
      <path d="M34 36 q8 -7 14 -1" stroke="#4A6B36" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M66 36 q-8 -7 -14 -1" stroke="#4A6B36" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="35" cy="46" r="8" fill="#FFFDF7"/><circle cx="65" cy="46" r="8" fill="#FFFDF7"/>
      <ellipse cx="36" cy="46" rx="2.4" ry="5.5" fill="#1d1d1d"/><ellipse cx="64" cy="46" rx="2.4" ry="5.5" fill="#1d1d1d"/>
      <circle cx="24" cy="60" r="2.4" fill="#4A6B36"/><circle cx="76" cy="60" r="2.4" fill="#4A6B36"/>
      <circle cx="30" cy="30" r="2" fill="#4A6B36"/><circle cx="70" cy="30" r="2" fill="#4A6B36"/><circle cx="50" cy="28" r="2" fill="#4A6B36"/>
      <path d="M50 80 v8 m0 0 l-5 5 m5 -5 l5 5" stroke="#E46B57" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    orangutan: `
      <circle cx="50" cy="48" r="40" fill="#C2571F"/>
      <circle cx="22" cy="30" r="12" fill="#C2571F"/><circle cx="78" cy="30" r="12" fill="#C2571F"/>
      <ellipse cx="50" cy="54" rx="26" ry="28" fill="#E8A66E"/>
      <ellipse cx="29" cy="58" rx="8" ry="11" fill="#D78F58"/><ellipse cx="71" cy="58" rx="8" ry="11" fill="#D78F58"/>
      <ellipse cx="50" cy="68" rx="16" ry="12" fill="#F3CDA2"/>
      <circle cx="40" cy="48" r="4.2" fill="#2b1a10"/><circle cx="60" cy="48" r="4.2" fill="#2b1a10"/>
      <circle cx="41.4" cy="46.6" r="1.4" fill="#fff"/><circle cx="61.4" cy="46.6" r="1.4" fill="#fff"/>
      <circle cx="46" cy="64" r="1.7" fill="${BROWN}"/><circle cx="54" cy="64" r="1.7" fill="${BROWN}"/>
      <path d="M43 72 q7 5 14 0" stroke="${BROWN}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    cendrawasih: `
      <path d="M62 62 C90 60 96 84 88 96 C80 82 70 76 58 74 Z" fill="#E9812F"/>
      <path d="M58 66 C80 74 80 92 70 98 C68 86 62 78 52 74 Z" fill="#F4B04C"/>
      <ellipse cx="48" cy="70" rx="26" ry="22" fill="#7A4A2A"/>
      <ellipse cx="44" cy="76" rx="14" ry="12" fill="#8B5A35"/>
      <circle cx="42" cy="38" r="22" fill="${GOLD}"/>
      <path d="M22 44 q8 18 28 14 q-2 -10 -10 -14 z" fill="#2E8B57"/>
      <path d="M20 40 L2 44 L20 49 Z" fill="#9AA0A6"/>
      <circle cx="36" cy="34" r="5.5" fill="#FFFDF7"/><circle cx="37" cy="34" r="2.8" fill="#1d1d1d"/>
      <path d="M58 20 q10 -14 22 -12 q-8 4 -12 14" fill="${GOLD}"/>
      <path d="M52 16 q4 -12 14 -14 q-4 6 -6 14" fill="#F4B04C"/>
      <path d="M36 92 v8 M52 92 v8" stroke="${BROWN}" stroke-width="3" stroke-linecap="round"/>`,
    harimau: `
      <circle cx="22" cy="26" r="11" fill="#E8812F"/><circle cx="78" cy="26" r="11" fill="#E8812F"/>
      <circle cx="22" cy="27" r="5.5" fill="#F4C9A0"/><circle cx="78" cy="27" r="5.5" fill="#F4C9A0"/>
      <ellipse cx="50" cy="54" rx="38" ry="34" fill="#F0883A"/>
      <path d="M50 22 v14 M40 24 l3 11 M60 24 l-3 11" stroke="#2b1a10" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M13 50 l12 3 M13 62 l12 -2 M87 50 l-12 3 M87 62 l-12 -2" stroke="#2b1a10" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="50" cy="68" rx="20" ry="15" fill="#FFF3E0"/>
      <circle cx="36" cy="48" r="5.2" fill="#FFFDF7"/><circle cx="64" cy="48" r="5.2" fill="#FFFDF7"/>
      <circle cx="36" cy="48" r="2.8" fill="#2b1a10"/><circle cx="64" cy="48" r="2.8" fill="#2b1a10"/>
      <path d="M44 60 h12 l-6 7 z" fill="#D9626F"/>
      <path d="M50 67 v4 M42 74 q8 5 16 0" stroke="${BROWN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
  };
  const mascotSvg = (key, size = 64) =>
    `<svg class="mascot-svg" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Maskot ${key}">${mascots[key] || ''}</svg>`;

  /* ---------- Motif kota (viewBox 120x80) ---------- */
  const motif = {
    tugu: (c) => `<rect x="50" y="14" width="20" height="46" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M46 14 h28 l-14 -10 z" fill="${c}"/><rect x="40" y="60" width="40" height="8" fill="${BROWN}"/><rect x="34" y="68" width="52" height="6" fill="${BROWN}" opacity=".7"/><text x="60" y="44" font-size="10" font-weight="800" text-anchor="middle" fill="${BROWN}" font-family="Nunito,sans-serif">0 km</text>`,
    kubah: (c) => `<rect x="30" y="38" width="60" height="30" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M42 38 a18 20 0 0 1 36 0 z" fill="${GOLD}" stroke="${BROWN}" stroke-width="2"/><rect x="58" y="12" width="4" height="8" fill="${BROWN}"/><path d="M12 68 v-22 a8 10 0 0 1 16 0 v22 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><path d="M92 68 v-22 a8 10 0 0 1 16 0 v22 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><path d="M50 68 v-14 a10 10 0 0 1 20 0 v14 z" fill="${BROWN}" opacity=".75"/>`,
    gadang: (c) => `<path d="M10 40 q4 -22 22 -22 q-6 8 0 14 h56 q6 -6 0 -14 q18 0 22 22 q-14 -2 -22 4 h-56 q-8 -6 -22 -4 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><rect x="26" y="44" width="68" height="20" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M36 64 v10 M60 64 v10 M84 64 v10" stroke="${BROWN}" stroke-width="4"/><path d="M40 44 v20 M60 44 v20 M80 44 v20" stroke="${BROWN}" stroke-width="1.5" opacity=".6"/>`,
    jembatan: (c) => `<rect x="6" y="52" width="108" height="6" fill="${BROWN}"/><rect x="30" y="14" width="8" height="44" fill="${c}" stroke="${BROWN}" stroke-width="2"/><rect x="82" y="14" width="8" height="44" fill="${c}" stroke="${BROWN}" stroke-width="2"/><path d="M34 16 L8 52 M34 16 L58 52 M86 16 L62 52 M86 16 L112 52" stroke="${BROWN}" stroke-width="1.6"/><path d="M0 66 q15 -6 30 0 t30 0 t30 0 t30 0" stroke="${c}" stroke-width="3" fill="none"/>`,
    khatulistiwa: (c) => `<rect x="57" y="22" width="6" height="46" fill="${BROWN}"/><ellipse cx="60" cy="28" rx="26" ry="9" fill="none" stroke="${c}" stroke-width="4"/><circle cx="60" cy="28" r="10" fill="${GOLD}" stroke="${BROWN}" stroke-width="2"/><path d="M34 70 h52 l-8 -12 h-36 z" fill="${BROWN}" opacity=".8"/><path d="M0 74 h120" stroke="#E46B57" stroke-width="2" stroke-dasharray="5 4"/>`,
    gedung: (c) => `<rect x="18" y="38" width="84" height="30" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><rect x="46" y="24" width="28" height="44" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M44 24 h32 l-16 -10 z" fill="${c}"/><path d="M60 14 v-10" stroke="${BROWN}" stroke-width="2"/><circle cx="60" cy="5" r="3.2" fill="${GOLD}"/><g fill="${BROWN}" opacity=".7"><rect x="24" y="46" width="8" height="12"/><rect x="38" y="46" width="6" height="12"/><rect x="76" y="46" width="6" height="12"/><rect x="88" y="46" width="8" height="12"/><rect x="55" y="48" width="10" height="20"/></g>`,
    tugujogja: (c) => `<path d="M60 4 L54 20 h12 z" fill="${GOLD}" stroke="${BROWN}" stroke-width="1.6"/><rect x="52" y="20" width="16" height="14" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M46 34 h28 l4 12 h-36 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><rect x="44" y="46" width="32" height="18" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><rect x="34" y="64" width="52" height="10" fill="${BROWN}"/>`,
    lawang: (c) => `<rect x="14" y="36" width="92" height="32" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><rect x="48" y="18" width="24" height="50" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M44 18 h32 l-16 -12 z" fill="${c}"/><g fill="${BROWN}" opacity=".75"><path d="M20 68 v-14 a4 5 0 0 1 8 0 v14z"/><path d="M34 68 v-14 a4 5 0 0 1 8 0 v14z"/><path d="M78 68 v-14 a4 5 0 0 1 8 0 v14z"/><path d="M92 68 v-14 a4 5 0 0 1 8 0 v14z"/><path d="M56 68 v-18 a4 5 0 0 1 8 0 v18z"/></g>`,
    joglo: (c) => `<path d="M60 8 L84 30 H36 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><path d="M26 30 H94 L106 44 H14 z" fill="${c}" opacity=".85" stroke="${BROWN}" stroke-width="2"/><rect x="24" y="44" width="72" height="22" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><g fill="${BROWN}"><rect x="30" y="44" width="5" height="22"/><rect x="52" y="44" width="5" height="22"/><rect x="63" y="44" width="5" height="22"/><rect x="85" y="44" width="5" height="22"/></g><rect x="10" y="66" width="100" height="8" fill="${BROWN}" opacity=".7"/>`,
    apel: (c) => `<path d="M60 24 C40 12 18 30 24 54 C28 70 44 76 60 68 C76 76 92 70 96 54 C102 30 80 12 60 24 z" fill="#E46B57" stroke="${BROWN}" stroke-width="2"/><path d="M60 24 q0 -10 6 -16" stroke="${BROWN}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M64 14 q14 -10 24 0 q-12 8 -24 0z" fill="${c === '#F19A43' ? '#3B9B68' : c}"/><path d="M38 38 q4 -8 12 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`,
    kilang: (c) => `<rect x="14" y="44" width="30" height="26" rx="4" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><rect x="48" y="30" width="14" height="40" fill="${c}" stroke="${BROWN}" stroke-width="2"/><rect x="68" y="20" width="12" height="50" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><rect x="86" y="44" width="22" height="26" rx="4" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M74 20 q-8 -8 0 -16 q8 8 0 16z" fill="#F19A43"/><path d="M74 18 q-3 -4 0 -8 q3 4 0 8z" fill="${GOLD}"/>`,
    phinisi: (c) => `<path d="M20 58 h80 l-10 14 h-60 z" fill="${BROWN}"/><path d="M58 8 v50" stroke="${BROWN}" stroke-width="3"/><path d="M56 12 L26 54 h30 z" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M62 18 L92 54 h-30 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><path d="M0 76 q15 -6 30 0 t30 0 t30 0 t30 0" stroke="${c}" stroke-width="3" fill="none"/>`,
    suroboyo: (c) => `<path d="M8 50 q30 -34 66 -6 q-10 0 -14 6 z" fill="#8FA3B5" stroke="${BROWN}" stroke-width="2"/><path d="M40 28 l8 -18 l8 22 z" fill="#8FA3B5" stroke="${BROWN}" stroke-width="2"/><circle cx="26" cy="42" r="2.2" fill="${BROWN}"/><rect x="64" y="52" width="48" height="14" rx="7" fill="#5F8247" stroke="${BROWN}" stroke-width="2"/><path d="M110 56 l8 -2 l-4 6 z" fill="#5F8247"/><path d="M72 52 v-4 l3 4 l3 -4 l3 4 l3 -4 l3 4" stroke="${BROWN}" stroke-width="1.6" fill="none"/><path d="M0 74 q15 -6 30 0 t30 0 t30 0 t30 0" stroke="${c}" stroke-width="3" fill="none"/>`,
    gapura: (c) => `<path d="M22 70 V30 l10 -4 V70 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><path d="M98 70 V30 l-10 -4 V70 z" fill="${c}" stroke="${BROWN}" stroke-width="2"/><path d="M18 30 l8 -16 l8 16 z" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M86 30 l8 -16 l8 16 z" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><path d="M42 70 h36 M38 64 h44 M34 58 h52" stroke="${BROWN}" stroke-width="3"/><path d="M26 70 h-8 v6 h84 v-6 h-8" fill="${BROWN}" opacity=".8"/>`,
    monas: (c) => `<path d="M60 4 q-8 8 0 16 q8 -8 0 -16z" fill="${GOLD}" stroke="${BROWN}" stroke-width="1.5"/><rect x="55" y="20" width="10" height="34" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><rect x="46" y="38" width="28" height="5" fill="${c}" stroke="${BROWN}" stroke-width="1.6"/><rect x="38" y="54" width="44" height="8" fill="#FFFDF7" stroke="${BROWN}" stroke-width="2"/><rect x="26" y="62" width="68" height="12" fill="${BROWN}" opacity=".85"/>`
  };
  const cityArt = (key, zoneColor, w = 120) =>
    `<svg class="city-art" viewBox="0 0 120 80" width="${w}" height="${w * 80 / 120}" role="img" aria-label="Ilustrasi kota"><rect width="120" height="80" fill="${zoneColor}" opacity=".18"/><circle cx="100" cy="16" r="9" fill="${GOLD}" opacity=".85"/>${(motif[key] || motif.tugu)(zoneColor)}</svg>`;

  /* ---------- Ikon (stroke 24x24) ---------- */
  const ic = (d, extra = '') => (size = 22) =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const icons = {
    gear: ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    help: ic('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'),
    trophy: ic('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
    info: ic('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),
    home: ic('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
    clock: ic('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    check: ic('<path d="M20 6L9 17l-5-5"/>'),
    cross: ic('<path d="M18 6L6 18M6 6l12 12"/>'),
    back: ic('<path d="M15 18l-6-6 6-6"/>'),
    sound: ic('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),
    book: ic('<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>'),
    download: ic('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),
    key: ic('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>'),
    lock: ic('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    star: ic('<path d="M12 2l3 7 7 .6-5.3 4.7 1.7 7.2L12 17.8 5.6 21.5l1.7-7.2L2 9.6 9 9z"/>'),
    cloud: ic('<path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z"/><path d="M12 12l-2 4h3l-2 4"/>'),
    flag: ic('<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>'),
    pause: ic('<path d="M8 5v14M16 5v14"/>'),
    zap: ic('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
    coin: ic('<circle cx="12" cy="12" r="9"/><path d="M9 9.5c.5-1 1.6-1.5 3-1.5 1.7 0 3 .8 3 2s-1.3 1.7-3 2-3 .8-3 2 1.3 2 3 2c1.4 0 2.5-.5 3-1.5M12 6v2M12 16v2"/>')
  };

  /* ---------- Dadu ---------- */
  const pips = {
    1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
    6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]]
  };
  const dieSvg = (n, size = 64) =>
    `<svg viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Dadu ${n}"><rect x="6" y="6" width="88" height="88" rx="20" fill="#FFFDF7" stroke="${BROWN}" stroke-width="4"/>${(pips[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${n === 1 ? '#E46B57' : GREEN}"/>`).join('')}</svg>`;

  /* ---------- Koin, piala, lencana ---------- */
  const coinSvg = (size = 22) =>
    `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="${GOLD}" stroke="#B88A2A" stroke-width="2"/><circle cx="16" cy="16" r="9" fill="none" stroke="#B88A2A" stroke-width="1.6"/><text x="16" y="20.5" font-size="12" font-weight="800" text-anchor="middle" fill="#8A6417" font-family="Nunito,sans-serif">D</text></svg>`;
  const trophySvg = (size = 150, color = GOLD) =>
    `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true"><path d="M30 20h60v26a30 30 0 0 1-60 0z" fill="${color}" stroke="#B88A2A" stroke-width="3"/><path d="M30 28H12v8a18 18 0 0 0 20 18M90 28h18v8a18 18 0 0 1-20 18" fill="none" stroke="#B88A2A" stroke-width="5" stroke-linecap="round"/><rect x="52" y="76" width="16" height="16" fill="#B88A2A"/><rect x="36" y="92" width="48" height="12" rx="4" fill="${GREEN}"/><path d="M60 30l4.5 9.5 10.5 1.3-7.7 7.2 2 10.3L60 53l-9.3 5.3 2-10.3L45 40.8l10.5-1.3z" fill="#FFFDF7"/></svg>`;
  const badgeDefs = {
    'biner-pemula': { name: 'Biner Pemula', color: '#27A9D5', glyph: '01', hint: '3 jawaban benar di Zona Biner' },
    'penakluk-oktal': { name: 'Penakluk Oktal', color: '#F19A43', glyph: '8', hint: '3 jawaban benar di Zona Oktal' },
    'raja-heksa': { name: 'Raja Heksa', color: '#9166C5', glyph: 'F', hint: '3 jawaban benar di Zona Heksa' },
    'bebas-cepat': { name: 'Bebas Cepat', color: '#E9B94F', glyph: '⚡', hint: '3 jawaban benar dalam 10 detik' },
    'tim-kompak': { name: 'Tim Kompak', color: '#3B9B68', glyph: '★', hint: '4 jawaban benar berturut-turut' }
  };
  const badgeSvg = (id, size = 64, locked = false) => {
    const b = badgeDefs[id];
    const col = locked ? '#CFC8B8' : b.color;
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" role="img" aria-label="Lencana ${b.name}"><path d="M40 4l9 6 11-1 5 10 10 5-1 11 6 9-6 9 1 11-10 5-5 10-11-1-9 6-9-6-11 1-5-10-10-5 1-11-6-9 6-9-1-11 10-5 5-10 11 1z" fill="${col}" stroke="${BROWN}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="40" cy="40" r="22" fill="#FFFDF7" opacity=".92"/><text x="40" y="48" font-size="${b.glyph.length > 1 && b.glyph !== '⚡' ? 18 : 24}" font-weight="800" text-anchor="middle" fill="${locked ? '#9a9486' : BROWN}" font-family="Fredoka,Nunito,sans-serif">${b.glyph}</text></svg>`;
  };

  /* ---------- Ornamen ---------- */
  const kawung = (c, o) => `<g fill="none" stroke="${c}" stroke-width="2" opacity="${o}"><ellipse cx="20" cy="9" rx="6" ry="9"/><ellipse cx="20" cy="31" rx="6" ry="9"/><ellipse cx="9" cy="20" rx="9" ry="6"/><ellipse cx="31" cy="20" rx="9" ry="6"/><circle cx="20" cy="20" r="2" fill="${c}"/></g>`;
  const batikCorner = (c = GREEN, o = 0.22, size = 260) => {
    const id = 'bk' + Math.random().toString(36).slice(2, 7);
    return `<svg class="batik" viewBox="0 0 260 260" width="${size}" height="${size}" aria-hidden="true"><defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse">${kawung(c, o)}</pattern><clipPath id="${id}c"><path d="M0 0H260A260 260 0 0 1 0 260z"/></clipPath></defs><rect width="260" height="260" fill="url(#${id})" clip-path="url(#${id}c)"/></svg>`;
  };
  const leaves = (c = '#A6B88B', size = 220) =>
    `<svg class="leaves" viewBox="0 0 220 220" width="${size}" height="${size}" aria-hidden="true"><g fill="${c}" stroke="${GREEN}" stroke-width="2" stroke-opacity=".35"><path d="M110 210C60 190 40 120 70 60c30 20 52 70 40 150z"/><path d="M110 210C150 170 190 130 200 70c-40 6-84 52-90 140z"/><path d="M110 210C100 150 130 90 170 40c10 50-10 120-60 170z" opacity=".8"/></g><g stroke="${GREEN}" stroke-opacity=".35" stroke-width="2" fill="none"><path d="M110 210C88 160 80 110 70 60"/><path d="M110 210C140 160 176 120 200 70"/></g></svg>`;

  const logo = (size = 'md') =>
    `<span class="logo logo-${size}" aria-label="Monopoli Digit"><span class="logo-dice">${dieSvg(5, size === 'lg' ? 56 : 36)}</span><span class="logo-text">Monopoli<span class="logo-digit"> Digit</span></span></span>`;

  MD.art = { mascotSvg, mascots: Object.keys(mascots), cityArt, icons, dieSvg, coinSvg, trophySvg, badgeSvg, badgeDefs, batikCorner, leaves, logo };
})();
