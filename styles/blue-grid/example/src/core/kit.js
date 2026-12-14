// Blue Grid kit: the stage, the frame chrome (header, handle, narrator avatar) and the components.
// Everything is drawn flat in code: white rounded cards with soft shadows, mono micro-labels, generic icons.
// Never draw real brand logos: icons are generic glyphs on coloured tiles.
import { ctx, C, THEME, W, H, SANS, MONO, SERIF, TAU, clamp, lerp, seg, eo, eob, rr, circle, txt, measure, shadow, glow, check, wrap, rnd } from './lib.js';

// ═════════ stage ═════════
/** fill the stage colour and its grid (cell 40) */
export function bg(theme = 'paper') {
  const th = THEME[theme]; ctx.fillStyle = th.bg; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.fillStyle = th.grid;
  for (let x = 20; x < W; x += 40) ctx.fillRect(x, 0, 1, H);
  for (let y = 12; y < H; y += 40) ctx.fillRect(0, y, W, 1);
}
/** header: "// 03 — the scene" left, "LABEL value" right (value bold in the stage's value colour) */
export function header(theme, num, sec, label = '', value = '') {
  const th = THEME[theme], f = `500 15px ${MONO}`;
  txt(`// ${String(num).padStart(2, '0')} — ${sec}`, 50, 96, { font: f, fill: th.mono, track: 0.6 });
  if (label || value) {
    const vf = `700 15px ${MONO}`, vw = value ? measure(value, vf, 0.6) : 0;
    txt(value, 670, 96, { font: vf, fill: th.value, align: 'right', track: 0.6 });
    txt(label, 670 - vw - (value ? 9 : 0), 96, { font: f, fill: th.mono, align: 'right', track: 1.2 });
  }
}
export function handle(theme, s) { txt(s || '', 50, 1210, { font: `500 15px ${MONO}`, fill: THEME[theme].mono, track: 0.4 }); }

