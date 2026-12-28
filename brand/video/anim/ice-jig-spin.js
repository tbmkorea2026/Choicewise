/*
{
  "voice": "am_michael", "speed": 1.12, "wind": 0.07, "tail": 0.9, "font": "Baloo 2:wght@800",
  "images": { "icx": "assets/img/products/piscifun-icx-frost.webp", "cx": "assets/img/products/piscifun-carbon-x-ice.webp" },
  "lines": [
    { "id": "hook", "text": "This fish just said no to your jig.", "gap": 0.25, "sfx": [["bubble", 0.2], ["bubble", 0.9], ["bubble", 1.9]] },
    { "id": "spin", "text": "Look closer. It's spinning.", "gap": 0.35, "sfx": [["whoosh", 0.3], ["whoosh", 0.9], ["whoosh", 1.4]] },
    { "id": "twist", "text": "Your line is twisted, and that can happen when it comes off a spinning reel.", "sfx": [["whoosh", 0], ["pop", 2.6]] },
    { "id": "inline", "text": "An inline reel works like a wheel. The line drops straight down.", "gap": 0.2, "sfx": [["whoosh", -0.1], ["bubble", 2.4]] },
    { "id": "mag", "text": "This one, the {ICX|I C X} Frost, also has magnets that slow the fall.", "gap": 0.2, "sfx": [["snap", 1.9], ["snap", 2.1], ["snap", 2.3]] },
    { "id": "cx", "text": "The Carbon X does spin. But it's cheaper, and you can use it all summer.", "gap": 0.2, "sfx": [["pop", 0.1], ["splash", 2.7]] },
    { "id": "warn", "text": "Just pick the right hand first. Piscifun won't refund sale items.", "sfx": [["crack", 0.2], ["crack", 1.7], ["thud", 2.4]] },
    { "id": "bite", "text": "So, would you bite?", "gap": 0.3, "sfx": [["bubble", 0.2], ["splash", 0.9]] },
    { "id": "link", "text": "Links are on our channel page.", "sfx": [["bubble", 0.1]] }
  ],
  "youtube": {
    "title": "Why Fish Ignore Your Ice Fishing Jig (It's Spinning)",
    "description": "If your jig keeps turning, twisted line can be the reason. Here's how inline and spinning ice reels differ, using two Piscifun reels as examples: the ICX Frost inline reel (from $69.99) and the Carbon X spinning reel in size 500 ($56.99).\n\nLinks and code: open our channel page and tap the first link (wisechoicekr.com/shorts).\n\nFull guide: https://wisechoicekr.com/best/piscifun-ice-fishing-reels-gear/\n\nStore code ICE15 took 15% off both reels in our cart test on 27 December 2026. Only full-price items can be refunded, and Piscifun ships to the US only.\n\nThe scenes are illustrations. Prices from Piscifun on 27 December 2026 and may change. Based on published specs, store policies and buyer ratings, not hands-on testing.\n\nDisclosure: links may be affiliate links; we may earn a commission at no extra cost to you.\n\nNarrated with an AI voice.\n\n#icefishing #fishing #piscifun #fishingreel #fishingtips "
  }
}
*/
FONT = '"Baloo 2"'; FW = 800; CAPY = 1330; CAPON = '#7df3ff'; CAPSC = '#04263b'; CAPSIZE = 110;
const ICE = 330;
function sea(c, t, o = {}) {
  const y0 = o.y ?? ICE; vgrad(c, '#2fa7c9', '#0d5f8a', '#052a49', '#03182d'); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const x = (o.noice ? 540 : 380) + (i - 2) * 70 + Math.sin(t * 0.5 + i) * 26; poly(c, 'rgba(150,235,255,.07)', x - 30, y0, x + 30, y0, x + (i - 2) * 190 + 130, 1500, x + (i - 2) * 190 - 130, 1500); } c.restore();
  for (let i = 0; i < 26; i++) { const y = 1900 - ((hash(i) * 1600 + t * (40 + 50 * hash(i + 9))) % 1600); c.strokeStyle = 'rgba(200,245,255,.35)'; c.lineWidth = 4; c.beginPath(); c.arc(hash(i + 40) * W + Math.sin(t * 2 + i) * 10, y, 5 + 11 * hash(i + 3), 0, 7); c.stroke(); }
  c.fillStyle = '#04263b'; c.beginPath(); c.moveTo(-50, H); for (let i = 0; i <= 12; i++) c.lineTo(i * 95, 1640 - 60 * hash(i + 2)); c.lineTo(W + 50, H); c.fill(); for (let i = 0; i < 9; i++) { const x = 40 + i * 126, h = 170 + 200 * hash(i + 71); c.strokeStyle = i % 2 ? '#0e5a4e' : '#137060'; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 1700); c.quadraticCurveTo(x + Math.sin(t * 1.4 + i) * 60, 1700 - h * 0.6, x + Math.sin(t * 1.4 + i + 0.6) * 70, 1700 - h); c.stroke(); }
  if (!o.noice) { c.fillStyle = '#dff4fb'; c.fillRect(-50, -50, W + 100, y0 - 50); c.fillStyle = '#a6dcee'; c.beginPath(); c.moveTo(-50, y0 - 100); for (let i = 0; i <= 14; i++) c.lineTo(i * 84, y0 - 20 + 38 * hash(i + 8)); c.lineTo(W + 50, y0 - 100); c.fill(); const g = c.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, '#2fa7c9'); g.addColorStop(1, '#0d8ab5'); c.fillStyle = g; c.beginPath(); c.moveTo(240, -50); c.lineTo(500, -50); c.lineTo(470, y0 + 24); c.lineTo(270, y0 + 24); c.fill(); }
}
function fish(c, x, y, s, t, o = {}) {
  const m = o.mood || 'meh', open = o.open || 0; at(c, x, y, s, o.r || 0, () => {
    c.scale(o.flip ? -1 : 1, 1); const w = Math.sin(t * 6) * 0.25; at(c, 250, 0, 1, w, () => { poly(c, '#d9731f', -20, 0, 130, -120, 100, 0, 130, 120); });
    poly(c, '#d9731f', -40, -110, 90, -215, 150, -80); c.fillStyle = '#f4a340'; c.beginPath(); c.moveTo(-270, 10 - open * 26); c.quadraticCurveTo(-120, -175, 110, -110); c.quadraticCurveTo(230, -60, 280, 0); c.quadraticCurveTo(200, 90, 60, 130); c.quadraticCurveTo(-140, 160, -262, 40 + open * 50); c.lineTo(-190, 24); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,240,200,.55)'; c.beginPath(); c.moveTo(-250, 50 + open * 34); c.quadraticCurveTo(-80, 175, 110, 112); c.quadraticCurveTo(-60, 95, -190, 34); c.fill();
    for (let i = 0; i < 4; i++) { c.strokeStyle = '#c25f14'; c.lineWidth = 22; c.beginPath(); c.moveTo(-10 + i * 58, -104 + i * 8); c.quadraticCurveTo(20 + i * 56, -30, 0 + i * 56, 40); c.stroke(); } at(c, -10, 40, 1, 0.3 + Math.sin(t * 5) * 0.3, () => poly(c, '#d9731f', 0, 0, 100, 20, 60, 80));
    disc(c, -130, -48, 48, '#fff'); const ex = o.look ?? -1; disc(c, -130 + ex * 16, -44 + (o.ly || 0) * 14, 22, '#14202b'); disc(c, -136 + ex * 16, -52, 7, '#fff');
    if (m === 'meh') { c.fillStyle = '#e58d2a'; c.beginPath(); c.arc(-130, -48, 50, Math.PI, 0); c.fill(); line(c, '#8a4210', 12, -186, -50, -76, -50); line(c, '#8a4210', 14, -250, 26, -180, 26); } if (m === 'susp') line(c, '#8a4210', 16, -188, -76, -80, -112); if (m === 'happy') line(c, '#8a4210', 12, -180, -118, -90, -118);
  });
}
function jig(c, x, y, s, a) { at(c, x, y, s, 0, () => { const k = Math.cos(a); line(c, '#e8f6fb', 5, 0, -60, 0, -40); c.save(); c.scale(Math.abs(k) < 0.12 ? 0.12 : k, 1); disc(c, 0, 0, 44, k > 0 ? '#ff4d6d' : '#c9254a'); disc(c, -14, -12, 14, '#fff'); disc(c, -12, -11, 6, '#111'); c.strokeStyle = '#dfe9ef'; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 40); c.lineTo(0, 110); c.arc(36, 110, 36, Math.PI, 0.2, true); c.stroke(); for (let i = -2; i < 3; i++) line(c, i % 2 ? '#ffe066' : '#7dffb2', 7, i * 8, 40, i * 22, 128); c.restore(); }); }
function rope(c, x, y0, y1, tw, t) { if (tw < 0.02) return line(c, '#e8f6fb', 5, x, y0, x, y1); for (const q of [0, Math.PI]) { c.strokeStyle = q ? '#9fd9ea' : '#fff'; c.lineWidth = 5; c.beginPath(); for (let y = y0; y <= y1; y += 8) c.lineTo(x + Math.sin(y * 0.05 + t * 12 + q) * 13 * tw, y); c.stroke(); } }
function plate(c, im, x, y, w, h, s, a, b, rot = 0) { if (s <= 0) return; at(c, x, y, s, rot, () => { box(c, 0, 14, w, h, 60, '#7cc4dc'); box(c, 0, 0, w, h, 60, '#f3fcff', '#bfeaf7', 10); imgIn(c, im, 0, -36, w - 80, h - 150); if (w < 600) { text(c, a + ' ' + b, 0, h / 2 - 50, 50, '#04263b'); return; } text(c, a, -w / 2 + 44, h / 2 - 50, 60, '#04263b', { align: 'left' }); text(c, b, w / 2 - 44, h / 2 - 50, 62, '#0b86ad', { align: 'right' }); }); }
function draw(c, t, TL, IMG) {
  const { l, id, u, wd } = now(t, TL), T1 = { stroke: 26, sc: '#04263b' };
  if (id === 'hook' || id === 'spin') {
    const z = id === 'spin' ? 1 + 0.75 * ease(u / 0.6) : 1; c.save(); c.translate(540, 760); c.scale(z, z); c.translate(-mixn(540, 400, (z - 1) / 0.75), -mixn(760, 780, (z - 1) / 0.75)); sea(c, t); const jx = 380 + Math.sin(t * 2) * 10; rope(c, jx, 60, 720, 1, t); jig(c, jx, 780, 1.1, t * 9);
    const tn = id === 'hook' ? wd(/no/) : 0, no = id === 'hook' && t > tn - 0.1; fish(c, 760 + (no ? 40 * ease((t - tn) * 3) : Math.max(0, 1 - u * 2.2) * 330 * (id === 'hook')), 860, 0.92, t, { mood: id === 'spin' ? 'susp' : 'meh', r: no ? Math.sin((t - tn) * 20) * 0.1 * Math.max(0, 1 - (t - tn) * 1.2) : 0, look: -1 }); c.restore();
    if (no) at(c, 800, 500, spring((t - tn + 0.1) * 1.4), -0.08, () => { box(c, 0, 0, 330, 180, 80, '#fff'); poly(c, '#fff', -40, 60, 40, 60, -30, 150); text(c, 'NOPE', 0, 10, 110, '#04263b'); });
    if (id === 'spin') { text(c, "IT'S SPINNING", 540, 250, 140, '#fff', T1); c.strokeStyle = '#ffe066'; c.lineWidth = 18; c.beginPath(); c.arc(505, 760, 200, t * 8, t * 8 + 4.2); c.stroke(); const a = t * 8 + 4.2; at(c, 505 + Math.cos(a) * 200, 760 + Math.sin(a) * 200, 1, a + Math.PI / 2, () => poly(c, '#ffe066', 0, -44, 60, 0, 0, 44)); }
  } else if (id === 'twist') {
    sea(c, t, { noice: 1 }); text(c, 'TWISTED LINE', 540, 230, 140, '#fff', T1); at(c, 540, 480, 1, 0, () => { box(c, 0, -20, 300, 60, 20, '#2b3b48'); disc(c, 0, 60, 128, '#394c5b'); box(c, 0, 60, 170, 190, 30, '#dfe9ef'); for (let i = 0; i < 6; i++) line(c, '#a9c4d0', 6, -80, -10 + i * 28, 80, 2 + i * 28); const a = t * 9; c.strokeStyle = '#ff4d6d'; c.lineWidth = 16; c.beginPath(); c.ellipse(0, 60, 190, 60, 0, a, a + 4.6); c.stroke(); disc(c, Math.cos(a + 4.6) * 190, 60 + Math.sin(a + 4.6) * 60, 18, '#ffe066'); });
    rope(c, 540, 670, 1040, 1.6, t); jig(c, 540, 1100, 0.9, t * 10); const w = wd(/spinning/); if (t > w - 0.1) at(c, 540, 780, spring((t - w + 0.1) * 1.4), -0.03, () => pill(c, 'SPINNING REEL', 0, 0, 76, '#ff4d6d', '#fff'));
  } else if (id === 'inline') {
    sea(c, t, { noice: 1 }); text(c, 'INLINE REEL', 540, 230, 140, '#fff', T1); const a = t * 5, k = ease((u - 1.6) / 1.4); at(c, 440, 520, 1, a, () => { disc(c, 0, 0, 190, '#24506b'); disc(c, 0, 0, 160, '#4fd0f0'); for (let i = 0; i < 6; i++) at(c, Math.cos(i * 1.047) * 96, Math.sin(i * 1.047) * 96, 1, 0, () => disc(c, 0, 0, 34, '#0d5f8a')); disc(c, 0, 0, 40, '#ffe066'); box(c, 0, -150, 60, 50, 14, '#04263b'); });
    line(c, '#fff', 6, 630, 520, 630, mixn(640, 1010, k)); jig(c, 630, mixn(700, 1070, k), 0.9, 0); for (let i = 0; i < 3; i++) { const y = 700 + ((t * 300 + i * 120) % 360); c.globalAlpha = 0.8; line(c, '#ffe066', 14, 800, y, 840, y + 40, 880, y); c.globalAlpha = 1; } fish(c, 250, 1030, 0.42, t, { flip: 1, mood: 'happy', look: -1 });
  } else if (id === 'mag') {
    sea(c, t, { noice: 1 }); plate(c, IMG.icx, 540, 440, 800, 560, spring(u * 1.3), 'ICX Frost', 'from $69.99'); const w = wd(/magnets/), k = clamp((t - w) * 1.2), y = 820 + ((u * mixn(420, 60, k)) % 1); for (let i = 0; i < 8; i++) { const s = spring((t - w + 0.1 - i * 0.05) * 1.5); if (s > 0) at(c, 165 + i * 107, 830, s, Math.sin(t * 4 + i) * 0.1, () => { c.strokeStyle = '#ff4d6d'; c.lineWidth = 24; c.lineCap = 'butt'; c.beginPath(); c.arc(0, 0, 28, Math.PI, 0); c.lineTo(28, 24); c.moveTo(-28, 0); c.lineTo(-28, 24); c.stroke(); c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(28, 24); c.lineTo(28, 42); c.moveTo(-28, 24); c.lineTo(-28, 42); c.stroke(); }); }
    const q = ((t - w) * 0.28 + 1) % 1; if (t > w) { line(c, '#fff', 5, 540, 890, 540, 920 + q * 190); jig(c, 540, 960 + q * 190, 0.55, 0); at(c, 800, 1060, spring((t - w - 0.5) * 1.3), 0, () => pill(c, 'SLOW DROP', 0, 0, 62, '#ffe066', '#04263b')); }
  } else if (id === 'cx') {
    const w = wd(/summer/), k = ease((t - w + 0.7) / 0.6); sea(c, t, { noice: 1 }); if (k > 0) { c.save(); c.globalAlpha = k; vgrad(c, '#ffe28a', '#7fd6f2', '#2ba6cf', '#0d5f8a'); disc(c, 890, 210, 120 * k, '#fff3b0'); for (let i = 0; i < 12; i++) { const a = i * 0.524 + t * 0.4; line(c, '#fff3b0', 14, 890 + Math.cos(a) * 150, 210 + Math.sin(a) * 150, 890 + Math.cos(a) * 200, 210 + Math.sin(a) * 200); } c.fillStyle = '#2ba6cf'; c.beginPath(); c.moveTo(0, 1000); for (let i = 0; i <= 27; i++) c.lineTo(i * 40, 1000 + Math.sin(i * 0.9 + t * 4) * 14); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.restore(); }
    text(c, k > 0.5 ? 'ALL SUMMER' : 'STILL SPINS', 420, 220, 122, '#fff', T1); plate(c, IMG.cx, 540, 650, 800, 600, spring(u * 1.3), 'Carbon X 500', '$56.99', Math.sin(t * 2) * 0.02); if (k > 0) { const p = clamp((t - w + 0.2) / 0.9); fish(c, mixn(100, 960, p), 1130 - Math.sin(p * Math.PI) * 230, 0.34, t, { flip: 1, r: mixn(-0.8, 0.8, p), mood: 'happy' }); }
  } else if (id === 'warn') {
    vgrad(c, '#f3fcff', '#b9e6f3', '#7cc4dc'); const w = wd(/won't/), k = clamp((t - w) * 5); for (let i = 0; i < 9; i++) { let x = 540, y = 640, a = i * 0.7; const p = [x, y]; for (let j = 0; j < 6 * Math.min(1, u * 2 + k); j++) { a += (hash(i * 9 + j) - 0.5) * 0.9; x += Math.cos(a) * 130; y += Math.sin(a) * 130; p.push(x, y); } line(c, '#5aa9c4', 9, ...p); }
    text(c, 'LEFT OR RIGHT?', 540, 230, 124, '#04263b'); [[300, -1, 'LEFT'], [780, 1, 'RIGHT']].forEach(([x, d, s], i) => at(c, x, 660, spring((u - i * 0.15) * 1.3), Math.sin(t * 3 + i) * 0.05, () => { c.scale(-d, 1); box(c, 0, 60, 210, 230, 70, '#e2574c'); for (let j = 0; j < 4; j++) box(c, -78 + j * 52, -90 + (j === 0 || j === 3 ? 20 : 0), 46, 170, 23, '#e2574c'); at(c, 120, 50, 1, 0.7, () => box(c, 0, -20, 56, 150, 28, '#e2574c')); box(c, 0, 190, 230, 80, 24, '#fff'); c.scale(-d, 1); text(c, s, 0, 70, 66, '#fff'); }));
    if (k > 0) at(c, 540, 1010, spring((t - w) * 1.4), -0.05, () => pill(c, 'SALE = NO REFUND', 0, 0, 92, '#04263b', '#ffe066'));
  } else {
    sea(c, t); const T = TL.find((q) => q.id === 'bite'), v = t - T.s, b = clamp((v - 0.75) * 7), y = 640; if (id === 'bite') { rope(c, 330, 60, y - 60, 0, t); if (b < 1) jig(c, 330, y, 1.1, 0); fish(c, mixn(1000, 590, ease(v / 0.8)), y + 60, 1, t, { mood: 'happy', open: v < 0.75 ? ease(v * 2) : 1 - b }); if (b >= 1) for (let i = 0; i < 8; i++) { const a = i * 0.785; line(c, '#ffe066', 14, 330 + Math.cos(a) * 90, y + 60 + Math.sin(a) * 90, 330 + Math.cos(a) * 150, y + 60 + Math.sin(a) * 150); } }
    else { plate(c, IMG.icx, 300, 660, 470, 460, spring(u * 1.3), 'ICX Frost', '$69.99'); plate(c, IMG.cx, 780, 660, 470, 460, spring(u * 1.3 - 0.1), 'Carbon X', '$56.99'); at(c, 540, 1010, spring(u * 1.3), 0, () => pill(c, 'LINKS ON OUR CHANNEL PAGE', 0, 0, 68, '#ffe066', '#04263b')); fish(c, 860, 1160, 0.36, t, { mood: 'happy' }); }
  }
}
