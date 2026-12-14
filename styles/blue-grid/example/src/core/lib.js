// Blue Grid engine: canvas, palette, math, primitives, timing and the build-up captions.
// DESIGN SPACE is 720 x 1280. The canvas is 1080 x 1920 and main.js scales everything by SC = 1.5.
export const W = 720, H = 1280, FPS = 30, SC = 1.5;
export let ctx = null;
export function setCtx(c) { ctx = c; }

// The style sheet palette. Nothing else appears on screen (alpha variants of these are fine).
export const C = {
  paper: '#F4F5F9', cobalt: '#2B34EE', red: '#E5484D',       // the three stages
  ink: '#0E1020', sub: '#666B80', faint: '#A2A7B8', ghost: '#BCC0CD',
  card: '#FFFFFF', line: '#E6E8F0', soft: '#EEF0F7', tint: '#E9EBFE',
  lime: '#D2FF3A', green: '#1FB866', greenSoft: '#E2F7EA', gold: '#F2B33D', alert: '#E23B3B', dark: '#14162B',
  skin: '#C68A5C', hair: '#1C1512',
};
// A shot picks one stage. Each stage fixes the caption, accent, bracket and header colours.
export const THEME = {
  paper: { bg: C.paper, grid: 'rgba(43,52,238,0.07)', text: C.ink, ghost: C.ghost, accent: C.cobalt, bracket: C.cobalt, mono: C.faint, value: C.cobalt },
  blue: { bg: C.cobalt, grid: 'rgba(255,255,255,0.085)', text: '#FFFFFF', ghost: 'rgba(255,255,255,0.42)', accent: C.lime, bracket: C.lime, mono: 'rgba(255,255,255,0.66)', value: C.lime },
  red: { bg: C.red, grid: 'rgba(255,255,255,0.09)', text: '#FFFFFF', ghost: 'rgba(255,255,255,0.45)', accent: '#3A0D12', bracket: C.gold, mono: 'rgba(255,255,255,0.72)', value: '#FFFFFF' },
};
export const SANS = 'Inter, system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace', SERIF = '"Instrument Serif", Georgia, serif';

// ---------- math ----------
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / ((b - a) || 1e-6));
export const eo = (t) => 1 - Math.pow(1 - t, 3);
export const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const eob = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const TAU = Math.PI * 2;

