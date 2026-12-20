// Glow Steps component kit. Everything is drawn in DESIGN SPACE (720 x 1280, see lib.js) with the shared `ctx`.
// Pure functions of their arguments: no state between frames. Animation arguments are 0..1 (`k`, `on`, `p`, `a`).
//   stage ........ bg
//   chrome ....... pill stepPill tag stepChips stepTile bigStep statCallout
//   cards ........ win phone terminal toggleRow checkRow bubble codeRow wrap
//   marks ........ lock shield bubbleIcon checkBadge avatar person envelope wave ring cursor
import { ctx, C, W, H, SANS, MONO, SERIF, TAU, clamp, lerp, seg, eo, eob, rr, circle, txt, measure, glow, check, rnd } from './lib.js';

// ───────────────────────── stage ─────────────────────────
/** near-black green, one emerald light low in the frame that slowly breathes, a faint dot grid, a vignette */
export function bg(t = 0, amt = 0.6) {
  ctx.save(); ctx.globalAlpha = 1;
  ctx.fillStyle = C.bg; ctx.fillRect(-60, -60, W + 120, H + 120);
  const br = 1 + Math.sin(t * 0.7) * 0.06, cy = 800 + Math.sin(t * 0.5) * 14;
  let g = ctx.createRadialGradient(W / 2, cy, 0, W / 2, cy, 560);
  g.addColorStop(0, `rgba(27,138,75,${0.36 * amt * br})`); g.addColorStop(0.45, `rgba(20,100,56,${0.16 * amt * br})`); g.addColorStop(1, 'rgba(4,10,6,0)');
  ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120);
  g = ctx.createRadialGradient(W / 2, 330, 0, W / 2, 330, 360);                       // a hint of light behind the cards
  g.addColorStop(0, `rgba(27,138,75,${0.07 * amt})`); g.addColorStop(1, 'rgba(4,10,6,0)'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.fillStyle = 'rgba(190,255,215,0.055)';
  for (let y = 12; y < H; y += 24) for (let x = 12; x < W; x += 24) ctx.fillRect(x, y, 1.6, 1.6);
  g = ctx.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 820);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.restore();
}

// ───────────────────────── chrome: pills, chips, callouts ─────────────────────────
/** the mono pill: STEP 1 / 3 (green), 2 RULES (gold). Centre-anchored. Returns its width. */
export function pill(text, cx, cy, { bgc = C.green, fg = C.ink, size = 22, track = 5, h = 46, glowC = null, a = 1, k = 1, border = null } = {}) {
  const w = measure(text, `700 ${size}px ${MONO}`, track) + 54;
  ctx.save(); ctx.translate(cx, cy); const s = lerp(0.7, 1, k); ctx.scale(s, s); ctx.globalAlpha *= a * clamp(k * 1.6);
  glow(glowC || bgc, 26, () => { rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = bgc; ctx.fill(); }, 0.9);
  if (border) { rr(-w / 2, -h / 2, w, h, h / 2); ctx.strokeStyle = border; ctx.lineWidth = 1.5; ctx.stroke(); }
  txt(text, track / 2, 1, { font: `700 ${size}px ${MONO}`, fill: fg, align: 'center', track });
  ctx.restore(); return w;
}
export const stepPill = (n, total, cx, cy, k = 1, a = 1) => pill(`STEP ${n} / ${total}`, cx, cy, { k, a });
export const rulesPill = (text, cx, cy, k = 1, a = 1) => pill(text, cx, cy, { bgc: C.gold, k, a });

