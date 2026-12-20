// Glow Steps engine: canvas, palette, math and drawing primitives.
// DESIGN SPACE is 720 x 1280 (the proportions every phone UI is drawn in). The canvas is 1080 x 1920 and main.js
// scales everything by SC = 1.5, so a number you write here is "phone pixels". Every kit function draws with the shared `ctx`.
export const W = 720, H = 1280, FPS = 30, SC = 1.5;
export let ctx = null;
export function setCtx(c) { ctx = c; }

// The style sheet palette. Nothing else appears on screen (alpha variants of these are fine).
export const C = {
  bg: '#040A06', bgDeep: '#020503',
  glow: '#1B8A4B',            // the emerald light behind everything
  green: '#22C55E',           // THE accent: keywords, step pills, toggles ON, success
  greenHi: '#4ADE80', greenDeep: '#0B5D49', // highlight / outgoing chat bubble
  gold: '#F2B93B',            // "rules" pills and warnings, used sparingly
  clay: '#D9694A',            // the one warm colour: source icons, prompt box border, "blocked"
  text: '#EEF2EF', sub: '#8A978F', faint: '#5B6862',
  panel: '#0F1914', panel2: '#131F19', line: '#1F2F27', field: '#0A120E',
  light: '#E9EFEA',           // the single light card (checkbox row, primary button)
  dotR: '#FF5F57', dotY: '#FEBC2E', dotG: '#28C840',
  ink: '#07110B',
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
export function fillAll(color) { ctx.fillStyle = color; ctx.fillRect(-100, -100, W + 200, H + 200); }
/** text with canvas letter-spacing (mono pills use +3..+5) */
export function txt(s, x, y, { font = `600 20px ${SANS}`, fill = C.text, align = 'left', base = 'middle', track = 0, alpha = 1 } = {}) {
  ctx.save(); ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = base; ctx.letterSpacing = `${track}px`; ctx.globalAlpha *= alpha;
  ctx.fillText(s, x, y); ctx.restore();
}
export function measure(s, font, track = 0) { ctx.save(); ctx.font = font; ctx.letterSpacing = `${track}px`; const w = ctx.measureText(s).width; ctx.restore(); return w; }
/** soft coloured light: shadowBlur glow around whatever `fn` draws */
export function glow(color, blur, fn, a = 1) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = blur; ctx.globalAlpha *= a; fn(); ctx.restore(); }
/** a thin path-drawn check mark centred at x,y, size s */
export function check(x, y, s, color, w = 4) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * 0.5, y + s * 0.02); ctx.lineTo(x - s * 0.15, y + s * 0.38); ctx.lineTo(x + s * 0.52, y - s * 0.34); ctx.stroke(); ctx.restore();
}

// ═════════════════════════ timing (was timing.js) ═════════════════════════
// Timing: everything on screen is placed on the narration's clock.
//   data/lines.json  { duration, lines: [{ i, text, start, end }] }   (voice.py, or estimate.py for captions-only)
//   data/words.json  [{ w, line, s, e }]                                (words.py, or estimate.py)
// L(i) = line i start · Le(i) = line i end · Wd(word, line) = start of the first word in that line matching
// the prefix (case/punctuation ignored; throws if it isn't there, so a rewritten script can't silently drift).
export const T = { dur: 0, lines: [], words: [] };
const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']+/g, '');

