// Shared drawing helpers for animated Shorts (runs in the page).
const W = 1080, H = 1920, OR = '#f5a524', DK = '#04281e';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mixn = (a, b, k) => a + (b - a) * k;
const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const prog = (t, s, d) => clamp((t - s) / d);
const spring = (x) => (x <= 0 ? 0 : 1 - Math.exp(-7 * x) * Math.cos(11 * x));
const hash = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixc = (a, b, k) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(mixn(v, y[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
const at = (c, x, y, s, r, fn) => { c.save(); c.translate(x, y); c.rotate(r || 0); c.scale(s, s); fn(); c.restore(); };
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function text(c, s, x, y, size, color, o = {}) {
  c.font = `${o.w || 900} ${size}px Inter`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.stroke; c.strokeStyle = o.sc || '#06120e'; c.strokeText(s, x, y); }
  c.fillStyle = color; c.fillText(s, x, y);
}
function pill(c, s, x, y, size, bg, fg, o = {}) {
  c.font = `${o.w || 900} ${size}px Inter`; const w = c.measureText(s).width + size * 1.3;
  c.fillStyle = bg; rr(c, x - w / 2, y - size * 0.85, w, size * 1.7, size * 0.85); c.fill(); text(c, s, x, y + size * 0.04, size, fg, o);
}
// Word-by-word captions: up to 3 words / 16 characters at a time, the spoken word in orange.
let CAPY = 1385;
function captions(c, t, TL) {
  const l = TL.find((q) => t >= q.s && t < q.e) || (t >= TL[TL.length - 1].s ? TL[TL.length - 1] : null);
  if (!l) return;
  const groups = []; let g = [];
  for (const w of l.words) {
    if (g.length && (g.length === 3 || g.concat(w).map((q) => q.w).join(' ').length > 16 || /[.?!,:]$/.test(g[g.length - 1].w))) { groups.push(g); g = []; }
    g.push(w);
  }
  if (g.length) groups.push(g);
  const cur = groups.filter((q) => t >= q[0].s).pop() || groups[0];
  const pop = 0.86 + 0.14 * spring((t - cur[0].s) * 2.4 + 0.02);
  c.save(); c.translate(W / 2, CAPY); c.scale(pop, pop);
  const size = 98; c.font = `900 ${size}px Inter`;
  const sp = 26, ws = cur.map((q) => c.measureText(q.w).width);
  const tot = ws.reduce((a, b) => a + b, 0) + sp * (cur.length - 1);
  const k = Math.min(1, 940 / tot); c.scale(k, k);
  let x = -tot / 2;
  cur.forEach((q, i) => { const on = t >= q.s; text(c, q.w, x, 0, size, on && t < q.e ? OR : '#fff', { align: 'left', stroke: 26 }); x += ws[i] + sp; });
  c.restore();
}
// Product photo on a white rounded card.
function card(c, im, x, y, w, h, r = 0) {
  at(c, x, y, 1, r, () => { c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 8, -h / 2 + 18, w, h, 44); c.fill(); c.save(); rr(c, -w / 2, -h / 2, w, h, 44); c.fillStyle = '#fff'; c.fill(); c.clip(); const q = Math.min((w - 40) / im.width, (h - 40) / im.height); c.drawImage(im, -im.width * q / 2, -im.height * q / 2, im.width * q, im.height * q); c.restore(); });
}
function flash(c, t, TL, ids) { for (const k of ids) { const d = Math.abs(t - TL.find((q) => q.id === k).s); if (d < 0.09) { c.fillStyle = `rgba(255,255,255,${0.6 * (1 - d / 0.09)})`; c.fillRect(0, 0, W, H); } } }