// ---------- primitives ----------
export function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
export function circle(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
export function txt(s, x, y, { font = `600 20px ${SANS}`, fill = C.ink, align = 'left', base = 'middle', track = 0, alpha = 1 } = {}) {
  ctx.save(); ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = base; ctx.letterSpacing = `${track}px`; ctx.globalAlpha *= alpha;
  ctx.fillText(s, x, y); ctx.restore();
}
export function measure(s, font, track = 0) { ctx.save(); ctx.font = font; ctx.letterSpacing = `${track}px`; const w = ctx.measureText(s).width; ctx.restore(); return w; }
/** soft drop shadow under whatever `fn` draws (cards float on the grid) */
export function shadow(fn, { blur = 26, y = 10, color = 'rgba(20,24,70,0.16)' } = {}) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = blur; ctx.shadowOffsetY = y; fn(); ctx.restore(); }
export function glow(color, blur, fn, a = 1) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = blur; ctx.globalAlpha *= a; fn(); ctx.restore(); }
export function check(x, y, s, color, w = 3) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * 0.5, y + s * 0.02); ctx.lineTo(x - s * 0.15, y + s * 0.38); ctx.lineTo(x + s * 0.52, y - s * 0.34); ctx.stroke(); ctx.restore();
}
export function wrap(text, maxW, font) {
  const out = []; let cur = '';
  for (const w of String(text).split(/\s+/)) { const t = cur ? cur + ' ' + w : w; if (measure(t, font) > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}

// ═════════════════════════ timing ═════════════════════════
// data/lines.json { duration, lines: [{ i, text, start, end }] } · data/words.json [{ w, line, s, e }]
// L(i) line start · Le(i) line end · Wd(word, line) start of the first word in that line matching the prefix (throws if missing).
export const T = { dur: 0, lines: [], words: [] };
const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']+/g, '');
export async function loadTiming() {
  const get = async (f) => { const r = await fetch(f, { cache: 'no-store' }); if (!r.ok) throw new Error(`missing ${f}: make the voice and word timing first`); return r.json(); };
  const lines = await get('data/lines.json'), words = await get('data/words.json');
  T.lines = lines.lines; T.words = words; T.dur = lines.duration; return T;
}
export const L = (i) => { const l = T.lines[i]; if (!l) throw new Error(`no line ${i}`); return l.start; };
export const Le = (i) => { const l = T.lines[i]; if (!l) throw new Error(`no line ${i}`); return l.end; };
export function Wd(word, line, which = 's') {
  const n = norm(word);
  const hit = T.words.find((w) => (line == null || w.line === line) && norm(w.w).startsWith(n));
  if (!hit) throw new Error(`word "${word}" not found${line != null ? ` in line ${line}` : ''}`);
  return hit[which];
}
export const lineWords = (i) => T.words.filter((w) => w.line === i);
/** 0..1 how open the narrator's mouth is at t (drives the avatar) */
export function talking(t) {
  const w = T.words.find((w) => t >= w.s && t <= w.e + 0.03); if (!w) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin((t - w.s) * 19));
}

// ═════════════════════════ captions ═════════════════════════
// The signature: the sentence BUILDS UP top-left, word by word, as it is spoken (2-3 lines of 40 px Inter).
// The next word waits in pale ghost colour; accent words (*) switch to a big italic serif in the stage's accent
// colour (cobalt on paper, lime on blue, deep red on red). Several accents per caption are fine (1-3).
//   "caps": "Agar tumhe ye *real *estate lead system | banana aa gaya na"   "|" = start a fresh caption block.
// Without "caps" the whole line is one block with no accents.
export const CAP = { x: 50, y: 172, size: 40, lineH: 54, maxW: 610 };
let caps = [];
export function buildCaptions(script) {
  caps = [];
  script.lines.forEach((ln, i) => {
    const ws = lineWords(i); if (!ws.length) return;
    const chunks = (ln.caps || ln.text).split('|').map((s) => s.trim()).filter(Boolean);
    let k = 0;
    chunks.forEach((c) => {
      const toks = c.split(/\s+/);
      const words = toks.map((w) => { const at = ws[Math.min(ws.length - 1, k++)]; return { txt: w.replace(/\*/g, ''), hi: w.startsWith('*'), at: at.s - 0.03 }; });
      caps.push({ line: i, s: words[0].at - 0.05, words });
    });
  });
  caps.forEach((c, k) => { const n = caps[k + 1]; c.e = n ? n.s : T.dur; });
  return caps;
}
export const captionList = () => caps;

export function drawCaption(t, th) {
  const c = caps.find((c) => t >= c.s && t < c.e); if (!c) return;
  const size = CAP.size, fS = `500 ${size}px ${SANS}`, fI = `italic 400 ${Math.round(size * 1.22)}px ${SERIF}`;
  const sp = size * 0.27;
  // layout (all words, so nothing reflows while it builds)
  let x = 0, y = 0; const pos = [];
  for (const w of c.words) {
    const ww = measure(w.txt, w.hi ? fI : fS, w.hi ? 0 : -0.6);
    if (x > 0 && x + ww > CAP.maxW) { x = 0; y += CAP.lineH; }
    pos.push({ x, y, w: ww }); x += ww + sp;
  }
  const next = c.words.findIndex((w) => t < w.at);
  ctx.save(); ctx.textBaseline = 'alphabetic';
  c.words.forEach((w, j) => {
    const said = t >= w.at, isNext = j === next;
    if (!said && !isNext) return;
    const k = said ? eo(seg(t, w.at, w.at + 0.12)) : 0;
    const p = pos[j], X = CAP.x + p.x, Y = CAP.y + p.y + (said ? (1 - k) * 6 : 0);
    ctx.save();
    if (w.hi && said) {
      ctx.font = fI; ctx.fillStyle = th.accent; ctx.strokeStyle = th.accent; ctx.lineWidth = 1.3;   // faux-bold serif
      ctx.globalAlpha = k; ctx.fillText(w.txt, X, Y + 2); ctx.strokeText(w.txt, X, Y + 2);
    } else {
      ctx.font = w.hi ? fI : fS; ctx.letterSpacing = w.hi ? '0px' : '-0.6px';
      ctx.fillStyle = said ? th.text : th.ghost; ctx.globalAlpha = said ? lerp(0.5, 1, k) : 1;
      ctx.fillText(w.txt, X, Y + (w.hi ? 2 : 0));
    }
    ctx.restore();
  });
  ctx.restore();
}
