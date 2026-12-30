// 30 Dec: Meta learning phase. Glow Steps.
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



  const big=(t,x,y,c,size,a=1,al='center')=>txt(t,x,y,{font:`800 ${size}px ${SANS}`,fill:c,align:al,track:-4,alpha:a});
  const ex=(x=360,y=1010)=>txt('EXAMPLE STORY',x,y,{font:`500 14px ${MONO}`,fill:C.faint,align:'center',track:3});

  // 0 HOOK: huge 9 + zero leads on frame 0
  shot(0, [['Nine'], ['Zero'], ['Why']], { zoom: 0.06, glow: 0.9 }, (lt, d, t, w) => {
    const k1=eob(seg(lt,0,0.2)), k2=eob(seg(lt,0.1,0.3)), z=eo(seg(lt,w[1],w[1]+0.25));
    ctx.save(); ctx.globalAlpha*=clamp(k1); rr(30,330,320,420,24); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=C.gold; ctx.lineWidth=3; ctx.stroke();
    txt('EDITS',190,395,{font:`700 22px ${MONO}`,fill:C.sub,align:'center',track:4}); big('9',190,560,C.gold,190); txt('THIS WEEK',190,665,{font:`700 24px ${MONO}`,fill:C.sub,align:'center',track:3}); ctx.restore();
    ctx.save(); ctx.globalAlpha*=clamp(k2); rr(370,330,320,420,24); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=z>0.5?C.clay:C.line; ctx.lineWidth=3; ctx.stroke();
    txt('LEADS',530,395,{font:`700 22px ${MONO}`,fill:C.sub,align:'center',track:4}); big('0',530,560,z>0.5?C.clay:C.text,190); txt('THIS WEEK',530,665,{font:`700 24px ${MONO}`,fill:C.sub,align:'center',track:3}); ctx.restore();
    K.tag('WHY?!',360,930,{k:eob(seg(lt,w[2]-0.05,w[2]+0.25)),color:C.clay}); ex(360,1000);
  }, [[0,'pop',0.6],[1,'thud',0.9],[2,'pop',0.6]]);

  // 1 Ramesh checks the ad every morning
  shot(1, [['Ramesh'], ['morning']], {}, (lt, d, t, w) => {
    K.pill('RAMESH', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 390, w: 600, h: 380, title: 'ads manager', a: eo(seg(lt, 0, 0.3)) }, () => {
      adCard(30,40,250,200,C.greenDeep,0,'AD');
      const n=Math.min(9,Math.floor(seg(lt,0.2,d-0.2)*9)+1);
      txt('EDITED',330,110,{font:`700 18px ${MONO}`,fill:C.sub,track:3}); big(n+'x',440,240,C.gold,120,1,'center');
      const k=eob(seg(lt,w[1]-0.1,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); rr(30,270,540,60,30); ctx.fillStyle=C.panel2; ctx.fill(); txt('EVERY MORNING',300,311,{font:`800 28px ${SANS}`,fill:C.gold,align:'center'}); ctx.restore();
    });
  }, [[0,'pop',0.5],[1,'tock',0.5]]);

  // 2 Mon / Tue / Wed edits
  shot(2, [['Monday'], ['Tuesday'], ['Wednesday']], {}, (lt, d, t, w) => {
    [['MON','BUDGET'],['TUE','AUDIENCE'],['WED','NEW PHOTO']].forEach(([day,what],i)=>{ const k=eob(seg(lt,i?w[i]-0.1:0.05,i?w[i]+0.3:0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); ctx.translate(0,(1-clamp(k))*30);
      rr(60,340+i*190,600,160,22); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=C.gold; ctx.lineWidth=2.5; ctx.stroke();
      txt(day,100,440+i*190,{font:`800 40px ${MONO}`,fill:C.gold}); txt(what,250,445+i*190,{font:`800 52px ${SANS}`,fill:C.text}); ctx.restore(); });
  }, [[0,'pop',0.5],[1,'pop',0.5],[2,'pop',0.5]]);

  // 3 big edit resets learning
  shot(3, [['big'], ['learning']], { zoom: 0.05 }, (lt, d, t, w) => {
    const r=eo(seg(lt,w[0]+0.1,w[0]+0.45)); const p=0.85*(1-r)+0.05*r+0.0;
    K.pill('LEARNING PHASE', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.ring(360,640,170,Math.max(0.03,eo(seg(lt,0,0.4))*0.85*(1-r)+0.03),r>0.5?C.clay:C.green,22);
    big(Math.round((eo(seg(lt,0,0.4))*85)*(1-r))+'%',360,665,r>0.5?C.clay:C.text,100);
    const k=eob(seg(lt,w[0]+0.1,w[0]+0.4)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('RESET TO ZERO',360,950,{font:`800 56px ${SANS}`,fill:C.clay,align:'center'}); ctx.restore();
  }, [[0,'thud',0.9],[1,'tock',0.5]]);

  // 4 joke: chef
  shot(4, [['changing'], ['chef'], ['never']], {}, (lt, d, t, w) => {
    ['PIZZA','PASTA','BURGER'].forEach((n,i)=>{ const k=eob(seg(lt,0.05+i*0.3,0.35+i*0.3)); const x=eo(seg(lt,w[2]-0.6+i*0.1,w[2]-0.3+i*0.1)); ctx.save(); ctx.globalAlpha*=clamp(k);
      rr(60,360+i*140,600,110,20); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=C.line; ctx.lineWidth=1.5; ctx.stroke(); txt('ORDER '+(i+1)+':  '+n,100,430+i*140,{font:`800 44px ${SANS}`,fill:x>0.5?C.faint:C.text});
      if(x>0){ ctx.strokeStyle=C.clay; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(90,415+i*140); ctx.lineTo(90+540*x,415+i*140); ctx.stroke(); } ctx.restore(); });
    K.tag('CHEF LIFTS THE LID',360,860,{k:eob(seg(lt,w[1]-0.1,w[1]+0.3)),color:C.gold});
    const k=eob(seg(lt,w[2],w[2]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('NO DINNER',360,990,{font:`800 84px ${SANS}`,fill:C.clay,align:'center'}); ctx.restore();
  }, [[0,'pop',0.4],[1,'tock',0.5],[2,'thud',0.8]]);

  // 5 the rule: 50 results in 7 days
  shot(5, [['fifty'], ['seven']], { zoom: 0.05 }, (lt, d, t, w) => {
    K.pill('THE RULE', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.statCallout(360, 560, '50', 'RESULTS NEEDED', { k: eob(seg(lt, 0.05, 0.35)), bigSize: 190 });
    const k=eob(seg(lt,w[1]-0.1,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); ['M','T','W','T','F','S','S'].forEach((n,i)=>{ rr(60+i*84,800,70,70,16); ctx.fillStyle=C.greenDeep; ctx.fill(); ctx.strokeStyle=C.green; ctx.lineWidth=2; ctx.stroke(); txt(n,95+i*84,848,{font:`800 30px ${SANS}`,fill:C.green,align:'center'}); }); txt('IN 7 DAYS',360,950,{font:`800 56px ${SANS}`,fill:C.text,align:'center'}); ctx.restore();
  }, [[0,'ding',0.7],[1,'pop',0.5]]);

  // 6 fix one: lock it
  shot(6, [['budget'], ['audience'], ['creative'], ['alone']], {}, (lt, d, t, w) => {
    K.pill('FIX 1', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 400, w: 600, h: 420, title: 'leave these alone', a: eo(seg(lt, 0, 0.3)) }, () => {
      [['Budget',0],['Audience',1],['Creative',2]].forEach(([n,j],i)=>{ const k=eob(seg(lt,w[j]-0.1,w[j]+0.3)); rr(24,30+i*125,552,105,16); ctx.fillStyle=C.panel2; ctx.fill(); txt(n,56,96+i*125,{font:`700 40px ${SANS}`,fill:C.text}); ctx.save(); ctx.globalAlpha*=clamp(k); K.lock(515,70+i*125,0.45,0,C.green); ctx.restore(); });
    });
    K.tag('HANDS OFF',360,920,{k:eob(seg(lt,w[3]-0.1,w[3]+0.3))});
  }, [[0,'pop',0.5],[1,'pop',0.5],[2,'pop',0.5],[3,'ding',0.6]]);

  // 7 fix two: fewer ad sets
  shot(7, [['Fewer'], ['faster']], {}, (lt, d, t, w) => {
    K.pill('FIX 2', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    const m=eo(seg(lt,w[0],w[0]+0.5));
    for(let i=0;i<5;i++){ ctx.save(); const a=1-m*(i>1?1:0.0); ctx.globalAlpha*=clamp(a); const x=70+i*118, wd=100+m*(i<2?(i===0?0:0):0);
      rr(x,420,100,110,16); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=C.line; ctx.lineWidth=1.5; ctx.stroke(); rr(x+12,500-30*(i<2?0.3+0.7*m:0.3),76,30*(i<2?0.3+0.7*m:0.3),6); ctx.fillStyle=i<2?C.green:C.sub; ctx.fill(); ctx.restore(); }
    txt('5 AD SETS',360,610,{font:`700 28px ${MONO}`,fill:C.sub,align:'center',track:3,alpha:1-m});
    ctx.save(); ctx.globalAlpha*=m; txt('2 AD SETS',360,610,{font:`800 40px ${SANS}`,fill:C.green,align:'center'}); ctx.restore();
    const k=eob(seg(lt,w[1]-0.1,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); rr(60,700,600,160,24); ctx.fillStyle=C.greenDeep; ctx.fill(); ctx.strokeStyle=C.green; ctx.lineWidth=3; ctx.stroke(); txt('RESULTS FASTER',360,805,{font:`800 56px ${SANS}`,fill:C.green,align:'center'}); ctx.restore();
  }, [[0,'tock',0.5],[1,'ding',0.7]]);

  // 8 fix three: one change at a time
  shot(8, [['One'], ['Small'], ['fine']], {}, (lt, d, t, w) => {
    K.pill('FIX 3', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    const k=eob(seg(lt,0.05,0.35)); ctx.save(); ctx.globalAlpha*=clamp(k); rr(60,400,600,230,24); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=C.green; ctx.lineWidth=3; ctx.stroke(); big('1',360,545,C.green,130); txt('CHANGE AT A TIME',360,605,{font:`700 24px ${MONO}`,fill:C.sub,align:'center',track:3}); ctx.restore();
    const k2=eob(seg(lt,w[1]-0.1,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k2); rr(60,690,600,150,24); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=C.line; ctx.lineWidth=1.5; ctx.stroke(); txt('SMALL BUDGET TWEAK',360,775,{font:`800 38px ${SANS}`,fill:C.text,align:'center'}); ctx.restore();
    const k3=eob(seg(lt,w[2]-0.05,w[2]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k3); circle(360,930,50); ctx.fillStyle=C.green; ctx.fill(); txt('✓',360,950,{font:`800 56px ${SANS}`,fill:'#04130A',align:'center'}); ctx.restore();
  }, [[0,'pop',0.5],[1,'tock',0.4],[2,'ding',0.7]]);

  // 9 Ramesh waited: learning done
  shot(9, [['Ramesh'], ['learned']], { zoom: 0.05 }, (lt, d, t, w) => {
    K.pill('RAMESH WAITED', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    const p=eo(seg(lt,0.1,w[1]));
    K.ring(360,640,170,Math.max(0.03,p),C.green,22); big(Math.round(p*100)+'%',360,665,C.green,100);
    const k=eob(seg(lt,w[1]-0.05,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('LEARNING DONE',360,950,{font:`800 56px ${SANS}`,fill:C.green,align:'center'}); ctx.restore(); ex(360,1030);
  }, [[0,'pop',0.4],[1,'ding',0.8]]);

  // 10 CTA question
  shot(10, [['How'], ['Comment'], ['Save']], { fadeOut: 0, glow: 0.8 }, (lt, d, t, w) => {
    K.statCallout(360, 520, 'EDITS A WEEK?', 'HOW MANY DO YOU MAKE?', { k: eob(seg(lt, w[0], w[0] + 0.4)), bigSize: 64 });
    K.followBtn(360, 800, 'Follow', eob(seg(lt, w[1], w[1] + 0.3)));
    K.tag('SAVE THIS', 360, 930, { k: eob(seg(lt, w[2], w[2] + 0.3)) });
  }, [[0,'pop'],[1,'ding',0.55],[2,'pop',0.4]]);

  return { shots: S, cues: CUES };
}
