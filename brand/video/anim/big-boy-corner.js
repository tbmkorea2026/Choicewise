/*
{
  "voice": "am_michael", "speed": 1.14, "wind": 0, "tail": 0.9, "font": "Fredoka:wght@700",
  "images": { "bb": "assets/img/products/letbricks-big-boy.webp" },
  "lines": [
    { "id": "hook", "text": "This train has one enemy. Corners.", "gap": 0.45, "sfx": [["whoosh", 0.2], ["crack", 1.95], ["thud", 2.0]] },
    { "id": "len", "text": "It's almost three feet long.", "gap": 0.2, "sfx": [["whoosh", 0], ["ding", 1.1]] },
    { "id": "curve", "text": "Two owners said normal {LEGO|leggo} curves were too tight. Another ran it well on wider ones.", "gap": 0.2, "sfx": [["crack", 2.1], ["ding", 4.2]] },
    { "id": "motor", "text": "And the motors? One owner found theirs spinning in opposite directions.", "gap": 0.3, "sfx": [["key", 1.2], ["key", 1.6], ["key", 2.0], ["key", 2.4], ["thud", 3.0]] },
    { "id": "miss", "text": "15 of the 41 reviews we read mention missing pieces.", "gap": 0.2, "sfx": [["pop", 0.3], ["pop", 0.6], ["pop", 0.9], ["pop", 1.2], ["pop", 1.5]] },
    { "id": "ask", "text": "So ask if motors are included. Once you start building, you can't return it.", "sfx": [["pop", 0.5], ["key", 2.2], ["thud", 3.2]] },
    { "id": "shelf", "text": "But on a shelf? Buyers love it.", "gap": 0.4, "sfx": [["whoosh", 0], ["thud", 0.8], ["ding", 1.2]] },
    { "id": "q", "text": "So, shelf or track?", "gap": 0.3, "sfx": [["key", 0.4], ["key", 1.0]] },
    { "id": "link", "text": "The link is on our channel page.", "sfx": [["key", 0.1]] }
  ],
  "youtube": {
    "title": "This 3,200-Piece Brick Train Has One Enemy: Corners",
    "description": "The Letbricks Big Boy 4014 is a 3,200+ piece brick train, 89 cm long ($216.99). We read all 41 store reviews: buyers love how it looks, but tight curves, motors and missing pieces cause trouble.\n\nLink: open our channel page and tap the first link (wisechoicekr.com/shorts).\n\nFull review: https://wisechoicekr.com/reviews/letbricks-big-boy-review/\n\nNot an official LEGO set. It's a fan design made with compatible bricks. Report missing parts within 30 days.\n\nThe scenes are illustrations. Price from Letbricks on 27 December 2026 and may change. Based on published specs, store policies and buyer reviews, not hands-on testing.\n\nDisclosure: links may be affiliate links; we may earn a commission at no extra cost to you.\n\nNarrated with an AI voice.\n\n#bigboy4014 #bricktrain #moc #trains #afol "
  }
}
*/
FONT = 'Fredoka'; FW = 700; CAPY = 1310; CAPON = '#ffd500'; CAPSC = '#1b1b1f'; CAPSIZE = 104;
const B = { red: '#d6222a', yel: '#ffd500', blu: '#0a63b8', grn: '#1f9a48', blk: '#26272c', gry: '#9aa1a8', wht: '#f4f4f2' };
function stud(c, x, y, r, col) { disc(c, x + r * 0.12, y + r * 0.18, r, mixc(col, '#000000', 0.32)); disc(c, x, y, r, mixc(col, '#ffffff', 0.12)); disc(c, x - r * 0.1, y - r * 0.12, r * 0.74, mixc(col, '#ffffff', 0.04)); }
function plateBg(c, col, dx = 0, dy = 0) { c.fillStyle = col; c.fillRect(-100, -100, W + 200, H + 200); for (let y = -1; y < 28; y++) for (let x = -1; x < 17; x++) stud(c, x * 72 + (dx % 72) + 36, y * 72 + (dy % 72) + 36, 22, col); }
function brick(c, x, y, n, h, col, u = 60) { const w = n * u; for (let i = 0; i < n; i++) { c.fillStyle = mixc(col, '#000000', 0.12); rr(c, x + i * u + u * 0.2, y - u * 0.22, u * 0.6, u * 0.3, 6); c.fill(); c.fillStyle = mixc(col, '#ffffff', 0.16); c.fillRect(x + i * u + u * 0.24, y - u * 0.22, u * 0.52, u * 0.08); } c.fillStyle = col; rr(c, x, y, w, h, 5); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x + 3, y + 3, w - 6, h * 0.12); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x + 2, y + h * 0.86, w - 4, h * 0.14); }
function wall(c, s, y, u, col, fg, t, a0) { // big word on a row of bricks
  const n = Math.ceil((s.length * u * 0.62 + u) / 60); const a = spring((t - a0) * 1.4); at(c, W / 2, y, Math.max(0.001, a), 0, () => { brick(c, -n * 30, -u * 0.68, n, u * 1.36, col); text(c, s, 0, 6, u, fg); });
}
function wheel(c, x, y, r, a) { disc(c, x, y, r, '#3a3c44'); disc(c, x, y, r * 0.78, B.red); for (let i = 0; i < 4; i++) at(c, x, y, 1, a + i * 0.785, () => { c.fillStyle = '#3a3c44'; c.fillRect(-r * 0.78, -r * 0.07, r * 1.56, r * 0.14); }); disc(c, x, y, r * 0.2, B.yel); }
// Side view, front to the right; origin = rail under the middle; about 1000 px long.
function train(c, x, y, s, t, v1 = 1, v2 = 1, r = 0) {
  at(c, x, y, s, r, () => {
    brick(c, -500, -190, 5, 110, B.blk); brick(c, -480, -232, 4, 42, '#3a3c44'); for (let i = 0; i < 9; i++) disc(c, -460 + i * 28, -238 - (i % 3) * 8, 20, '#15161a'); c.fillStyle = '#15161a'; c.fillRect(-500, -80, 1000, 22);
    brick(c, -180, -270, 2, 190, B.blk); c.fillStyle = '#ffe9a0'; rr(c, -158, -236, 70, 58, 8); c.fill(); brick(c, -60, -230, 9, 74, B.blk); brick(c, -60, -156, 9, 76, '#33353c'); for (let i = 0; i < 4; i++) { c.fillStyle = B.gry; c.fillRect(-30 + i * 130, -230, 12, 150); } brick(c, 60, -270, 1, 40, '#3a3c44'); brick(c, 190, -270, 1, 40, '#3a3c44'); brick(c, 380, -310, 1, 80, B.blk); disc(c, 482, -160, 74, '#4a4d56'); disc(c, 482, -160, 54, B.blk); disc(c, 492, -160, 24, '#fff3b0'); poly(c, B.red, 480, -60, 570, 0, 480, 0); text(c, '4014', 210, -116, 54, B.yel);
    for (let i = 0; i < 4; i++) { wheel(c, -30 + i * 66, -36, 34, t * 7 * v1); wheel(c, 250 + i * 60 - (i > 2 ? 0 : 0), -36, 32, t * 7 * v2); } for (let i = 0; i < 5; i++) wheel(c, -470 + i * 66, -26, 26, t * 9 * v1); wheel(c, -120, -22, 22, t * 9); line(c, B.gry, 12, -30 + Math.cos(t * 7 * v1) * 20, -36 + Math.sin(t * 7 * v1) * 20, 168 + Math.cos(t * 7 * v1) * 20, -36 + Math.sin(t * 7 * v1) * 20); line(c, B.gry, 12, 250 + Math.cos(t * 7 * v2) * 18, -36 + Math.sin(t * 7 * v2) * 18, 430 + Math.cos(t * 7 * v2) * 18, -36 + Math.sin(t * 7 * v2) * 18);
    for (let i = 0; i < 5; i++) { const q = (t * 0.9 + i / 5) % 1; c.globalAlpha = (1 - q) * 0.8; stud(c, 410 - q * 260, -330 - q * 170, 24 + q * 40, B.wht); c.globalAlpha = 1; }
  });
}
function rails(c, y, t, v) { for (let i = -1; i < 14; i++) brick(c, ((i * 96 - t * v) % 1248 + 1248) % 1248 - 100, y + 14, 1, 30, '#7a4a2a'); c.fillStyle = B.gry; c.fillRect(-20, y, W + 40, 16); }
// Top view: quarter curve of radius R, centre (cx, cy), entered from the bottom.
function curve(c, cx, cy, R) { for (let i = 0; i < 40; i++) { const st = i < 8, a = Math.PI + (i - 8) * 1.571 / (R / 60), x = st ? cx - R : cx + Math.cos(a) * R, y = st ? cy + 60 * (8 - i) : cy + Math.sin(a) * R; if (!st && a > 4.72) { at(c, cx + (a - 4.712) * R, cy - R, 1, 0, () => box(c, 0, 0, 26, 150, 6, '#7a4a2a')); continue; } at(c, x, y, 1, st ? Math.PI / 2 : a + Math.PI / 2, () => box(c, 0, 0, 26, 150, 6, '#7a4a2a')); } for (const o of [-44, 44]) { c.strokeStyle = B.gry; c.lineWidth = 16; c.beginPath(); c.moveTo(cx - R + o, cy + 1200); c.lineTo(cx - R + o, cy); c.arc(cx, cy, R - o, Math.PI, 4.712); c.lineTo(cx + 1400, cy - R + o); c.stroke(); } }
function topTrain(c, x, y, a, s = 1) { at(c, x, y, s, a, () => { box(c, 10, 14, 620, 116, 20, 'rgba(0,0,0,.3)'); box(c, 0, 0, 620, 112, 18, B.blk); for (let i = 0; i < 8; i++) for (const q of [-26, 26]) stud(c, -272 + i * 78, q, 19, i < 3 ? '#3a3c44' : B.blk); box(c, 280, 0, 50, 90, 16, B.red); disc(c, 312, 0, 16, '#fff3b0'); }); }
function burst(c, x, y, k, n) { if (k <= 0) return; for (let i = 0; i < n; i++) { const a = hash(i) * 6.28, v = 300 + hash(i + 50) * 900; at(c, x + Math.cos(a) * v * k, y + Math.sin(a) * v * k + 700 * k * k, 0.8, k * 9 * (hash(i + 9) - 0.5), () => brick(c, -60, -30, 1 + (i % 3), 56, [B.red, B.yel, B.blu, B.blk, B.gry][i % 5])); } }
function draw(c, t, TL, IMG) {
  const { l, id, u, wd } = now(t, TL);
  if (id === 'hook') {
    const hit = 1.95; if (u < 0.95) { plateBg(c, '#4aa3df', -t * 260); for (let i = 0; i < 5; i++) brick(c, ((i * 330 - t * 500) % 1650 + 1650) % 1650 - 300, 890 - (i % 2) * 70, 4, 180, i % 2 ? B.grn : '#2fb35c'); rails(c, 1010, t, 900); train(c, 520 + Math.sin(t * 30) * 4, 1010, 1.02, t * 1.6); }
    else { const k = clamp((u - 0.95) / (hit - 0.95)), x = clamp((u - hit) / 1.2), sh = x > 0 ? Math.sin(t * 90) * 20 * (1 - x) : 0; c.save(); c.translate(sh, -sh); plateBg(c, '#1f9a48'); curve(c, 760, 860, 420); if (x <= 0) topTrain(c, 340, mixn(1500, 820, k), -Math.PI / 2); else { topTrain(c, 340 - x * 60, 820 - ease(x) * 400, -Math.PI / 2 - x * 0.7); burst(c, 340, 560, x * 0.9, 34); } c.restore(); if (x > 0) wall(c, 'CORNER 1 - 0', 250, 116, B.yel, B.blk, t, l.s + hit); }
    if (u < hit) wall(c, 'BIG BOY 4014', 250, 116, B.red, '#fff', t, -1);
  } else if (id === 'len') {
    plateBg(c, '#4aa3df', -t * 60); rails(c, 860, t, 0); train(c, 535, 860, 0.98, t * 0.2, 0.2, 0.2); const k = ease(u / 1); brick(c, 60, 960, 16, 110, B.yel); for (let i = 0; i <= 16; i++) { c.fillStyle = B.blk; c.fillRect(60 + i * 60 - 3, 960, 6, i % 4 ? 34 : 60); } c.fillStyle = B.red; c.fillRect(60, 1056, 960 * k, 20); wall(c, Math.round(89 * k) + ' CM', 300, 190, B.red, '#fff', t, l.s);
  } else if (id === 'curve') {
    const w = wd(/Another/), b = t > w; plateBg(c, b ? '#4aa3df' : '#1f9a48'); if (!b) { curve(c, 760, 860, 340); const k = clamp((u - 0.2) / 1.9), a = Math.PI + k * 0.8; topTrain(c, 760 + Math.cos(a) * 340, 860 + Math.sin(a) * 340, a + Math.PI / 2, 0.9); if (k >= 1) { for (const [x, y] of [[300, 830], [640, 360]]) { c.strokeStyle = B.yel; c.lineWidth = 18; c.beginPath(); c.arc(x, y, 90 + Math.sin(t * 12) * 12, 0, 7); c.stroke(); } } wall(c, 'TOO TIGHT', 220, 130, B.red, '#fff', t, l.s); }
    else { curve(c, 1040, 1300, 860); const a = Math.PI + clamp((t - w) / 2.8) * 1.4 + 0.1; topTrain(c, 1040 + Math.cos(a) * 860, 1300 + Math.sin(a) * 860, a + Math.PI / 2, 0.72); wall(c, 'WIDER = OK', 220, 130, B.yel, B.blk, t, w); }
  } else if (id === 'motor') {
    plateBg(c, '#f0b429'); rails(c, 840, t, 0); const go = u > 1; train(c, 535 + (go ? Math.sin(t * 55) * 9 : 0), 840, 0.98, t, go ? -1.4 : 0.3, go ? 1.4 : 0.3, go ? Math.sin(t * 43) * 0.012 : 0); if (go) for (const [x, d] of [[330, -1], [800, 1]]) at(c, x + d * (20 + Math.sin(t * 14) * 20), 980, 1, 0, () => poly(c, d < 0 ? B.red : B.blu, -60 * d, -34, 40 * d, -34, 40 * d, -74, 130 * d, 0, 40 * d, 74, 40 * d, 34, -60 * d, 34)); wall(c, go ? 'TUG OF WAR' : 'MOTORS?', 280, 140, go ? B.red : B.blu, '#fff', t, go ? l.s + 1 : l.s);
  } else if (id === 'miss') {
    plateBg(c, '#e8e8e4'); const n = Math.floor(clamp((u - 0.2) / 1.5) * 15), gone = [3, 7, 8, 12, 15, 18, 20, 23, 26, 29, 31, 34, 36, 38, 40]; for (let i = 0; i < 41; i++) { const g = gone.indexOf(i), x = 88 + (i % 7) * 130, y = 440 + Math.floor(i / 7) * 118; if (g >= 0 && g < n) { rr(c, x + 6, y + 4, 108, 72, 8); c.setLineDash([14, 12]); c.strokeStyle = B.red; c.lineWidth = 7; c.stroke(); c.setLineDash([]); const f = u - 0.2 - g * 0.1; if (f < 0.9) at(c, x + 60, y + 36 + f * f * 1500, 1, f * 5, () => brick(c, -60, -40, 2, 78, B.red)); } else brick(c, x, y, 2, 78, [B.blu, B.blk, B.gry][i % 3]); } wall(c, n + ' OF 41', 260, 150, B.red, '#fff', t, l.s);
  } else if (id === 'ask') {
    plateBg(c, '#0a63b8'); const w = wd(/Once/); if (t < w) { wall(c, 'MOTORS', 260, 150, B.yel, B.blk, t, l.s); at(c, 540, 720, spring((u - 0.2) * 1.3), Math.sin(t * 4) * 0.03, () => { brick(c, -210, -150, 7, 300, B.gry); disc(c, 0, 0, 104, B.blk); at(c, 0, 0, 1, t * 5, () => { c.fillStyle = B.red; c.fillRect(-18, -84, 36, 168); c.fillRect(-84, -18, 168, 36); }); }); at(c, 830, 500, 1 + Math.sin(t * 6) * 0.06, 0.15, () => text(c, '?', 0, 0, 330, B.yel, { stroke: 26, sc: B.blk })); }
    else { wall(c, 'NO RETURNS', 260, 140, B.red, '#fff', t, l.e - 1.1); const n = Math.min(6, Math.floor((t - w) * 5)); for (let i = 0; i < n; i++) brick(c, 330 + (i % 2) * 30, 1010 - i * 92, 7, 90, [B.red, B.yel, B.grn, B.wht, B.blk, B.red][i]); const y = 1010 - n * 92 - 90 - (1 - ((t - w) * 5 % 1)) * 160; if (n < 6) brick(c, 330 + (n % 2) * 30, y, 7, 90, [B.red, B.yel, B.grn, B.wht, B.blk, B.red][n]); }
  } else if (id === 'shelf' || id === 'q' || id === 'link') {
    const q = id !== 'shelf', w2 = q ? 1 : 0; plateBg(c, '#5b2a86'); c.fillStyle = 'rgba(20,5,40,.35)'; c.fillRect(-20, -20, W + 40, H + 40); const T = TL.find((z) => z.id === 'shelf').s, k = spring((t - T) * 1.2); for (let i = 0; i < 18; i++) brick(c, i * 60, 900, 1, 70, '#8a5530');
    c.save(); const g = c.createRadialGradient(540, 620, 40, 540, 620, 560); g.addColorStop(0, 'rgba(255,240,170,.55)'); g.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = g; c.fillRect(0, 60, W, 1100); c.restore(); at(c, 540, mixn(-300, 640, Math.min(1, k)), 1, 0, () => { box(c, 0, 0, 980, 500, 36, '#fff', B.yel, 14); imgIn(c, IMG.bb, 0, 0, 930, 460); });
    if (id === 'shelf') { wall(c, 'ON A SHELF', 240, 140, B.yel, B.blk, t, l.s); for (let i = 0; i < 5; i++) { const s = spring((u - 1 - i * 0.07) * 1.5); if (s > 0) at(c, 260 + i * 140, 1070, s, 0, () => { text(c, '♥', 0, 0, 120, B.red, { stroke: 16, sc: '#fff' }); }); } }
    if (id === 'q') { wall(c, 'SHELF', 1080, 110, u < 0.8 ? B.yel : B.gry, B.blk, t, l.s); wall(c, 'OR TRACK?', 240, 140, u >= 0.8 ? B.yel : B.gry, B.blk, t, l.s + 0.6); }
    if (id === 'link') { wall(c, '$216.99 / 3,200+ PIECES', 240, 74, B.blu, '#fff', t, l.s - 1); wall(c, 'LINK ON OUR CHANNEL PAGE', 1090, 66, B.yel, B.blk, t, l.s); }
  }
}
