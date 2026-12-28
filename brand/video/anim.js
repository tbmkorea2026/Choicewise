#!/usr/bin/env node
'use strict';
/**
 * Animated Shorts generator: canvas animation (headless Chrome, frame by frame) + AI voice + sound effects.
 *   cd brand/video && node anim.js anim/<name>.js            full render → out/<name>.mp4
 *   node anim.js anim/<name>.js --stills 24                  contact sheet only → out/<name>-sheet.jpg
 * The anim file holds a JSON header (first block comment) and defines draw(ctx, t, TL, IMG).
 * In `lines[].text`, {shown|spoken} shows one thing and says another.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn, execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const FPS = 30;
const SR = 24000;
const pkgs = path.join(os.homedir(), 'AppData/Local/Microsoft/WinGet/Packages');
const gyan = fs.readdirSync(pkgs).find((n) => n.startsWith('Gyan.FFmpeg'));
const sub = fs.readdirSync(path.join(pkgs, gyan)).find((d) => fs.existsSync(path.join(pkgs, gyan, d, 'bin')));
const FF = path.join(pkgs, gyan, sub, 'bin', 'ffmpeg.exe');
const ff = (a) => execFileSync(FF, ['-y', '-loglevel', 'error', ...a], { stdio: 'inherit' });

const tokens = (text) => (text.match(/\{[^}]+\}\S*|\S+/g) || []).map((w) => {
  const m = w.match(/^\{([^|]+)\|([^}]+)\}(.*)$/);
  return m ? { show: m[1] + m[3], say: m[2] + m[3] } : { show: w, say: w };
});

async function voiceLines(cfg, stage) {
  // Cache per line so visual edits don't re-run the voice.
  const dir = path.join(stage, 'voice');
  fs.mkdirSync(dir, { recursive: true });
  let tts;
  const out = [];
  for (const l of cfg.lines) {
    const say = tokens(l.text).map((x) => x.say).join(' ');
    const key = require('crypto').createHash('md5').update(`${cfg.voice}|${cfg.speed}|${say}`).digest('hex');
    const f = path.join(dir, key + '.f32');
    if (!fs.existsSync(f)) {
      if (!tts) tts = await (await import('kokoro-js')).KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'cpu' });
      const a = (await tts.generate(say, { voice: cfg.voice || 'af_heart', speed: cfg.speed || 1.1 })).audio;
      let s = 0; let e = a.length - 1;
      while (s < e && Math.abs(a[s]) < 0.012) s++;
      while (e > s && Math.abs(a[e]) < 0.012) e--;
      const cut = a.slice(Math.max(0, s - 480), Math.min(a.length, e + 1900));
      fs.writeFileSync(f, Buffer.from(cut.buffer, cut.byteOffset, cut.byteLength));
    }
    const b = fs.readFileSync(f);
    out.push(new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)));
  }
  return out;
}

function timeline(cfg, audio) {
  let t = cfg.lead ?? 0.05;
  return cfg.lines.map((l, i) => {
    const dur = audio[i].length / SR;
    const words = tokens(l.text);
    const weight = words.map((w) => w.say.replace(/[^a-z0-9 ]/gi, '').length + 2 + (/[,.:?!]$/.test(w.say) ? 3 : 0));
    const sum = weight.reduce((a, b) => a + b, 0);
    let x = t;
    const ws = words.map((w, k) => { const s = x; x += (weight[k] / sum) * dur; return { w: w.show, s, e: x }; });
    const r = { id: l.id, s: t, e: t + dur + (l.gap ?? 0.12), v: t + dur, words: ws, sfx: l.sfx || [] };
    t = r.e;
    return r;
  });
}

function mix(TL, audio, total, file, wind) {
  const n = Math.ceil(total * SR);
  const m = new Float32Array(n);
  TL.forEach((l, i) => { const o = Math.round(l.s * SR); for (let k = 0; k < audio[i].length && o + k < n; k++) m[o + k] += audio[i][k] * 0.95; });
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; };
  const add = (at, len, fn) => { const o = Math.round(at * SR); const c = Math.round(len * SR); for (let k = 0; k < c; k++) if (o + k >= 0 && o + k < n) m[o + k] += fn(k / SR, k / c); };
  const FX = {
    whoosh: (at) => { let lp = 0; add(at, 0.42, (s, p) => { lp += (rnd() - lp) * (0.05 + 0.4 * Math.sin(Math.PI * p)); return lp * Math.sin(Math.PI * p) ** 2 * 0.34; }); },
    pop: (at) => add(at, 0.09, (s, p) => Math.sin(2 * Math.PI * (420 + 900 * p) * s) * (1 - p) ** 2 * 0.2),
    snap: (at) => add(at, 0.07, (s, p) => (rnd() * 0.5 + Math.sin(2 * Math.PI * 1800 * s)) * (1 - p) ** 6 * 0.35),
    thud: (at) => add(at, 0.28, (s, p) => Math.sin(2 * Math.PI * (95 - 45 * p) * s) * (1 - p) ** 2 * 0.6),
    ding: (at) => add(at, 0.6, (s, p) => (Math.sin(2 * Math.PI * 1318 * s) + 0.5 * Math.sin(2 * Math.PI * 1976 * s)) * (1 - p) ** 3 * 0.11),
    key: (at) => add(at, 0.06, (s, p) => (rnd() * 0.6 + Math.sin(2 * Math.PI * 260 * s)) * (1 - p) ** 5 * 0.4),
    coin: (at) => add(at, 0.32, (s, p) => Math.sign(Math.sin(2 * Math.PI * (s < 0.07 ? 988 : 1319) * s)) * (1 - p) ** 2 * 0.09),
    lose: (at) => add(at, 0.5, (s, p) => Math.sign(Math.sin(2 * Math.PI * (420 - 300 * p) * s)) * (1 - p) * 0.09),
    beep: (at) => add(at, 0.12, (s, p) => Math.sin(2 * Math.PI * 1050 * s) * (p < 0.85 ? 0.13 : 0)),
    bubble: (at) => add(at, 0.16, (s, p) => Math.sin(2 * Math.PI * (260 + 700 * p * p) * s) * Math.sin(Math.PI * p) * 0.22),
    splash: (at) => { let lp = 0; add(at, 0.6, (s, p) => { lp += (rnd() - lp) * 0.35; return lp * (1 - p) ** 2 * Math.min(1, p * 20) * 0.5; }); },
    crack: (at) => add(at, 0.3, (s, p) => rnd() * (Math.sin(s * 170) > 0.2 ? 1 : 0.1) * (1 - p) ** 3 * 0.55),
    static: (at) => add(at, 0.35, (s, p) => rnd() * (0.6 + 0.4 * Math.sin(s * 90)) * Math.sin(Math.PI * p) * 0.16),
  };
  TL.forEach((l) => l.sfx.forEach(([name, at]) => FX[name](at < 0 ? l.v + at : l.s + at)));
  if (wind) { let lp = 0; for (let k = 0; k < n; k++) { lp += (rnd() - lp) * 0.03; m[k] += lp * wind * (0.7 + 0.3 * Math.sin(k / SR * 1.3)); } }
  const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let k = 0; k < n; k++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, m[k])) * 32767), 44 + k * 2);
  fs.writeFileSync(file, b);
}

async function browser(stage) {
  const prof = path.join(stage, 'prof');
  fs.rmSync(prof, { recursive: true, force: true });
  const p = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', 'about:blank'], { stdio: 'ignore' });
  const pf = path.join(prof, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !fs.existsSync(pf); i++) await new Promise((r) => setTimeout(r, 100));
  await new Promise((r) => setTimeout(r, 200));
  const port = fs.readFileSync(pf, 'utf8').split('\n')[0].trim();
  return {
    async page(url) {
      const info = await (await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json();
      const ws = new WebSocket(info.webSocketDebuggerUrl);
      await new Promise((r) => { ws.onopen = r; });
      let id = 0; const wait = new Map();
      ws.onmessage = (m) => { const d = JSON.parse(m.data); if (wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
      return async (expression) => {
        const r = await new Promise((res) => { wait.set(++id, res); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });
        if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails));
        return r.result.result.value;
      };
    },
    close: () => p.kill(),
  };
}

(async () => {
  const file = path.resolve(process.argv[2]);
  const name = path.basename(file, '.js');
  const src = fs.readFileSync(file, 'utf8');
  const cfg = JSON.parse(src.match(/\/\*([\s\S]*?)\*\//)[1]);
  const stage = path.join(os.tmpdir(), 'wcanim-' + name);
  const outDir = path.join(__dirname, 'out');
  fs.mkdirSync(stage, { recursive: true }); fs.mkdirSync(outDir, { recursive: true });
  const audio = await voiceLines(cfg, stage);
  const TL = timeline(cfg, audio);
  const total = TL[TL.length - 1].e + (cfg.tail ?? 0.6);
  const img = {};
  for (const [k, p] of Object.entries(cfg.images || {})) img[k] = `data:image/webp;base64,${fs.readFileSync(path.join(ROOT, 'src', p)).toString('base64')}`;
  const html = path.join(stage, 'page.html');
  fs.writeFileSync(html, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800;900${cfg.font ? '&family=' + cfg.font.replace(/ /g, '+') : ''}&display=block"><canvas id="c" width="1080" height="1920"></canvas><script>${fs.readFileSync(path.join(__dirname, 'anim', 'lib.js'), 'utf8')}\n${src}
const TL=${JSON.stringify(TL)},TOTAL=${total},IMG={};const ctx=document.getElementById('c').getContext('2d');
window.ready=(async()=>{await Promise.all(['600','800','900'].map(w=>document.fonts.load(w+' 40px Inter')).concat(${JSON.stringify(cfg.font ? cfg.font.split(':')[0] : 'Inter')}.split('|').map(f=>document.fonts.load('900 40px "'+f+'"'))));for(const [k,u] of Object.entries(${JSON.stringify(img)})){const i=new Image();await new Promise((r,j)=>{i.onload=r;i.onerror=j;i.src=u});IMG[k]=i}return [...document.fonts].some(f=>f.status==='loaded'&&f.family.replace(/"/g,'')===${JSON.stringify(cfg.font ? cfg.font.split(':')[0] : 'Inter')})})();
window.frame=t=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';draw(ctx,t,TL,IMG);captions(ctx,t,TL);return document.getElementById('c').toDataURL('image/jpeg',0.93).slice(23)};</script>`);
  const br = await browser(stage);
  try {
    const frames = path.join(stage, 'frames');
    fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames);
    const si = process.argv.indexOf('--stills');
    const count = si > 0 ? Number(process.argv[si + 1]) || 24 : Math.ceil(total * FPS);
    const at = (i) => (si > 0 ? ((i + 0.5) / count) * total : i / FPS);
    let next = 0;
    await Promise.all(Array.from({ length: 4 }, async () => {
      const ev = await br.page('file:///' + html.replace(/\\/g, '/'));
      for (let k = 0; k < 50 && !(await ev('typeof window.frame==="function"')); k++) await new Promise((r) => setTimeout(r, 100));
      if (!(await Promise.race([ev('window.ready'), new Promise((r, j) => setTimeout(() => j(new Error('page not ready')), 20000))]))) console.log('! font not loaded');
      while (next < count) { const i = next++; fs.writeFileSync(path.join(frames, String(i).padStart(5, '0') + '.jpg'), Buffer.from(await ev(`frame(${at(i)})`), 'base64')); }
    }));
    console.log(TL.map((l) => `${l.id}@${l.s.toFixed(1)}`).join(' '), `total ${total.toFixed(1)}s`);
    if (si > 0) {
      ff(['-i', path.join(frames, '%05d.jpg'), '-vf', `scale=270:-1,tile=8x${Math.ceil(count / 8)}`, '-frames:v', '1', path.join(outDir, name + '-sheet.jpg')]);
      return;
    }
    const wav = path.join(stage, 'mix.wav');
    mix(TL, audio, total, wav, cfg.wind ?? 0);
    ff(['-framerate', String(FPS), '-i', path.join(frames, '%05d.jpg'), '-i', wav, '-af', 'loudnorm=I=-15:TP=-1.5,aresample=44100', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-shortest', '-movflags', '+faststart', path.join(outDir, name + '.mp4')]);
    console.log('✔ out/' + name + '.mp4');
  } finally { br.close(); }
})().then(() => process.exit(0), (e) => { console.error('✖', e.stack); process.exit(1); });
