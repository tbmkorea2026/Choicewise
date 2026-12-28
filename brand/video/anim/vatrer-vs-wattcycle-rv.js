/*
{
  "voice": "af_heart", "speed": 1.12, "wind": 0.12, "tail": 0.9,
  "images": { "vat": "assets/img/products/vatrer-12v-300ah-heated.webp", "wat": "assets/img/products/wattcycle-12v-314ah-mini-bt.webp" },
  "lines": [
    { "id": "hook", "text": "Two {RV|R V} batteries. Exactly the same size.", "sfx": [["thud", 0.3], ["thud", 1.35]] },
    { "id": "price", "text": "But one costs {$210|two hundred ten dollars} more. Why?", "gap": 0.25, "sfx": [["pop", 0.5]] },
    { "id": "amps", "text": "Not power. Both can deliver 200 amps.", "sfx": [["whoosh", -0.1], ["ding", 1.0]] },
    { "id": "heat", "text": "Not winter charging. Both warm themselves up.", "gap": 0.2, "sfx": [["whoosh", 0]] },
    { "id": "cap", "text": "The cheaper one even stores a bit more.", "gap": 0.2, "sfx": [["whoosh", -0.1], ["pop", 1.4]] },
    { "id": "why", "text": "So what does the extra money buy?", "sfx": [["thud", 0]] },
    { "id": "rev", "text": "Vatrer has 128 reviews on this exact battery. WattCycle's rating covers the whole store.", "gap": 0.2, "sfx": [["pop", 0.5], ["pop", 2.9]] },
    { "id": "war", "text": "But WattCycle's warranty is longer: 7 years, if you register.", "gap": 0.2, "sfx": [["whoosh", -0.1], ["ding", 2.0]] },
    { "id": "box", "text": "Either way, inspect it on day one. You only get 48 hours to report damage.", "gap": 0.2, "sfx": [["thud", 0], ["pop", 2.2]] },
    { "id": "pick", "text": "For most people? Keep the {$210.|two hundred ten dollars.}", "gap": 0.2, "sfx": [["whoosh", 0], ["ding", 1.0]] },
    { "id": "link", "text": "Links are on our channel page.", "sfx": [["pop", 0.1]] }
  ],
  "youtube": {
    "title": "Same Size RV Battery, $210 More. Why? Vatrer vs WattCycle",
    "description": "Two self-heating 12V LiFePO4 batteries in the same 15.12 x 7.64 x 9.76 in case: Vatrer 300Ah ($629.99) and WattCycle 314Ah with Bluetooth and self-heating ($419.99). What does the extra $210 buy?\n\nLinks: open our channel page and tap the first link (wisechoicekr.com/shorts).\n\nFull comparison: https://wisechoicekr.com/best/vatrer-vs-wattcycle-12v-lithium-batteries/\n\nPrices checked on 27 December 2026 and may change. The WattCycle model shown is the self-heating version; the standard one doesn't heat.\n\nThe scenes are illustrations. Based on published specs, store policies and buyer reviews, not hands-on testing.\n\nDisclosure: links may be affiliate links; we may earn a commission at no extra cost to you.\n\nNarrated with an AI voice.\n\n#lifepo4 #rvlife #vanlife #solar #lithiumbattery "
  }
}
*/
CAPY = 1300;
const VC = '#2f6fd0', WC = '#1fa35c';
function bat(c, x, y, s, col, name, o = {}) {
  at(c, x, y, s, o.r || 0, () => {
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(20, 172, 220, 26, 0, 0, 7); c.fill();
    c.fillStyle = '#11161d'; c.beginPath(); c.moveTo(-200, -120); c.lineTo(-150, -166); c.lineTo(250, -166); c.lineTo(200, -120); c.fill(); c.fillStyle = '#0b0f14'; c.beginPath(); c.moveTo(200, -120); c.lineTo(250, -166); c.lineTo(250, 126); c.lineTo(200, 172); c.fill();
    c.fillStyle = '#222a34'; c.fillRect(-200, -120, 400, 292); c.fillStyle = col; c.fillRect(-200, -70, 400, 150); if (o.heat) { c.save(); c.globalAlpha *= o.heat; c.fillStyle = 'rgba(255,110,40,.4)'; c.fillRect(-200, -120, 400, 292); c.restore(); }
    text(c, name, 0, -22, name.length > 7 ? 54 : 62, '#fff'); text(c, o.sub || '12V', 0, 40, 40, 'rgba(255,255,255,.85)', { w: 800 });
    for (const [q, k] of [[-120, '#e0483a'], [160, '#2b3440']]) { c.fillStyle = k; rr(c, q - 34, -192, 68, 38, 8); c.fill(); c.fillStyle = '#c9ced6'; rr(c, q - 14, -210, 28, 22, 6); c.fill(); }
  });
}
function rv(c, t, x, y) {
  at(c, x, y + Math.sin(t * 3) * 3, 1, 0, () => {
    c.fillStyle = '#f6f3ea'; c.beginPath(); c.moveTo(-440, 190); c.lineTo(-440, -210); c.quadraticCurveTo(-440, -270, -380, -270); c.lineTo(330, -270); c.quadraticCurveTo(440, -270, 445, -180); c.lineTo(400, -120); c.lineTo(450, 20); c.lineTo(450, 190); c.fill();
    c.fillStyle = OR; c.fillRect(-440, -20, 890, 26); c.fillStyle = '#c2410c'; c.fillRect(-440, 14, 890, 12); c.fillStyle = '#8fc4e6'; rr(c, -370, -200, 190, 130, 18); c.fill(); rr(c, -120, -200, 190, 130, 18); c.fill(); c.beginPath(); c.moveTo(290, -110); c.lineTo(388, -110); c.lineTo(428, 0); c.lineTo(290, 0); c.fill();
    c.fillStyle = '#e4dfd0'; rr(c, 120, -200, 130, 390, 14); c.fill(); c.fillStyle = '#8b8574'; rr(c, 222, -20, 14, 44, 6); c.fill();
    c.fillStyle = '#1a222c'; rr(c, -385, 40, 460, 150, 12); c.fill(); c.strokeStyle = '#cfc8b4'; c.lineWidth = 12; c.stroke();
    for (const q of [-250, 330]) { c.fillStyle = '#171d25'; c.beginPath(); c.arc(q + 0, 205, 74, 0, 7); c.fill(); c.fillStyle = '#c3cad3'; c.beginPath(); c.arc(q, 205, 34, 0, 7); c.fill(); }
  });
}
function camp(c, t) {
  let g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#2f7fc1'); g.addColorStop(1, '#ffd9a0'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#6d88a8'; c.beginPath(); c.moveTo(0, 900); c.lineTo(180, 560); c.lineTo(330, 760); c.lineTo(540, 480); c.lineTo(760, 780); c.lineTo(920, 600); c.lineTo(1080, 820); c.lineTo(1080, 1000); c.lineTo(0, 1000); c.fill();
  c.fillStyle = '#4c8a58'; c.beginPath(); c.moveTo(0, 900); c.quadraticCurveTo(540, 820, 1080, 910); c.lineTo(1080, H); c.lineTo(0, H); c.fill(); c.fillStyle = '#5a6470'; c.fillRect(0, 1110, W, 330); c.fillStyle = '#f4d469'; for (let i = -1; i < 7; i++) c.fillRect(i * 220 + 60, 1420, 130, 14); c.fillStyle = '#3f7549'; c.fillRect(0, 1440, W, 500);
}
function plain(c, a, b, t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function tag(c, x, y, s, str, bg) { if (s > 0) at(c, x, y, s, -0.05, () => pill(c, str, 0, 0, 74, bg, '#fff')); }
function person(c, x, y, s, col) { at(c, x, y, s, 0, () => { c.fillStyle = col; c.beginPath(); c.arc(0, -16, 13, 0, 7); c.fill(); c.beginPath(); c.arc(0, 22, 22, Math.PI, 0); c.fill(); }); }
function draw(c, t, TL, IMG) {
  const l = TL.find((q) => t < q.e) || TL[TL.length - 1], id = l.id, u = t - l.s;
  const wd = (re) => (l.words.find((q) => re.test(q.w)) || l).s;
  if (id === 'hook') {
    camp(c, t); rv(c, t, 520, 950); const sx = 365, sy = 1062, s = 0.34, t1 = 0.35, t2 = 1.4, d = (a) => { const p = clamp(a / 0.3); return p * p; };
    // Battery 1 drops into the bay, leaves, battery 2 fits the same bay.
    const y1 = u < 0.9 ? mixn(560, sy, d(u - t1 + 0.3)) : mixn(sy, 460, ease((u - 0.9) / 0.3)), x1 = u < 0.9 ? sx : mixn(sx, -260, ease((u - 0.9) / 0.35));
    bat(c, x1, y1, u < 0.05 ? s * 1.2 : s, VC, 'A'); if (u > t2 - 0.3) bat(c, sx, mixn(300, sy, d(u - t2 + 0.3)), s, WC, 'B');
    const j = Math.max(Math.exp(-Math.max(0, u - t1) * 12) * (u > t1), Math.exp(-Math.max(0, u - t2) * 12) * (u > t2)); for (let i = 0; i < 6 && j > 0.05; i++) { c.fillStyle = `rgba(255,255,255,${j})`; c.beginPath(); c.arc(sx - 150 + i * 60, 1130 - (1 - j) * 60, 16 * j, 0, 7); c.fill(); }
    text(c, 'SAME SIZE', W / 2, 260, 150, '#fff', { stroke: 30 }); if (u > t2) at(c, sx, 1190, spring((u - t2) * 1.5), 0, () => pill(c, 'FITS', 0, 0, 50, '#17a06f', '#fff'));
  } else if (id === 'price') {
    plain(c, '#16324f', '#081420'); const w = wd(/\$/) - 0.1; bat(c, 285, 700, 1, VC, 'VATRER', { sub: '300Ah' }); bat(c, 785, 700, 1, WC, 'WATTCYCLE', { sub: '314Ah' });
    c.strokeStyle = '#fff'; c.lineWidth = 8; const k = ease(u / 0.4); for (const x of [285, 785]) { c.beginPath(); c.moveTo(x - 200 * k, 920); c.lineTo(x + 200 * k, 920); c.moveTo(x - 200 * k, 900); c.lineTo(x - 200 * k, 940); c.moveTo(x + 200 * k, 900); c.lineTo(x + 200 * k, 940); c.stroke(); text(c, '15.12 in', x, 975, 46, '#a9c2dc', { w: 800 }); }
    tag(c, 285, 1110, spring((t - w) * 1.5), '$629.99', '#d43c2c'); tag(c, 785, 1110, spring((t - w - 0.12) * 1.5), '$419.99', '#17a06f'); if (t > w) at(c, W / 2, 270, spring((t - w) * 1.3), -0.03, () => { text(c, '+$210', 0, 0, 220, OR, { stroke: 30 }); });
  } else if (id === 'amps') {
    plain(c, '#16324f', '#081420'); const w = wd(/200/), p = ease(prog(t, l.s + 0.3, w - l.s)); text(c, 'POWER', W / 2, 240, 130, '#fff');
    [[285, VC, 'VATRER'], [795, WC, 'WATTCYCLE']].forEach(([x, col, n]) => { const y = 720, R = 200; c.lineWidth = 40; c.strokeStyle = '#274766'; c.beginPath(); c.arc(x, y, R, 2.6, 6.82); c.stroke(); c.strokeStyle = OR; c.beginPath(); c.arc(x, y, R, 2.6, 2.6 + 4.22 * p * 0.98 + 0.01); c.stroke(); at(c, x, y, 1, 2.6 + 4.22 * p * 0.98 + Math.sin(t * 40) * 0.012, () => { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -14); c.lineTo(165, 0); c.lineTo(0, 14); c.fill(); c.beginPath(); c.arc(0, 0, 24, 0, 7); c.fill(); }); text(c, Math.round(200 * p) + 'A', x, y + 130, 96, '#fff'); pill(c, n, x, 1010, 44, col, '#fff'); });
    if (t > w + 0.1) at(c, W / 2, 1130, spring((t - w - 0.1) * 1.4), 0, () => pill(c, 'TIE', 0, 0, 64, OR, DK));
  } else if (id === 'heat') {
    plain(c, '#8fb4d6', '#e8f1f8'); const k = ease(prog(u, 0.9, 0.9)); for (let i = 0; i < 70; i++) { const d = 0.5 + hash(i), y = ((hash(i + 9) * 1500 + t * 260 * d) % 1500); c.fillStyle = '#fff'; c.beginPath(); c.arc((hash(i + 60) * 1200 + Math.sin(t + i) * 30) % 1100, y, 9 * d, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, 850); c.quadraticCurveTo(540, 790, 1080, 860); c.lineTo(1080, H); c.lineTo(0, H); c.fill(); text(c, 'FREEZING?', W / 2, 250, 140, '#16324f');
    for (const [x, col, n] of [[285, VC, 'VATRER'], [785, WC, 'WATTCYCLE']]) { const g = c.createRadialGradient(x, 740, 100, x, 740, 380); g.addColorStop(0, `rgba(255,140,50,${0.75 * k})`); g.addColorStop(1, 'rgba(255,140,50,0)'); c.fillStyle = g; c.fillRect(x - 400, 340, 800, 800); bat(c, x + Math.sin(t * 60) * 4 * (1 - k), 740, 0.95, col, n, { sub: 'self-heating', heat: k * (0.7 + 0.3 * Math.sin(t * 6)) }); c.strokeStyle = `rgba(255,110,40,${k})`; c.lineWidth = 12; c.lineCap = 'round'; for (let i = -1; i < 2; i++) { c.beginPath(); for (let q = 0; q <= 20; q++) { const yy = 505 - q * 5; c.lineTo(x + i * 80 + Math.sin(q * 0.6 + t * 7) * 12, yy); } c.stroke(); } c.lineCap = 'butt'; }
    if (k > 0.8) at(c, W / 2, 1110, spring((u - 1.7) * 1.4), 0, () => pill(c, 'TIE AGAIN', 0, 0, 64, OR, DK));
  } else if (id === 'cap') {
    plain(c, '#16324f', '#081420'); text(c, 'ENERGY INSIDE', W / 2, 240, 112, '#fff'); const k = ease(prog(u, 0.1, 1.1));
    [[285, VC, 'VATRER', 3840], [795, WC, 'WATTCYCLE', 4019]].forEach(([x, col, n, v], i) => { const top = 420, bh = 560, f = v / 4200 * k; c.fillStyle = '#c3cfdb'; rr(c, x - 60, top - 44, 120, 50, 12); c.fill(); c.fillStyle = '#0c1c2d'; rr(c, x - 170, top, 340, bh, 40); c.fill(); c.save(); rr(c, x - 150, top + 20, 300, bh - 40, 26); c.clip(); c.fillStyle = col; const y = top + bh - 20 - (bh - 40) * f; c.beginPath(); c.moveTo(x - 160, y); for (let q = 0; q <= 16; q++) c.lineTo(x - 160 + q * 20, y + Math.sin(q * 0.7 + t * 6) * 7); c.lineTo(x + 160, top + bh); c.lineTo(x - 160, top + bh); c.fill(); c.restore(); c.lineWidth = 14; c.strokeStyle = '#c3cfdb'; rr(c, x - 170, top, 340, bh, 40); c.stroke(); text(c, Math.round(v * k).toLocaleString('en-US'), x, top + 300, 96, '#fff', { stroke: 14 }); text(c, 'Wh', x, top + 385, 56, '#fff', { w: 800, stroke: 10 }); pill(c, n, x, 1065, 44, col, '#fff'); if (i && u > 1.3) at(c, x + 130, top + 20, spring((u - 1.3) * 1.5), 0.1, () => pill(c, '+179', 0, 0, 56, OR, DK)); });
  } else if (id === 'why') {
    plain(c, '#f5a524', '#d9790a'); const s = spring(u * 1.4); at(c, W / 2, 620, s, Math.sin(t * 3) * 0.05, () => { c.fillStyle = '#1d7a4c'; for (let i = 2; i >= 0; i--) { rr(c, -330 + i * 22, -150 - i * 26, 640, 300, 26); c.fillStyle = i ? '#17633d' : '#23935c'; c.fill(); } c.lineWidth = 10; c.strokeStyle = '#bfe8cf'; rr(c, -300, -120, 580, 240, 18); c.stroke(); text(c, '$210', -10, 6, 170, '#fff'); }); at(c, W / 2, 1010, spring((u - 0.4) * 1.3), 0, () => text(c, 'BUYS WHAT?', 0, 0, 116, DK));
  } else if (id === 'rev') {
    plain(c, '#16324f', '#081420'); const w = wd(/Watt/), two = t > w - 0.05; text(c, 'REVIEWS', W / 2, 230, 130, '#fff');
    at(c, W / 2, 500, spring(u * 1.3) * (two ? 0.94 : 1), 0, () => { c.fillStyle = '#fff'; rr(c, -470, -165, 940, 330, 44); c.fill(); bat(c, -300, 6, 0.62, VC, 'VATRER', { sub: '300Ah' }); text(c, '128 reviews', -120, -62, 76, DK, { align: 'left' }); text(c, 'this exact battery', -120, 18, 48, '#47635a', { align: 'left', w: 800 }); for (let i = 0; i < 5; i++) star(c, -96 + i * 62, 96, 28, clamp((u - 0.4 - i * 0.08) * 8)); text(c, '4.81', 230, 100, 54, DK, { align: 'left' }); });
    if (two) at(c, W / 2, 900, spring((t - w + 0.05) * 1.3), 0, () => { c.fillStyle = '#fff'; rr(c, -470, -190, 940, 380, 44); c.fill(); text(c, 'Whole-store rating', 0, -120, 62, DK); for (let i = 0; i < 6; i++) bat(c, -365 + i * 140, 40, 0.26 + (i % 3) * 0.035, ['#1fa35c', '#54708a', '#1fa35c', '#8a6a3a', '#54708a', '#1fa35c'][i], '', { sub: '' }); text(c, 'not just this model', 0, 145, 46, '#47635a', { w: 800 }); });
  } else if (id === 'war') {
    plain(c, '#0b5a45', '#042219'); text(c, 'WARRANTY', W / 2, 240, 130, '#fff'); const w = wd(/^7/), k = ease(prog(t, w - 0.1, 0.3));
    [[285, VC, 'VATRER', '5', 1], [795, WC, 'WATTCYCLE', k > 0.5 ? '7' : '5', 1 + 0.18 * k]].forEach(([x, col, n, y, z]) => { at(c, x, 680, z * spring(u * 1.4), 0, () => { c.beginPath(); c.moveTo(0, -230); c.quadraticCurveTo(110, -170, 190, -170); c.quadraticCurveTo(200, 110, 0, 220); c.quadraticCurveTo(-200, 110, -190, -170); c.quadraticCurveTo(-110, -170, 0, -230); c.fillStyle = col; c.fill(); c.lineWidth = 16; c.strokeStyle = '#fff'; c.stroke(); text(c, y, 0, -40, 200, '#fff'); text(c, 'YEARS', 0, 85, 54, '#fff'); }); pill(c, n, x, 1010, 44, col, '#fff'); }); if (k > 0.5) at(c, 795, 1120, spring((t - w) * 1.4), 0, () => pill(c, 'if you register', 0, 0, 46, OR, DK));
  } else if (id === 'box') {
    plain(c, '#7a3b16', '#2a1206'); const w = wd(/48/), r = Math.max(0, Math.exp(-u * 5) * Math.sin(u * 40) * 0.08); at(c, W / 2, 830, spring(u * 1.6), r, () => { c.fillStyle = '#c98d4e'; rr(c, -300, -190, 600, 420, 16); c.fill(); c.fillStyle = '#e2ab6d'; c.fillRect(-300, -190, 600, 70); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-40, -190, 80, 420); c.fillStyle = '#6b431d'; c.beginPath(); c.moveTo(300, 60); c.lineTo(210, 90); c.lineTo(250, 130); c.lineTo(190, 170); c.lineTo(300, 230); c.fill(); });
    const mx = 540 + Math.sin(t * 2.4) * 170; if (t < w) at(c, mx, 830, spring((u - 0.3) * 1.5), 0, () => { c.lineWidth = 26; c.strokeStyle = '#1b232d'; c.beginPath(); c.moveTo(90, 90); c.lineTo(180, 180); c.stroke(); c.fillStyle = 'rgba(200,230,255,.35)'; c.beginPath(); c.arc(0, 0, 120, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 20; c.stroke(); });
    text(c, 'CHECK DAY ONE', W / 2, 250, 112, '#fff'); if (t > w - 0.1) at(c, W / 2, 640, spring((t - w + 0.1) * 1.4), 0, () => { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 230, 0, 7); c.fill(); c.lineWidth = 24; c.strokeStyle = '#ff5a48'; c.beginPath(); c.arc(0, 0, 218, -1.57, -1.57 + 6.283 * (1 - ((t - w) * 0.22) % 1)); c.stroke(); text(c, '48', 0, -34, 200, '#d43c2c'); text(c, 'HOURS', 0, 92, 62, DK); });
  } else {
    plain(c, '#0b5a45', '#042219'); const T = TL.find((q) => q.id === 'pick'), v = t - T.s, w = T.words.find((q) => /Keep/.test(q.w)).s;
    [['wat', 'WattCycle 314Ah', '$419.99', 'Better value', 430, 1], ['vat', 'Vatrer 300Ah', '$629.99', 'More model reviews', 860, 0]].forEach(([k, a, p, b, y, win], i) => { const s = spring((v - i * 0.18) * 1.3), on = win && t > w; at(c, W / 2 + (1 - s) * (i ? 900 : -900), y, on ? 1.03 : 0.98, 0, () => { c.fillStyle = '#fff'; rr(c, -470, -190, 940, 380, 48); c.fill(); if (on) { c.lineWidth = 14; c.strokeStyle = OR; c.stroke(); } const im = IMG[k], q = Math.min(330 / im.width, 330 / im.height); c.drawImage(im, -285 - im.width * q / 2, -im.height * q / 2, im.width * q, im.height * q); text(c, a, -95, -92, 60, DK, { align: 'left' }); text(c, p, -95, 0, 84, '#c2700a', { align: 'left' }); text(c, b, -95, 92, 46, '#47635a', { align: 'left', w: 800 }); }); });
    if (id === 'link') at(c, W / 2, 1135, spring(u * 1.4), 0, () => pill(c, 'LINKS ON OUR CHANNEL PAGE', 0, 0, 48, OR, DK)); else if (t > w) at(c, 800, 235, spring((t - w) * 1.4), 0.06, () => pill(c, 'SAVE $210', 0, 0, 62, OR, DK));
  }
  if (['hook', 'price', 'heat', 'box'].includes(id)) text(c, 'Illustration', 60, 1410, 34, id === 'heat' ? 'rgba(20,40,60,.6)' : 'rgba(255,255,255,.65)', { align: 'left', w: 600 });
  flash(c, t, TL, ['price', 'amps', 'cap', 'rev', 'war', 'pick']);
}
function star(c, x, y, r, k) { if (k <= 0) return; c.fillStyle = OR; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? 0.45 : 1) * r * k; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); }
