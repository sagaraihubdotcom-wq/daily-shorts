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
  const ex=(x=360,y=1010)=>txt('EXAMPLE NUMBERS',x,y,{font:`500 14px ${MONO}`,fill:C.faint,align:'center',track:3});
  // dot grid: n dots, first `real` are the real buyers
  const dots=(x0,y0,n,cols,gap,r,real,k,hl)=>{ for(let i=0;i<n;i++){ const c=i%cols, rw=Math.floor(i/cols), kk=clamp(k*n/ (n)*1.0 - 0); const on=i<real; const a=hl?(on?1:0.18):1; ctx.save(); ctx.globalAlpha*=a*clamp((k*n-i)/3); circle(x0+c*gap,y0+rw*gap,r*(on&&hl?1.35:1)); ctx.fillStyle=hl&&on?C.green:C.sub; ctx.fill(); ctx.restore(); } };

  // 0 HOOK: two huge numbers on frame 0
  shot(0, [['One'], ['lost'], ['Three'], ['won'], ['How']], { zoom: 0.06, glow: 0.9 }, (lt, d, t, w) => {
    const kl=eob(seg(lt,0,0.18)), kr=eob(seg(lt,0.12,0.3));
    const lostK=eo(seg(lt,w[1],w[1]+0.25)), wonK=eo(seg(lt,w[3],w[3]+0.25));
    ctx.save(); ctx.translate(Math.sin(lt*80)*(lostK>0&&lt<w[1]+0.4?6*(1-(lt-w[1])/0.4):0),0);
    ctx.save(); ctx.globalAlpha*=clamp(kl); rr(30,330,320,420,24); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=lostK>0.5?C.clay:C.line; ctx.lineWidth=3; ctx.stroke();
    txt('RAMESH',190,395,{font:`700 22px ${MONO}`,fill:C.sub,align:'center',track:4}); big('₹100',190,560,lostK>0.5?C.clay:C.text,112); txt('PER LEAD',190,645,{font:`700 26px ${MONO}`,fill:C.sub,align:'center',track:3});
    if(lostK>0){ ctx.globalAlpha*=clamp(lostK); txt('LOST',190,710,{font:`800 56px ${SANS}`,fill:C.clay,align:'center'}); } ctx.restore(); ctx.restore();
    ctx.save(); ctx.globalAlpha*=clamp(kr); rr(370,330,320,420,24); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=wonK>0.5?C.green:C.line; ctx.lineWidth=3; ctx.stroke();
    txt('RIVAL',530,395,{font:`700 22px ${MONO}`,fill:C.sub,align:'center',track:4}); big('₹300',530,560,wonK>0.5?C.green:C.text,112); txt('PER LEAD',530,645,{font:`700 26px ${MONO}`,fill:C.sub,align:'center',track:3});
    if(wonK>0){ ctx.globalAlpha*=clamp(wonK); txt('WON',530,710,{font:`800 56px ${SANS}`,fill:C.green,align:'center'}); } ctx.restore();
    K.tag('HOW?!',360,930,{k:eob(seg(lt,w[4]-0.05,w[4]+0.25)),color:C.clay}); ex(360,1000);
  }, [[0,'pop',0.6],[1,'thud',0.9],[2,'tock',0.5],[3,'ding',0.7],[4,'pop',0.6]]);

  // 1 Ramesh brags
  shot(1, [['Ramesh'], ['cheap'], ['quiet']], {}, (lt, d, t, w) => {
    K.win({ x: 60, y: 380, w: 600, h: 300, title: 'ramesh · report', a: eo(seg(lt, 0, 0.3)) }, () => {
      txt('CPL', 28, 50, { font: `500 14px ${MONO}`, fill: C.sub, track: 2 });
      big('₹100', 300, 170, C.green, 130); const k=eob(seg(lt,w[1]-0.1,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('SO CHEAP!', 300, 250, { font: `800 40px ${SANS}`, fill: C.gold, align: 'center' }); ctx.restore();
    });
    const k2=eo(seg(lt,w[2]-0.2,w[2]+0.4)); ctx.save(); ctx.globalAlpha*=clamp(k2); rr(160,730,400,90,45); ctx.fillStyle=C.panel2; ctx.fill(); txt('rival: . . .',360,790,{font:`700 34px ${MONO}`,fill:C.sub,align:'center'}); ctx.restore();
  }, [[0,'pop',0.5],[1,'ding',0.5],[2,'tock',0.4]]);

  // 2 same budget
  shot(2, [['ten'], ['month']], { zoom: 0.05 }, (lt, d, t, w) => {
    K.statCallout(360, 520, '₹10,000', 'SAME BUDGET', { k: eob(seg(lt, 0.02, 0.35)), bigSize: 120 });
    K.tag('SAME MONTH', 360, 800, { k: eob(seg(lt, Math.min(w[1],d-0.6), Math.min(w[1],d-0.6) + 0.3)) }); ex(360, 900);
  }, [[0,'whoosh',0.5],[1,'ding',0.5]]);

  // 3 Ramesh: 100 leads, 2 real
  shot(3, [['hundred'], ['two']], {}, (lt, d, t, w) => {
    K.pill('RAMESH', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    big('100 LEADS', 360, 440, C.text, 80, eo(seg(lt,0.05,0.3)));
    const hl=lt>w[1]-0.05; dots(115,520,100,10,54,12,2,eo(seg(lt,0.1,w[0]+0.5)),hl);
    const k=eob(seg(lt,w[1],w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('ONLY 2 REAL',360,1110,{font:`800 52px ${SANS}`,fill:C.clay,align:'center'}); ctx.restore();
  }, [[0,'pop',0.4],[1,'thud',0.7]]);

  // 4 maths Ramesh
  shot(4, [['divided'], ['Five']], {}, (lt, d, t, w) => {
    K.pill('RAMESH', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 400, w: 600, h: 380, title: 'real cost', a: eo(seg(lt, 0, 0.3)) }, () => {
      big('₹10,000 ÷ 2', 300, 120, C.text, 76, eo(seg(lt,w[0]-0.3,w[0]+0.2)));
      const k=eob(seg(lt,w[1]-0.1,w[1]+0.35)); ctx.save(); ctx.globalAlpha*=clamp(k); big('₹5,000',300,235,C.clay,112); txt('PER REAL LEAD',300,300,{font:`700 22px ${MONO}`,fill:C.sub,align:'center',track:3}); ctx.restore();
    }); ex(360,900);
  }, [[0,'tock',0.5],[1,'thud',0.8]]);

  // 5 rival: 33 leads, 10 real
  shot(5, [['thirty'], ['ten']], {}, (lt, d, t, w) => {
    K.pill('RIVAL', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    big('33 LEADS', 360, 440, C.text, 80, eo(seg(lt,0.05,0.3)));
    const hl=lt>w[1]-0.05; dots(115,540,33,10,54,12,10,eo(seg(lt,0.1,w[0]+0.4)),hl);
    const k=eob(seg(lt,w[1],w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('10 REAL',360,880,{font:`800 64px ${SANS}`,fill:C.green,align:'center'}); ctx.restore();
  }, [[0,'pop',0.4],[1,'ding',0.7]]);

  // 6 maths rival
  shot(6, [['divided'], ['One'], ['Five']], {}, (lt, d, t, w) => {
    K.pill('RIVAL', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 400, w: 600, h: 400, title: 'real cost', a: eo(seg(lt, 0, 0.3)) }, () => {
      big('₹10,000 ÷ 10', 300, 130, C.text, 70, eo(seg(lt,w[0]-0.3,w[0]+0.2)));
      const k=eob(seg(lt,w[1]-0.1,w[1]+0.35)); ctx.save(); ctx.globalAlpha*=clamp(k); big('₹1,000',300,215,C.green,112); ctx.restore();
      const k2=eob(seg(lt,w[2]-0.1,w[2]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k2); rr(150,270,300,56,28); ctx.fillStyle=C.greenDeep; ctx.fill(); txt('5X CHEAPER',300,309,{font:`800 30px ${SANS}`,fill:C.green,align:'center'}); ctx.restore();
    }); ex(360,930);
  }, [[0,'tock',0.5],[1,'ding',0.7],[2,'thud',0.7]]);

  // 7 track qualified, not just CPL
  shot(7, [['stop'], ['qualified']], { zoom: 0.05 }, (lt, d, t, w) => {
    const k=eo(seg(lt,0,0.25)); ctx.save(); ctx.globalAlpha*=k; rr(60,380,600,170,20); ctx.fillStyle=C.panel2; ctx.fill(); ctx.strokeStyle=C.line; ctx.lineWidth=1.5; ctx.stroke(); txt('COST PER LEAD',360,480,{font:`800 44px ${SANS}`,fill:C.sub,align:'center'});
    const s=eo(seg(lt,w[0],w[0]+0.3)); ctx.strokeStyle=C.clay; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(110,505-s*0); ctx.lineTo(110+500*s,470); ctx.stroke(); ctx.restore();
    const k2=eob(seg(lt,w[1]-0.15,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k2); rr(60,600,600,200,20); ctx.fillStyle=C.greenDeep; ctx.fill(); ctx.strokeStyle=C.green; ctx.lineWidth=3; ctx.stroke(); txt('COST PER',360,690,{font:`800 40px ${SANS}`,fill:C.text,align:'center'}); txt('QUALIFIED LEAD',360,760,{font:`800 52px ${SANS}`,fill:C.green,align:'center'}); ctx.restore();
  }, [[0,'tock',0.5],[1,'ding',0.7]]);

  // 8 step 1: define qualified
  shot(8, [['Step'], ['Budget'], ['city'], ['timing']], {}, (lt, d, t, w) => {
    K.pill('STEP 1', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 400, w: 600, h: 400, title: 'qualified lead =', a: eo(seg(lt, 0, 0.3)) }, () => {
      [['Budget',1],['City',2],['Timing',3]].forEach(([n,j],i)=>{ const k=eob(seg(lt,w[j]-0.15,w[j]+0.25)); rr(24,30+i*115,552,95,16); ctx.fillStyle=C.panel2; ctx.fill(); txt(n,56,90+i*115,{font:`700 36px ${SANS}`,fill:C.text}); ctx.save(); ctx.globalAlpha*=clamp(k); circle(520,77+i*115,26); ctx.fillStyle=C.green; ctx.fill(); txt('✓',520,89+i*115,{font:`800 32px ${SANS}`,fill:'#04130A',align:'center'}); ctx.restore(); });
    });
  }, [[1,'pop',0.5],[2,'pop',0.5],[3,'ding',0.6]]);

  // 9 step 2: ask on form / call
  shot(9, [['form'], ['first']], {}, (lt, d, t, w) => {
    K.pill('STEP 2', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.phone({ x: 190, y: 380, w: 340, h: 600, rot: 0.015, a: eo(seg(lt, 0, 0.3)) }, (g) => {
      txt('LEAD FORM', g.w / 2, 60, { font: `700 18px ${MONO}`, fill: C.gold, align: 'center', track: 2 });
      ['Your budget?','When do you need it?'].forEach((n,i)=>{ const t0=i?w[0]-0.1:0.15, k=eob(seg(lt,t0,t0+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); rr(24,100+i*90,g.w-48,70,12); ctx.fillStyle=C.greenDeep; ctx.fill(); ctx.strokeStyle=C.green; ctx.lineWidth=2; ctx.stroke(); txt(n,44,144+i*90,{font:`700 22px ${SANS}`,fill:C.green}); ctx.restore(); });
      const k=eob(seg(lt,w[1]-0.1,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('OR ASK ON',g.w/2,380,{font:`700 22px ${MONO}`,fill:C.sub,align:'center',track:3}); txt('THE FIRST CALL',g.w/2,430,{font:`800 34px ${SANS}`,fill:C.text,align:'center'}); ctx.restore();
    });
  }, [[0,'pop',0.5],[1,'ding',0.5]]);

  // 10 step 3: divide weekly
  shot(10, [['Divide'], ['week']], {}, (lt, d, t, w) => {
    K.pill('STEP 3', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    K.win({ x: 60, y: 400, w: 600, h: 380, title: 'every week', a: eo(seg(lt, 0, 0.3)) }, () => {
      const k=eob(seg(lt,0.05,0.35)); ctx.save(); ctx.globalAlpha*=clamp(k); big('SPEND',300,105,C.text,76); txt('÷',300,172,{font:`800 60px ${SANS}`,fill:C.sub,align:'center'}); big('QUALIFIED',300,245,C.green,76); ctx.restore();
      const k2=eob(seg(lt,w[1]-0.2,w[1]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k2); ['M','T','W','T','F','S','S'].forEach((n,i)=>{ circle(54+i*82,290,22); ctx.fillStyle=i===6?C.green:C.line; ctx.fill(); txt(n,54+i*82,298,{font:`700 18px ${MONO}`,fill:i===6?'#04130A':C.sub,align:'center'}); }); ctx.restore();
    });
  }, [[0,'pop',0.5],[1,'ding',0.5]]);

  // 11 joke: free samples
  shot(11, [['free'], ['takes'], ['buy']], { zoom: 0.05 }, (lt, d, t, w) => {
    K.pill('CHEAP LEADS', 360, 330, { size: 22, k: eob(seg(lt, 0.05, 0.3)) });
    txt('FREE SAMPLES',360,450,{font:`800 64px ${SANS}`,fill:C.text,align:'center',alpha:eo(seg(lt,w[0]-0.1,w[0]+0.3))});
    for(let i=0;i<12;i++){ const c=i%6, rw=Math.floor(i/6), taken=eo(seg(lt,w[1]+i*0.04,w[1]+0.2+i*0.04)); ctx.save(); ctx.globalAlpha*=clamp(eo(seg(lt,0.1+i*0.03,0.3+i*0.03)))*(1-0.85*taken); circle(130+c*92,570+rw*100,32); ctx.fillStyle=C.gold; ctx.fill(); ctx.restore(); }
    const k=eob(seg(lt,w[2]-0.05,w[2]+0.3)); ctx.save(); ctx.globalAlpha*=clamp(k); txt('FEW BUY',360,880,{font:`800 80px ${SANS}`,fill:C.clay,align:'center'}); ctx.restore();
  }, [[0,'pop',0.4],[1,'tock',0.5],[2,'thud',0.7]]);

  // 12 CTA question
  shot(12, [['Which'], ['qualified'], ['Comment'], ['Save']], { fadeOut: 0, glow: 0.8 }, (lt, d, t, w) => {
    K.statCallout(360, 520, 'CPL  or  QUALIFIED?', 'WHICH DO YOU TRACK?', { k: eob(seg(lt, w[0], w[0] + 0.4)), bigSize: 54 });
    K.followBtn(360, 800, 'Follow', eob(seg(lt, w[2], w[2] + 0.3)));
    K.tag('SAVE THIS', 360, 930, { k: eob(seg(lt, w[3], w[3] + 0.3)) });
  }, [[0,'pop'],[2,'ding',0.55],[3,'pop',0.4]]);

  return { shots: S, cues: CUES };
}
