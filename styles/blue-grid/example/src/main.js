// Boot: fonts → script + timing → captions → shots. Then draw(t) renders film time t (pure function of t).
// window.OP is the API tools/capture.mjs drives: ready, bootError, duration(), draw(t), frame(t, q), cues(), shots().
import { W, H, SC, MONO, C, THEME, setCtx, ctx, clamp, lerp, eo, eio, txt, rr, T, loadTiming, buildCaptions, drawCaption, captionList, talking } from './core/lib.js';
import { buildShots } from './shots.js';
import { bg, header, handle, avatar, styleSheet, cover } from './core/kit.js';

const CHAR = new Image(); CHAR.src = 'assets/sagar.png';
// Sagar, the explainer: big, bottom-right, bobbing while he talks, mouth follows the voice
function explainer(t) {
  if (!CHAR.complete || !CHAR.naturalWidth) return;
  const hh = 480, sc = hh / CHAR.naturalHeight, ww = CHAR.naturalWidth * sc;
  const k = clamp(t / 0.5), slide = (1 - eo(k)) * 160, mouth = talking(t);
  const bob = Math.sin(t * 2.6) * 3 + mouth * 2, sway = Math.sin(t * 1.3) * 0.012;
  const x = 446, y = 1280 - hh + 28 + bob + slide;
  ctx.save(); ctx.translate(x + ww / 2, y + hh); ctx.rotate(sway); ctx.translate(-ww / 2, -hh);
  ctx.shadowColor = 'rgba(10,12,60,0.28)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
  ctx.drawImage(CHAR, 0, 0, ww, hh); ctx.shadowColor = 'transparent';
  // talking mouth (drawn over the closed mouth), coordinates in the 2.5x cut-out
  const mx = MOUTH.x * sc, my = MOUTH.y * sc, mw = MOUTH.w * sc;
  ctx.fillStyle = '#7A2E2A'; ctx.beginPath(); ctx.ellipse(mx, my, mw, (1.5 + 9 * mouth) * sc, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  rr(x + ww / 2 - 46, 1238, 92, 28, 14); ctx.fillStyle = '#16171D'; ctx.fill(); txt('SAGAR', x + ww / 2, 1253, { font: `800 15px ${MONO}`, fill: '#C6FF3D', align: 'center' });
}
const MOUTH = { x: 228, y: 280, w: 11 };
const cv = document.getElementById('cv');
setCtx(cv.getContext('2d'));
const OP = (window.OP = { ready: false });

function draw(t) {
  t = clamp(t, 0, T.dur - 1e-4);
  ctx.setTransform(SC, 0, 0, SC, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; ctx.filter = 'none';
  const S = OP._shots; let i = S.length - 1; while (i > 0 && S[i].at > t) i--;
  const sh = S[i], end = i < S.length - 1 ? S[i + 1].at : T.dur, d = end - sh.at, lt = t - sh.at;
  // the stage colour CUTS with the shot (paper / blue / red); cards ease in on top of it.
  const theme = sh.theme || 'paper';
  bg(theme);
  const fi = sh.fadeIn ?? 0.18;
  const aIn = fi ? eo(clamp(lt / fi)) : 1;
  const drift = 1 + (sh.zoom ?? 0.02) * eio(clamp(lt / d));
  const [cx, cy] = sh.cam || [360, 640];
  ctx.save();
  ctx.globalAlpha = aIn;
  ctx.translate(cx, cy); ctx.scale(drift, drift); ctx.translate(-cx, -cy + (1 - aIn) * 18);
  sh.draw(lt, d, t);
  ctx.restore();
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; ctx.filter = 'none';
  header(theme, sh.num ?? i + 1, sh.sec || '', sh.label || '', sh.value || '');
  handle(theme, OP.script.handle || '');
  const blink = (t % 3.7) < 0.12 ? 1 : 0;
  if (sh.avatar !== false) explainer(t);
  drawCaption(t, THEME[theme]);
  // no fade in (the hook starts sharp); a short fade out at the very end
  const fade = clamp((T.dur - t) / 0.3);
  if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

(async () => {
  try {
    await new Promise((r) => (CHAR.complete ? r() : (CHAR.onload = r, CHAR.onerror = r)));
    await Promise.all(['500 20px Inter', '600 20px Inter', '700 20px Inter', '800 20px Inter', '500 20px "JetBrains Mono"', '700 20px "JetBrains Mono"', 'italic 400 20px "Instrument Serif"'].map((f) => document.fonts.load(f)));
    const script = await (await fetch('script.json', { cache: 'no-store' })).json();
    await loadTiming();
    buildCaptions(script);
    const { shots, cues } = buildShots();
    shots.sort((a, b) => a.at - b.at);
    OP._shots = shots; OP.script = script;
    OP.duration = () => T.dur;
    OP.draw = draw;
    OP.frame = (t, q = 0.92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
    OP.shots = () => shots.map((s, i) => ({ id: s.id, at: +s.at.toFixed(3), end: +(i < shots.length - 1 ? shots[i + 1].at : T.dur).toFixed(3), note: s.note || '' }));
    OP.captions = () => captionList().map((c) => ({ s: +c.s.toFixed(3), e: +c.e.toFixed(3), text: c.words.map((w) => (w.hi ? '*' : '') + w.txt).join(' ') }));
    OP.cues = () => cues.slice().sort((a, b) => a.t - b.t);
    OP.cover = () => { const sc = document.createElement('canvas'); sc.width = 1080; sc.height = 1920; const prev = ctx; const c2 = sc.getContext('2d'); c2.scale(SC, SC); setCtx(c2); try { cover(OP.script.cover || { lines: [OP.script.title.replace(' #shorts', '')] }, OP.script.handle || ''); if (CHAR.complete) { const hh = 430, ww = CHAR.naturalWidth * hh / CHAR.naturalHeight; c2.drawImage(CHAR, 440, 1280 - hh + 40, ww, hh); } } finally { setCtx(prev); } return sc.toDataURL('image/jpeg', 0.93); };
    OP.sheet = () => { const sc = document.createElement('canvas'); sc.width = 2400; sc.height = 1500; const prev = ctx; setCtx(sc.getContext('2d')); try { styleSheet(); } finally { setCtx(prev); } return sc.toDataURL('image/png'); };
    OP.ready = true;
    // preview mode (not capture): play in real time, ?t=12.3 to hold a frame
    const q = new URLSearchParams(location.search);
    if (!q.has('capture')) {
      if (q.has('t')) draw(+q.get('t'));
      else {
        const audio = new Audio('data/mix.wav'); let t0 = null;
        const btn = document.getElementById('play'); btn.hidden = false;
        btn.onclick = () => { btn.hidden = true; t0 = performance.now(); audio.currentTime = 0; audio.play().catch(() => {}); };
        const loop = (now) => { const t = t0 == null ? 0 : (now - t0) / 1000; draw(t0 == null ? 0 : t); if (t0 != null && t > T.dur) { t0 = null; btn.hidden = false; } requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    }
  } catch (e) { OP.bootError = String(e && e.stack || e); console.error(e); }
})();