/** the narrator: an original flat cartoon face in a ring, bottom right. mouth = 0..1 (talking), blink 0..1 */
export function avatar(theme, x = 636, y = 1122, r = 52, mouth = 0, blink = 0) {
  ctx.save();
  shadow(() => circle(x, y, r + 5, '#FFFFFF'), { blur: 22, y: 8 });
  if (theme !== 'paper') { ctx.beginPath(); ctx.arc(x, y, r + 5, 0, TAU); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  ctx.fillStyle = theme === 'blue' ? '#3D46F2' : '#E9ECFB'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  // shoulders (black tee)
  ctx.fillStyle = '#16171D'; ctx.beginPath(); ctx.ellipse(x, y + r * 1.02, r * 0.9, r * 0.52, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = C.skin; rr(x - r * 0.13, y + r * 0.22, r * 0.26, r * 0.3, 4); ctx.fill();
  // head
  ctx.fillStyle = C.skin; ctx.beginPath(); ctx.ellipse(x, y - r * 0.05, r * 0.4, r * 0.48, 0, 0, TAU); ctx.fill();
  circle(x - r * 0.4, y - r * 0.02, r * 0.08, C.skin); circle(x + r * 0.4, y - r * 0.02, r * 0.08, C.skin);
  // hair: a full curly top that covers the crown down to the temples
  ctx.fillStyle = C.hair; ctx.beginPath(); ctx.ellipse(x, y - r * 0.3, r * 0.47, r * 0.33, 0, Math.PI * 0.98, Math.PI * 2.02); ctx.fill();
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.02 + i * 0.096); circle(x + Math.cos(a) * r * 0.44, y - r * 0.3 + Math.sin(a) * r * 0.33, r * 0.11, C.hair); }
  [-0.28, -0.12, 0.05, 0.22].forEach((dx, i) => circle(x + dx * r, y - r * 0.29 + (i % 2) * r * 0.02, r * 0.1, C.hair));
  // brows, eyes (blink), mouth (talk)
  ctx.strokeStyle = C.hair; ctx.lineWidth = r * 0.05; ctx.lineCap = 'round';
  [-1, 1].forEach((s) => { ctx.beginPath(); ctx.moveTo(x + s * r * 0.08, y - r * 0.2); ctx.lineTo(x + s * r * 0.24, y - r * 0.22); ctx.stroke(); });
  [-1, 1].forEach((s) => { ctx.fillStyle = '#1A1A1A'; ctx.beginPath(); ctx.ellipse(x + s * r * 0.16, y - r * 0.08, r * 0.045, r * 0.06 * (1 - blink * 0.9), 0, 0, TAU); ctx.fill(); });
  ctx.fillStyle = '#6E2D22'; ctx.beginPath(); ctx.ellipse(x, y + r * 0.21, r * 0.11, r * (0.02 + 0.055 * mouth), 0, 0, TAU); ctx.fill();
  if (mouth < 0.2) { ctx.strokeStyle = '#6E2D22'; ctx.lineWidth = r * 0.035; ctx.beginPath(); ctx.arc(x, y + r * 0.1, r * 0.13, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke(); }
  ctx.restore();
}

// ═════════ layout helpers ═════════
/** draw fn() appearing: rise 26 px, scale .94 → 1, fade; k = 0..1 (use eo/eob of a seg) */
export function enter(k, cx, cy, fn, { rise = 26, s0 = 0.94 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 1.6);
  ctx.translate(cx, cy + (1 - clamp(k)) * rise); const s = lerp(s0, 1, k); ctx.scale(s, s); ctx.translate(-cx, -cy); fn(); ctx.restore();
}
/** focus corner brackets around a rect (they snap in from 12 px outside) */
export function brackets(x, y, w, h, color, k = 1, len = 34) {
  if (k <= 0) return; const o = (1 - eo(k)) * 14; ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineCap = 'square';
  [[x - o, y - o, 1, 1], [x + w + o, y - o, -1, 1], [x - o, y + h + o, 1, -1], [x + w + o, y + h + o, -1, -1]].forEach(([a, b, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(a, b + sy * len); ctx.lineTo(a, b); ctx.lineTo(a + sx * len, b); ctx.stroke(); });
  ctx.restore();
}
/** a white card with a soft shadow; fn(x, y, w, h) draws inside (clipped) */
export function card(x, y, w, h, fn, { r = 18, fill = C.card, border = null, bw = 2.5, sh = true } = {}) {
  if (sh) shadow(() => { rr(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }); else { rr(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }
  if (border) { rr(x, y, w, h, r); ctx.strokeStyle = border; ctx.lineWidth = bw; ctx.stroke(); }
  if (fn) { ctx.save(); rr(x, y, w, h, r); ctx.clip(); fn(x, y, w, h); ctx.restore(); }
}
export const label = (s, x, y, color = C.faint, size = 12, align = 'left') => txt(s, x, y, { font: `600 ${size}px ${MONO}`, fill: color, track: 1.6, align });

// ═════════ icons (generic glyphs) ═════════
/** icon tile: kinds chat · phone · ads · camera · search · spark · bolt · doc · user · globe · chart · form · moon · clock · lock */
export function iconTile(x, y, s, kind, { bgc = C.cobalt, fg = '#FFFFFF', r = s * 0.26 } = {}) {
  rr(x, y, s, s, r); ctx.fillStyle = bgc; ctx.fill(); glyph(kind, x + s / 2, y + s / 2, s * 0.5, fg);
}
export function glyph(kind, cx, cy, s, color, lw = Math.max(2, s * 0.1)) {
  ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const h = s / 2;
  const P = (pts, close) => { ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a * h, b * h) : ctx.moveTo(a * h, b * h))); if (close) ctx.closePath(); ctx.stroke(); };
  switch (kind) {
    case 'chat': rr(-h * 0.9, -h * 0.75, h * 1.8, h * 1.3, h * 0.3); ctx.stroke(); P([[-0.4, 0.55], [-0.55, 0.95], [-0.05, 0.55]]); break;
    case 'phone': ctx.beginPath(); ctx.moveTo(-h * 0.7, -h * 0.8); ctx.quadraticCurveTo(-h * 0.9, h * 0.2, h * 0.75, h * 0.75); ctx.lineTo(h * 0.85, h * 0.35); ctx.lineTo(h * 0.35, h * 0.1); ctx.lineTo(h * 0.15, h * 0.3); ctx.quadraticCurveTo(-h * 0.25, h * 0.05, -h * 0.3, -h * 0.2); ctx.lineTo(-h * 0.1, -h * 0.4); ctx.lineTo(-h * 0.3, -h * 0.85); ctx.closePath(); ctx.stroke(); break;
    case 'ads': P([[-0.85, -0.3], [-0.85, 0.3], [-0.35, 0.3], [0.65, 0.85], [0.65, -0.85], [-0.35, -0.3]], true); P([[-0.55, 0.3], [-0.35, 0.9]]); break;
    case 'camera': rr(-h * 0.85, -h * 0.85, h * 1.7, h * 1.7, h * 0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, h * 0.4, 0, TAU); ctx.stroke(); circle(h * 0.48, -h * 0.48, h * 0.1, color); break;
    case 'search': ctx.beginPath(); ctx.arc(-h * 0.15, -h * 0.15, h * 0.55, 0, TAU); ctx.stroke(); P([[0.25, 0.25], [0.85, 0.85]]); break;
    case 'spark': ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? h * 0.28 : h * 0.95; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); break;
    case 'bolt': ctx.beginPath(); [[0.15, -0.95], [-0.6, 0.15], [-0.05, 0.15], [-0.2, 0.95], [0.6, -0.2], [0.05, -0.2]].forEach(([a, b], i) => (i ? ctx.lineTo(a * h, b * h) : ctx.moveTo(a * h, b * h))); ctx.closePath(); ctx.fill(); break;
    case 'doc': rr(-h * 0.65, -h * 0.9, h * 1.3, h * 1.8, h * 0.18); ctx.stroke(); P([[-0.35, -0.35], [0.35, -0.35]]); P([[-0.35, 0.05], [0.35, 0.05]]); P([[-0.35, 0.45], [0.1, 0.45]]); break;
    case 'form': rr(-h * 0.75, -h * 0.9, h * 1.5, h * 1.8, h * 0.18); ctx.stroke(); [-0.45, 0, 0.45].forEach((b) => { rr(-h * 0.45, b * h - h * 0.12, h * 0.9, h * 0.24, 3); ctx.stroke(); }); break;
    case 'user': ctx.beginPath(); ctx.arc(0, -h * 0.35, h * 0.38, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, h * 0.95, h * 0.75, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); break;
    case 'globe': ctx.beginPath(); ctx.arc(0, 0, h * 0.85, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, h * 0.38, h * 0.85, 0, 0, TAU); ctx.stroke(); P([[-0.85, 0], [0.85, 0]]); break;
    case 'chart': P([[-0.85, 0.85], [-0.85, -0.85]]); P([[-0.85, 0.85], [0.85, 0.85]]); P([[-0.55, 0.45], [-0.15, 0], [0.2, 0.25], [0.75, -0.55]]); break;
    case 'moon': ctx.beginPath(); ctx.arc(0, 0, h * 0.8, 0.6, Math.PI * 2 - 0.6); ctx.arc(h * 0.45, -h * 0.25, h * 0.6, Math.PI * 2 - 1.15, 1.15, true); ctx.closePath(); ctx.fill(); break;
    case 'clock': ctx.beginPath(); ctx.arc(0, 0, h * 0.85, 0, TAU); ctx.stroke(); P([[0, -0.5], [0, 0], [0.4, 0.25]]); break;
    case 'lock': rr(-h * 0.7, -h * 0.1, h * 1.4, h * 1.05, h * 0.2); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -h * 0.15, h * 0.45, Math.PI, 0); ctx.stroke(); break;
  }
  ctx.restore();
}

