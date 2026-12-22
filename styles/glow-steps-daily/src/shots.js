// DAY 3: click-to-lead leaks. Glow Steps look: dark emerald stage, floating cards, one green word.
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


  const row=(x,y,w,term,clicks,cost,conv,k,bad)=>{ if(k<=0) return; ctx.save(); ctx.globalAlpha*=clamp(k); rr(x,y,w,64,12); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=bad?C.clay:C.line; ctx.lineWidth=bad?2:1.2; ctx.stroke();
    txt(term,x+18,y+40,{font:`700 22px ${SANS}`,fill:bad?C.clay:C.text}); txt(clicks,x+w-250,y+40,{font:`500 18px ${MONO}`,fill:C.sub}); txt(cost,x+w-165,y+40,{font:`700 20px ${MONO}`,fill:C.text}); txt(conv,x+w-50,y+40,{font:`800 22px ${MONO}`,fill:bad?C.clay:C.green,align:'right'}); ctx.restore(); };


  const big=(t,x,y,c,size,a=1,al='center')=>txt(t,x,y,{font:`800 ${size}px ${SANS}`,fill:c,align:al,track:-4,alpha:a});
  // 0 EXTREME HOOK: 14 lead notifications rapid-fire, then every call fails, then 0 SALES slam
  shot(0, [['Fourteen'], ['calls'], ['Zero'], ['Why']], { zoom: 0.07, glow: 0.9 }, (lt, d, t, w) => {
    const names = ['Priya', 'Rahul', 'Amit', 'Sneha', 'Vikas', 'Neha', 'Karan', 'Pooja', 'Rohit', 'Anjali', 'Manoj', 'Ritu', 'Sahil', 'Divya'];
    const fails = ['Wrong number', 'Not interested', 'Did not pick up', 'Busy, call later', 'Just asking price', 'Switched off', 'Who is this?'];
    const zk = eo(seg(lt, w[2] - 0.05, w[2] + 0.2));
    const shake = lt > w[2] && lt < w[2] + 0.5 ? (1 - (lt - w[2]) / 0.5) * 9 : 0;
    ctx.save(); ctx.translate(Math.sin(lt * 90) * shake, Math.cos(lt * 77) * shake);
    names.forEach((n, i) => {
      const t0 = 0.08 + i * 0.1, k = eob(seg(lt, t0, t0 + 0.14)); if (k <= 0) return;
      const failK = eo(seg(lt, w[1] + i * 0.05, w[1] + 0.15 + i * 0.05)), y = 150 + i * 60;
      ctx.save(); ctx.globalAlpha *= clamp(k) * (1 - 0.72 * zk); ctx.translate(0, (1 - clamp(k)) * -30);
      rr(50, y, 620, 52, 12); ctx.fillStyle = C.panel2; ctx.fill(); ctx.strokeStyle = failK > 0.5 ? C.clay : C.green; ctx.lineWidth = 2; ctx.stroke();
      circle(80, y + 26, 9); ctx.fillStyle = failK > 0.5 ? C.clay : C.green; ctx.fill();
      txt('NEW LEAD · ' + n, 104, y + 33, { font: `700 20px ${SANS}`, fill: C.text });
      if (failK > 0) txt(fails[i % fails.length], 650, y + 33, { font: `700 18px ${MONO}`, fill: C.clay, align: 'right', alpha: clamp(failK) });
      ctx.restore();
    });
    ctx.restore();
    if (zk > 0) { ctx.save(); ctx.globalAlpha *= clamp(zk); ctx.fillStyle = 'rgba(232,80,50,' + (0.35 * (1 - clamp((lt - w[2]) / 0.4))) + ')'; ctx.fillRect(0, -90, 720, 1280); ctx.restore();
      ctx.save(); ctx.globalAlpha *= clamp(zk); ctx.translate(360, 560); const sc = 1.6 - 0.6 * eob(seg(lt, w[2] - 0.05, w[2] + 0.3)); ctx.scale(sc, sc); big('0', 0, 70, C.clay, 330); txt('SALES', 0, 150, { font: `800 56px ${MONO}`, fill: C.text, align: 'center', track: 10 }); ctx.restore(); }
    K.tag('WHY?!', 360, 960, { k: eob(seg(lt, w[3] - 0.05, w[3] + 0.25)), color: C.clay });
  }, [[1, 'tock', 0.5], [2, 'thud', 1.0], [3, 'pop', 0.6]]);
  for (let i = 0; i < 14; i++) cue(0.08 + i * 0.1, 'pop', { gain: 0.32 });

  // 1 ad is fine
  shot(1, [['Ramesh'], ['broken'], ['not']], {}, (lt, d, t, w) => {
    K.win({ x: 60, y: 400, w: 600, h: 380, title: 'ramesh · ad report', a: eo(seg(lt, 0, 0.3)) }, () => {
      txt('AD PERFORMANCE', 28, 40, { font: `500 14px ${MONO}`, fill: C.sub, track: 2 });
      [['CTR', '2.1%'], ['LEADS', '14'], ['CPL', '₹120']].forEach((r, i) => { const k = eo(seg(lt, 0.2 + i * 0.15, 0.5 + i * 0.15)); ctx.save(); ctx.globalAlpha *= k; rr(24 + i * 190, 70, 176, 120, 16); ctx.fillStyle = C.panel2; ctx.fill(); txt(r[0], 112 + i * 190, 110, { font: `500 14px ${MONO}`, fill: C.sub, align: 'center' }); txt(r[1], 112 + i * 190, 165, { font: `800 44px ${SANS}`, fill: C.green, align: 'center' }); ctx.restore(); });
      const k = eob(seg(lt, w[2] - 0.1, w[2] + 0.3)); ctx.save(); ctx.globalAlpha *= clamp(k); txt('✓ AD IS FINE', 300, 300, { font: `800 52px ${SANS}`, fill: C.green, align: 'center' }); ctx.restore();
    });
  }, [[0, 'pop', 0.5], [1, 'thud', 0.5], [2, 'ding', 0.6]]);

  // 2 leak after click
  shot(2, [['leak'], ['three']], { zoom: 0.05 }, (lt, d, t, w) => {
    K.statCallout(360, 560, '3 LEAKS', 'AFTER THE CLICK', { k: eob(seg(lt, w[0] - 0.2, w[0] + 0.4)), bigSize: 120 });
  }, [[0, 'whoosh', 0.5], [1, 'ding', 0.6]]);

  // 3 leak one: default form
  shot(3, [['Leak'], ['default'], ['tap'], ['accident']], {}, (lt, d, t, w) => {
    K.pill('LEAK 1', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)), color: C.clay });
    K.phone({ x: 190, y: 380, w: 340, h: 600, rot: 0.015, a: eo(seg(lt, 0, 0.3)) }, (g) => {
      txt('MORE VOLUME', g.w / 2, 60, { font: `700 18px ${MONO}`, fill: C.gold, align: 'center', track: 2 });
      ['Name', 'Phone', 'City'].forEach((n, i) => { rr(24, 100 + i * 80, g.w - 48, 60, 12); ctx.fillStyle = C.panel2; ctx.fill(); txt(n + ' ✓', 44, 138 + i * 80, { font: `600 20px ${SANS}`, fill: C.sub }); });
      const k = eob(seg(lt, w[2] - 0.1, w[2] + 0.2)); rr(24, 360, g.w - 48, 70, 35); ctx.fillStyle = C.green; ctx.fill(); txt('SUBMIT', g.w / 2, 405, { font: `800 26px ${SANS}`, fill: '#04130A', align: 'center' });
      ctx.save(); ctx.globalAlpha *= clamp(k); circle(g.w / 2 + 40, 420, 22 * clamp(k)); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fill(); ctx.restore();
      txt('1 TAP = LEAD', g.w / 2, 500, { font: `800 30px ${SANS}`, fill: C.clay, align: 'center', alpha: eo(seg(lt, w[3] - 0.1, w[3] + 0.3)) });
    });
  }, [[1, 'tock', 0.4], [2, 'pop', 0.5], [3, 'thud', 0.6]]);

  // 4 fix: higher intent
  shot(4, [['Fix'], ['Higher'], ['review'], ['fewer']], {}, (lt, d, t, w) => {
    K.pill('FIX 1', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 400, w: 600, h: 420, title: 'form type', a: eo(seg(lt, 0, 0.3)) }, () => {
      const sw = eo(seg(lt, w[1], w[1] + 0.4));
      [['More volume', 0], ['Higher intent', 1]].forEach(([n, on], i) => { const hot = on ? sw : 1 - sw; rr(24, 30 + i * 110, 552, 92, 16); ctx.fillStyle = C.panel2; ctx.fill(); ctx.strokeStyle = hot > 0.5 ? C.green : C.line; ctx.lineWidth = 2; ctx.stroke(); txt(n, 50, 90 + i * 110, { font: `700 30px ${SANS}`, fill: hot > 0.5 ? C.green : C.sub }); circle(530, 76 + i * 110, 14); ctx.fillStyle = hot > 0.5 ? C.green : C.line; ctx.fill(); });
      const k = eob(seg(lt, w[2] - 0.1, w[2] + 0.3)); ctx.save(); ctx.globalAlpha *= clamp(k); rr(24, 260, 552, 90, 16); ctx.fillStyle = C.greenDeep; ctx.fill(); txt('+ REVIEW STEP', 300, 318, { font: `800 34px ${SANS}`, fill: C.green, align: 'center' }); ctx.restore();
    });
  }, [[1, 'switch', 0.5], [2, 'pop', 0.5], [3, 'ding', 0.5]]);

  // 5 leak two: slow page
  shot(5, [['Leak'], ['slow'], ['three'], ['thirty']], {}, (lt, d, t, w) => {
    K.pill('LEAK 2', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)), color: C.clay });
    K.win({ x: 60, y: 400, w: 600, h: 400, title: 'ramesh-photos.in', a: eo(seg(lt, 0, 0.3)) }, () => {
      const p = eo(seg(lt, w[1], w[3])); const secs = (1 + 2 * p).toFixed(1);
      big(secs + 's', 300, 150, p > 0.5 ? C.clay : C.text, 110);
      rr(40, 200, 520, 18, 9); ctx.fillStyle = C.line; ctx.fill(); rr(40, 200, 520 * p, 18, 9); ctx.fillStyle = p > 0.5 ? C.clay : C.green; ctx.fill();
      const k = eob(seg(lt, w[3] - 0.1, w[3] + 0.3)); ctx.save(); ctx.globalAlpha *= clamp(k); txt('+32% BOUNCE', 300, 320, { font: `800 56px ${SANS}`, fill: C.clay, align: 'center' }); ctx.restore();
    });
  }, [[1, 'tock', 0.4], [3, 'thud', 0.7]]);

  // 6 fix: light page
  shot(6, [['Fix'], ['Compress'], ['light']], {}, (lt, d, t, w) => {
    K.pill('FIX 2', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 400, w: 600, h: 360, title: 'page weight', a: eo(seg(lt, 0, 0.3)) }, () => {
      const p = eo(seg(lt, w[1], w[1] + 0.8)); txt('IMAGES', 28, 50, { font: `500 14px ${MONO}`, fill: C.sub, track: 2 });
      big(Math.round(lerp(8.4, 1.2, p) * 10) / 10 + ' MB', 300, 160, C.green, 100);
      rr(40, 210, 520, 18, 9); ctx.fillStyle = C.line; ctx.fill(); rr(40, 210, 520 * lerp(0.95, 0.15, p), 18, 9); ctx.fillStyle = C.green; ctx.fill();
      txt('EXAMPLE', 572, 50, { font: `500 12px ${MONO}`, fill: C.faint, align: 'right' });
    });
  }, [[1, 'swish', 0.4], [2, 'ding', 0.5]].map((c) => c[1] === 'swish' ? [c[0], 'whoosh', 0.4] : c));

  // 7 leak three: nobody called back
  shot(7, [['Leak'], ['Nobody'], ['two'], ['hired']], {}, (lt, d, t, w) => {
    K.pill('LEAK 3', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)), color: C.clay });
    K.win({ x: 60, y: 400, w: 600, h: 470, title: 'whatsapp', a: eo(seg(lt, 0, 0.3)) }, () => {
      const k1 = eob(seg(lt, w[1] - 0.3, w[1] + 0.2)); ctx.save(); ctx.globalAlpha *= clamp(k1); rr(24, 30, 380, 70, 18); ctx.fillStyle = C.panel2; ctx.fill(); txt('Hi, wedding shoot rates?', 44, 74, { font: `600 22px ${SANS}`, fill: C.text }); ctx.restore();
      const k2 = eo(seg(lt, w[2] - 0.2, w[2] + 0.4)); ctx.save(); ctx.globalAlpha *= k2; big('2 DAYS', 300, 220, C.clay, 90); txt('LATER...', 300, 260, { font: `700 24px ${MONO}`, fill: C.sub, align: 'center', track: 4 }); ctx.restore();
      const k3 = eob(seg(lt, w[3] - 0.1, w[3] + 0.3)); ctx.save(); ctx.globalAlpha *= clamp(k3); rr(160, 310, 416, 80, 18); ctx.fillStyle = C.greenDeep; ctx.fill(); txt('Booked someone else 🙂', 180, 360, { font: `700 24px ${SANS}`, fill: C.green }); ctx.restore();
    });
  }, [[1, 'pop', 0.4], [2, 'tock', 0.5], [3, 'thud', 0.7]]);

  // 8 fix: same day
  shot(8, [['Fix'], ['same'], ['question']], {}, (lt, d, t, w) => {
    K.pill('FIX 3', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.statCallout(360, 600, 'SAME DAY', 'REPLY + 1 QUESTION', { k: eob(seg(lt, w[1] - 0.2, w[1] + 0.4)), bigSize: 100 });
    K.tag('BUDGET? DATE? CITY?', 360, 800, { k: eob(seg(lt, w[2], w[2] + 0.3)) });
  }, [[1, 'ding', 0.5], [2, 'pop', 0.4]]);

  // 9 not a win
  shot(9, [['Fourteen'], ['win'], ['Customers']], { zoom: 0.05 }, (lt, d, t, w) => {
    big('14 LEADS', 360, 520, C.sub, 100, eo(seg(lt, 0, 0.2))); 
    const k = eob(seg(lt, w[1] - 0.1, w[1] + 0.3)); ctx.save(); ctx.globalAlpha *= clamp(k); txt('≠ WIN', 360, 660, { font: `800 100px ${SANS}`, fill: C.clay, align: 'center' }); ctx.restore();
    K.tag('CUSTOMERS = WIN', 360, 800, { k: eob(seg(lt, w[2], w[2] + 0.3)) });
  }, [[1, 'thud', 0.6], [2, 'ding', 0.6]]);

  // 10 question
  shot(10, [['leak'], ['Comment']], { fadeOut: 0, glow: 0.8 }, (lt, d, t, w) => {
    K.statCallout(360, 560, '1  2  3 ?', 'WHICH LEAK IS YOURS?', { k: eob(seg(lt, w[0], w[0] + 0.4)), bigSize: 110 });
    K.followBtn(360, 820, 'Follow', eob(seg(lt, w[1], w[1] + 0.3)));
  }, [[0, 'pop'], [1, 'ding', 0.55]]);

  return { shots: S, cues: CUES };
}
