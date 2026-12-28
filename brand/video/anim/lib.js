// Shared drawing helpers for animated Shorts (runs in the page).
const W = 1080, H = 1920, OR = '#f5a524', DK = '#04281e';
// Per-video look: set these in the anim file (font family is loaded from cfg.font).
let FONT = 'Inter', FW = 900, CAPON = OR, CAPFG = '#fff', CAPSC = '#06120e', CAPSIZE = 98, CAPSTROKE = 26;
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
  c.font = `${o.w || FW} ${size}px ${FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  const mw = c.measureText(s).width; if (mw > 990) c.font = `${o.w || FW} ${size * 990 / mw}px ${FONT}`;
  if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.stroke; c.strokeStyle = o.sc || '#06120e'; c.strokeText(s, x, y); }
  c.fillStyle = color; c.fillText(s, x, y);
}
function pill(c, s, x, y, size, bg, fg, o = {}) {
  c.font = `${o.w || FW} ${size}px ${FONT}`; const w = c.measureText(s).width + size * 1.3;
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
  const size = CAPSIZE; c.font = `${FW} ${size}px ${FONT}`;
  const sp = 26, ws = cur.map((q) => c.measureText(q.w).width);
  const tot = ws.reduce((a, b) => a + b, 0) + sp * (cur.length - 1);
  const k = Math.min(1, 940 / tot); c.scale(k, k);
  let x = -tot / 2;
  cur.forEach((q, i) => { const on = t >= q.s; text(c, q.w, x, 0, size, on && t < q.e ? CAPON : CAPFG, { align: 'left', stroke: CAPSTROKE, sc: CAPSC }); x += ws[i] + sp; });
  c.restore();
}
// Product photo on a white rounded card.
function card(c, im, x, y, w, h, r = 0) {
  at(c, x, y, 1, r, () => { c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 8, -h / 2 + 18, w, h, 44); c.fill(); c.save(); rr(c, -w / 2, -h / 2, w, h, 44); c.fillStyle = '#fff'; c.fill(); c.clip(); const q = Math.min((w - 40) / im.width, (h - 40) / im.height); c.drawImage(im, -im.width * q / 2, -im.height * q / 2, im.width * q, im.height * q); c.restore(); });
}
function flash(c, t, TL, ids) { for (const k of ids) { const d = Math.abs(t - TL.find((q) => q.id === k).s); if (d < 0.09) { c.fillStyle = `rgba(255,255,255,${0.6 * (1 - d / 0.09)})`; c.fillRect(0, 0, W, H); } } }
// Fits a product photo into w×h, ignoring its white margins.
function trim(im) {
  if (im.box) return im.box; const k = 200 / im.width, w = 200, h = Math.round(im.height * k), v = document.createElement('canvas'); v.width = w; v.height = h; const g = v.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; let a = w, b = h, e = 0, f = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (Math.min(d[i], d[i + 1], d[i + 2]) < 236) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x + 1); f = Math.max(f, y + 1); } }
  return (im.box = e > a ? [Math.max(0, a - 2) / k, Math.max(0, b - 2) / k, (Math.min(w, e + 2) - Math.max(0, a - 2)) / k, (Math.min(h, f + 2) - Math.max(0, b - 2)) / k] : [0, 0, im.width, im.height]);
}
function imgIn(c, im, x, y, w, h) { const [a, b, e, f] = trim(im), q = Math.min(w / e, h / f); c.drawImage(im, a, b, e, f, x - e * q / 2, y - f * q / 2, e * q, f * q); }
function poly(c, col, ...p) { c.fillStyle = col; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); }
function oval(c, x, y, a, b, col, r = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, 7); c.fill(); }
function box(c, x, y, w, h, r, col, st, lw) { rr(c, x - w / 2, y - h / 2, w, h, r); if (col) { c.fillStyle = col; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw || 6; c.stroke(); } }
function line(c, col, lw, ...p) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); }
function vgrad(c, ...st) { const g = c.createLinearGradient(0, 0, 0, H); st.forEach((q, i) => g.addColorStop(i / (st.length - 1), q)); c.fillStyle = g; c.fillRect(-100, -100, W + 200, H + 200); }
// Scene helper: current line, seconds into it, and the start time of a word.
function now(t, TL) { const l = TL.find((q) => t < q.e) || TL[TL.length - 1]; return { l, id: l.id, u: t - l.s, wd: (re) => (l.words.find((q) => re.test(q.w)) || l).s, p: clamp((t - l.s) / (l.e - l.s)) }; }