/** a small mono tag with a green outline (the "12:00 AM" clock badge): { icon: 'moon' | null } */
export function tag(text, x, y, { icon = null, k = 1, a = 1, color = C.green } = {}) {
  const size = 20, w = measure(text, `700 ${size}px ${MONO}`, 1) + (icon ? 66 : 38), h = 44;
  ctx.save(); ctx.translate(x, y); const s = lerp(0.8, 1, k); ctx.scale(s, s); ctx.globalAlpha *= a * clamp(k * 1.5);
  rr(-w / 2, -h / 2, w, h, 12); ctx.fillStyle = 'rgba(14,30,22,0.9)'; ctx.fill(); ctx.strokeStyle = color; ctx.globalAlpha *= 0.55; ctx.lineWidth = 1.3; ctx.stroke(); ctx.globalAlpha /= 0.55;
  let tx = -w / 2 + 19;
  if (icon === 'moon') { ctx.save(); ctx.translate(-w / 2 + 31, 0); ctx.beginPath(); ctx.arc(0, 0, 9, 0, TAU); ctx.fillStyle = C.gold; ctx.fill(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(5, -3, 8, 0, TAU); ctx.fill(); ctx.restore(); tx += 34; }
  txt(text, tx, 1, { font: `700 ${size}px ${MONO}`, fill: color, track: 1 });
  ctx.restore();
}

/** the 1 · 2 · 3 chips under a card; `active` 1..3 turns that chip green */
export function stepChips(cx, cy, active = 1, k = 1, n = 3) {
  const gap = 66; ctx.save(); ctx.globalAlpha *= clamp(k * 1.5);
  for (let i = 0; i < n; i++) {
    const x = cx + (i - (n - 1) / 2) * gap, on = active === 'all' || i + 1 === active, s = on ? 1.08 : 1;
    ctx.save(); ctx.translate(x, cy); ctx.scale(s, s);
    glow(C.green, on ? 22 : 0, () => { rr(-24, -24, 48, 48, 12); ctx.fillStyle = on ? C.green : '#101A15'; ctx.fill(); });
    if (!on) { rr(-24, -24, 48, 48, 12); ctx.strokeStyle = C.line; ctx.lineWidth = 1.4; ctx.stroke(); }
    txt(String(i + 1), 0, 2, { font: `800 26px ${SANS}`, fill: on ? C.ink : C.text, align: 'center' }); ctx.restore();
  }
  ctx.restore();
}

/** a big numbered tile with a mono label: the "three steps" overview. k pops it in, on = highlighted (green) */
export function stepTile(cx, cy, n, label, { k = 1, on = 0, w = 190, h = 230 } = {}) {
  ctx.save(); ctx.translate(cx, cy + (1 - k) * 40); const s = lerp(0.86, 1, eob(clamp(k))); ctx.scale(s, s); ctx.globalAlpha *= clamp(k * 1.8);
  glow(C.green, 30 * on, () => { rr(-w / 2, -h / 2, w, h, 26); ctx.fillStyle = on ? 'rgba(34,197,94,0.14)' : C.panel; ctx.fill(); });
  rr(-w / 2, -h / 2, w, h, 26); ctx.strokeStyle = on ? C.green : C.line; ctx.lineWidth = on ? 2 : 1.4; ctx.stroke();
  txt(String(n), 0, -26, { font: `italic 400 124px ${SERIF}`, fill: on ? C.green : C.text, align: 'center' });
  txt(label, 0, 68, { font: `700 17px ${MONO}`, fill: on ? C.text : C.sub, align: 'center', track: 2.5 });
  ctx.restore();
}

/** "Step 3" as a title card: tiny mono kicker over a big italic serif */
export function bigStep(word, num, kicker, cx, cy, k = 1) {
  ctx.save(); ctx.translate(cx, cy + (1 - k) * 30); ctx.globalAlpha *= clamp(k * 1.6);
  txt(kicker, 0, -96, { font: `700 18px ${MONO}`, fill: C.sub, align: 'center', track: 6 });
  const w1 = measure(word + ' ', `italic 400 168px ${SERIF}`), w2 = measure(num, `italic 400 168px ${SERIF}`), x0 = -(w1 + w2) / 2;
  txt(word + ' ', x0, 20, { font: `italic 400 168px ${SERIF}`, fill: C.text });
  glow(C.green, 30, () => txt(num, x0 + w1, 20, { font: `italic 400 168px ${SERIF}`, fill: C.green }), 0.8);
  ctx.restore();
}

/** the big glowing stat: 1,993 / "messages / month · FREE". `big` is a string, `sub` mono. */
export function statCallout(cx, cy, big, sub, { k = 1, bigSize = 104 } = {}) {
  const w = Math.max(measure(big, `800 ${bigSize}px ${SANS}`, -2), measure(sub, `700 22px ${MONO}`, 1.5)) + 84, h = bigSize + 94;
  ctx.save(); ctx.translate(cx, cy); const s = lerp(0.88, 1, eob(clamp(k))); ctx.scale(s, s); ctx.globalAlpha *= clamp(k * 1.7);
  glow(C.green, 40, () => { rr(-w / 2, -h / 2, w, h, 26); ctx.fillStyle = 'rgba(5,14,9,0.94)'; ctx.fill(); }, 0.7);
  rr(-w / 2, -h / 2, w, h, 26); ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.stroke();
  glow(C.green, 26, () => txt(big, 0, -h / 2 + bigSize * 0.72, { font: `800 ${bigSize}px ${SANS}`, fill: C.green, align: 'center', track: -2 }), 0.6);
  txt(sub, 0, h / 2 - 34, { font: `700 22px ${MONO}`, fill: C.text, align: 'center', track: 1.5 });
  ctx.restore(); return w;
}

// ───────────────────────── cards ─────────────────────────
/** a floating window: traffic lights, a mono title or url, a soft shadow. Top-left anchored at (x,y), tilts about its centre.
 *  fn(g) draws the content with (0,0) at the content's top-left; g = { w, h } is the content size.
 *  o: { x, y, w, h, rot, s, a, title, edge (a colour for a glowing border), bar (title bar height, default 36) } */
export function win(o, fn) {
  const { x, y, w, h, rot = 0, s = 1, a = 1, title = '', edge = null, bar = 36 } = o;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 22; rr(0, 0, w, h, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.restore();
  if (edge) glow(edge, 30, () => { rr(0, 0, w, h, 18); ctx.strokeStyle = edge; ctx.lineWidth = 1.6; ctx.stroke(); }, 0.8);
  else { rr(0, 0, w, h, 18); ctx.strokeStyle = C.line; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.save(); rr(0, 0, w, h, 18); ctx.clip();
  ctx.fillStyle = '#0B140F'; ctx.fillRect(0, 0, w, bar); ctx.fillStyle = C.line; ctx.fillRect(0, bar, w, 1);
  [C.dotR, C.dotY, C.dotG].forEach((c, i) => circle(20 + i * 17, bar / 2, 5, c));
  txt(title, 76, bar / 2 + 1, { font: `500 14px ${MONO}`, fill: C.sub, track: 0.4 });
  ctx.translate(0, bar); fn && fn({ w, h: h - bar }); ctx.restore();
  ctx.restore();
}

/** a phone, top-left anchored. fn(g) draws the screen, (0,0) = screen top-left, g = { w, h } */
export function phone(o, fn) {
  const { x, y, w = 330, h = 700, rot = 0, s = 1, a = 1 } = o, m = 9;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-w / 2, -h / 2); ctx.globalAlpha *= a;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 56; ctx.shadowOffsetY = 26; rr(0, 0, w, h, 50); ctx.fillStyle = '#0C1511'; ctx.fill(); ctx.restore();
  rr(0, 0, w, h, 50); ctx.strokeStyle = '#26382E'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); rr(m, m, w - 2 * m, h - 2 * m, 42); ctx.clip(); ctx.translate(m, m);
  ctx.fillStyle = '#060E0A'; ctx.fillRect(0, 0, w, h); fn && fn({ w: w - 2 * m, h: h - 2 * m }); ctx.restore();
  rr(w / 2 - 40, m + 10, 80, 24, 12); ctx.fillStyle = '#020403'; ctx.fill();                                    // the dynamic island
  ctx.restore();
}

/** the terminal: a window with a clay-bordered prompt box. text = what is typed so far (the caller types it). */
export function terminal(o, text, { cursor = true, t = 0 } = {}) {
  win(o, (g) => {
    ctx.fillStyle = '#0E1712'; ctx.fillRect(0, 0, g.w, g.h);
    const bx = 18, by = 16, bw = g.w - 36, bh = Math.min(150, g.h - 32);
    rr(bx, by, bw, bh, 12); ctx.fillStyle = '#1A100D'; ctx.fill(); ctx.strokeStyle = C.clay; ctx.lineWidth = 1.5; ctx.stroke();
    txt('>', bx + 20, by + 34, { font: `500 22px ${MONO}`, fill: C.clay });
    const lines = wrap(text, bw - 80, `500 22px ${MONO}`); lines.forEach((l, i) => txt(l, bx + 46, by + 34 + i * 32, { font: `500 22px ${MONO}`, fill: C.text }));
    if (cursor && Math.floor(t * 2.2) % 2 === 0 || text.length === 0) { const last = lines[lines.length - 1] || ''; const cx = bx + 46 + measure(last, `500 22px ${MONO}`); ctx.fillStyle = C.text; ctx.fillRect(cx + 3, by + 21 + (lines.length - 1) * 32, 11, 26); }
  });
}

/** a settings row with a toggle: on 0..1 flips it (green, glowing border). Left-anchored at x, centre y. */
export function toggleRow(x, y, w, title, sub, on = 0, { a = 1, k = 1, dim = 0 } = {}) {
  const h = sub ? 118 : 84;
  ctx.save(); ctx.translate(x + w / 2, y); const s = lerp(0.94, 1, eo(clamp(k))); ctx.scale(s, s); ctx.globalAlpha *= a * clamp(k * 1.6) * (1 - dim * 0.55);
  glow(C.green, 34 * on, () => { rr(-w / 2, -h / 2, w, h, 20); ctx.fillStyle = on > 0.5 ? '#0D1B14' : C.panel2; ctx.fill(); }, 0.6);
  rr(-w / 2, -h / 2, w, h, 20); ctx.strokeStyle = on > 0.5 ? `rgba(34,197,94,${0.4 + 0.5 * on})` : C.line; ctx.lineWidth = 1.4; ctx.stroke();
  toggle(-w / 2 + 28, 0, on);
  txt(title, -w / 2 + 128, sub ? -17 : 1, { font: `700 26px ${SANS}`, fill: C.text, track: -0.3 });
  if (sub) txt(sub, -w / 2 + 128, 21, { font: `500 19px ${SANS}`, fill: C.sub });
  ctx.restore(); return h;
}
/** the switch itself: left edge x, centre y */
export function toggle(x, y, on = 0) {
  const w = 86, h = 48, e = eo(clamp(on));
  rr(x, y - h / 2, w, h, h / 2); ctx.fillStyle = on > 0.02 ? mix(C.field, C.green, e) : '#26322C'; ctx.fill();
  glow('rgba(0,0,0,0.5)', 8, () => circle(x + 24 + e * (w - 48), y, 19, '#F4F8F5'));
}
/** the one light card: a checkbox row ("Send me booking updates"). t 0..1 ticks the box. Centre-anchored y. */
export function checkRow(x, y, w, text, t = 1, { a = 1, k = 1 } = {}) {
  const h = 58; ctx.save(); ctx.translate(x + w / 2, y); const s = lerp(0.94, 1, eo(clamp(k))); ctx.scale(s, s); ctx.globalAlpha *= a * clamp(k * 1.6);
  glow('rgba(0,0,0,0.6)', 24, () => { rr(-w / 2, -h / 2, w, h, 14); ctx.fillStyle = C.light; ctx.fill(); });
  rr(-w / 2 + 18, -13, 26, 26, 6); ctx.fillStyle = t > 0.05 ? C.green : '#fff'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.stroke();
  if (t > 0.05) check(-w / 2 + 31, 1, 16 * eo(clamp(t)), C.ink, 3.4);
  txt(text, -w / 2 + 62, 1, { font: `500 19px ${SANS}`, fill: '#111' }); ctx.restore();
}

/** split text into lines no wider than maxW */
export function wrap(text, maxW, font) {
  const out = []; let cur = '';
  for (const w of String(text).split(' ')) { const t = cur ? cur + ' ' + w : w; if (cur && measure(t, font) > maxW) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}
/** a chat bubble. x = left edge (theirs) or right edge (mine), y = top. k pops it. Returns its height. */
export function bubble(x, y, text, { mine = false, maxW = 236, time = '', k = 1, a = 1 } = {}) {
  const font = `500 19px ${SANS}`, lines = wrap(text, maxW, font), w = Math.max(...lines.map((l) => measure(l, font)), 70) + 28, h = lines.length * 26 + 18 + (time ? 18 : 0);
  if (k <= 0) return h;
  ctx.save(); const ox = mine ? x - w : x; ctx.translate(ox + (mine ? w : 0), y + h); const s = lerp(0.82, 1, eob(clamp(k))); ctx.scale(s, s); ctx.translate(-(mine ? w : 0), -h);
  ctx.globalAlpha *= a * clamp(k * 2);
  rr(0, 0, w, h, 16); ctx.fillStyle = mine ? C.greenDeep : '#1B2823'; ctx.fill();
  lines.forEach((l, i) => txt(l, 14, 22 + i * 26, { font, fill: C.text }));
  if (time) txt(time, w - 12, h - 14, { font: `500 11px ${SANS}`, fill: 'rgba(238,242,239,0.5)', align: 'right' });
  ctx.restore(); return h;
}
/** an authenticator row: name, account, a six digit code and its countdown ring (p = 1 full → 0 empty). Left x, top y. */
export function codeRow(x, y, w, { name, mail, code, p = 1, hot = false, k = 1 } = {}) {
  const h = 138; ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp(k * 1.6);
  glow(C.green, hot ? 24 : 0, () => { rr(0, 0, w, h, 18); ctx.fillStyle = hot ? '#0D1B14' : C.panel2; ctx.fill(); }, 0.55);
  rr(0, 0, w, h, 18); ctx.strokeStyle = hot ? 'rgba(34,197,94,0.6)' : C.line; ctx.lineWidth = 1.3; ctx.stroke();
  txt(name, 20, 28, { font: `700 18px ${SANS}`, fill: C.text }); txt(mail, 20, 52, { font: `500 14px ${SANS}`, fill: C.sub });
  txt(code.slice(0, 3) + ' ' + code.slice(3), 20, 98, { font: `700 38px ${MONO}`, fill: hot ? C.green : C.text, track: 1 });
  ring(w - 38, h / 2 + 8, 16, p, p < 0.2 ? C.gold : C.green, 4.5);
  ctx.restore(); return h;
}

// ───────────────────────── marks ─────────────────────────
/** a countdown ring */
export function ring(x, y, r, p, color = C.green, lw = 5) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  if (p > 0.001) { ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); ctx.stroke(); } ctx.restore();
}
/** a padlock in clay (the "problem" mark). open 0..1 lifts the shackle */
export function lock(x, y, s = 1, open = 0, color = C.clay) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
  ctx.lineWidth = 22; ctx.strokeStyle = shade(color, -0.12); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-42, -30 - open * 16); ctx.lineTo(-42, -66 - open * 16); ctx.arc(0, -66 - open * 16, 42, Math.PI, 0); ctx.lineTo(42, -30 - open * 16 * (1 - open)); ctx.stroke();
  rr(-72, -34, 144, 112, 26); ctx.fillStyle = color; ctx.fill(); ctx.restore();
  rr(-72, -34, 144, 112, 26); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  circle(0, 8, 13, '#2B130C'); rr(-5, 8, 10, 34, 5); ctx.fillStyle = '#2B130C'; ctx.fill(); ctx.restore();
}
/** the green shield with a check: the "protected" mark */
export function shield(x, y, s = 1, k = 1) {
  ctx.save(); ctx.translate(x, y); const z = lerp(0.8, 1, eob(clamp(k))) * s; ctx.scale(z, z); ctx.globalAlpha *= clamp(k * 1.8);
  const p = () => { ctx.beginPath(); ctx.moveTo(0, -92); ctx.bezierCurveTo(34, -66, 62, -62, 80, -62); ctx.lineTo(80, 4); ctx.bezierCurveTo(80, 52, 42, 80, 0, 98); ctx.bezierCurveTo(-42, 80, -80, 52, -80, 4); ctx.lineTo(-80, -62); ctx.bezierCurveTo(-62, -62, -34, -66, 0, -92); ctx.closePath(); };
  glow(C.green, 42, () => { p(); ctx.fillStyle = C.green; ctx.fill(); }, 0.8);
  p(); const g = ctx.createLinearGradient(0, -92, 0, 98); g.addColorStop(0, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0.18)'); ctx.fillStyle = g; ctx.fill();
  check(0, 4, 74, C.ink, 14); ctx.restore();
}
/** the green round chat-bubble icon (a destination: WhatsApp-like, but generic) */
export function bubbleIcon(x, y, r = 78, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(lerp(0.8, 1, eob(clamp(k))), lerp(0.8, 1, eob(clamp(k)))); ctx.globalAlpha *= clamp(k * 1.8);
  glow(C.green, 36, () => { circle(0, 0, r, '#2FB761'); ctx.beginPath(); ctx.moveTo(-r * 0.62, r * 0.55); ctx.lineTo(-r * 1.02, r * 0.98); ctx.lineTo(-r * 0.2, r * 0.9); ctx.fill(); }, 0.55);
  ctx.save(); ctx.translate(-r * 0.04, -r * 0.08); rr(-r * 0.46, -r * 0.34, r * 0.92, r * 0.62, r * 0.2); ctx.fillStyle = '#F4FAF6'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-r * 0.2, r * 0.26); ctx.lineTo(-r * 0.34, r * 0.5); ctx.lineTo(r * 0.02, r * 0.26); ctx.fill();
  [-0.2, 0, 0.2].forEach((dx) => circle(r * dx, -r * 0.03, r * 0.06, '#2FB761')); ctx.restore(); ctx.restore();
}
/** a big green check in a disc: success. k pops, pulse 0..1 sends a ring out */
export function checkBadge(x, y, r = 84, k = 1, pulse = 0) {
  ctx.save(); ctx.translate(x, y); const z = lerp(0.6, 1, eob(clamp(k))); ctx.scale(z, z); ctx.globalAlpha *= clamp(k * 2);
  if (pulse > 0 && pulse < 1) { ctx.globalAlpha *= 1 - pulse; ctx.beginPath(); ctx.arc(0, 0, r * (1 + pulse * 0.7), 0, TAU); ctx.strokeStyle = C.green; ctx.lineWidth = 3; ctx.stroke(); ctx.globalAlpha /= 1 - pulse; }
  glow(C.green, 46, () => circle(0, 0, r, C.green), 0.85); check(0, 2, r * 0.86, C.ink, r * 0.14); ctx.restore();
}
/** the gradient-ring avatar (SWC): initials in the middle */
export function avatar(x, y, r, initials, k = 1) {
  ctx.save(); ctx.translate(x, y); const z = lerp(0.8, 1, eob(clamp(k))); ctx.scale(z, z); ctx.globalAlpha *= clamp(k * 1.8);
  circle(0, 0, r, '#0E1712'); const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#16A34A'); g.addColorStop(1, '#4ADE80');
  ctx.beginPath(); ctx.arc(0, 0, r - 4, 0, TAU); ctx.strokeStyle = g; ctx.lineWidth = 8; ctx.stroke();
  txt(initials, 0, 2, { font: `800 ${r * 0.52}px ${SANS}`, fill: C.text, align: 'center', track: -1 }); ctx.restore();
}
/** the grey "Following ✓" button. Centre-anchored. */
export function followBtn(x, y, label = 'Following', k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp(k * 1.8); ctx.scale(lerp(0.9, 1, eo(clamp(k))), lerp(0.9, 1, eo(clamp(k))));
  const w = measure(label, `700 24px ${SANS}`) + 76; rr(-w / 2, -26, w, 52, 10); ctx.fillStyle = '#1D2924'; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.2; ctx.stroke();
  txt(label, -12, 1, { font: `700 24px ${SANS}`, fill: C.text, align: 'center' }); check(w / 2 - 36, 1, 17, C.text, 3); ctx.restore();
}
/** a small round person chip (head + shoulders on a dark disc) in an accent colour */
export function person(x, y, r, color, k = 1) {
  ctx.save(); ctx.translate(x, y); const z = lerp(0.7, 1, eob(clamp(k))); ctx.scale(z, z); ctx.globalAlpha *= clamp(k * 1.8);
  circle(0, 0, r, '#0E1712'); ctx.strokeStyle = C.line; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 1, 0, TAU); ctx.clip(); circle(0, -r * 0.2, r * 0.27, color); ctx.beginPath(); ctx.ellipse(0, r * 0.66, r * 0.52, r * 0.4, 0, 0, TAU); ctx.fillStyle = color; ctx.fill(); ctx.restore(); ctx.restore();
}
/** a little envelope with motion dashes ("send this on") */
export function envelope(x, y, s = 1, rot = -0.2, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.strokeStyle = C.green; ctx.lineWidth = 3; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-54, -6 + i * 9); ctx.lineTo(-38 + i * 4, -6 + i * 9); ctx.stroke(); }
  rr(-30, -20, 60, 42, 6); ctx.fillStyle = '#E7EDF2'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-30, -17); ctx.lineTo(0, 5); ctx.lineTo(30, -17); ctx.strokeStyle = '#9AA8B3'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
}
/** the pale wavy connector that draws itself from a to b (p 0..1) */
export function wave(x1, y1, x2, y2, p, { amp = 70, cycles = 1.25, lw = 11, color = '#CFE3D8' } = {}) {
  if (p <= 0) return;
  const pt = (u) => [lerp(x1, x2, u), lerp(y1, y2, u) - Math.sin(u * TAU * cycles) * amp * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.9)];
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.globalAlpha *= 0.9; ctx.shadowColor = 'rgba(34,197,94,0.5)'; ctx.shadowBlur = 16;
  ctx.beginPath(); const n = 80; for (let i = 0; i <= n * clamp(p); i++) { const [x, y] = pt(i / n); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
}
/** the typing caret */
export function cursor(x, y, h, t) { if (Math.floor(t * 2.2) % 2 === 0) { ctx.fillStyle = C.text; ctx.fillRect(x, y, 11, h); } }
/** the first n characters of `s` typed from t0 at cps characters per second */
export const typed = (s, lt, t0, cps = 22) => s.slice(0, Math.max(0, Math.min(s.length, Math.floor((lt - t0) * cps))));

