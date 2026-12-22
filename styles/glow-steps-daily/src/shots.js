// DAY 2: Google Ads search terms report / negative keywords. Glow Steps look: dark emerald stage, floating cards, one green word.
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

  // 0 HOOK: money burning, huge
  shot(0, [['charging'], ['searches'], ['wanted']], { zoom: 0.06, glow: 0.9 }, (lt, d, t, w) => {
    const k = eob(seg(lt, 0, 0.18));
    const amt = Math.round(lerp(0, 4850, eo(seg(lt, 0.05, 2.2))) / 10) * 10;
    ctx.save(); ctx.globalAlpha *= clamp(k);
    txt('₹' + amt.toLocaleString('en-IN'), 360, 520, { font: `800 150px ${SANS}`, fill: C.clay, align: 'center', track: -4 });
    txt('WASTED THIS MONTH', 360, 600, { font: `700 30px ${MONO}`, fill: C.text, align: 'center', track: 4 });
    ctx.restore();
    K.tag('EXAMPLE', 360, 690, { k: eob(seg(lt, 0.6, 0.9)), a: 0.7 });
    K.win({ x: 110, y: 780, w: 500, h: 150, rot: -0.02, title: 'google · search', a: eo(seg(lt, w[1] - 0.3, w[1] + 0.2)) }, () => { rr(24, 50, 452, 56, 28); ctx.fillStyle = C.panel2; ctx.fill(); txt('free photo editor', 52, 86, { font: `600 24px ${SANS}`, fill: C.text }); });
  }, [[0, 'thud', 0.7], [1, 'pop', 0.4]]);

  // 1 meet Ramesh
  shot(1, [['Ramesh'], ['wedding'], ['Ads']], {}, (lt, d, t, w) => {
    K.win({ x: 60, y: 380, w: 600, h: 420, rot: 0.015, title: 'ramesh photography', a: eo(seg(lt, 0, 0.3)) }, () => {
      const k = eob(seg(lt, w[0] - 0.1, w[0] + 0.3));
      ctx.save(); ctx.globalAlpha *= clamp(k); circle(110, 110, 56); ctx.fillStyle = C.greenDeep; ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 3; ctx.stroke();
      rr(80, 92, 60, 40, 8); ctx.fillStyle = C.green; ctx.fill(); circle(110, 112, 12); ctx.fillStyle = '#04130A'; ctx.fill();
      txt('RAMESH', 200, 100, { font: `800 44px ${SANS}`, fill: C.text, track: -1 }); txt('wedding photographer', 200, 140, { font: `500 22px ${SANS}`, fill: C.sub }); ctx.restore();
      const k2 = eo(seg(lt, w[2] - 0.1, w[2] + 0.3)); ctx.save(); ctx.globalAlpha *= k2; rr(24, 230, 552, 130, 16); ctx.fillStyle = C.panel2; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke(); txt('GOOGLE ADS BUDGET', 44, 272, { font: `500 14px ${MONO}`, fill: C.sub, track: 2 }); txt('₹5,000 / month', 44, 330, { font: `800 44px ${SANS}`, fill: C.green }); ctx.restore();
    });
  }, [[0, 'pop', 0.5], [1, 'tock', 0.4], [2, 'ding', 0.4]]);

  // 2 joke: congratulations, a click
  shot(2, [['searched'], ['congratulations'], ['who']], {}, (lt, d, t, w) => {
    K.win({ x: 90, y: 350, w: 540, h: 150, rot: -0.02, title: 'google · search', a: eo(seg(lt, 0, 0.25)) }, () => { rr(24, 50, 492, 56, 28); ctx.fillStyle = C.panel2; ctx.fill(); txt('free photo editor', 52, 86, { font: `600 24px ${SANS}`, fill: C.text }); });
    const k = eob(seg(lt, w[1] - 0.1, w[1] + 0.35));
    if (k > 0) { ctx.save(); ctx.globalAlpha *= clamp(k); ctx.translate(360, 640); ctx.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); rr(-250, -80, 500, 160, 24); ctx.fillStyle = C.greenDeep; ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 3; ctx.stroke(); txt('🎉 CONGRATS!', 0, -10, { font: `800 44px ${SANS}`, fill: C.green, align: 'center' }); txt('1 click · ₹40', 0, 45, { font: `600 26px ${MONO}`, fill: C.text, align: 'center' }); ctx.restore(); }
    txt('FROM WHO?!', 360, 880, { font: `800 72px ${SANS}`, fill: C.clay, align: 'center', alpha: eo(seg(lt, w[2], w[2] + 0.25)) });
  }, [[0, 'type', 0.4], [1, 'ding', 0.6], [2, 'thud', 0.7]]);

  // 3 fourteen clicks zero customers
  shot(3, [['Fourteen'], ['Zero'], ['vibes']], { zoom: 0.05 }, (lt, d, t, w) => {
    const a = eob(seg(lt, w[0] - 0.1, w[0] + 0.3)), b = eob(seg(lt, w[1] - 0.1, w[1] + 0.3));
    ctx.save(); ctx.globalAlpha *= clamp(a); txt('14', 360, 520, { font: `800 190px ${SANS}`, fill: C.green, align: 'center', track: -6 }); txt('CLICKS', 360, 580, { font: `700 30px ${MONO}`, fill: C.sub, align: 'center', track: 6 }); ctx.restore();
    ctx.save(); ctx.globalAlpha *= clamp(b); txt('0', 360, 820, { font: `800 190px ${SANS}`, fill: C.clay, align: 'center', track: -6 }); txt('CUSTOMERS', 360, 880, { font: `700 30px ${MONO}`, fill: C.sub, align: 'center', track: 6 }); ctx.restore();
    K.tag('ONLY VIBES', 360, 960, { k: eob(seg(lt, w[2], w[2] + 0.3)), color: C.clay });
  }, [[0, 'pop', 0.5], [1, 'thud', 0.7], [2, 'tock', 0.5]]);

  // 4 three steps
  shot(4, [['Three'], ['stop']], { zoom: 0.05 }, (lt, d, t, w) => {
    K.statCallout(360, 560, '3 STEPS', 'TO STOP THE LEAK', { k: eob(seg(lt, 0, 0.35)), bigSize: 120 });
  }, [[0, 'ding', 0.6]]);

  // 5 step 1
  shot(5, [['Step'], ['Insights'], ['Search']], {}, (lt, d, t, w) => {
    K.stepPill(1, 3, 360, 302, eob(seg(lt, 0.05, 0.35)));
    K.win({ x: 50, y: 400, w: 620, h: 420, title: 'google ads', a: eo(seg(lt, 0, 0.3)) }, () => {
      ['Campaigns', 'Insights and reports', 'Search terms'].forEach((n, i) => { const k = eo(seg(lt, w[Math.min(i, 2)] - 0.2 + (i === 0 ? -0.1 : 0), w[Math.min(i, 2)] + 0.25)); ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * k; const hot = i === 2 && k > 0.6; rr(24, 30 + i * 110, 572, 86, 16); ctx.fillStyle = hot ? C.greenDeep : C.panel2; ctx.fill(); ctx.strokeStyle = hot ? C.green : C.line; ctx.lineWidth = 2; ctx.stroke(); txt(n, 52, 85 + i * 110, { font: `700 28px ${SANS}`, fill: hot ? C.green : C.text }); ctx.restore(); });
    });
  }, [[1, 'tock', 0.4], [2, 'ding', 0.5]]);

  // 6 step 2
  shot(6, [['Sort'], ['conversions'], ['clicks']], {}, (lt, d, t, w) => {
    K.stepPill(2, 3, 360, 302, eob(seg(lt, 0.05, 0.35)));
    K.win({ x: 50, y: 380, w: 620, h: 460, title: 'sorted by cost', a: eo(seg(lt, 0, 0.3)) }, () => {
      [['free photo editor','14','₹560','0',1],['photo editing course','11','₹430','0',1],['wedding photographer','12','₹480','3',0],['photo packages','9','₹390','2',0]].forEach((r, i) => row(14, 30 + i * 80, 592, r[0], r[1], r[2], r[3], eo(seg(lt, 0.2 + i * 0.12, 0.5 + i * 0.12)), r[4] && lt > w[1] - 0.2));
      K.tag('CLICKS, NO CONVERSIONS', 310, 400, { k: eob(seg(lt, w[1], w[1] + 0.3)), color: C.clay });
    });
  }, [[0, 'tock', 0.4], [1, 'pop', 0.5], [2, 'ding', 0.4]]);

  // 7 step 3
  shot(7, [['Tick'], ['click'], ['negative']], {}, (lt, d, t, w) => {
    K.stepPill(3, 3, 360, 302, eob(seg(lt, 0.05, 0.35)));
    K.win({ x: 50, y: 400, w: 620, h: 360, title: 'add as negative keyword', a: eo(seg(lt, 0, 0.3)) }, () => {
      [0, 1].forEach((i) => { const k = eo(seg(lt, w[0] + i * 0.2, w[0] + 0.3 + i * 0.2)); rr(24, 30 + i * 80, 572, 64, 12); ctx.fillStyle = C.panel2; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke(); rr(40, 46 + i * 80, 32, 32, 8); ctx.fillStyle = k > 0.5 ? C.green : C.line; ctx.fill(); txt(i ? 'photo editing course' : 'free photo editor', 94, 74 + i * 80, { font: `700 24px ${SANS}`, fill: C.text }); });
      const kb = eob(seg(lt, w[2] - 0.2, w[2] + 0.3)); ctx.save(); ctx.globalAlpha *= clamp(kb); rr(24, 210, 572, 80, 40); ctx.fillStyle = C.green; ctx.fill(); txt('Add as negative keyword', 310, 262, { font: `800 28px ${SANS}`, fill: '#04130A', align: 'center' }); ctx.restore();
    });
  }, [[0, 'pop', 0.4], [1, 'tock', 0.4], [2, 'ding', 0.6]]);

  // 8 default exact match
  shot(8, [['default'], ['exact']], {}, (lt, d, t, w) => {
    K.pill('DEFAULT', 360, 420, { size: 20, k: eob(seg(lt, w[0] - 0.1, w[0] + 0.3)) });
    K.statCallout(360, 640, '[exact]', 'NEGATIVE MATCH TYPE', { k: eob(seg(lt, w[1] - 0.2, w[1] + 0.4)), bigSize: 100 });
  }, [[0, 'pop', 0.4], [1, 'ding', 0.55]]);

  // 9 every week
  shot(9, [['every'], ['budget'], ['want']], {}, (lt, d, t, w) => {
    const days = ['M','T','W','T','F','S','S'];
    K.win({ x: 50, y: 400, w: 620, h: 300, title: 'weekly habit', a: eo(seg(lt, 0, 0.3)) }, () => {
      days.forEach((dd, i) => { const on = i === 0, k = eo(seg(lt, 0.2 + i * 0.07, 0.5 + i * 0.07)); ctx.save(); ctx.globalAlpha *= k; rr(24 + i * 80, 40, 66, 100, 14); ctx.fillStyle = on ? C.green : C.panel2; ctx.fill(); txt(dd, 57 + i * 80, 105, { font: `800 34px ${SANS}`, fill: on ? '#04130A' : C.sub, align: 'center' }); ctx.restore(); });
      const m = eo(seg(lt, w[1], w[1] + 0.8)); rr(24, 190, 572, 18, 9); ctx.fillStyle = C.line; ctx.fill(); rr(24, 190, 572 * (0.3 + 0.65 * m), 18, 9); ctx.fillStyle = C.green; ctx.fill();
    });
    K.tag('BUDGET → BUYERS', 360, 780, { k: eob(seg(lt, w[2], w[2] + 0.3)) });
  }, [[0, 'tock', 0.4], [1, 'pop', 0.4], [2, 'ding', 0.5]]);

  // 10 warning
  shot(10, [['careful'], ['keywords']], {}, (lt, d, t, w) => {
    K.statCallout(360, 560, '10%+', 'OF TERMS NEED BLOCKING', { k: eob(seg(lt, w[0] - 0.2, w[0] + 0.4)), bigSize: 130 });
    K.tag('FIX KEYWORDS FIRST', 360, 800, { k: eob(seg(lt, w[1], w[1] + 0.3)), color: C.clay });
  }, [[0, 'thud', 0.5], [1, 'pop', 0.4]]);

  // 11 question
  shot(11, [['funny'], ['Comment']], { fadeOut: 0, glow: 0.8 }, (lt, d, t, w) => {
    K.statCallout(360, 560, '₹ ? WASTED', 'WHICH SEARCH DRAINED YOU?', { k: eob(seg(lt, w[0], w[0] + 0.4)), bigSize: 100 });
    K.followBtn(360, 820, 'Follow', eob(seg(lt, w[1], w[1] + 0.3)));
  }, [[0, 'pop'], [1, 'ding', 0.55]]);

  return { shots: S, cues: CUES };
}
