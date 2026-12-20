// DAY 1 (English): why Meta ad leads suddenly drop. Glow Steps look: dark emerald stage, floating cards, one green word.
import { ctx, C, W, H, SANS, MONO, clamp, lerp, seg, eo, eio, eob, txt, rr, circle, L, Le, Wd, T } from './core/lib.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const shot = (i, words, opt, draw, cues = []) => {
    const st = cut(i), w = words.map(([x, ln]) => Wd(x, ln ?? i) - st);
    add({ id: 'S' + String(S.length + 1).padStart(2, '0'), at: st, cam: [360, 640], glow: 0.6, ...opt, draw(lt, d, t) { ctx.save(); ctx.translate(0, 90); draw(lt, d, t, w); ctx.restore(); } });
    cue(st, 'whoosh', { gain: 0.6 });
    cues.forEach(([k, type, g, extra]) => cue(st + w[k], type, { gain: g ?? 0.5, ...(extra || {}) }));
  };
  const adCard = (x, y, w, h, hue, dim = 0, tag = '') => {
    ctx.save(); ctx.globalAlpha *= 1 - dim;
    rr(x, y, w, h, 14); ctx.fillStyle = C.panel2; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.2; ctx.stroke();
    rr(x + 8, y + 8, w - 16, h * 0.52, 10); ctx.fillStyle = hue; ctx.fill();
    rr(x + 10, y + h * 0.68, w * 0.6, 8, 4); ctx.fillStyle = C.line; ctx.fill();
    rr(x + 10, y + h * 0.68 + 16, w * 0.4, 7, 3.5); ctx.fillStyle = C.line; ctx.fill();
    if (tag) txt(tag, x + 10, y + h - 12, { font: `500 10px ${MONO}`, fill: C.sub });
    ctx.restore();
  };

  // 1 HOOK: leads chart falls
  shot(0, [['Yesterday'], ['cold'], ['Meta']], { zoom: 0.045, glow: 0.55 }, (lt, d, t, w) => {
    K.win({ x: 60, y: 370, w: 600, h: 470, rot: -0.01, title: 'ads manager · leads per day', a: eo(seg(lt, 0, 0.3)) }, () => {
      const vals = [22, 24, 23, 25, 21, 12, 6], k = eo(seg(lt, w[1] - 0.6, w[1] + 0.5));
      txt('LEADS', 28, 36, { font: `500 14px ${MONO}`, fill: C.sub, track: 2 });
      txt(String(Math.round(lerp(24, 6, k))), 28, 100, { font: `800 72px ${SANS}`, fill: k > 0.5 ? C.clay : C.text, track: -2 });
      txt('EXAMPLE', 572, 36, { font: `500 12px ${MONO}`, fill: C.faint, align: 'right', track: 1.5 });
      vals.forEach((v, i) => { const kk = eo(seg(lt, 0.3 + i * 0.12, 0.7 + i * 0.12)), hh = v * 9.2 * kk, x = 34 + i * 76; rr(x, 420 - hh, 52, hh, 8); ctx.fillStyle = i >= 5 ? C.clay : C.green; ctx.fill(); });
    });
    K.tag('LEADS: COLD', 360, 905, { k: eob(seg(lt, w[1], w[1] + 0.3)), color: C.clay });
  }, [[1, 'thud', 0.6], [2, 'pop', 0.4]]);

  // 2 same budget / audience
  shot(1, [['budget'], ['audience'], ['dropped']], {}, (lt, d, t, w) => {
    K.win({ x: 60, y: 380, w: 600, h: 400, rot: 0.01, title: 'campaign settings', a: eo(seg(lt, 0, 0.3)) }, () => {
      [['Daily budget', '₹500', w[0]], ['Audience', 'Same as before', w[1]]].forEach(([a, b, wt], i) => {
        const y = 24 + i * 100, k = eo(seg(lt, wt - 0.1, wt + 0.25));
        ctx.save(); ctx.globalAlpha *= 0.3 + 0.7 * k; rr(22, y, 556, 82, 16); ctx.fillStyle = C.panel2; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke();
        txt(a, 44, y + 30, { font: `500 17px ${SANS}`, fill: C.sub }); txt(b, 44, y + 62, { font: `800 28px ${SANS}`, fill: C.text }); ctx.restore();
        K.tag('SAME', 540, y + 41, { k: k, a: 1 });
      });
      txt('LEADS', 28, 262, { font: `500 14px ${MONO}`, fill: C.sub, track: 2 });
      txt('24 → 9', 28, 330, { font: `800 60px ${SANS}`, fill: C.clay, track: -1.5, alpha: eo(seg(lt, w[2] - 0.1, w[2] + 0.3)) });
    });
  }, [[0, 'pop'], [1, 'pop'], [2, 'thud', 0.6]]);

  // 3 raising budget is not the fix
  shot(2, [['budget'], ['real']], {}, (lt, d, t, w) => {
    const k = eo(seg(lt, w[0] - 0.2, w[0] + 1.0));
    K.win({ x: 60, y: 400, w: 600, h: 330, title: 'daily budget', a: eo(seg(lt, 0, 0.3)) }, () => {
      txt('₹' + Math.round(lerp(500, 1500, k) / 10) * 10, 30, 90, { font: `800 76px ${SANS}`, fill: C.text, track: -2 });
      rr(30, 150, 540, 14, 7); ctx.fillStyle = C.line; ctx.fill(); rr(30, 150, 540 * (0.25 + 0.5 * k), 14, 7); ctx.fillStyle = C.green; ctx.fill();
      txt('Raising it will not fix this', 30, 220, { font: `500 20px ${SANS}`, fill: C.sub });
    });
    K.tag('NOT THE REAL REASON', 360, 800, { k: eob(seg(lt, w[1], w[1] + 0.3)), color: C.clay });
  }, [[0, 'tock', 0.4], [1, 'thud', 0.5]]);

  // 4 creative is tired
  shot(3, [['problem'], ['creative'], ['tired']], {}, (lt, d, t, w) => {
    K.phone({ x: 190, y: 340, w: 340, h: 600, rot: 0.02, a: eo(seg(lt, 0, 0.3)) }, (g) => {
      rr(20, 80, g.w - 40, 280, 16); ctx.fillStyle = C.greenDeep; ctx.fill();
      txt('Your best ad', g.w / 2, 200, { font: `800 30px ${SANS}`, fill: C.text, align: 'center' });
      txt('Day 21', g.w / 2, 240, { font: `500 18px ${MONO}`, fill: C.sub, align: 'center' });
      rr(20, 390, g.w - 40, 12, 6); ctx.fillStyle = C.line; ctx.fill(); rr(20, 414, g.w * 0.5, 10, 5); ctx.fillStyle = C.line; ctx.fill();
      txt('Zzz', g.w - 70, 120, { font: `800 44px ${SANS}`, fill: C.clay, alpha: eo(seg(lt, w[2], w[2] + 0.3)) });
    });
    K.tag('CREATIVE: TIRED', 360, 1000, { k: eob(seg(lt, w[2], w[2] + 0.3)), color: C.clay });
  }, [[1, 'pop'], [2, 'thud', 0.5]]);

  // 5 name
  shot(4, [['called'], ['fatigue']], { zoom: 0.05 }, (lt, d, t, w) => {
    K.statCallout(360, 600, 'FATIGUE', 'CREATIVE · META ADS TERM', { k: eob(seg(lt, w[1] - 0.2, w[1] + 0.4)), bigSize: 96 });
    K.pill('META ADS TERM', 360, 400, { size: 18, k: eob(seg(lt, w[0], w[0] + 0.3)) });
  }, [[0, 'pop'], [1, 'ding', 0.55]]);

  // 6 frequency counter
  shot(5, [['Frequency'], ['person'], ['times']], {}, (lt, d, t, w) => {
    const k = eo(seg(lt, w[2] - 0.3, w[2] + 1.6)), n = 1 + Math.floor(k * 6.99);
    K.statCallout(360, 560, n + '.0', 'FREQUENCY · TIMES SEEN', { k: eob(seg(lt, w[0], w[0] + 0.4)), bigSize: 130 });
    for (let i = 0; i < 7; i++) { const kk = eob(seg(lt, w[1] + i * 0.18, w[1] + i * 0.18 + 0.3)); if (kk > 0) K.person(90 + i * 90, 820, 24, i < n ? (i > 3 ? C.clay : C.green) : C.line, kk); }
  }, [[0, 'pop'], [2, 'tock', 0.4]]);

  // 7 same ad again and again, ignored
  shot(6, [['same'], ['again'], ['ignoring']], {}, (lt, d, t, w) => {
    for (let i = 0; i < 4; i++) { const k = eob(seg(lt, w[1] + i * 0.3 - 0.2, w[1] + i * 0.3 + 0.2)); ctx.save(); ctx.globalAlpha *= clamp(k); adCard(60 + i * 152, 440 - (1 - clamp(k)) * 24, 130, 220, C.greenDeep, i * 0.22, 'SEEN x' + (i + 1)); ctx.restore(); }
    K.tag('IGNORED', 360, 780, { k: eob(seg(lt, w[2], w[2] + 0.3)), color: C.clay });
  }, [[1, 'pop', 0.4], [2, 'thud', 0.5]]);

  // 8 delivery column
  shot(7, [['Delivery'], ['Creative']], {}, (lt, d, t, w) => {
    K.win({ x: 50, y: 400, w: 620, h: 380, title: 'ads manager', a: eo(seg(lt, 0, 0.3)) }, () => {
      txt('AD', 28, 30, { font: `500 13px ${MONO}`, fill: C.sub, track: 2 }); txt('DELIVERY', 360, 30, { font: `500 13px ${MONO}`, fill: C.sub, track: 2 });
      [['Reel · Offer', 'Active', 0], ['Reel · Offer v2', 'Creative Fatigue', 1], ['Image · Offer', 'Active', 0]].forEach(([n, s, bad], i) => {
        const y = 50 + i * 86; rr(18, y, 584, 70, 14); ctx.fillStyle = bad && seg(lt, w[1], w[1] + 0.3) > 0 ? '#2A1712' : C.panel2; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke();
        txt(n, 38, y + 41, { font: `700 20px ${SANS}`, fill: C.text });
        if (!bad || seg(lt, w[1], w[1] + 0.3) > 0) txt(s.toUpperCase(), 360, y + 41, { font: `700 15px ${MONO}`, fill: bad ? C.clay : C.green, track: 1 });
      });
    });
  }, [[0, 'pop'], [1, 'thud', 0.5]]);

  // 9 ten hooks, grouped as one (lines 8-9)
  shot(8, [['ten', 8], ['almost', 9], ['learns', 9]], {}, (lt, d, t, w) => {
    const k = eio(seg(lt, w[1] + 0.2, w[1] + 1.2));
    for (let i = 0; i < 10; i++) { const x0 = 60 + (i % 5) * 124, y0 = 400 + Math.floor(i / 5) * 190, kk = eob(seg(lt, w[0] + i * 0.1 - 0.1, w[0] + i * 0.1 + 0.25));
      if (kk <= 0) continue; ctx.save(); ctx.globalAlpha *= clamp(kk) * (i ? 1 - 0.5 * k : 1); adCard(lerp(x0, 290, k), lerp(y0, 440, k), 108, 170, C.greenDeep, 0, 'HOOK ' + (i + 1)); ctx.restore(); }
    K.tag('SEEN AS 1 CREATIVE', 360, 860, { k: eob(seg(lt, w[1] + 1.0, w[1] + 1.3)), color: C.clay });
  }, [[0, 'pop', 0.4], [1, 'slide', 0.5, { dur: 0.9 }], [2, 'thud', 0.4]]);

  // 10 Meta says: different creatives
  shot(10, [['Meta'], ['different']], {}, (lt, d, t, w) => {
    K.pill('META RECOMMENDS', 360, 380, { size: 18, k: eob(seg(lt, w[0], w[0] + 0.3)) });
    [['PROBLEM', C.clay], ['PROOF', C.green], ['OFFER', C.gold]].forEach(([n, c], i) => { const k = eob(seg(lt, w[1] + i * 0.2, w[1] + i * 0.2 + 0.3)); if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp(k); rr(70 + i * 200, 470, 180, 260, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); rr(84 + i * 200, 484, 152, 120, 12); ctx.fillStyle = c; ctx.globalAlpha *= 0.35; ctx.fill(); ctx.globalAlpha = clamp(k); txt(n, 160 + i * 200, 670, { font: `700 18px ${MONO}`, fill: C.text, align: 'center', track: 2 }); ctx.restore(); } });
  }, [[0, 'pop'], [1, 'pop', 0.5]]);

  // 11 three fixes, then step 1 frequency (line 11)
  shot(11, [['three'], ['First'], ['frequency']], { zoom: 0.03 }, (lt, d, t, w) => {
    const ph = seg(lt, w[1] - 0.15, w[1] + 0.1);
    ctx.save(); ctx.globalAlpha *= 1 - ph;
    ['FREQUENCY', 'ANGLE', 'FORMAT'].forEach((lb, n) => K.stepTile(155 + n * 205, 640, n + 1, lb, { k: seg(lt, w[0] - 0.1 + n * 0.17, w[0] + 0.3 + n * 0.17) }));
    ctx.restore();
    if (ph > 0) { ctx.save(); ctx.globalAlpha *= ph;
      K.stepPill(1, 3, 360, 302, 1);
      K.win({ x: 60, y: 356, w: 600, h: 330, title: 'check every week' }, () => {
        txt('Frequency', 30, 80, { font: `800 52px ${SANS}`, fill: C.text, track: -1 }); txt('Above 3? Swap the creative.', 30, 130, { font: `500 22px ${SANS}`, fill: C.sub });
        K.toggleRow(22, 220, 556, 'Refresh creative', 'when frequency climbs', eo(seg(lt, w[2], w[2] + 0.3)));
      }); ctx.restore(); }
  }, [[0, 'pop'], [1, 'whoosh', 0.4], [2, 'switch', 0.5]]);

  // 12 step 2
  shot(12, [['Second'], ['angle'], ['problem'], ['offer']], {}, (lt, d, t, w) => {
    K.stepPill(2, 3, 360, 302, eob(seg(lt, 0.05, 0.35)));
    [['PROBLEM', C.clay, w[2]], ['PROOF', C.green, w[2] + 0.5], ['OFFER', C.gold, w[3]]].forEach(([n, c, wt], i) => { const k = eob(seg(lt, wt - 0.1, wt + 0.3)); if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp(k); rr(60 + i * 205, 400, 190, 280, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); txt('ANGLE ' + (i + 1), 155 + i * 205, 450, { font: `500 14px ${MONO}`, fill: C.sub, align: 'center', track: 2 }); txt(n, 155 + i * 205, 560, { font: `800 26px ${SANS}`, fill: c, align: 'center' }); ctx.restore(); } });
    K.tag('NEW ANGLE EVERY WEEK', 360, 780, { k: eob(seg(lt, w[1], w[1] + 0.3)) });
  }, [[1, 'pop'], [2, 'pop', 0.45], [3, 'ding', 0.5]]);

  // 13 step 3
  shot(13, [['Third'], ['video'], ['image'], ['carousel']], {}, (lt, d, t, w) => {
    K.stepPill(3, 3, 360, 302, eob(seg(lt, 0.05, 0.35)));
    [['VIDEO', w[1]], ['IMAGE', w[2]], ['CAROUSEL', w[3]]].forEach(([n, wt], i) => { const k = eob(seg(lt, wt - 0.1, wt + 0.3)); if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp(k); rr(60 + i * 205, 400, 190, 250, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.stroke(); if (i === 0) { ctx.beginPath(); ctx.moveTo(135 + i * 205, 470); ctx.lineTo(135 + i * 205, 530); ctx.lineTo(185 + i * 205, 500); ctx.closePath(); ctx.fillStyle = C.green; ctx.fill(); } else { rr(110 + i * 205, 470, 90, 70, 10); ctx.fillStyle = C.green; ctx.globalAlpha *= 0.5; ctx.fill(); ctx.globalAlpha = clamp(k); } txt(n, 155 + i * 205, 600, { font: `700 18px ${MONO}`, fill: C.text, align: 'center', track: 2 }); ctx.restore(); } });
  }, [[1, 'pop', 0.45], [2, 'pop', 0.45], [3, 'ding', 0.5]]);

  // 14 recap
  shot(14, [['fewer'], ['different']], {}, (lt, d, t, w) => {
    K.win({ x: 50, y: 420, w: 300, h: 300, rot: -0.02, title: 'fewer ads', a: eo(seg(lt, w[0] - 0.2, w[0] + 0.2)) }, () => { [0, 1, 2].forEach((i) => adCard(30 + i * 8, 30 + i * 8, 130, 190, C.faint)); K.tag('SAME', 150, 240, { color: C.clay }); });
    K.win({ x: 370, y: 420, w: 300, h: 300, rot: 0.02, title: 'different ads', edge: C.green, a: eo(seg(lt, w[1] - 0.2, w[1] + 0.2)) }, () => { [C.green, C.clay, C.gold].forEach((c, i) => adCard(24 + i * 88, 40, 80, 170, c)); K.tag('WINS', 150, 240, { }); });
  }, [[0, 'tock', 0.4], [1, 'ding', 0.6]]);

  // 15 question
  shot(15, [['old'], ['Comment']], { fadeOut: 0, glow: 0.8 }, (lt, d, t, w) => {
    K.statCallout(360, 560, '? DAYS', 'AGE OF YOUR OLDEST ACTIVE AD', { k: eob(seg(lt, w[0], w[0] + 0.4)), bigSize: 110 });
    K.followBtn(360, 820, 'Follow', eob(seg(lt, w[1], w[1] + 0.3)));
  }, [[0, 'pop'], [1, 'ding', 0.55]]);

  return { shots: S, cues: CUES };
}