export { check } from './lib.js';

// ───────────────────────── colour helpers ─────────────────────────
function hex(c) { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
export function mix(a, b, t) { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; }
export function shade(c, f) { const A = hex(c); return `rgb(${A.map((v) => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)).join(',')})`; }

// ───────────────────────── the style sheet (node tools/capture.mjs stylesheet ../style-sheet.png) ─────────────────────────
/** draws the 2400 x 1500 style sheet on the current ctx, with the kit itself, so it can never drift from what renders */
export function styleSheet() {
  const SW = 2400, SH = 1500;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, SW, SH);
  let g = ctx.createRadialGradient(SW / 2, 1150, 0, SW / 2, 1150, 1500); g.addColorStop(0, 'rgba(27,138,75,0.34)'); g.addColorStop(0.5, 'rgba(20,100,56,0.12)'); g.addColorStop(1, 'rgba(4,10,6,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, SW, SH);
  ctx.fillStyle = 'rgba(190,255,215,0.05)'; for (let y = 20; y < SH; y += 36) for (let x = 20; x < SW; x += 36) ctx.fillRect(x, y, 2, 2);
  g = ctx.createRadialGradient(SW / 2, SH / 2, 700, SW / 2, SH / 2, 1500); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = g; ctx.fillRect(0, 0, SW, SH);
  const at = (x, y, s, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); };
  const label = (s, x, y, col = C.faint) => txt(s, x, y, { font: `700 15px ${MONO}`, fill: col, track: 3 });
  const section = (s, x, y) => { label(s, x, y, C.green); ctx.fillStyle = C.line; ctx.fillRect(x, y + 18, 560, 1.5); };
  txt('FACELESS SHORTS  ·  STYLE SHEET', 90, 84, { font: `700 20px ${MONO}`, fill: C.green, track: 7 });
  txt('Glow Steps', 86, 212, { font: `italic 400 172px ${SERIF}`, fill: C.text });
  txt('app walkthroughs on a dark emerald stage: floating cards, one green word, captions that sharpen as they are spoken', 94, 322, { font: `500 27px ${SANS}`, fill: C.sub });
  const sw = [['#040A06', 'stage', C.text], ['#0F1914', 'card', C.text], ['#1F2F27', 'hairline', C.text], ['#22C55E', 'THE accent', C.ink], ['#F2B93B', 'rules / caution', C.ink], ['#D9694A', 'source / blocked', C.ink], ['#EEF2EF', 'text', C.ink], ['#8A978F', 'secondary', C.ink]];
  sw.forEach(([hex, role, fg], i) => {
    const x = 1230 + i * 140, y = 92; rr(x, y, 122, 122, 22); ctx.fillStyle = hex; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke();
    txt(hex.toUpperCase(), x + 61, y + 61, { font: `700 17px ${MONO}`, fill: fg, align: 'center', track: 0.5 });
    txt(role.toUpperCase(), x + 61, y + 148, { font: `700 12px ${MONO}`, fill: C.sub, align: 'center', track: 1.2 });
  });
  txt('green = the keyword, the active step, ON, success   ·   clay = where it starts, what is blocked   ·   gold = rules only', 1230, 262, { font: `500 19px ${SANS}`, fill: C.sub });
  section('CAPTIONS: THE WORD SHARPENS AS IT IS SAID', 90, 392);
  const cap = (words, y) => { // words: [text, hi, k]
    ctx.save(); ctx.font = `800 52px ${SANS}`; ctx.letterSpacing = '-1px'; ctx.textBaseline = 'middle'; const sp = 14; const ws = words.map((w) => ctx.measureText(w[0]).width); let x = 90;
    words.forEach((w, i) => { ctx.save(); ctx.filter = w[2] < 1 ? `blur(${(1 - w[2]) * 10}px)` : 'none'; ctx.globalAlpha = 0.34 + 0.66 * w[2]; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 14; ctx.fillStyle = w[1] ? C.green : C.text; ctx.fillText(w[0], x, y); ctx.restore(); x += ws[i] + sp; }); ctx.restore();
  };
  cap([['your', 0, 1], ['password', 1, 1], ['alone', 0, 0], ['isn\'t', 0, 0]], 466);
  cap([['turn', 0, 1], ['on', 0, 1], ['two-factor', 1, 1], ['today', 0, 0.35]], 534);
  label('said → crisp, white or green', 90, 584); label('not yet said → blurred + dim', 90, 610); label('2-6 words · ONE green word · top of frame', 90, 636);
  txt('Inter ExtraBold  ·  UI + captions', 90, 706, { font: `800 30px ${SANS}`, fill: C.text });
  txt('JETBRAINS MONO  ·  PILLS, TAGS, CODE', 90, 752, { font: `700 22px ${MONO}`, fill: C.text, track: 3 });
  txt('Instrument Serif Italic', 90, 806, { font: `italic 400 52px ${SERIF}`, fill: C.text });
  section('PILLS · TAGS · CHIPS', 830, 392);
  at(1000, 480, 1, () => stepPill(1, 3, 0, 0)); at(1000, 556, 1, () => rulesPill('2 RULES', 0, 0));
  at(1000, 636, 1, () => tag('12:00 AM', 0, 0, { icon: 'moon' })); at(1000, 700, 1, () => tag('PASSWORD ONLY', 0, 0, { color: C.clay }));
  at(1000, 776, 1, () => stepChips(0, 0, 2)); at(1000, 846, 1, () => stepChips(0, 0, 'all'));
  label('green steps · gold rules', 830, 906); label('clay warnings', 830, 932);
  section('BIG MOMENTS', 90, 930);
  at(215, 1090, 0.62, () => stepTile(0, 0, 2, 'APP', { on: 1 })); at(375, 1090, 0.62, () => stepTile(0, 0, 3, 'BACKUP'));
  at(700, 1100, 0.62, () => bigStep('Step', '3', 'NEXT UP', 0, 0, 1));
  at(420, 1270, 0.62, () => statCallout(0, 0, '30s', 'NEW CODE EVERY 30 SECONDS'));
  label('step tiles · "Step 3" title card · stat callout', 90, 1370);
  section('CARDS: FLOATING, SLIGHTLY TILTED, FLAT TOP LIGHT', 1230, 392);
  at(1230, 440, 0.62, () => win({ x: 0, y: 0, w: 600, h: 470, rot: -0.012, title: 'accounts.example.com/security' }, () => {
    txt('Security', 28, 40, { font: `800 34px ${SANS}`, fill: C.text, track: -0.6 }); txt('Manage how you sign in', 28, 76, { font: `500 18px ${SANS}`, fill: C.sub });
    toggleRow(22, 200, 556, 'Two-step verification', 'Ask for a code when you sign in', 1); toggleRow(22, 330, 556, 'Text message (SMS)', 'Codes sent by your carrier', 0, { dim: 1 });
  }));
  at(1655, 430, 0.66, () => phone({ x: 0, y: 0, w: 330, h: 700, rot: 0.025 }, (g) => {
    txt('Chat', 30, 80, { font: `800 24px ${SANS}`, fill: C.text }); bubble(g.w - 20, 150, 'Can I book a haircut for tomorrow?', { mine: true, time: '11:59 PM' }); bubble(20, 290, 'Yes! 11 or 4, which works?', { time: '12:00 AM' });
  }));
  at(1960, 440, 0.64, () => terminal({ x: 0, y: 0, w: 600, h: 300, rot: -0.01, title: 'Terminal' }, 'Build me a booking bot', { t: 0 }));
  at(1960, 640, 0.64, () => toggleRow(0, 100, 600, 'Pehle permission (opt-in)', 'Customer says yes first', 1));
  at(1960, 706, 0.64, () => checkRow(0, 100, 600, 'Send me booking updates', 1));
  label('window · phone · terminal · toggle row · light card', 1230, 905);
  section('MARKS: ONE SIMPLE SHAPE EACH, FLAT FILL + GLOW', 1230, 960);
  at(1320, 1130, 0.68, () => lock(0, 0, 1, 0)); at(1500, 1135, 0.62, () => shield(0, 0, 1)); at(1690, 1130, 0.66, () => bubbleIcon(0, 0, 70)); at(1860, 1130, 0.62, () => checkBadge(0, 0, 80));
  at(2040, 1130, 0.7, () => avatar(0, 0, 70, 'YH')); at(2230, 1130, 0.7, () => { person(-44, 0, 36, C.gold); person(44, 0, 36, C.green); });
  at(1355, 1290, 0.8, () => wave(-120, 0, 120, 10, 1, { amp: 40 })); at(1590, 1285, 1, () => { ring(-60, 0, 26, 0.7); ring(0, 0, 26, 0.25, C.gold); });
  at(1790, 1290, 0.8, () => followBtn(0, 0)); at(2010, 1285, 0.9, () => envelope(0, 0, 1, -0.2)); at(2210, 1290, 1, () => pill('SUCCESS', 0, 0, { size: 18, track: 4, h: 40 }));
  label('lock → shield · chat · check · avatar · people · wave · rings · follow · send', 1230, 1390);
  txt('DO  one visual idea per beat · one green word per caption · cards float on the stage, never fill it', 90, 1438, { font: `700 17px ${MONO}`, fill: C.green, track: 1.5 });
  txt('DON\'T  gradients on cards · more than one warm colour · emoji · full-width photos · captions below y 1000', 90, 1470, { font: `700 17px ${MONO}`, fill: C.clay, track: 1.5 });
}
