/*
{
  "voice": "am_puck", "speed": 1.1, "wind": 0.09, "tail": 0.9, "font": "Lilita One",
  "images": { "v": "assets/img/products/piscifun-viper-x.webp", "c": "assets/img/products/piscifun-carbon-x-ii.webp", "n": "assets/img/products/piscifun-nautix.webp" },
  "lines": [
    { "id": "hook", "text": "Something huge just bit. Is this the right reel?", "gap": 0.2, "sfx": [["splash", 0.3], ["whoosh", 0.8], ["splash", 1.5]] },
    { "id": "q", "text": "Forget the price. Ask what water you're on.", "sfx": [["whoosh", 0]] },
    { "id": "pond", "text": "Pond? The {$35|thirty-five dollar} Viper X is plenty. Even for that.", "gap": 0.4, "sfx": [["splash", 2.3], ["pop", 2.7]] },
    { "id": "river", "text": "River bass or trout? You'll cast all day, so go light. The Carbon X {II|two} is about {$68.|sixty-eight dollars.}", "gap": 0.2, "sfx": [["whoosh", -0.1], ["splash", 1.0], ["ding", 3.2]] },
    { "id": "sea", "text": "Saltwater? Now you want the NautiX. Aluminum body, built for the sea. {$100.|A hundred dollars.}", "gap": 0.2, "sfx": [["whoosh", 0], ["thud", 1.4], ["thud", 2.0]] },
    { "id": "warn", "text": "Check the size twice. Piscifun doesn't refund sale items.", "sfx": [["thud", 0.2], ["thud", 1.8]] },
    { "id": "ask", "text": "So what's biting where you fish?", "gap": 0.3, "sfx": [["splash", 0.4]] },
    { "id": "link", "text": "Links are on our channel page.", "sfx": [["pop", 0.1]] }
  ],
  "youtube": {
    "title": "Pond, River or Sea? Pick Your Fishing Reel by Water, Not Price",
    "description": "Three Piscifun spinning reels matched to where you fish: the Viper X (from $34.99) for ponds and first-timers, the Carbon X II (from $67.99, 5.5 oz in size 1000) for bass and trout, and the aluminum NautiX for saltwater ($99.99 in size 4000).\n\nLinks: open our channel page and tap the first link (wisechoicekr.com/shorts).\n\nFull comparison: https://wisechoicekr.com/best/piscifun-spinning-reels-compared/\n\nOnly full-price items can be refunded, and Piscifun ships to the US only. When we checked, the NautiX was in stock in size 4000 only.\n\nThe scenes are illustrations. Prices from Piscifun on 27 December 2026 and may change. Based on published specs, store policies and buyer ratings, not hands-on testing.\n\nDisclosure: links may be affiliate links; we may earn a commission at no extra cost to you.\n\nNarrated with an AI voice.\n\n#fishing #piscifun #fishingreel #bassfishing #saltwaterfishing "
  }
}
*/
FONT = '"Lilita One"'; FW = 400; CAPY = 1300; CAPON = '#ffcf3d'; CAPSC = '#17324d'; CAPSIZE = 106;
const SY = 760, P = { pond: ['#bfe8c8', '#f7f3c8', '#6fae7a', '#3f7f5a', '#4f9c86', '#1f5a55'], river: ['#ffd9a8', '#ffeccb', '#c98a5a', '#8a5a3c', '#3c9fc0', '#175a7a'], sea: ['#274b8f', '#ff9d76', '#4a4f8c', '#2f3568', '#1f6fae', '#0a2448'] };
const mixP = (a, b, k) => a.map((q, i) => mixc(q, b[i], k));
function shore(c, x, kind, t) {
  c.save(); c.translate(x, 0);
  if (kind === 0) { for (let i = 0; i < 6; i++) { const q = 60 + i * 190; oval(c, q, 640, 120, 150, i % 2 ? '#5e9f6c' : '#74b77f'); c.fillStyle = '#7a5638'; c.fillRect(q - 10, 700, 20, 70); } for (let i = 0; i < 7; i++) { const q = 30 + i * 170, s = Math.sin(t * 2 + i) * 8; line(c, '#3f7f5a', 10, q, SY + 20, q + s, SY - 110); box(c, q + s, SY - 130, 24, 74, 12, '#7a4a28'); } for (const q of [150, 860]) { oval(c, q, SY + 24, 80, 16, '#7ed08a'); disc(c, q + 20, SY + 6, 16, '#ff8fb0'); } }
  if (kind === 1) { for (let i = 0; i < 5; i++) poly(c, i % 2 ? '#b8764a' : '#c98a5a', i * 260 - 160, SY, i * 260 + 20, 380 + (i % 3) * 70, i * 260 + 220, SY); for (let i = 0; i < 8; i++) { const q = i * 150 + 20; poly(c, i % 2 ? '#39704f' : '#2f5f45', q - 50, SY, q, 560 + (i % 3) * 40, q + 50, SY); } for (const q of [90, 960]) oval(c, q, SY + 4, 90, 44, '#8c8f95'); }
  if (kind === 2) { disc(c, 800, 500, 130, '#ffd27a'); for (let i = 0; i < 4; i++) oval(c, 150 + i * 280, 300 + (i % 2) * 90, 130, 30, 'rgba(255,255,255,.25)'); poly(c, '#39406f', 60, SY, 90, 560, 170, 560, 200, SY); box(c, 130, 540, 100, 50, 8, '#ffcf3d'); poly(c, 'rgba(255,240,160,.3)', 130, 530, 900, 420, 900, 620, 130, 550); for (let i = 0; i < 3; i++) { const q = 400 + i * 130 + Math.sin(t + i) * 20, y = 420 + i * 30, f = Math.sin(t * 6 + i) * 14; line(c, '#fff', 8, q - 34, y - f, q, y, q + 34, y - f); } }
  c.restore();
}
function water(c, t, p, amp) { for (let j = 0; j < 3; j++) { const y = SY + 10 + j * 44; c.fillStyle = mixc(p[4], p[5], j * 0.35); c.beginPath(); c.moveTo(-60, H); for (let i = 0; i <= 30; i++) c.lineTo(-60 + i * 42, y + Math.sin(i * 0.6 + t * (2.4 - j * 0.4) + j * 2) * amp); c.lineTo(W + 60, H); c.fill(); } const g = c.createLinearGradient(0, 900, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,10,30,.6)'); c.fillStyle = g; c.fillRect(-60, 880, W + 120, H); }
// Boat + angler. pull: 0–1 how hard the line pulls. Returns the rod tip.
function boat(c, x, y, r, pull, t, mood) {
  let tip; at(c, x, y, 1, r, () => {
    box(c, -40, -120, 96, 150, 34, '#e2574c'); disc(c, -40, -236, 62, '#f2c296'); c.fillStyle = '#f5c542'; c.beginPath(); c.arc(-40, -250, 64, Math.PI, 0); c.fill(); box(c, 6, -250, 150, 20, 10, '#e0a92e'); disc(c, -16, -232, 9, '#17324d'); disc(c, 16, -232, 9, '#17324d'); if (mood) oval(c, 2, -202, 14, 18, '#7a2f22'); else line(c, '#7a2f22', 7, -14, -204, 14, -204);
    const bx = 60, by = -110, tx = 330 - pull * 40, ty = -390 + pull * 250; c.strokeStyle = '#5b3a24'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx - 40, by + 30); c.quadraticCurveTo(200, -370, tx, ty); c.stroke(); line(c, '#e2574c', 40, -30, -150, 70, -120); disc(c, 66, -118, 24, '#f2c296'); at(c, 96, -106, 1, t * (4 + pull * 14), () => { disc(c, 0, 0, 34, '#30404f'); disc(c, 0, 0, 20, '#aebbc7'); line(c, '#30404f', 10, 0, 0, 44, 0); disc(c, 48, 0, 12, '#ffcf3d'); });
    c.fillStyle = '#8d4f2b'; c.beginPath(); c.moveTo(-260, -60); c.lineTo(250, -60); c.quadraticCurveTo(230, 60, 130, 66); c.lineTo(-170, 66); c.quadraticCurveTo(-250, 50, -260, -60); c.fill(); c.fillStyle = '#f3e3c3'; c.fillRect(-256, -62, 504, 22); tip = [tx, ty];
  }); const a = Math.cos(r), b = Math.sin(r); return [x + tip[0] * a - tip[1] * b, y + tip[0] * b + tip[1] * a];
}
function boot(c, x, y, s, r) { at(c, x, y, s, r, () => { c.fillStyle = '#4d5b3c'; c.beginPath(); c.roundRect(-50, -120, 100, 190, 16); c.fill(); c.beginPath(); c.roundRect(-50, 20, 190, 80, 34); c.fill(); box(c, 45, 104, 200, 22, 8, '#2c3522'); line(c, '#8fa06d', 10, -44, -90, 44, -90); disc(c, 0, -140, 14, '#c9d3da'); }); }
function bass(c, x, y, s, r, t, col = '#6fae5a') { at(c, x, y, s, r, () => { at(c, -170, 0, 1, Math.sin(t * 14) * 0.3, () => poly(c, mixc(col, '#103020', 0.3), 20, 0, -100, -80, -70, 0, -100, 80)); poly(c, mixc(col, '#103020', 0.3), -80, -70, 30, -150, 80, -60); oval(c, 0, 0, 200, 92, col); oval(c, 10, 40, 160, 48, '#f3ecc4'); line(c, mixc(col, '#103020', 0.5), 14, -140, 0, 70, -6); disc(c, 120, -20, 24, '#fff'); disc(c, 126, -20, 12, '#17202a'); line(c, '#5a2a22', 10, 196, 10, 140, 30); }); }
function shark(c, x, y, s, t, a) { c.save(); c.globalAlpha *= a; at(c, x, y, s, 0, () => { c.fillStyle = '#0a1c38'; c.beginPath(); c.moveTo(-560, 0); c.quadraticCurveTo(-200, -190, 330, -70); c.quadraticCurveTo(480, -30, 520, 10); c.quadraticCurveTo(300, 150, -100, 130); c.quadraticCurveTo(-380, 90, -560, 0); c.fill(); poly(c, '#0a1c38', -90, -110, 40, -300, 100, -100); at(c, -550, 0, 1, Math.sin(t * 5) * 0.2, () => poly(c, '#0a1c38', 30, 0, -150, -210, -90, 0, -140, 170)); poly(c, '#0a1c38', 60, 90, -40, 260, 180, 100); disc(c, 360, -8, 16, '#ff5a4d'); for (let i = 0; i < 6; i++) poly(c, '#e8f0f7', 330 + i * 28, 60 - i * 6, 358 + i * 28, 54 - i * 6, 342 + i * 28, 88 - i * 6); }); c.restore(); }
function tag(c, im, x, y, s, name, price, sub, col) { if (s <= 0) return; at(c, x, y, s, -0.02, () => { box(c, 10, 14, 900, 300, 34, 'rgba(10,25,45,.35)'); box(c, 0, 0, 900, 300, 34, '#fffaf0', col, 12); imgIn(c, im, -280, 0, 290, 260); text(c, name, -95, -82, 74, '#17324d', { align: 'left' }); text(c, price, -95, 6, 92, col, { align: 'left' }); text(c, sub, -95, 92, 42, '#5b6b7a', { align: 'left' }); }); }
function draw(c, t, TL, IMG) {
  const { l, id, u, wd } = now(t, TL), S = (q) => TL.find((z) => z.id === q).s, OUT = { stroke: 26, sc: '#17324d' }, ts = S('sea'), tr = S('river'), end = ['warn', 'ask', 'link'].includes(id);
  const pos = id === 'hook' ? 2 : id === 'q' ? 2 - 2 * ease(u / (l.e - l.s - 0.2)) : id === 'pond' ? 0 : id === 'river' ? ease(u / 0.7) : id === 'sea' ? 1 + ease(u / 0.7) : 2;
  const p = pos < 1 ? mixP(P.pond, P.river, pos) : mixP(P.river, P.sea, pos - 1); vgrad(c, p[0], p[1], p[1], p[4]); for (let k = 0; k < 3; k++) if (Math.abs(k - pos) < 1.05) shore(c, (k - pos) * W, k, t);
  const amp = mixn(7, 26, clamp(pos - 1)) + (pos < 1 ? 0 : 0), big = id === 'hook' || id === 'sea' || end, by = SY - 10 + Math.sin(t * 2.1) * amp * 1.2;
  let pull = 0; if (id === 'hook') pull = u < 0.35 ? 0.1 : 0.75 + 0.25 * Math.sin(t * 13); if (id === 'pond') pull = clamp((t - wd(/Even/) + 0.4) * 2) * 0.5; if (id === 'river') pull = clamp((u - 0.9) * 2) * 0.6; if (id === 'sea') pull = clamp((u - 1.3) * 2) * (0.85 + 0.15 * Math.sin(t * 12)); if (id === 'ask') pull = 0.5 + 0.4 * Math.sin(t * 9);
  if (id !== 'warn' && id !== 'link') {
    const tip = boat(c, id === 'hook' ? 420 : 380, by, Math.sin(t * 2.1 + 1) * 0.03 + pull * 0.1 * (big ? 1.4 : 0.6), pull, t, big && pull > 0.3); let hx = 860, hy = 1090; if (id === 'hook') { hx = 800 + Math.sin(t * 9) * 60; hy = 1120; } water(c, t, p, amp);
    if (id === 'hook' || id === 'sea') shark(c, mixn(1500, 560, ease((u - (id === 'sea' ? 0.9 : -0.35)) / 1.1)), id === 'hook' ? 1120 : 1140, 0.86, t, 0.92);
    if (id === 'pond') { const w = wd(/Even/), k = ease((t - w + 0.1) / 0.5); hy = mixn(1900, 640, k); hx = 740; line(c, '#fff', 4, tip[0], tip[1], hx, hy - 110); boot(c, hx, hy, 1.05, Math.sin(t * 6) * 0.18); for (let i = 0; i < 6; i++) if (k > 0.5) disc(c, hx - 60 + i * 28, hy + 130 + ((t * 300 + i * 70) % 200), 9, '#cfeee6'); }
    else if (id === 'river') { const q = clamp((u - 0.8) / 1.4); hx = 720 + q * 160; hy = 1000 - Math.sin(q * Math.PI) * 520; if (u > 0.8 && q < 1) { line(c, '#fff', 4, tip[0], tip[1], hx, hy); bass(c, hx, hy, 0.95, mixn(-1.1, 1, q), t); } else line(c, '#fff', 4, tip[0], tip[1], 840, 900); }
    else line(c, '#fff', 5, tip[0], tip[1], hx, hy - 40);
  } else water(c, t, p, amp);
  if (id === 'hook') text(c, u < 1.6 ? 'SOMETHING BIG' : 'RIGHT REEL?', 540, 240, 118, '#fff', OUT);
  if (id === 'q') { text(c, 'WHAT WATER?', 540, 240, 150, '#ffcf3d', OUT); }
  if (id === 'pond') { text(c, 'POND', 540, 190, 150, '#fff', OUT); const w = wd(/Even/); if (t < w) tag(c, IMG.v, 540, 1010, spring((u - 0.4) * 1.3), 'Viper X', 'from $34.99', '4.8 from 369 store ratings', '#3f8f5a'); }
  if (id === 'river') { text(c, 'RIVER', 540, 190, 150, '#fff', OUT); const w = wd(/Carbon/); tag(c, IMG.c, 540, 1010, spring((t - w + 0.2) * 1.3), 'Carbon X II', 'from $67.99', '5.5 oz in size 1000', '#c2571f'); }
  if (id === 'sea') { text(c, 'SALTWATER', 540, 190, 140, '#fff', OUT); const w = wd(/NautiX/); tag(c, IMG.n, 540, 1010, spring((t - w + 0.1) * 1.3), 'NautiX', '$99.99', 'aluminum body, size 4000', '#1f6fae'); }
  if (id === 'warn') { const w = wd(/refund/); text(c, 'SIZE FIRST', 540, 210, 150, '#fff', OUT); [1000, 2500, 4000].forEach((n, i) => { const s = spring((u - i * 0.18) * 1.3), k = 0.62 + i * 0.2; at(c, 190 + i * 340, 580, Math.max(0.001, s) * k, 0, () => { at(c, 0, 0, 1, t * 3, () => { disc(c, 0, 0, 160, '#17324d'); disc(c, 0, 0, 120, '#ffcf3d'); for (let q = 0; q < 5; q++) disc(c, Math.cos(q * 1.257) * 72, Math.sin(q * 1.257) * 72, 26, '#17324d'); }); }); text(c, String(n), 190 + i * 340, 780, 74, '#fff', { stroke: 18, sc: '#17324d' }); }); if (t > w - 0.4) at(c, 540, 1010, spring((t - w + 0.4) * 1.4), -0.05, () => pill(c, 'ON SALE = NO REFUND', 0, 0, 84, '#e2574c', '#fff')); }
  if (id === 'ask') { text(c, 'WHAT BITES?', 540, 240, 150, '#ffcf3d', OUT); const k = Math.floor(u * 3) % 3; if (k === 0) boot(c, 800, 1080, 1, Math.sin(t * 6) * 0.2); if (k === 1) bass(c, 800, 1080, 0.9, 0, t); if (k === 2) shark(c, 640, 1100, 0.7, t, 0.95); }
  if (id === 'link') { [['v', 'Pond', '$34.99+', 330], ['c', 'River', '$67.99+', 600], ['n', 'Sea', '$99.99', 870]].forEach(([k, a, b, y], i) => { const s = spring((u + 0.1 - i * 0.1) * 1.4); at(c, W / 2 + (1 - s) * (i % 2 ? 900 : -900), y, 1, 0, () => { box(c, 0, 0, 880, 236, 40, '#fffaf0'); imgIn(c, IMG[k], -290, 0, 260, 210); text(c, a, -110, -40, 84, '#17324d', { align: 'left' }); text(c, b, -110, 50, 72, '#c2571f', { align: 'left' }); }); }); at(c, 540, 1110, spring(u * 1.3), 0, () => pill(c, 'LINKS ON OUR CHANNEL PAGE', 0, 0, 64, '#ffcf3d', '#17324d')); }
}
