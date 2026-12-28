/*
{
  "voice": "af_bella", "speed": 1.14, "wind": 0, "tail": 0.9, "font": "Rubik:wght@700;900",
  "images": { "epo": "assets/img/products/epomaker-aula-f75.webp", "key": "assets/img/products/keychron-k2.webp", "nu": "assets/img/products/nuphy-node75-hp.webp" },
  "lines": [
    { "id": "hook", "text": "Cut this seal, and you can't change your mind.", "gap": 0.2, "sfx": [["whoosh", 0.2], ["crack", 0.75], ["thud", 1.6]] },
    { "id": "why", "text": "Epomaker only takes back sealed keyboards. And nothing on sale.", "sfx": [["ding", 1.3], ["thud", 2.2], ["thud", 3.1]] },
    { "id": "how", "text": "So how do you try a keyboard you can't open?", "gap": 0.3, "sfx": [["key", 0.3], ["key", 0.6], ["key", 0.75], ["key", 1.2], ["key", 1.5], ["key", 1.65]] },
    { "id": "kc", "text": "Keychron? You have 7 days to ask.", "gap": 0.2, "sfx": [["key", 0.8], ["key", 0.95], ["key", 1.1], ["key", 1.25], ["key", 1.4], ["key", 1.55], ["key", 1.7]] },
    { "id": "nu", "text": "NuPhy gives you 30. An open box is fine, if it's unused.", "gap": 0.2, "sfx": [["whoosh", 0.1], ["ding", 1.5]] },
    { "id": "pay", "text": "With all three, you pay the shipping.", "sfx": [["pop", 0.3], ["pop", 0.6], ["pop", 0.9]] },
    { "id": "feat", "text": "So why buy the Epomaker? For {$66,|sixty-six dollars,} you get a dongle, a volume knob and better keycaps.", "sfx": [["whoosh", 0], ["key", 2.4], ["key", 3.2], ["key", 4.2]] },
    { "id": "pick", "text": "If you're sure, Epomaker. If you're not, NuPhy.", "gap": 0.25, "sfx": [["key", 0.4], ["key", 1.9]] },
    { "id": "link", "text": "Links are on our channel page.", "sfx": [["key", 0.2]] }
  ],
  "youtube": {
    "title": "Don't Open This Keyboard Box Yet (Epomaker vs Keychron vs NuPhy)",
    "description": "Three popular 75% keyboards, three very different return rules. Epomaker only accepts change-of-mind returns on sealed, unused boards, and not on sale items. Keychron asks you to request a return within 7 days. NuPhy gives you 30 days, and the box doesn't have to be sealed as long as the keyboard is unused.\n\nLinks: open our channel page and tap the first link (wisechoicekr.com/shorts).\n\nFull comparison: https://wisechoicekr.com/best/epomaker-vs-keychron-vs-nuphy/\n\nShown: EPOMAKER x AULA F75 ($65.99 on sale), Keychron K2 ($69.99), NuPhy Node75 ($99.95). Prices and policies checked on 27 December 2026 and may change. Defective items are covered by different rules.\n\nThe scenes are illustrations. Based on published specs and store policies, not hands-on testing.\n\nDisclosure: links may be affiliate links; we may earn a commission at no extra cost to you.\n\nNarrated with an AI voice.\n\n#mechanicalkeyboard #epomaker #keychron #nuphy #keyboards "
  }
}
*/
FONT = 'Rubik'; CAPY = 1265; CAPON = '#ffd23f'; CAPSC = '#2b1b4d';
const K = { cream: '#fff6e6', coral: '#ff6b5e', teal: '#1fb5a3', yel: '#ffd23f', vio: '#6a4bd8', ink: '#2b1b4d' };
function key(c, x, y, w, h, s, p, col, fg = K.ink, fs) {
  const d = h * 0.13, q = d * p; box(c, x, y + d * 0.9, w, h, h * 0.2, mixc(col, '#1a0f33', 0.42)); box(c, x, y - d * 0.3 + q, w, h, h * 0.2, mixc(col, '#1a0f33', 0.16)); box(c, x, y - d * 0.7 + q, w - h * 0.2, h * 0.8, h * 0.16, col);
  if (s) text(c, s, x, y - d * 0.65 + q, fs || h * 0.5, fg);
}
function keysWord(c, str, y, size, t, t0, col, fg) { const n = str.length, w = size * 1.02; for (let i = 0; i < n; i++) { if (str[i] === ' ') continue; const a = t - t0 - i * 0.05; if (a < 0) continue; key(c, W / 2 + (i - (n - 1) / 2) * w, y - 60 * Math.max(0, 1 - a * 8), size * 0.96, size * 0.96, str[i], clamp(1 - a * 5) * (a < 0.2), col, fg); } }
function bg(c, t, TL, a, b) {
  vgrad(c, a, b); const rows = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']; let wi = 0, ws = 0; for (const l of TL) for (const w of l.words) { if (w.s <= t) { wi++; ws = w.s; } }
  box(c, W / 2, 1700, 1140, 560, 50, 'rgba(20,8,48,.35)'); rows.forEach((r, j) => [...r].forEach((s, i) => { const id = j * 10 + i, on = Math.floor(hash(wi * 3.3) * 36) === id - (j > 2 ? 1 : 0); key(c, 74 + i * 104 + j * 26, 1505 + j * 108, 98, 98, s, on ? Math.max(0, 1 - (t - ws) * 4) : 0, on && t - ws < 0.25 ? K.yel : id % 9 === 4 ? K.coral : id % 7 === 2 ? K.teal : K.cream); }));
}
function carton(c, x, y, s, o = {}) {
  at(c, x, y, s, o.r || 0, () => {
    oval(c, 0, 250, 400, 40, 'rgba(20,8,48,.3)'); box(c, 0, 60, 760, 380, 18, '#d99a5b'); c.fillStyle = '#c4834a'; c.fillRect(-380, 190, 760, 60);
    if (o.open) { poly(c, '#a86a37', -380, -120, 380, -120, 300, -60, -300, -60); at(c, 0, -120, 1, 0, () => { poly(c, '#eab57a', -380, 0, 380, 0, 440, -190, -440, -190); }); box(c, 0, -90, 640, 60, 14, '#3a2a63'); for (let i = 0; i < 9; i++) key(c, -276 + i * 69, -118, 62, 46, '', 0, i % 4 === 1 ? K.coral : K.cream); }
    else { c.fillStyle = '#eab57a'; c.fillRect(-380, -130, 760, 90); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-380, -52, 760, 8); }
    text(c, 'KEYBOARD', 0, 130, 76, 'rgba(90,50,20,.55)');
    const k = o.cut || 0; if (!o.open) for (const q of [-1, 1]) { c.save(); at(c, q * k * 46, -46 + k * 10, 1, q * k * 0.22, () => { c.beginPath(); c.rect(q < 0 ? -200 : 0, -200, 200, 400); c.clip(); disc(c, 0, 0, 118, '#fff'); disc(c, 0, 0, 104, K.coral); text(c, 'SEALED', 0, 0, 46, '#fff'); }); c.restore(); }
  });
}
function stamp(c, x, y, s, ok) { if (s > 0) at(c, x, y, s, ok ? 0 : -0.12, () => { disc(c, 0, 0, 82, ok ? K.teal : K.coral); if (ok) line(c, '#fff', 24, -36, 2, -8, 32, 40, -30); else { line(c, '#fff', 24, -32, -32, 32, 32); line(c, '#fff', 24, 32, -32, -32, 32); } }); }
function shot(c, im, x, y, w, h, s, name, price, col) { if (s <= 0) return; at(c, x, y, s, 0, () => { box(c, 10, 16, w, h, 40, 'rgba(20,8,48,.3)'); box(c, 0, 0, w, h, 40, '#fff', col, 12); imgIn(c, im, 0, -30, w - 60, h - 130); text(c, name, -w / 2 + 40, h / 2 - 48, 46, K.ink, { align: 'left' }); text(c, price, w / 2 - 40, h / 2 - 48, 52, col, { align: 'right' }); }); }
function draw(c, t, TL, IMG) {
  const { l, id, u, wd } = now(t, TL);
  if (id === 'hook') {
    bg(c, t, TL, '#8f74f0', '#5a3cc4'); const k = ease((u - 0.6) / 0.35), sh = u > 0.65 && u < 1 ? Math.sin(t * 70) * 6 : 0; carton(c, 540 + sh, 760, 1.12, { cut: k });
    const kx = mixn(150, 940, ease((u - 0.2) / 0.85)), ky = 700; if (u < 1.35) at(c, kx, ky, 1, 0.5, () => { box(c, 0, -190, 62, 260, 18, K.yel); box(c, 0, -190, 62, 60, 4, K.ink); poly(c, '#e9eef5', -24, -60, 24, -60, 24, -10, -24, 34); });
    const w = wd(/can't/); if (t > w - 0.1) { keysWord(c, 'NO', 240, 150, t, w - 0.1, K.coral, '#fff'); keysWord(c, 'RETURNS', 400, 140, t, w + 0.05, K.cream); } else keysWord(c, 'WAIT', 300, 190, t, -0.4, K.yel);
  } else if (id === 'why') {
    bg(c, t, TL, '#ffb199', '#ff7d6b'); keysWord(c, 'EPOMAKER', 230, 122, t, l.s, K.cream); const s0 = wd(/sealed/), s1 = wd(/nothing/);
    line(c, K.ink, 26, 0, 1010, 1080, 1010); for (let i = 0; i < 13; i++) disc(c, ((i * 90 + t * 160) % 1170) - 45, 1045, 26, '#5a3cc4');
    const a = clamp((u - 0.1) * 3), b = clamp((t - s1 + 0.45) * 3); carton(c, mixn(-300, 285, ease(a)), 780, 0.6); carton(c, mixn(1400, 795, ease(b)), 780, 0.6); if (b > 0) at(c, 930, 640, spring((t - s1 + 0.1) * 1.4), 0.2 + Math.sin(t * 5) * 0.08, () => pill(c, 'SALE', 0, 0, 64, K.yel, K.ink));
    stamp(c, 285, 500, spring((t - s0) * 1.6), 1); stamp(c, 795, 500, spring((t - s1 - 0.3) * 1.6), 0);
  } else if (id === 'how') {
    bg(c, t, TL, '#4fd0c0', '#148a7c'); carton(c, 540 + Math.sin(t * 34) * 16, 790 + Math.abs(Math.sin(t * 17)) * -30, 1.05, { r: Math.sin(t * 17) * 0.06 });
    for (let i = 0; i < 6; i++) { const q = (t * 0.9 + i / 6) % 1; c.globalAlpha = 1 - q; text(c, ['CLACK', '?', 'THOCK', '?', 'CLICK', '?'][i], 160 + ((i * 317) % 800), 620 - q * 260, 50 + i % 2 * 50, '#fff'); c.globalAlpha = 1; } keysWord(c, 'TRY IT HOW?', 250, 92, t, l.s, K.yel);
  } else if (id === 'kc') {
    bg(c, t, TL, '#ffd97a', '#f6a821'); keysWord(c, 'KEYCHRON', 220, 122, t, l.s, K.cream); shot(c, IMG.key, 540, 560, 700, 420, spring(u * 1.4), 'Keychron K2', '$69.99', '#d9480f');
    for (let i = 0; i < 7; i++) { const a = t - l.s - 0.8 - i * 0.15; key(c, 135 + i * 135, 980, 128, 128, String(i + 1), a > 0 ? 1 : 0, a > 0 ? K.coral : K.cream, a > 0 ? '#fff' : K.ink); } text(c, 'DAYS TO ASK', 540, 1110, 62, K.ink);
  } else if (id === 'nu') {
    bg(c, t, TL, '#9ad7ff', '#3d8fe0'); keysWord(c, 'NUPHY', 215, 140, t, l.s, K.cream); const n = Math.floor(clamp((u - 0.2) / 1.1) * 30); for (let i = 0; i < 30; i++) key(c, 108 + (i % 10) * 96, 400 + Math.floor(i / 10) * 100, 90, 90, String(i + 1), i < n ? 1 : 0, i < n ? K.teal : K.cream, i < n ? '#fff' : K.ink);
    const w = wd(/open/); if (t > w - 0.2) { carton(c, 540, 970, 0.72 * spring((t - w + 0.2) * 1.2), { open: 1 }); stamp(c, 860, 830, spring((t - w - 0.35) * 1.5), 1); }
  } else if (id === 'pay') {
    bg(c, t, TL, '#c7b6ff', '#7a5be0'); keysWord(c, 'YOU PAY', 240, 134, t, l.s + 0.6, K.yel); ['EPOMAKER', 'KEYCHRON', 'NUPHY'].forEach((s, i) => { const k = spring((u - 0.15 - i * 0.28) * 1.3); if (k <= 0) return; const x = 200 + i * 340, y = 760 + Math.sin(t * 6 + i) * 12; carton(c, x, y, 0.4 * k); pill(c, s, x, y - 190, 38, '#fff', K.ink); at(c, x, y + 190, k, 0, () => { disc(c, 0, 0, 62, K.yel); text(c, '$', 0, 2, 80, K.ink); }); });
  } else if (id === 'feat') {
    bg(c, t, TL, '#ffb199', '#ff7d6b'); keysWord(c, 'WORTH IT?', 105, 104, t, l.s, K.yel); shot(c, IMG.epo, 540, 480, 860, 540, spring(u * 1.3), 'EPOMAKER x AULA F75', '$65.99', '#d9480f');
    [[/dongle/, 215, 'DONGLE'], [/knob/, 540, 'KNOB'], [/keycaps/, 865, 'PBT CAPS']].forEach(([re, x, s], i) => { const k = spring((t - wd(re) + 0.15) * 1.5); if (k <= 0) return; at(c, x, 910, k, 0, () => { box(c, 0, 20, 290, 290, 40, K.ink); if (i === 0) { box(c, 0, -30, 76, 110, 14, '#cfd6e4'); box(c, 0, 40, 100, 70, 14, K.vio); for (let q = 1; q < 4; q++) { c.globalAlpha = clamp(Math.sin(t * 6 - q) + 0.6); c.strokeStyle = K.yel; c.lineWidth = 8; c.beginPath(); c.arc(0, -80, q * 26, -2.3, -0.85); c.stroke(); } c.globalAlpha = 1; } if (i === 1) at(c, 0, -8, 1, Math.sin(t * 5) * 0.9, () => { disc(c, 0, 0, 76, '#cfd6e4'); disc(c, 0, 0, 60, '#f7f9fc'); line(c, K.coral, 12, 0, -50, 0, -24); }); if (i === 2) key(c, 0, -6, 150, 140, 'F', clamp(Math.sin(t * 8)), K.cream); text(c, s, 0, 125, 42, '#fff'); }); });
  } else {
    bg(c, t, TL, '#8f74f0', '#5a3cc4'); const T = TL.find((q) => q.id === 'pick'), w0 = T.words[2].s, w1 = T.words.find((q) => /not/.test(q.w)).s, n = id === 'link' || t > w1;
    key(c, 270, 240, 440, 170, 'SURE', t > w0 && !n ? 1 : 0, !n && t > w0 ? K.yel : K.cream, K.ink, 84); key(c, 810, 240, 440, 170, 'NOT SURE', n && id === 'pick' ? 1 : 0, n && id === 'pick' ? K.yel : K.cream, K.ink, 72);
    shot(c, IMG.epo, 540, 550, 780, 380, spring((t - w0) * 1.3), 'Epomaker AULA F75', '$65.99', '#d9480f'); shot(c, IMG.nu, 540, 950, 780, 360, spring((t - w1) * 1.3), 'NuPhy Node75', '$99.95', '#148a7c');
    if (id === 'link') key(c, 540, 1420, 1000, 150, 'LINKS ON OUR CHANNEL PAGE', clamp(Math.sin(u * 7)), K.yel, K.ink, 56);
  }
}