// ═════════ components ═════════
/** status pill: LIVE (green) · OFF (grey) · any text; returns width */
export function statusPill(text, x, y, { on = true, size = 12, bgc = null, fg = null } = {}) {
  const f = `700 ${size}px ${MONO}`, w = measure(text, f, 1.2) + 22, h = size + 12;
  rr(x, y - h / 2, w, h, h / 2); ctx.fillStyle = bgc || (on ? C.green : '#D9DCE6'); ctx.fill();
  txt(text, x + w / 2, y + 0.5, { font: f, fill: fg || (on ? '#FFFFFF' : '#7A7F92'), align: 'center', track: 1.2 }); return w;
}
/** agent / feature card: icon tile, mono kicker, bold title, grey sub, status pill */
export function agentCard(x, y, w, { icon = 'chat', iconBg = C.cobalt, kicker = '', title = '', sub = '', status = 'LIVE', on = true, h = 92, hot = 0 } = {}) {
  card(x, y, w, h, null, { border: hot > 0 ? `rgba(43,52,238,${hot})` : null });
  iconTile(x + 16, y + h / 2 - 26, 52, icon, { bgc: iconBg });
  label(kicker, x + 84, y + 24, C.faint, 11);
  const tf = `800 21px ${SANS}`; txt(title, x + 84, y + 48, { font: tf, fill: C.ink, track: -0.4 });
  if (sub) txt(sub, x + 84, y + 72, { font: `500 14px ${SANS}`, fill: C.sub });
  if (status) { const pw = measure(status, `700 12px ${MONO}`, 1.2) + 22; statusPill(status, x + w - pw - 16, y + 26, { on }); }
}
/** small dark badge "03 / 04  Agent" with lime numbers */
export function stepBadge(x, y, nums, word, k = 1) {
  if (k <= 0) return; const fn = `800 20px ${MONO}`, fw = `800 20px ${SANS}`, w = measure(nums, fn) + measure(word, fw) + 44;
  ctx.save(); ctx.globalAlpha *= clamp(k * 2); rr(x, y, w, 40, 20); ctx.fillStyle = C.dark; ctx.fill();
  txt(nums, x + 16, y + 21, { font: fn, fill: C.lime }); txt(word, x + 28 + measure(nums, fn), y + 21, { font: fw, fill: '#FFFFFF' }); ctx.restore();
}
/** soft pill "● Ads · live" */
export function livePill(text, x, y, { dot = C.green, k = 1 } = {}) {
  if (k <= 0) return; const f = `700 16px ${SANS}`, w = measure(text, f) + 46;
  ctx.save(); ctx.globalAlpha *= clamp(k * 2); card(x, y - 20, w, 40, null, { r: 20 }); circle(x + 20, y, 6, dot); txt(text, x + 34, y + 1, { font: f, fill: C.ink }); ctx.restore(); return w;
}
/** browser window: traffic dots, address chip; fn(x, y, w, h) draws the page below the bar */
export function browser(x, y, w, h, address, fn, { dark = false } = {}) {
  card(x, y, w, h, (X, Y, Wd, Hd) => {
    ctx.fillStyle = dark ? '#ECEDF3' : '#F6F7FB'; ctx.fillRect(X, Y, Wd, 40);
    ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => circle(X + 20 + i * 17, Y + 20, 5.5, c));
    const aw = Math.min(Wd - 110, measure(address, `500 13px ${MONO}`) + 28); rr(X + 80, Y + 9, aw, 22, 7); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    txt(address, X + 94, Y + 21, { font: `500 13px ${MONO}`, fill: C.sub });
    ctx.save(); ctx.translate(X, Y + 40); fn && fn(0, 0, Wd, Hd - 40); ctx.restore();
  }, { r: 16 });
}
/** a light phone with a dark frame; fn(w, h) draws the screen (origin = screen top-left) */
export function phone(x, y, w, h, fn) {
  shadow(() => { rr(x, y, w, h, 46); ctx.fillStyle = '#17181F'; ctx.fill(); }, { blur: 34, y: 16, color: 'rgba(20,24,70,0.28)' });
  rr(x + 10, y + 10, w - 20, h - 20, 37); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.save(); rr(x + 10, y + 10, w - 20, h - 20, 37); ctx.clip(); ctx.translate(x + 10, y + 10); fn && fn(w - 20, h - 20); ctx.restore();
  rr(x + w / 2 - 50, y + 20, 100, 28, 14); ctx.fillStyle = '#0B0B10'; ctx.fill();
}
/** chat bubble: mine = cobalt right-aligned, else soft grey left; returns height */
export function bubble(x, y, text, { mine = false, maxW = 230, k = 1, size = 16, name = '', bgc = null, fg = null } = {}) {
  const f = `500 ${size}px ${SANS}`, ls = wrap(text, maxW - 28, f), lh = size * 1.32;
  const w = Math.min(maxW, Math.max(...ls.map((l) => measure(l, f))) + 28), nh = name ? 16 : 0, h = ls.length * lh + 20 + nh;
  if (k <= 0) return h;
  const bx = mine ? x - w : x;
  ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(0, (1 - eo(clamp(k))) * 10);
  rr(bx, y, w, h, 14); ctx.fillStyle = bgc || (mine ? C.cobalt : C.soft); ctx.fill();
  if (name) label(name, bx + 14, y + 16, fg ? fg : mine ? 'rgba(255,255,255,0.75)' : C.cobalt, 10);
  ls.forEach((l, i) => txt(l, bx + 14, y + 10 + nh + lh * (i + 0.5), { font: f, fill: fg || (mine ? '#FFFFFF' : C.ink) }));
  ctx.restore(); return h;
}
/** search bar with typed query (p = 0..1 of characters), magnifier glyph */
export function searchBar(x, y, w, query, p = 1, { t = 0 } = {}) {
  card(x, y, w, 58, null, { r: 29 }); glyph('search', x + 30, y + 29, 22, C.sub, 2.6);
  const s = query.slice(0, Math.round(query.length * clamp(p))); txt(s, x + 56, y + 30, { font: `500 19px ${SANS}`, fill: C.ink });
  if (p < 1 && Math.floor(t * 2.5) % 2 === 0) { ctx.fillStyle = C.cobalt; ctx.fillRect(x + 58 + measure(s, `500 19px ${SANS}`), y + 17, 2, 25); }
}
/** a search-results ad block (generic, no logos): "Sponsored", site, headline, description, optional chat button */
export function searchAd(x, y, w, { site = 'example.in', head = '', desc = '', chat = 0, h = 170 } = {}) {
  card(x, y, w, h, (X, Y) => {
    txt('Sponsored', X + 20, Y + 24, { font: `700 13px ${SANS}`, fill: C.ink });
    circle(X + 30, Y + 54, 11, C.tint); glyph('globe', X + 30, Y + 54, 13, C.cobalt, 1.6);
    txt(site, X + 50, Y + 55, { font: `500 14px ${SANS}`, fill: C.sub });
    txt(head, X + 20, Y + 88, { font: `600 20px ${SANS}`, fill: '#1A0DAB' });
    txt(desc, X + 20, Y + 116, { font: `500 14px ${SANS}`, fill: C.sub });
  }, { r: 16 });
  if (chat > 0) { ctx.save(); ctx.globalAlpha *= clamp(chat * 2); const bw = 176; rr(x + 20, y + h - 46, bw, 34, 17); ctx.fillStyle = C.cobalt; ctx.fill(); glyph('spark', x + 40, y + h - 29, 14, C.lime); txt('Chat with us', x + 56, y + h - 28, { font: `700 15px ${SANS}`, fill: '#FFFFFF' }); ctx.restore(); }
}
/** big number card: mono label, huge value, optional sub; value is a string (count-ups are built by the caller) */
export function numberCard(x, y, w, h, lab, value, { color = C.ink, sub = '', border = null, size = 64 } = {}) {
  card(x, y, w, h, (X, Y) => {
    label(lab, X + 20, Y + 26, C.faint, 12);
    txt(value, X + 18, Y + h * 0.58, { font: `800 ${size}px ${SANS}`, fill: color, track: -2 });
    if (sub) label(sub, X + 20, Y + h - 20, C.faint, 11);
  }, { border, bw: 3 });
}
/** dashboard stat tile */
export function statTile(x, y, w, h, lab, value, color = C.ink) {
  rr(x, y, w, h, 12); ctx.fillStyle = C.soft; ctx.fill(); label(lab, x + 14, y + 22, C.sub, 11);
  txt(value, x + 14, y + h - 30, { font: `800 40px ${SANS}`, fill: color, track: -1 });
}
/** hanging sign on a string with a pin, swinging slightly; lines drawn by fn(x, y, w, h) */
export function hangSign(cx, top, w, h, t, fn) {
  const a = Math.sin(t * 2.1) * 0.035;
  ctx.save(); ctx.translate(cx, top); ctx.rotate(a);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-w * 0.32, 74); ctx.lineTo(0, 0); ctx.lineTo(w * 0.32, 74); ctx.stroke();
  circle(0, 0, 7, C.lime); circle(0, 0, 3, C.dark);
  card(-w / 2, 70, w, h, fn ? (X, Y, Wd, Hd) => fn(X, Y, Wd, Hd) : null, { r: 18, border: C.dark, bw: 4 });
  circle(0, 96, 8, C.cobalt);
  ctx.restore();
}
/** a paper sticky note pinned under a strip, italic serif question + stamp word (PAUSED, NO REPLY...) */
export function stickyNote(x, y, w, h, kicker, lines, stamp, { rot = -0.03, k = 1, stampK = 1 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.translate(-w / 2, -h / 2);
  shadow(() => { ctx.fillStyle = '#FFFBEF'; ctx.fillRect(0, 0, w, h); }, { blur: 14, y: 6 });
  label(kicker, 14, 22, C.faint, 10);
  lines.forEach((l, i) => txt(l, 14, 52 + i * 26, { font: `italic 400 25px ${SERIF}`, fill: C.ink }));
  if (stamp && stampK > 0) { ctx.globalAlpha *= clamp(stampK * 2); txt(stamp, 14, h - 24, { font: `800 19px ${SANS}`, fill: C.alert, track: 1 }); }
  ctx.restore();
}
/** check row: green round check + text */
export function checkRow(x, y, text, { k = 1, size = 17, color = C.ink } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2);
  circle(x + 11, y, 11, C.green); check(x + 11, y, 10, '#FFFFFF', 2.6); txt(text, x + 30, y + 1, { font: `600 ${size}px ${SANS}`, fill: color }); ctx.restore();
}
/** a stack of gold coins (drawn, shaded) */
export function coins(x, y, n = 6, s = 1) {
  for (let i = 0; i < n; i++) { const cy = y - i * 9 * s, cx = x + Math.sin(i * 2.3) * 3 * s;
    const g = ctx.createLinearGradient(cx - 34 * s, 0, cx + 34 * s, 0); g.addColorStop(0, '#B8811F'); g.addColorStop(0.5, '#FFD772'); g.addColorStop(1, '#B8811F');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, 34 * s, 11 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFE39A'; ctx.beginPath(); ctx.ellipse(cx, cy - 3 * s, 30 * s, 8.5 * s, 0, 0, TAU); ctx.fill(); }
}
/** halftone dot field fading from one corner (the red/blue stage texture) */
export function halftone(x, y, w, h, color, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.fillStyle = color; ctx.globalAlpha *= clamp(k);
  for (let yy = 0; yy < h; yy += 22) for (let xx = 0; xx < w; xx += 22) { const d = 1 - Math.hypot(w - xx, h - yy) / Math.hypot(w, h); if (d > 0.2) circle(x + xx, y + yy, 9 * d * d, color); }
  ctx.restore();
}
/** soft coloured light blob behind a focus card */
export function blob(x, y, r, color, a = 0.35) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
/** count-up helper: formats n with Indian commas, prefix ₹ etc. */
export function inr(n) { n = Math.round(n); const s = String(n); if (s.length <= 3) return s; const last = s.slice(-3), rest = s.slice(0, -3); return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last; }

// ═════════ style sheet (capture.mjs stylesheet) ═════════
export function styleSheet() {
  const SW = 2400, SH = 1500;
  ctx.fillStyle = C.paper; ctx.fillRect(0, 0, SW, SH); ctx.fillStyle = 'rgba(43,52,238,0.07)';
  for (let x = 20; x < SW; x += 40) ctx.fillRect(x, 0, 1, SH); for (let y = 12; y < SH; y += 40) ctx.fillRect(0, y, SW, 1);
  const at = (x, y, s, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); };
  txt('FACELESS SHORTS  ·  STYLE SHEET', 90, 84, { font: `700 20px ${MONO}`, fill: C.cobalt, track: 7 });
  txt('Blue Grid', 86, 200, { font: `italic 400 160px ${SERIF}`, fill: C.cobalt });
  txt('explainer reels on a white grid that cuts to cobalt and red: sentences that build up top-left, italic accent words, white UI cards', 94, 300, { font: `500 26px ${SANS}`, fill: C.sub });
  const sw = [[C.paper, 'paper stage', C.ink], [C.cobalt, 'cobalt stage', '#fff'], [C.red, 'red · problem', '#fff'], [C.lime, 'accent on blue', C.ink], [C.ink, 'text', '#fff'], [C.green, 'live / done', '#fff'], [C.gold, 'brackets on red', C.ink], [C.dark, 'badges', '#fff']];
  sw.forEach(([c, n, f], i) => { const x = 94 + i * 150; shadow(() => { rr(x, 360, 130, 130, 18); ctx.fillStyle = c; ctx.fill(); }); txt(n, x + 10, 470, { font: `600 13px ${SANS}`, fill: f }); });
  // three mini frames
  const frame = (x, theme, num, sec, lab, val, words, acc) => at(x, 560, 0.62, () => {
    ctx.save(); rr(0, 0, 720, 1280, 30); ctx.clip(); bg(theme); header(theme, num, sec, lab, val); const th = THEME[theme];
    let cx = 50, cy = 172; words.forEach((w) => { const hi = acc.includes(w); const f = hi ? `italic 400 49px ${SERIF}` : `500 40px ${SANS}`; const ww = measure(w, f); if (cx + ww > 660) { cx = 50; cy += 54; } txt(w, cx, cy, { font: f, fill: hi ? th.accent : th.text, base: 'alphabetic' }); cx += ww + 11; });
    handle(theme, '@yourhandle'); avatar(theme, 636, 1122, 52, 0.4, 0); ctx.restore(); });
  frame(94, 'paper', 1, 'the hook', 'SETUP', '4 agents', 'Agar tumhe ye lead system banana aa gaya na,'.split(' '), ['lead', 'system']);
  at(94, 560, 0.62, () => { agentCard(40, 470, 640, { icon: 'ads', kicker: 'AGENT 01', title: 'Ads Agent', sub: 'Runs your ads' }); agentCard(40, 580, 640, { icon: 'chat', iconBg: C.green, kicker: 'AGENT 02', title: 'Website Chatbot', sub: 'Talks to night visitors', status: 'OFF', on: false }); brackets(30, 460, 660, 230, C.cobalt); });
  frame(594, 'blue', 2, 'the price', 'PER LEAD', '₹0', 'Ye agent seedha tumhare ad ke andar baithta hai.'.split(' '), ['andar']);
  at(594, 560, 0.62, () => { hangSign(360, 420, 360, 250, 0, (X, Y, w, h) => { label('PER BROKERAGE · ONE SETUP', X + 24, Y + 40, C.faint, 13); txt('₹1L', X + w / 2, Y + 120, { font: `800 80px ${SANS}`, fill: C.ink, align: 'center', track: -3 }); }); });
  frame(1094, 'red', 3, 'the problem', 'LOST', '₹6L', 'Staff late hota hai, aur buyer doosre broker ke paas'.split(' '), ['late', 'doosre', 'broker']);
  at(1094, 560, 0.62, () => { stickyNote(60, 520, 220, 170, 'META ADS', ['Ad kaun', 'chalayega?'], 'PAUSED'); halftone(380, 780, 340, 400, 'rgba(0,0,0,0.25)'); });
  // components column
  at(1610, 560, 0.85, () => {
    label('COMPONENTS', 0, 0, C.cobalt, 16);
    stepBadge(0, 30, '03 / 04', 'Agent'); livePill('Ads · live', 220, 50);
    browser(0, 100, 440, 210, 'skyline · dashboard', (x, y, w) => { statTile(16, 16, 128, 130, 'LEADS', '46'); statTile(156, 16, 128, 130, 'QUALIFIED', '18', C.cobalt); statTile(296, 16, 128, 130, 'VISITS', '9', C.green); });
    bubble(10, 340, 'Hi! Looking for a home?'); bubble(440, 400, 'Yes, 3BHK', { mine: true }); checkRow(10, 480, 'Budget · 3 months');
    searchBar(0, 520, 440, 'best 3bhk golf course road'); coins(380, 700, 6, 1);
    stickyNote(0, 600, 200, 150, 'BUYER', ['Reply', 'kaun dega?'], 'NO REPLY');
  });
}

