/*
{
  "voice": "af_heart", "speed": 1.12, "wind": 0.22, "tail": 1.0,
  "images": { "bundle": "assets/img/products/outdoormaster-pro-bundle.webp" },
  "lines": [
    { "id": "hook", "text": "This lens looks amazing.", "sfx": [["whoosh", 0]] },
    { "id": "turn", "text": "Until it starts snowing.", "sfx": [["whoosh", 0.1]] },
    { "id": "bump", "text": "Now you can't see the bump right in front of you.", "gap": 0.3, "sfx": [["pop", 1.0], ["thud", -0.05]] },
    { "id": "vlt", "text": "So check one number: {VLT.|V L T.} How much light gets through.", "gap": 0.2, "sfx": [["whoosh", -0.1]] },
    { "id": "sun", "text": "Sunny? {5–18%.|Five to eighteen percent.}", "gap": 0.2, "sfx": [["whoosh", -0.1], ["snap", 0.35]] },
    { "id": "cloud", "text": "Cloudy? {20–45%.|Twenty to forty-five.}", "gap": 0.2, "sfx": [["snap", 0.35]] },
    { "id": "snow", "text": "Snowing? {50%|Fifty} or more. There's that bump.", "gap": 0.2, "sfx": [["snap", 0.35], ["ding", 1.9]] },
    { "id": "two", "text": "So one dark lens isn't enough.", "sfx": [["whoosh", -0.1], ["thud", 0.9]] },
    { "id": "prod", "text": "This OutdoorMaster set comes with two, for about {$70.|seventy dollars.}", "sfx": [["whoosh", 0], ["pop", 1.6]] },
    { "id": "mag", "text": "They swap with magnets.", "sfx": [["snap", 0.75]] },
    { "id": "box", "text": "But keep the box. No box, no return.", "gap": 0.2, "sfx": [["whoosh", -0.1], ["thud", 1.3]] },
    { "id": "ask", "text": "What do you ski in most: sun, cloud or snow?", "sfx": [["pop", 0.1], ["pop", 0.3], ["pop", 0.5]] },
    { "id": "link", "text": "Links are on our channel page.", "sfx": [["pop", 0.1]] }
  ],
  "youtube": {
    "title": "Your Ski Goggles Go Blind in Snow? Check This Number (VLT)",
    "description": "VLT is how much light a ski goggle lens lets through. Bright sun: about 5–18%. Cloudy: about 20–45%. Snowfall or flat light: 50% or more.\n\nLinks and code: open our channel page and tap the first link (wisechoicekr.com/shorts).\n\nFull lens chart and four OutdoorMaster goggles matched to the weather: https://wisechoicekr.com/best/outdoormaster-ski-goggles-by-weather/\n\nThe two-lens OutdoorMaster PRO bundle was $69.99 when we checked in December 2026. Code PARK10 took 10% off at the time of writing.\n\nThe lens views are illustrations, not test footage. Based on published specs and store information, not hands-on testing.\n\nDisclosure: links may be affiliate links; we may earn a commission at no extra cost to you.\n\nNarrated with an AI voice.\n\n#skigoggles #skiing #snowboarding #skigear #skitips"
  }
}
*/
const HZ = 760;
const WX = {
  sun: { top: '#1f7fd6', bot: '#bfe3fb', snow: '#ffffff', low: '#cfe4f7', tree: '#14503c', fog: '#cfe6f8', fogk: 0.35, shade: 0.75, flakes: 0, sun: 1 },
  cloud: { top: '#8fa3b5', bot: '#cfd8df', snow: '#eef2f5', low: '#cbd5dd', tree: '#33534a', fog: '#cdd6dd', fogk: 0.65, shade: 0.34, flakes: 0, sun: 0 },
  snow: { top: '#c3ccd4', bot: '#e3e8ec', snow: '#edf1f4', low: '#dfe5ea', tree: '#5d746e', fog: '#e1e7eb', fogk: 0.95, shade: 0.05, flakes: 1, sun: 0 },
};
const blend = (a, b, k) => { const o = {}; for (const q in a) o[q] = typeof a[q] === 'number' ? mixn(a[q], b[q], k) : mixc(a[q], b[q], k); return o; };

