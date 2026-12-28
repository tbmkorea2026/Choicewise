/*
{
  "voice": "af_heart", "speed": 1.12, "wind": 0.1, "tail": 0.9,
  "images": { "thor": "assets/img/products/lumintop-thor3.webp", "pk": "assets/img/products/lumintop-pk90.webp" },
  "lines": [
    { "id": "hook", "text": "This flashlight makes 14 times less light.", "sfx": [["snap", 0]] },
    { "id": "far", "text": "But it reaches farther. How?", "gap": 0.2, "sfx": [["whoosh", 0]] },
    { "id": "pack", "text": "Lumens count all the light. Distance depends on how tightly you pack it.", "sfx": [["whoosh", -0.1], ["pop", 1.7]] },
    { "id": "spot", "text": "An {LEP|L E P} squeezes 400 lumens into one tiny spot.", "gap": 0.2, "sfx": [["snap", 0]] },
    { "id": "feet", "text": "But look down, and you can't see a thing.", "gap": 0.35, "sfx": [["whoosh", 0.1], ["pop", 1.5]] },
    { "id": "led", "text": "An {LED|L E D} lights up everything around you.", "gap": 0.25, "sfx": [["snap", 0.1], ["ding", 0.5]] },
    { "id": "ninety", "text": "This one drops from full power after 90 seconds, though.", "sfx": [["whoosh", -0.1], ["thud", 1.9]] },
    { "id": "warn", "text": "And never aim an {LEP|L E P} at eyes, cars or planes.", "sfx": [["pop", 1.1], ["pop", 1.5], ["pop", 1.9]] },
    { "id": "pick", "text": "Most people need the {LED.|L E D.} For one faraway target, get the {LEP.|L E P.}", "gap": 0.2, "sfx": [["whoosh", 0]] },
    { "id": "link", "text": "Links are on our channel page.", "sfx": [["pop", 0.1]] }
  ],
  "youtube": {
    "title": "LEP vs LED Flashlight: How 400 Lumens Out-Throws 5,600",
    "description": "An LEP flashlight makes far less light than a big LED, but reaches farther because the beam is packed so tightly. The example lights are the Lumintop Thor 3 (LEP, 400 lumens, rated to 2,500 m) and the Lumintop PK90 (LED, 5,600 lumens peak, rated to 1,500 m).\n\nLinks and code: open our channel page and tap the first link (wisechoicekr.com/shorts).\n\nFull comparison: https://wisechoicekr.com/best/lep-vs-led-flashlight-lumintop-thor-3-vs-pk90/\n\nRated distance is where the light fades to about full-moon brightness, not how far you can see clearly. After 90 seconds the PK90 steps down to 1,300 lumens.\n\nCode PARKCHOICE took 10% off at Lumintop on 27 December 2026.\n\nSafety: never aim an LEP light at eyes, vehicles or aircraft.\n\nThe beam scenes are illustrations, not test footage. Based on published specs and buyer reviews, not hands-on testing.\n\nDisclosure: links may be affiliate links; we may earn a commission at no extra cost to you.\n\nNarrated with an AI voice.\n\n#flashlight #lep #lumintop #edc #outdoorgear "
  }
}
*/
CAPY = 1300;
const NH = 640, TX = 735, TY = 505, CR = { x: 330, y: 1075 };
const NIGHT = { s1: '#040916', s2: '#132444', hill: '#0a1424', near: '#07101a', g1: '#0a1518', g2: '#04090c', tree: '#050c12', path: '#0d1a1f', tower: '#1b2a40', lit: 0 };
const LIT = { s1: '#1a2a4c', s2: '#3a5580', hill: '#5f7f78', near: '#4d7a55', g1: '#7fae62', g2: '#5f8c49', tree: '#2f6b42', path: '#d9c193', tower: '#f3f6fa', lit: 1 };
function pine(c, x, y, h, col, lit) { c.fillStyle = lit ? '#6b4a30' : col; c.fillRect(x - h * 0.03, y - h * 0.14, h * 0.06, h * 0.14); for (let i = 0; i < 3; i++) { const b = y - h * (0.1 + i * 0.25), w = h * (0.28 - i * 0.065); c.fillStyle = lit && i % 2 ? '#3b8052' : col; c.beginPath(); c.moveTo(x - w, b); c.lineTo(x, b - h * 0.42); c.lineTo(x + w, b); c.fill(); } }
function critter(c, x, y, s, t) {
  at(c, x, y, s, 0, () => {
    c.fillStyle = '#7d838c'; c.beginPath(); c.ellipse(70, 50, 95, 66, 0, 0, 7); c.fill();
    for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#2c3037' : '#8b919a'; c.beginPath(); c.ellipse(165 + i * 26, 30 - i * 22 + Math.sin(t * 5) * 5, 25, 21, -0.6, 0, 7); c.fill(); }
    c.fillStyle = '#7d838c'; c.beginPath(); c.moveTo(-62, -40); c.lineTo(-52, -92); c.lineTo(-12, -60); c.moveTo(62, -40); c.lineTo(52, -92); c.lineTo(12, -60); c.fill();
    c.beginPath(); c.ellipse(0, -10, 74, 62, 0, 0, 7); c.fill(); c.fillStyle = '#e8ecf1'; c.beginPath(); c.ellipse(0, 18, 34, 28, 0, 0, 7); c.fill();
    c.fillStyle = '#23272e'; c.beginPath(); c.ellipse(-31, -14, 29, 19, -0.35, 0, 7); c.ellipse(31, -14, 29, 19, 0.35, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 10, 11, 8, 0, 0, 7); c.fill(); c.fillRect(0, 85, 24, 34); c.fillRect(98, 85, 24, 34);
  });
}
const eyes = (c, x, y, s, t, a = 1) => at(c, x, y, s, 0, () => { const b = (t * 0.9) % 1 > 0.92 ? 0.1 : 1; c.globalAlpha *= a; for (const k of [-1, 1]) { c.fillStyle = '#ffe27a'; c.beginPath(); c.ellipse(k * 30, -14, 13, 14 * b, 0, 0, 7); c.fill(); c.fillStyle = '#10151c'; c.beginPath(); c.ellipse(k * 30, -14, 4, 11 * b, 0, 0, 7); c.fill(); } });
function scene(c, t, p) {
  let g = c.createLinearGradient(0, 0, 0, NH); g.addColorStop(0, p.s1); g.addColorStop(1, p.s2); c.fillStyle = g; c.fillRect(-60, -60, W + 120, NH + 80);
  for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,255,${0.25 + 0.6 * Math.abs(Math.sin(t * 1.5 + i))})`; c.fillRect(hash(i) * W, hash(i + 99) * 560, 3 + hash(i + 5) * 3, 3 + hash(i + 5) * 3); }
  c.fillStyle = p.hill; c.beginPath(); c.moveTo(-60, NH + 20); c.quadraticCurveTo(200, 470, 480, 600); c.quadraticCurveTo(740, 490, W + 60, 610); c.lineTo(W + 60, NH + 40); c.fill();
  at(c, TX, 556, 1, 0, () => { c.strokeStyle = p.tower; c.lineWidth = 7; c.beginPath(); c.moveTo(-26, 0); c.lineTo(0, -122); c.lineTo(26, 0); c.moveTo(-20, -30); c.lineTo(14, -62); c.moveTo(20, -30); c.lineTo(-14, -62); c.moveTo(-14, -62); c.lineTo(8, -92); c.moveTo(14, -62); c.lineTo(-8, -92); c.stroke(); c.fillStyle = '#ff4a3a'; c.globalAlpha *= 0.4 + 0.6 * (Math.sin(t * 5) > 0); c.beginPath(); c.arc(0, -126, 8, 0, 7); c.fill(); });
  g = c.createLinearGradient(0, NH, 0, 1500); g.addColorStop(0, p.g1); g.addColorStop(1, p.g2); c.fillStyle = g; c.fillRect(-60, NH, W + 120, H);
  c.fillStyle = p.path; c.beginPath(); c.moveTo(560, NH); c.quadraticCurveTo(480, 860, 180, H); c.lineTo(980, H); c.quadraticCurveTo(700, 900, 590, NH); c.fill();
  for (const [x, y, h] of [[60, 760, 330], [215, 720, 230], [330, 690, 150], [900, 705, 190], [1010, 760, 320], [805, 685, 120], [-10, 960, 640], [1080, 980, 700]]) pine(c, x, y, h, p.tree, p.lit);
  for (let i = 0; i < 40; i++) { const x = hash(i + 7) * W, y = 760 + hash(i + 31) * 900; if (Math.abs(x - 560) < 160 + (y - 760) * 0.3) continue; c.strokeStyle = p.lit ? '#9fce78' : '#0f2222'; c.lineWidth = 5; c.beginPath(); for (const d of [-14, 0, 14]) { c.moveTo(x, y); c.lineTo(x + d, y - 34); } c.stroke(); }
}
let off;
function torch(c, x, y, a, s, body) { at(c, x, y, s, a, () => { c.fillStyle = body; rr(c, -46, 40, 92, 420, 18); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-30, 60, 14, 380); c.fillStyle = mixc(body, '#ffffff', 0.12); c.beginPath(); c.moveTo(-74, -60); c.lineTo(74, -60); c.lineTo(52, 60); c.lineTo(-52, 60); c.fill(); c.fillStyle = '#fff7d0'; c.beginPath(); c.ellipse(0, -60, 72, 15, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-46, 130 + i * 34); c.lineTo(46, 130 + i * 34); c.stroke(); } }); }
// Night view lit by one light. kind: lep | led, on: 0–1, aim: 0 = tower, 1 = by the feet (only the camera looks down)
function night(c, t, kind, on, o = {}) {
  scene(c, t, NIGHT);
  if (o.eyes) eyes(c, CR.x, CR.y, 1.5, t, o.eyes);
  const bx = 560, by = 1560, ax = TX + Math.sin(t * 2.3) * 5, ay = TY + Math.cos(t * 1.9) * 4;
  if (!off) { off = document.createElement('canvas'); off.width = W; off.height = H; }
  const q = off.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, W, H); scene(q, t, LIT); if (o.critter) critter(q, CR.x, CR.y, 1, t);
  q.globalCompositeOperation = 'destination-in'; let g;
  if (kind === 'lep') { g = q.createRadialGradient(ax, ay, 30, ax, ay, 98); g.addColorStop(0, `rgba(0,0,0,${on})`); g.addColorStop(0.75, `rgba(0,0,0,${on})`); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, W, H); }
  else { q.save(); q.translate(540, 930); q.scale(1, 0.82); g = q.createRadialGradient(0, 0, 200, 0, 0, 760); g.addColorStop(0, `rgba(0,0,0,${on})`); g.addColorStop(0.6, `rgba(0,0,0,${0.85 * on})`); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(-900, -1600, 1800, 3400); q.restore(); }
  c.drawImage(off, 0, 0);
  c.save(); c.globalCompositeOperation = 'lighter';
  if (kind === 'lep') { const n = Math.atan2(ay - by, ax - bx) + Math.PI / 2; g = c.createLinearGradient(bx, by, ax, ay); g.addColorStop(0, `rgba(255,248,215,${0.85 * on})`); g.addColorStop(1, `rgba(255,248,215,${0.38 * on})`); c.fillStyle = g; for (const [w0, w1] of [[34, 58], [16, 26]]) { c.beginPath(); c.moveTo(bx + Math.cos(n) * w0, by + Math.sin(n) * w0); c.lineTo(ax + Math.cos(n) * w1, ay + Math.sin(n) * w1); c.lineTo(ax - Math.cos(n) * w1, ay - Math.sin(n) * w1); c.lineTo(bx - Math.cos(n) * w0, by - Math.sin(n) * w0); c.fill(); } }
  else { g = c.createLinearGradient(0, by, 0, 500); g.addColorStop(0, `rgba(255,244,205,${0.5 * on})`); g.addColorStop(1, 'rgba(255,244,205,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(bx - 60, by); c.lineTo(-420, 500); c.lineTo(1500, 500); c.lineTo(bx + 60, by); c.fill(); }
  c.restore();
  if (kind === 'lep') torch(c, 548, 1610, Math.atan2(ax - bx, by - ay), 1, '#2b3440'); else torch(c, 560, 1610, 0, 1.35, '#39424f');
}
function dark(c) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1a38'); g.addColorStop(1, '#040814'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function lane(c, t, y, col, name, m, k, half) {
  const x0 = 250, x1 = x0 + 740 * m / 2500 * k; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(255,244,200,.95)'); g.addColorStop(1, 'rgba(255,244,200,.12)'); c.fillStyle = g; c.beginPath(); c.moveTo(x0, y - 20); c.lineTo(x1, y - half); c.lineTo(x1, y + half); c.lineTo(x0, y + 20); c.fill(); c.restore();
  at(c, 215, y, 0.42, Math.PI / 2, () => torch(c, 0, 0, 0, 1, col)); text(c, name, 60, y - 150, 62, '#fff', { align: 'left' }); text(c, Math.round(m * k / 10) * 10 + ' m', 1010, y - 150, 74, OR, { align: 'right' });
}
function draw(c, t, TL, IMG) {
  const l = TL.find((q) => t < q.e) || TL[TL.length - 1], id = l.id, u = t - l.s;
  const wd = (re) => (l.words.find((q) => re.test(q.w)) || l).s;
  if (id === 'hook') {
    const z = 1.03 + u * 0.02; c.save(); c.translate(TX, TY); c.scale(z, z); c.translate(-TX, -TY); night(c, t, 'lep', u < 0.12 ? 0.6 : 1); c.restore();
    at(c, W / 2, 235, 0.85 + 0.15 * spring(u * 1.5 + 0.3), -0.02, () => { text(c, '14x LESS', 0, -50, 150, '#fff', { stroke: 30 }); text(c, 'LIGHT', 0, 90, 150, OR, { stroke: 30 }); });
  } else if (id === 'far') {
    dark(c); const k = ease(prog(u, 0.05, 1.1)); text(c, 'REACHES FARTHER', W / 2, 250, 94, '#fff');
    for (let i = 0; i <= 5; i++) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(250 + i * 148 - 2, 480, 4, 640); }
    lane(c, t, 660, '#5a6675', 'LEP · 400 lm', 2500, k, 34); lane(c, t, 1000, '#39424f', 'LED · 5,600 lm', 1500, k, 118);
    text(c, 'Rated distance', W / 2, 1165, 38, '#9db0d0', { w: 800 });
  } else if (id === 'pack') {
    dark(c); const w = wd(/Distance/), k = ease(prog(t, w, 0.7));
    text(c, 'LED', 290, 300, 110, '#fff'); text(c, 'LEP', 790, 300, 110, '#fff');
    for (let i = 0; i < 280; i++) { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 280) * 225 * spring(u * 1.6), j = Math.sin(t * 3 + i) * 3; c.fillStyle = '#ffd45a'; c.beginPath(); c.arc(290 + Math.cos(a) * r + j, 700 + Math.sin(a) * r, 7, 0, 7); c.fill(); }
    for (let i = 0; i < 20; i++) { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 20) * mixn(215, 26, k); if (i === 0 && k > 0.5) { const g = c.createRadialGradient(790, 700, 5, 790, 700, 170); g.addColorStop(0, `rgba(255,240,180,${k})`); g.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = g; c.fillRect(600, 500, 400, 400); } c.fillStyle = '#ffd45a'; c.beginPath(); c.arc(790 + Math.cos(a) * r, 700 + Math.sin(a) * r, 8, 0, 7); c.fill(); }
    c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.25)'; for (const x of [290, 790]) { c.beginPath(); c.arc(x, 700, 240, 0, 7); c.stroke(); }
    pill(c, '5,600 lumens', 290, 1040, 50, '#1d3157', '#fff'); pill(c, '400 lumens', 790, 1040, 50, '#1d3157', '#fff'); if (k > 0.3) at(c, 790, 1150, spring((t - w - 0.2) * 1.2), 0, () => pill(c, 'PACKED TIGHT', 0, 0, 46, OR, DK));
  } else if (id === 'spot' || id === 'feet') {
    const k = id === 'feet' ? ease(prog(u, 0.05, 0.7)) : 0, z = mixn(1.06 + 0.25 * ease(prog(u, 0, 2.2)) * (id === 'spot'), 1.3, k), fx = mixn(TX, CR.x + 100, k), fy = mixn(TY, CR.y - 60, k);
    c.save(); c.translate(mixn(TX, 540, k), mixn(TY, 760, k)); c.scale(z, z); c.translate(-fx, -fy); night(c, t, 'lep', mixn(1, 0.9, k), { eyes: id === 'feet' ? clamp((u - 1.4) * 5) : 0 }); c.restore();
    if (id === 'spot') text(c, 'ONE TINY SPOT', W / 2, 235, 112, '#fff', { stroke: 28 }); else if (u > 1.5) at(c, W / 2, 300, spring((u - 1.5) * 1.3), -0.03, () => text(c, "WHO'S THERE?", 0, 0, 120, OR, { stroke: 28 }));
  } else if (id === 'led') {
    const on = u < 0.12 ? 0 : u < 0.2 ? 0.7 : u < 0.27 ? 0.25 : 1, z = 1.3 - 0.28 * ease(prog(u, 0.2, 1.2)); c.save(); c.translate(540, 760); c.scale(z, z); c.translate(mixn(-430, -540, ease(prog(u, 0.2, 1.2))), mixn(-1015, -800, ease(prog(u, 0.2, 1.2)))); night(c, t, 'led', on, { critter: 1, eyes: on < 0.3 ? 1 : 0 }); if (on > 0.5) eyes(c, CR.x, CR.y, 0.8, t); c.restore();
    if (u > 0.4) at(c, W / 2, 250, spring((u - 0.4) * 1.4), 0, () => text(c, 'OH. HI.', 0, 0, 140, '#fff', { stroke: 30 }));
  } else if (id === 'ninety') {
    dark(c); const w = wd(/90/) + 0.2, k = ease(prog(t, l.s + 0.2, w - l.s)), n = Math.round(90 * (1 - k)), dn = t > w + 0.05, lm = dn ? 1300 : 5600;
    card(c, IMG.pk, W / 2, 1010, 640, 300, 0); c.lineWidth = 44; c.strokeStyle = '#1d3157'; c.beginPath(); c.arc(W / 2, 540, 250, 0, 7); c.stroke(); c.lineCap = 'round'; c.strokeStyle = dn ? '#ff5a48' : OR; c.beginPath(); c.arc(W / 2, 540, 250, -Math.PI / 2, -Math.PI / 2 + 6.283 * Math.max(0.001, 1 - k)); c.stroke(); c.lineCap = 'butt';
    const p = dn ? 1 + 0.25 * Math.exp(-(t - w) * 9) : 1; at(c, W / 2, 505, p, 0, () => text(c, dn ? '1,300' : '5,600', 0, 0, 140, dn ? '#ff8b7d' : '#fff')); text(c, 'lumens', W / 2, 610, 56, '#9db0d0', { w: 800 }); text(c, dn ? 'AFTER 90 SEC' : n + ' SEC', W / 2, 200, 104, '#fff');
  } else if (id === 'warn') {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7e1d17'); g.addColorStop(1, '#2c0806'); c.fillStyle = g; c.fillRect(0, 0, W, H); text(c, 'NEVER AIM AT', W / 2, 250, 124, '#fff');
    [[/eyes/, 290, 560], [/cars/, 790, 560], [/planes/, 540, 960]].forEach(([re, x, y], i) => { const s = spring((t - wd(re) + 0.12) * 1.6); if (s <= 0) return; at(c, x, y, s, 0, () => { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 180, 0, 7); c.fill(); c.fillStyle = '#26303c';
      if (i === 0) { c.beginPath(); c.moveTo(-120, 0); c.quadraticCurveTo(0, -120, 120, 0); c.quadraticCurveTo(0, 120, -120, 0); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.fillStyle = '#26303c'; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); }
      if (i === 1) { rr(c, -122, -18, 244, 66, 24); c.fill(); c.beginPath(); c.moveTo(-78, -14); c.lineTo(-44, -68); c.lineTo(46, -68); c.lineTo(84, -14); c.fill(); for (const q of [-68, 68]) { c.fillStyle = '#26303c'; c.beginPath(); c.arc(q, 48, 32, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(q, 48, 13, 0, 7); c.fill(); } }
      if (i === 2) { c.rotate(-0.35); rr(c, -125, -17, 240, 34, 17); c.fill(); c.beginPath(); c.moveTo(20, 0); c.lineTo(-48, -112); c.lineTo(-78, -112); c.lineTo(-38, 0); c.lineTo(-78, 112); c.lineTo(-48, 112); c.fill(); c.beginPath(); c.moveTo(-88, 0); c.lineTo(-122, -52); c.lineTo(-142, -52); c.lineTo(-122, 0); c.lineTo(-142, 52); c.lineTo(-122, 52); c.fill(); c.rotate(0.35); }
      c.strokeStyle = '#ff4a38'; c.lineWidth = 26; c.beginPath(); c.arc(0, 0, 168, 0, 7); c.moveTo(-119, -119); c.lineTo(119, 119); c.stroke(); }); });
  } else {
    brandBg(c, t); const T = TL.find((q) => q.id === 'pick'), v = t - T.s, w = T.words.find((q) => /For/.test(q.w)).s, two = id === 'pick' && t > w, one = id === 'pick' && !two;
    [['pk', 'Most people', 'LED · Lumintop PK90', '$139.95', 430, one], ['thor', 'One far target', 'LEP · Lumintop Thor 3', '$159.95', 860, two]].forEach(([k, a, b, p, y, on], i) => { const s = spring((v - i * 0.18) * 1.3); at(c, W / 2 + (1 - s) * (i ? 900 : -900), y, on ? 1.03 : 0.98, 0, () => { c.fillStyle = '#fff'; rr(c, -470, -190, 940, 380, 48); c.fill(); if (on) { c.lineWidth = 14; c.strokeStyle = OR; c.stroke(); } const im = IMG[k], q = Math.min(320 / im.width, 330 / im.height); c.drawImage(im, -290 - im.width * q / 2, -im.height * q / 2, im.width * q, im.height * q); text(c, a, -100, -88, 68, DK, { align: 'left' }); text(c, b, -100, -2, 42, '#47635a', { align: 'left', w: 800 }); text(c, p, -100, 88, 78, '#c2700a', { align: 'left' }); }); });
    if (id === 'link') at(c, W / 2, 1135, spring(u * 1.4), 0, () => pill(c, 'LINKS ON OUR CHANNEL PAGE', 0, 0, 48, OR, DK));
  }
  if (['hook', 'spot', 'feet', 'led'].includes(id)) text(c, 'Illustration', 60, 1410, 34, 'rgba(255,255,255,.6)', { align: 'left', w: 600 });
  flash(c, t, TL, ['far', 'pack', 'spot', 'ninety', 'warn', 'pick']);
}
function brandBg(c, t) { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b5a45'); g.addColorStop(1, '#042219'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