export async function loadTiming() {
  const get = async (f) => { const r = await fetch(f, { cache: 'no-store' }); if (!r.ok) throw new Error(`missing ${f}: run voice.py + words.py (or estimate.py)`); return r.json(); };
  const lines = await get('data/lines.json'), words = await get('data/words.json');
  T.lines = lines.lines; T.words = words; T.dur = lines.duration;
  return T;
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

// ═════════════════════════ captions (was captions.js) ═════════════════════════
// Captions: ONE line of 2-6 words at the top (y 175), Inter ExtraBold, white, ONE green keyword.
// The signature move: the words of the chunk are on screen from its first word, but the ones not yet spoken are
// BLURRED and dim; each sharpens (blur 0, full white or green) exactly as it is said. "caps" in script.json:
//   "caps": "khud ka *WhatsApp number | apna *agent"     "|" = next chunk, "*" = the green word.
// Without "caps" a line is auto-chunked into 4-word chunks with the longest word green (fine for drafts).

export const CAP = { y: 175, size: 44, maxW: 628 };
let caps = [];

function autoChunks(text) {
  const ws = text.split(/\s+/).filter(Boolean), out = [];
  for (let i = 0; i < ws.length;) { const n = ws.length - i <= 5 ? ws.length - i : 4; out.push(ws.slice(i, i + n)); i += n; }
  return out.map((c) => { const k = c.reduce((b, w, j) => (w.replace(/[^A-Za-z]/g, '').length > c[b].replace(/[^A-Za-z]/g, '').length ? j : b), 0); return c.map((w, j) => (j === k ? '*' + w : w)).join(' '); });
}
const nm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']+/g, '');

export function buildCaptions(script) {
  caps = [];
  script.lines.forEach((ln, i) => {
    const chunks = (ln.caps ? ln.caps.split('|') : autoChunks(ln.text)).map((s) => s.trim()).filter(Boolean);
    const ws = lineWords(i); if (!ws.length) return;
    const counts = chunks.map((c) => c.split(/\s+/).length), N = counts.reduce((a, b) => a + b, 0);
    let acc = 0, from = 0;
    chunks.forEach((c, j) => {
      const toks = c.split(/\s+/), first = nm(toks[0].replace('*', ''));
      // the chunk starts at its first spoken word (matched by spelling after the previous chunk, else by position)
      let idx = j === 0 ? 0 : ws.findIndex((w, k) => k > from && first && (nm(w.w) === first || (first.length > 2 && nm(w.w).startsWith(first))));
      if (idx < 0) idx = Math.max(from + (j ? 1 : 0), Math.min(ws.length - 1, Math.round(acc * ws.length / N)));
      acc += counts[j]; from = idx;
      caps.push({ line: i, s: ws[idx].s - 0.06, words: toks.map((w, k) => ({ txt: w.replace('*', ''), hi: w.startsWith('*'), at: ws[Math.min(ws.length - 1, idx + k)].s - 0.02 })) });
    });
  });
  caps.forEach((c, k) => {
    const next = caps[k + 1], lineEnd = T.lines[c.line].end;
    c.e = next ? (next.s - lineEnd > 0.7 && next.line !== c.line ? lineEnd + 0.4 : next.s + 0.05) : T.dur;
  });
  return caps;
}
export const captionList = () => caps;

export function drawCaption(t) {
  const c = caps.find((c) => t >= c.s && t < c.e); if (!c) return;
  const lt = t - c.s, size = CAP.size, font = `800 ${size}px ${SANS}`;
  ctx.save(); ctx.font = font; ctx.letterSpacing = '-0.8px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const sp = size * 0.28; c.words.forEach((w) => (w.w = ctx.measureText(w.txt).width));
  const total = c.words.reduce((a, w) => a + w.w, 0) + sp * (c.words.length - 1), fit = Math.min(1, CAP.maxW / total);
  const aIn = eo(seg(lt, 0, 0.14)), aOut = 1 - seg(t, c.e - 0.12, c.e);
  ctx.translate(W / 2, CAP.y + (1 - aIn) * 10); ctx.scale(fit, fit); ctx.globalAlpha = aIn * (c === caps[caps.length - 1] ? 1 : aOut);
  let x = -total / 2;
  for (const w of c.words) {
    const k = eo(seg(t, w.at, w.at + 0.14));                 // 0 = not yet said (blurred, dim) → 1 = said (sharp)
    ctx.save();
    ctx.filter = k < 1 ? `blur(${(1 - k) * 9}px)` : 'none';
    ctx.globalAlpha *= lerp(0.34, 1, k);
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3;
    ctx.fillStyle = w.hi ? C.green : C.text; ctx.fillText(w.txt, x, 0);
    ctx.restore(); x += w.w + sp;
  }
  ctx.restore();
}