function hill(c, base, amp, color, seed) {
  c.fillStyle = color; c.beginPath(); c.moveTo(-60, HZ + 10);
  for (let i = 0; i <= 8; i++) c.lineTo(-60 + i * 150, HZ - base - (i % 2 ? amp : 0) * (0.6 + 0.6 * hash(seed + i)));
  c.lineTo(W + 60, HZ + 10); c.fill();
}
function mogul(c, x, y, r, k) {
  if (k < 0.02) return;
  c.save(); c.globalAlpha *= k; c.translate(x, y); c.scale(1, 0.42);
  let g = c.createRadialGradient(-r * 0.3, -r * 0.5, r * 0.1, 0, 0, r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, 'rgba(214,230,245,.9)'); g.addColorStop(1, 'rgba(120,160,200,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.fillStyle = 'rgba(62,104,150,.62)'; c.beginPath(); c.arc(r * 0.12, r * 0.1, r * 0.86, 0.15, 2.5); c.arc(-r * 0.02, -r * 0.22, r * 0.92, 2.2, 0.42, true); c.fill();
  c.restore();
}
function tree(c, x, y, h, color, cap) {
  c.fillStyle = mixc(color, '#5a4030', 0.4); c.fillRect(x - h * 0.03, y - h * 0.12, h * 0.06, h * 0.12);
  for (let i = 0; i < 3; i++) {
    const b = y - h * (0.08 + i * 0.25), w = h * (0.3 - i * 0.07), tp = b - h * 0.42;
    c.fillStyle = i % 2 ? mixc(color, '#ffffff', 0.08) : color; c.beginPath(); c.moveTo(x - w, b); c.lineTo(x, tp); c.lineTo(x + w, b); c.fill();
    c.fillStyle = cap; c.beginPath(); c.moveTo(x, tp); c.lineTo(x - w * 0.42, b - h * 0.25); c.lineTo(x - w * 0.1, b - h * 0.21); c.lineTo(x + w * 0.12, b - h * 0.27); c.lineTo(x + w * 0.42, b - h * 0.25); c.fill();
  }
}
// Skier's view. o.bump: 0–1 how close the big bump is (undefined = none).
function world(c, t, o, big) {
  let g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, o.top); g.addColorStop(1, o.bot); c.fillStyle = g; c.fillRect(0, 0, W, HZ + 5);
  if (o.sun > 0.02) {
    c.save(); c.globalAlpha *= o.sun; g = c.createRadialGradient(830, 330, 20, 830, 330, 330); g.addColorStop(0, '#fffbe0'); g.addColorStop(0.24, '#fff3b8'); g.addColorStop(0.3, 'rgba(255,240,170,.45)'); g.addColorStop(1, 'rgba(255,240,170,0)');
    c.fillStyle = g; c.fillRect(400, 0, 680, 760); c.restore();
  }
  hill(c, 90, 210, mixc('#7ea2c6', o.fog, 0.25 + o.fogk * 0.7), 3); hill(c, 40, 120, mixc('#f4f9ff', o.fog, o.fogk * 0.9), 21);
  g = c.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, mixc(o.snow, o.fog, 0.5)); g.addColorStop(0.35, o.snow); g.addColorStop(1, o.low); c.fillStyle = g; c.fillRect(0, HZ, W, H - HZ);
  const cx = W / 2 + Math.sin(t * 1.1) * 46, F = 900, L = 15, items = [];
  for (let i = 0; i < 22; i++) items.push({ z: ((hash(i) * L + i * 0.68 - t * 3.4) % L + L) % L + 0.9, k: 'm', x: (hash(i + 50) - 0.5) * 6, r: 0.35 + hash(i + 9) * 0.35 });
  for (let i = 0; i < 22; i++) items.push({ z: ((i * 0.68 + hash(i + 80) * 0.5 - t * 3.4) % L + L) % L + 1.3, k: 't', x: (i % 2 ? 1 : -1) * (2.5 + hash(i + 30) * 3.4), r: 2.2 + hash(i + 70) * 1.5 });
  items.sort((a, b) => b.z - a.z);
  for (const q of items) {
    const sc = F / q.z, x = cx + q.x * sc, y = HZ + 1.35 * sc, fade = clamp((L + 0.9 - q.z) / 3) * clamp((q.z - 0.9) / 0.7);
    if (q.k === 'm') mogul(c, x, y, q.r * sc * 0.8, fade * o.shade * 0.8);
    else { c.save(); c.globalAlpha *= fade; const f = clamp(q.z / L * 1.1) * o.fogk; tree(c, x, y, q.r * sc, mixc(o.tree, o.fog, f), mixc('#ffffff', o.fog, f)); c.restore(); }
  }
  if (big !== undefined) { const b = bigPos(big); mogul(c, b.x, b.y, b.r, clamp(o.shade * 1.5)); mogul(c, b.x, b.y, b.r, clamp(o.shade)); }
  if (o.flakes > 0.02) for (let i = 0; i < 130; i++) {
    const d = 0.4 + hash(i) * 1.3, y = ((hash(i + 200) * 2100 + t * 620 * d) % 2100) - 90, x = ((hash(i + 400) * 1240 + Math.sin(t * 1.5 + i) * 34 - t * 90 * d) % 1240 + 1240) % 1240 - 80;
    c.fillStyle = `rgba(255,255,255,${0.9 * o.flakes})`; c.beginPath(); c.ellipse(x, y, 5.5 * d, 8 * d, 0.3, 0, 7); c.fill();
  }
}
const bigPos = (k) => ({ x: mixn(350, 322, k), y: mixn(915, 965, k), r: mixn(95, 185, k) });
function skis(c, t) {
  for (const s of [-1, 1]) at(c, W / 2 + s * 120 + Math.sin(t * 1.1) * 14, 1930 + Math.sin(t * 9 + s) * 5, 1, s * -0.05, () => {
    c.fillStyle = DK; c.beginPath(); c.moveTo(-46, 20); c.lineTo(-40, -330); c.quadraticCurveTo(0, -430, 40, -330); c.lineTo(46, 20); c.fill();
    c.fillStyle = OR; c.fillRect(-24, -290, 48, 40); c.fillRect(-24, -230, 48, 14);
  });
}
function lensPath(c) {
  c.beginPath(); c.moveTo(-430, -60); c.bezierCurveTo(-430, -235, -330, -262, 0, -262); c.bezierCurveTo(330, -262, 430, -235, 430, -60);
  c.bezierCurveTo(430, 150, 360, 250, 210, 250); c.bezierCurveTo(100, 250, 90, 120, 0, 120); c.bezierCurveTo(-90, 120, -100, 250, -210, 250); c.bezierCurveTo(-360, 250, -430, 150, -430, -60); c.closePath();
}
const LENS = {
  dark: { tint: '#8a4a1e', mul: 0.86, rim: '#ff8a3c', shade: { sun: 0.95, cloud: 0.2, snow: 0 } },
  mid: { tint: '#e08aa0', mul: 0.55, rim: '#ff9db3', shade: { sun: 0.9, cloud: 0.95, snow: 0.2 } },
  light: { tint: '#ffd84a', mul: 0.6, rim: '#ffd84a', shade: { sun: 0.9, cloud: 0.95, snow: 0.95 } },
};
function frameArt(c) {
  c.fillStyle = '#17212b'; c.beginPath(); c.roundRect(-640, -120, 230, 170, 20); c.roundRect(410, -120, 230, 170, 20); c.fill();
  c.fillStyle = OR; c.fillRect(-640, -56, 200, 16); c.fillRect(440, -56, 200, 16);
}
// Lens in the middle of the scene: outside = naked eye, inside = through the lens.
function goggles(c, t, x, y, s, r, kind, wx, wk, big, glint) {
  const L = LENS[kind];
  at(c, x, y, s, r, () => { frameArt(c); lensPath(c); c.lineWidth = 78; c.lineJoin = 'round'; c.strokeStyle = '#17212b'; c.stroke(); });
  c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); lensPath(c); c.clip(); c.scale(1 / s, 1 / s); c.rotate(-r); c.translate(-x, -y);
  world(c, t, { ...wx, shade: L.shade[wk] }, big);
  c.globalCompositeOperation = 'multiply'; c.globalAlpha = L.mul; c.fillStyle = L.tint; c.fillRect(-200, 0, W + 400, H);
  if (kind === 'dark' && wk === 'snow') { c.globalAlpha = 0.62; c.fillStyle = '#4a4038'; c.fillRect(-200, 0, W + 400, H); }
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 0.22; c.fillStyle = '#fff';
  const gx = x - 700 * s + (glint % 1) * 1500 * s; c.beginPath(); c.moveTo(gx, y - 300 * s); c.lineTo(gx + 90 * s, y - 300 * s); c.lineTo(gx - 60 * s, y + 300 * s); c.lineTo(gx - 150 * s, y + 300 * s); c.fill();
  c.restore();
  at(c, x, y, s, r, () => { lensPath(c); c.lineWidth = 12; c.strokeStyle = L.rim; c.stroke(); });
}
function lensOnly(c, x, y, s, r, col, rim) {
  at(c, x, y, s, r, () => {
    lensPath(c); const g = c.createLinearGradient(-300, -260, 300, 260); g.addColorStop(0, mixc(col, '#ffffff', 0.35)); g.addColorStop(0.5, col); g.addColorStop(1, mixc(col, '#000000', 0.35)); c.fillStyle = g; c.fill();
    c.save(); c.clip(); c.globalAlpha = 0.25; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-250, -300); c.lineTo(-120, -300); c.lineTo(-260, 300); c.lineTo(-390, 300); c.fill(); c.restore();
    lensPath(c); c.lineWidth = 12; c.strokeStyle = rim; c.stroke();
  });
}
function icon(c, k, x, y, s, t) {
  at(c, x, y, s, 0, () => {
    if (k === 'sun') { c.strokeStyle = c.fillStyle = '#ffc93c'; c.lineWidth = 11; c.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * 0.8; c.beginPath(); c.moveTo(Math.cos(a) * 46, Math.sin(a) * 46); c.lineTo(Math.cos(a) * 64, Math.sin(a) * 64); c.stroke(); } c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); return; }
    c.fillStyle = '#dfe8ef'; const y0 = k === 'snow' ? -16 : 6; c.beginPath(); c.arc(-26, y0 + 6, 26, 0, 7); c.arc(8, y0 - 10, 36, 0, 7); c.arc(42, y0 + 8, 24, 0, 7); c.roundRect(-46, y0 + 6, 108, 26, 13); c.fill();
    if (k === 'snow') { c.fillStyle = '#8fd0ff'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-26 + i * 30, 36 + ((t * 40 + i * 14) % 30), 7, 0, 7); c.fill(); } }
  });
}
function gauge(c, t, s, k, a, b, label) {
  const p = spring(t - s), x0 = 130, w = 820, y = 390;
  c.save(); c.globalAlpha = clamp((t - s) * 6); c.fillStyle = 'rgba(4,40,30,.94)'; rr(c, 70, 190, 940, 270, 44); c.fill();
  icon(c, k, 165, 285, 0.95, t); text(c, 'VLT', 262, 288, 58, '#9fd3bd', { align: 'left', w: 800 }); text(c, label, 950, 286, 104, '#fff', { align: 'right' });
  c.fillStyle = '#1c5243'; rr(c, x0, y - 17, w, 34, 17); c.fill();
  c.fillStyle = OR; rr(c, x0 + w * a / 100, y - 17, Math.max(34, w * (b - a) / 100 * clamp(p, 0, 1.05)), 34, 17); c.fill(); c.restore();
}
function brandBg(c, t) {
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b5a45'); g.addColorStop(1, '#042219'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 60; for (let i = -3; i < 12; i++) { const x = i * 220 + (t * 60) % 220; c.beginPath(); c.moveTo(x, -50); c.lineTo(x - 700, H + 50); c.stroke(); }
}
function eye(c, x, y, s, open) {
  at(c, x, y, s, 0, () => { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-150, 0); c.quadraticCurveTo(0, -150 * open, 150, 0); c.quadraticCurveTo(0, 150 * open, -150, 0); c.fill(); c.save(); c.clip(); c.fillStyle = '#2f7fb8'; c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fill(); c.fillStyle = '#0a1a24'; c.beginPath(); c.arc(0, 0, 28, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(16, -18, 11, 0, 7); c.fill(); c.restore(); });
}
function draw(c, t, TL, IMG) {
  const l = TL.find((q) => t < q.e) || TL[TL.length - 1], id = l.id, u = t - l.s, T = {}; TL.forEach((q) => { T[q.id] = q; });
  const GY = 830, bob = Math.sin(t * 2.2) * 10, rot = Math.sin(t * 1.1) * 0.018;
  if (['hook', 'turn', 'bump'].includes(id)) {
    const k = ease(prog(t, T.turn.s + 0.15, 0.9)), wx = blend(WX.sun, WX.snow, k), inB = id === 'bump', big = t > T.turn.s + 0.8 ? ease(prog(t, T.turn.s + 0.8, T.bump.v - T.turn.s - 0.8)) : undefined;
    const jolt = t > T.bump.v - 0.05 ? Math.exp(-(t - T.bump.v + 0.05) * 9) * 60 : 0;
    c.save(); c.translate(Math.sin(t * 70) * jolt * 0.4, -jolt); c.translate(W / 2, GY); c.scale(1.06, 1.06); c.translate(-W / 2, -GY);
    world(c, t, wx, big); goggles(c, t, W / 2, GY + bob - (1 - spring(t * 1.2 + 0.25)) * 500, 1.02, rot, 'dark', wx, k > 0.5 ? 'snow' : 'sun', big, t * 0.55 + 0.2); skis(c, t);
    if (inB) {
      const w = l.words.find((q) => /bump/.test(q.w)).s, a = clamp((t - w) * 5), b = bigPos(big);
      if (a > 0) { c.save(); c.globalAlpha = a; c.setLineDash([26, 18]); c.lineDashOffset = -t * 60; c.lineWidth = 11; c.strokeStyle = '#ff5a48'; c.beginPath(); c.ellipse(b.x, b.y - 18, b.r * 0.92, b.r * 0.42, 0, 0, 7); c.stroke(); c.setLineDash([]); at(c, b.x, b.y - b.r * 0.42 - 90, spring(t - w), 0, () => pill(c, 'BUMP!', 0, 0, 54, '#ff5a48', '#fff')); c.restore(); }
    }
    c.restore();
    const s = 0.8 + 0.2 * spring(t * 1.6 + 0.3);
    at(c, W / 2, 285, s, -0.025, () => { text(c, 'WRONG LENS,', 0, -52, 116, '#fff', { stroke: 30 }); text(c, 'BAD DAY', 0, 66, 116, OR, { stroke: 30 }); });
  } else if (id === 'vlt') {
    brandBg(c, t);
    const sw = l.words[4].s + 0.9, m = ease(prog(t, sw, 0.8)), v = Math.round(mixn(15, 75, m)), ly = 850;
    text(c, 'VLT', 330, 285, 150, '#fff'); text(c, v + '%', 735, 285, 170, OR);
    icon(c, 'sun', W / 2, 455, 1.25, t);
    for (let i = 0; i < 100; i++) {
      const ph = (hash(i) + t * 0.75) % 1, x = W / 2 + (hash(i + 300) - 0.5) * 480, pass = hash(i + 600) * 100 < v, y = 530 + ph * 640;
      if (y > ly && !pass) { const q = (y - ly) / 200; if (q < 1) { c.fillStyle = `rgba(255,201,60,${0.5 * (1 - q)})`; c.fillRect(x + (hash(i) - 0.5) * 240 * q, ly - 30 - 90 * q, 9, 9); } continue; }
      const nx = y > ly ? mixn(x, W / 2, (y - ly) / 420) : x; c.strokeStyle = '#ffc93c'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(nx, y); c.lineTo(nx, y + 34); c.stroke();
    }
    lensOnly(c, W / 2, ly, 0.66 * (0.7 + 0.3 * spring(u * 1.3)), 0, mixc('#7a3f18', '#f2c93a', m), mixc('#ff8a3c', '#ffe98a', m));
    eye(c, W / 2, 1205, 0.85, mixn(0.75, 1, m));
  } else if (['sun', 'cloud', 'snow'].includes(id)) {
    const seq = { sun: ['sun', 'dark', 5, 18, '5–18%'], cloud: ['cloud', 'mid', 20, 45, '20–45%'], snow: ['snow', 'light', 50, 100, '50%+'] }, [wk, kind, a, b, lab] = seq[id];
    const prev = { sun: 'sun', cloud: 'sun', snow: 'cloud' }[id], wx = blend(WX[prev], WX[wk], ease(prog(u, 0, 0.35))), big = id === 'snow' ? ease(prog(u, 0, l.e - l.s)) * 0.8 : undefined;
    c.save(); const z = 1.04 + 0.03 * u; c.translate(W / 2, GY); c.scale(z, z); c.translate(-W / 2, -GY); world(c, t, wx, big);
    const inn = spring((u - 0.12) * 1.4), pk = { cloud: 'dark', snow: 'mid' }[id], ou = ease(prog(u, 0, 0.25));
    if (pk && ou < 1) goggles(c, t, W / 2 - ou * 1300, GY + bob, 1.02, -ou * 0.5, pk, wx, wk, big, 0.1);
    if (u > 0.1) goggles(c, t, W / 2 + (1 - inn) * 1300, GY + bob, 1.02, rot + (1 - inn) * 0.5, kind, wx, wk, big, t * 0.5);
    skis(c, t);
    if (id === 'snow') { const w = l.words.find((q) => /There/.test(q.w)).s, p = bigPos(big); if (t > w) at(c, p.x, p.y - p.r * 0.42 - 80, spring(t - w), 0, () => pill(c, 'THERE IT IS', 0, 0, 48, '#17a06f', '#fff')); }
    c.restore(); gauge(c, t, l.words[1].s - 0.1, wk, a, b, lab);
  } else if (id === 'two') {
    brandBg(c, t); lensOnly(c, W / 2, 760, 0.95 * spring(u * 1.4), Math.sin(t * 3) * 0.04, '#7a3f18', '#ff8a3c');
    const p = u - 0.9; if (p > 0) at(c, W / 2, 760, 2 - spring(p * 1.4), 0.08, () => { c.lineWidth = 54; c.lineCap = 'round'; c.strokeStyle = '#ff5a48'; c.beginPath(); c.moveTo(-230, -230); c.lineTo(230, 230); c.moveTo(230, -230); c.lineTo(-230, 230); c.stroke(); });
    text(c, '1 LENS', W / 2, 330, 150, '#fff');
  } else if (id === 'prod') {
    brandBg(c, t); const s = spring(u * 1.3), im = IMG.bundle, z = 1 + u * 0.03;
    at(c, W / 2, 790, s * 0.94, -0.02 + Math.sin(t * 1.6) * 0.012, () => { c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -430, -400, 880, 860, 60); c.fill(); c.save(); rr(c, -440, -430, 880, 860, 60); c.fillStyle = '#fff'; c.fill(); c.clip(); const q = Math.min(820 / im.width, 800 / im.height) * z; c.drawImage(im, -im.width * q / 2, -im.height * q / 2, im.width * q, im.height * q); c.restore(); });
    text(c, '2 LENSES', W / 2, 235, 132, '#fff'); const w = l.words.find((q) => /\$/.test(q.w)).s - 0.15; if (t > w) at(c, 290, 1150, spring(t - w), 0.06, () => pill(c, '$69.99', 0, 0, 86, OR, DK));
  } else if (id === 'mag') {
    brandBg(c, t); const sn = 0.75, k = ease(prog(u, 0.05, sn - 0.05)), j = u > sn ? Math.exp(-(u - sn) * 10) * 14 : 0, y = 790;
    if (u > sn) text(c, 'SNAP!', W / 2, 300, 160 + j * 3, OR);
    at(c, W / 2, y + j, 0.98, 0, () => { frameArt(c); lensPath(c); c.lineWidth = 90; c.lineJoin = 'round'; c.strokeStyle = '#17212b'; c.stroke(); c.fillStyle = '#0c141b'; c.fill(); c.fillStyle = '#d7dee4'; for (const [mx, my] of [[-430, -60], [430, -60], [-200, -262], [200, -262], [-210, 250], [210, 250]]) { c.beginPath(); c.arc(mx, my, 17, 0, 7); c.fill(); } });
    lensOnly(c, W / 2 + (1 - k) * 420, y + j - (1 - k) * 560, 0.98 + (1 - k) * 0.25, (1 - k) * 0.5, '#f2c93a', '#ffe98a');
    if (u > sn && u < sn + 0.4) { const p = (u - sn) / 0.4; c.strokeStyle = `rgba(255,255,255,${1 - p})`; c.lineWidth = 12; c.lineCap = 'round'; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, r = 470 + p * 90; c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r, y + Math.sin(a) * r * 0.68); c.lineTo(W / 2 + Math.cos(a) * (r + 50), y + Math.sin(a) * (r + 50) * 0.68); c.stroke(); } }
  } else if (id === 'box') {
    brandBg(c, t); const s = spring(u * 1.4), w = l.words.filter((q) => /^No|^no/.test(q.w))[0].s;
    at(c, W / 2, 800, s, Math.sin(t * 2) * 0.012, () => {
      c.fillStyle = '#c98d4e'; rr(c, -330, -190, 660, 440, 18); c.fill(); c.fillStyle = '#b5793c'; c.fillRect(-330, -190, 660, 60); c.fillStyle = '#e2ab6d'; c.beginPath(); c.moveTo(-330, -190); c.lineTo(-420, -310); c.lineTo(-60, -310); c.lineTo(0, -190); c.moveTo(330, -190); c.lineTo(420, -310); c.lineTo(60, -310); c.lineTo(0, -190); c.fill();
      c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-46, -190, 92, 440); lensOnly(c, 0, 60, 0.36, 0, '#7a3f18', '#ff8a3c');
    });
    text(c, 'KEEP THE BOX', W / 2, 300, 124, '#fff');
    if (t > w) at(c, W / 2, 1130, 1.6 - 0.6 * spring((t - w) * 1.6), -0.08, () => { c.lineWidth = 12; c.strokeStyle = '#ff5a48'; c.fillStyle = '#fff'; rr(c, -350, -72, 700, 144, 24); c.fill(); c.stroke(); text(c, 'NO BOX = NO RETURN', 0, 4, 58, '#ff5a48'); });
  } else {
    brandBg(c, t); text(c, 'YOUR LENS', W / 2, 235, 118, '#fff');
    [['sun', 'Sunny', '5–18%', '#8a4a1e'], ['cloud', 'Cloudy', '20–45%', '#e08aa0'], ['snow', 'Snowing', '50%+', '#f2c93a']].forEach(([k, n, p, col], i) => {
      const s = spring((t - T.ask.s - 0.1 - i * 0.2) * 1.3), y = 430 + i * 262, w = T.ask.words.find((q) => q.w.toLowerCase().startsWith(k)), on = t >= w.s && t < w.e + 0.1;
      at(c, W / 2 + (1 - s) * (i % 2 ? 900 : -900), y, on ? 1.05 : 1, 0, () => { c.fillStyle = on ? '#fff3da' : '#fff'; rr(c, -455, -112, 910, 224, 48); c.fill(); if (on) { c.lineWidth = 12; c.strokeStyle = OR; c.stroke(); } c.fillStyle = '#12453a'; c.beginPath(); c.arc(-345, 0, 82, 0, 7); c.fill(); icon(c, k, -347, 0, 0.92, t); text(c, n, -235, -34, 62, DK, { align: 'left' }); text(c, p, -235, 44, 70, '#c2700a', { align: 'left' }); lensOnly(c, 300, 0, 0.27, 0, col, DK); });
    });
    const q = id === 'link' ? spring(u * 1.4) : 0;
    if (q > 0) at(c, W / 2, 1215, q, 0, () => pill(c, 'LINKS ON OUR CHANNEL PAGE', 0, 0, 48, OR, DK));
    else text(c, 'Full lens chart: wisechoicekr.com', W / 2, 1215, 46, '#cfeadd', { w: 800 });
  }
  if (['hook', 'turn', 'bump', 'sun', 'cloud', 'snow'].includes(id)) text(c, 'Illustration', 60, 1490, 34, 'rgba(20,40,50,.75)', { align: 'left', w: 600 });
  // Whip flash between visual blocks.
  for (const k of ['vlt', 'sun', 'two', 'prod', 'box', 'ask']) { const d = Math.abs(t - T[k].s); if (d < 0.1) { c.fillStyle = `rgba(255,255,255,${0.75 * (1 - d / 0.1)})`; c.fillRect(0, 0, W, H); } }
}