// ═════════ cover / thumbnail (capture.mjs cover → 1080x1920 JPG) ═════════
// script.json "cover": { "theme": "blue", "kicker": "GOOGLE ADS · NEW", "lines": ["Google ka *ad", "ab *khud", "baat karega"],
//                        "icon": "ads", "chip": "Beta · India", "sub": "Setup in 3 steps" }
// Big bold headline (2-4 short lines, *accent words), one icon card, one chip: readable as a tiny feed tile.
export function cover(cv, handleText = '') {
  const theme = cv.theme || 'blue', th = THEME[theme];
  bg(theme);
  blob(360, 560, 520, theme === 'paper' ? C.cobalt : '#FFFFFF', theme === 'paper' ? 0.10 : 0.12);
  // kicker pill
  const kf = `700 22px ${MONO}`, kw = measure(cv.kicker || '', kf, 2) + 44;
  if (cv.kicker) { rr(360 - kw / 2, 150, kw, 50, 25); ctx.fillStyle = theme === 'paper' ? C.cobalt : C.dark; ctx.fill(); txt(cv.kicker, 360, 176, { font: kf, fill: theme === 'paper' ? '#FFFFFF' : C.lime, align: 'center', track: 2 }); }
  // headline
  const lines = cv.lines || [];
  const parse = (ln) => ln.split(' ').map((w) => ({ t: w.replace(/\*/g, ''), hi: w.startsWith('*') }));
  const widthAt = (ln, sz) => { const fS = `800 ${sz}px ${SANS}`, fI = `italic 400 ${Math.round(sz * 1.2)}px ${SERIF}`, ws = parse(ln); return ws.reduce((a, w) => a + measure(w.t, w.hi ? fI : fS, w.hi ? 0 : -2.5), 0) + (ws.length - 1) * sz * 0.25; };
  let size = lines.length > 3 ? 84 : 96; const widest = Math.max(1, ...lines.map((l) => widthAt(l, size))); size = Math.floor(size * Math.min(1, 600 / widest));
  const lh = size * 1.12, y0 = 300; let maxW = 0;
  lines.forEach((ln, i) => {
    const words = parse(ln), fS = `800 ${size}px ${SANS}`, fI = `italic 400 ${Math.round(size * 1.2)}px ${SERIF}`;
    const ws = words.map((w) => measure(w.t, w.hi ? fI : fS, w.hi ? 0 : -2.5)); const tot = widthAt(ln, size); maxW = Math.max(maxW, tot);
    let x = 360 - tot / 2; const y = y0 + i * lh;
    words.forEach((w, j) => {
      ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.font = w.hi ? fI : fS; ctx.letterSpacing = w.hi ? '0px' : '-2.5px';
      ctx.fillStyle = w.hi ? th.accent : th.text;
      if (w.hi) { ctx.strokeStyle = th.accent; ctx.lineWidth = 2.2; ctx.strokeText(w.t, x, y + size * 0.62); }
      ctx.fillText(w.t, x, y + size * 0.62); ctx.restore(); x += ws[j] + size * 0.25;
    });
  });
  const hb = y0 + lines.length * lh;
  brackets(360 - maxW / 2 - 28, y0 - 30, maxW + 56, hb - y0 + 36, th.bracket, 1, 40);
  // icon card
  const cy = Math.min(Math.max(hb + 60, 640), 800);
  card(160, cy, 400, 230, (X, Y, w, h) => {
    iconTile(X + 30, Y + 40, 150, cv.icon || 'spark', { bgc: C.cobalt, fg: C.lime, r: 36 });
    if (cv.chip) { const cw = measure(cv.chip, `800 22px ${SANS}`) + 36; rr(X + 205, Y + 70, Math.min(cw, 180), 46, 23); ctx.fillStyle = C.lime; ctx.fill(); txt(cv.chip, X + 205 + Math.min(cw, 180) / 2, Y + 94, { font: `800 ${cw > 180 ? 17 : 22}px ${SANS}`, fill: C.ink, align: 'center' }); }
    if (cv.sub) wrap(cv.sub, 170, `700 20px ${SANS}`).slice(0, 2).forEach((s, i) => txt(s, X + 207, Y + 150 + i * 26, { font: `700 20px ${SANS}`, fill: C.sub }));
  }, { r: 28, border: C.dark, bw: 5 });
  handle(theme, handleText); avatar(theme, 636, 1122, 52, 0.3, 0);
}
