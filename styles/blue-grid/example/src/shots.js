// GOOGLE "BUSINESS AGENT FOR LEADS" (Hinglish, Sagar's voice): the shot list, Blue Grid style.
// Each shot: theme (paper / blue / red), num + sec (header left), label + value (header right), draw(lt).
import { ctx, C, W, H, SANS, MONO, SERIF, clamp, lerp, seg, eo, eio, eob, txt, rr, circle, measure, check, L, Le, Wd, T } from './core/lib.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.12);
  const pop = (lt, w, d = 0.3) => eob(seg(lt, w - 0.08, w - 0.08 + d));
  const chatQ = 'Online MBA ki fees kitni hai?', chatA = '₹1.8 lakh, EMI bhi hai. Kab se join karna hai?';

  // 01 · HOOK: someone searches, the ad talks back
  { const st = cut(0), go = Wd('Google', 0) - st, ad = Wd('ad', 0) - st, bt = Wd('baat', 0) - st;
    add({ id: 'S01', at: st, theme: 'paper', num: 1, sec: 'the idea', label: 'AD', value: 'that talks', note: 'search typed from "Google", ad card on "ad", chat bubble out of the ad on "baat"',
      draw(lt, d, t) {
        K.searchBar(50, 360, 620, 'online mba course fees', seg(lt, go - 0.3, ad - 0.1), { t });
        K.enter(pop(lt, ad), 360, 560, () => K.searchAd(50, 450, 620, { site: 'yourbrand.in', head: 'Online MBA · Apply for 2027', desc: 'UGC-entitled · EMI options · Live classes', chat: seg(lt, bt - 0.1, bt + 0.2), h: 200 }));
        K.brackets(38, 438, 644, 224, C.cobalt, seg(lt, ad, ad + 0.25));
        K.enter(pop(lt, bt + 0.15), 470, 760, () => { K.bubble(670, 720, 'Hi! Main help karta hoon. Kya jaanna hai?', { mine: true, maxW: 290, name: 'BRAND AGENT' }); });
      } });
    cue(st + go - 0.2, 'type', { dur: 0.9, gain: 0.35 }); cue(st + ad, 'pop', { gain: 0.6 }); cue(st + bt + 0.15, 'ding', { gain: 0.5 }); }

  // 02 · THE NEWS: beta in India
  { const st = cut(1), ind = Wd('India', 1) - st, bz = Wd('Business', 1) - st, bt = Wd('beta', 1) - st;
    add({ id: 'S02', at: st, theme: 'blue', num: 2, sec: 'the news', label: 'BETA', value: 'INDIA', note: 'hanging sign with the product name on "Business", BETA · INDIA chip on "beta"',
      draw(lt, d, t) {
        K.enter(pop(lt, ind - 0.1, 0.4), 360, 600, () => K.hangSign(360, 380, 520, 300, t, (X, Y, w, h) => {
          K.label('GOOGLE ADS · NEW FORMAT', X + w / 2, Y + 44, C.faint, 13, 'center');
          txt('Business Agent', X + w / 2, Y + 118, { font: `800 52px ${SANS}`, fill: C.ink, align: 'center', track: -1.5 });
          txt('for Leads', X + w / 2, Y + 186, { font: `italic 400 66px ${SERIF}`, fill: C.cobalt, align: 'center' });
          K.label('BUILT WITH GEMINI', X + w / 2, Y + 254, C.sub, 12, 'center');
        }));
        K.enter(pop(lt, bt), 200, 840, () => { K.card(70, 806, 270, 70, (X, Y) => { K.statusPill('BETA', X + 18, Y + 35, { bgc: C.lime, fg: C.ink }); txt('Live in India', X + 96, Y + 36, { font: `700 19px ${SANS}`, fill: C.ink }); }, { border: C.lime, bw: 3 }); });
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + bz - 0.1, 'thud', { gain: 0.5 }); cue(st + bt, 'pop', { gain: 0.6 }); }

  // 03 · WHERE IT LIVES: inside the Search ad
  { const st = cut(2), gm = Wd('Gemini', 2) - st, an = Wd('andar', 2) - st;
    add({ id: 'S03', at: st, theme: 'paper', num: 3, sec: 'where it lives', label: 'INSIDE', value: 'the ad', note: 'phone with results page; the ad grows a chat panel on "andar"',
      draw(lt, d, t) {
        const k = eo(seg(lt, an - 0.15, an + 0.35));
        K.phone(170, 330, 380, 700, (w, h) => {
          ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h);
          rr(18, 62, w - 36, 40, 20); ctx.fillStyle = C.soft; ctx.fill(); K.glyph('search', 40, 82, 16, C.sub, 2); txt('online mba course fees', 58, 83, { font: `500 14px ${SANS}`, fill: C.ink });
          txt('Sponsored', 20, 130, { font: `700 12px ${SANS}`, fill: C.ink }); txt('yourbrand.in', 20, 150, { font: `500 12px ${SANS}`, fill: C.sub });
          txt('Online MBA · Apply for 2027', 20, 176, { font: `600 17px ${SANS}`, fill: '#1A0DAB' });
          const ph = lerp(0, 330, k);
          if (ph > 4) { rr(14, 196, w - 28, ph, 14); ctx.fillStyle = C.tint; ctx.fill(); ctx.save(); rr(14, 196, w - 28, ph, 14); ctx.clip();
            K.iconTile(26, 208, 30, 'spark', { bgc: C.cobalt, fg: C.lime }); txt('Brand agent', 66, 223, { font: `700 14px ${SANS}`, fill: C.ink }); K.label('GEMINI', w - 30, 223, C.cobalt, 10, 'right');
            K.bubble(26, 252, chatQ, { maxW: 220, size: 14, k: seg(lt, an + 0.3, an + 0.6) });
            K.bubble(w - 26, 316, chatA, { mine: true, maxW: 230, size: 14, k: seg(lt, an + 0.8, an + 1.1) });
            ctx.restore(); }
          [0, 1, 2].forEach((i) => { const y = 220 + ph + 20 + i * 70; rr(20, y, w - 120, 12, 6); ctx.fillStyle = C.line; ctx.fill(); rr(20, y + 22, w - 70, 10, 5); ctx.fillStyle = C.soft; ctx.fill(); });
        });
        K.brackets(166, 506, 388, lerp(60, 360, k), C.cobalt, seg(lt, an - 0.1, an + 0.2));
        K.enter(pop(lt, gm), 120, 420, () => K.stepBadge(40, 380, 'AI', 'Gemini agent'));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + gm, 'pop', { gain: 0.5 }); cue(st + an, 'slide', { dur: 0.5, gain: 0.5 }); cue(st + an + 0.85, 'pop', { gain: 0.45 }); }

  // 04 · HOW IT LEARNS: from your website, answers instantly
  { const st = cut(3), ws = Wd('website', 3) - st, sk = Wd('seekhta', 3) - st, tr = Wd('turant', 3) - st;
    add({ id: 'S04', at: st, theme: 'blue', num: 4, sec: 'how it learns', label: 'SOURCE', value: 'your website', note: 'site card → agent learns (checks) → instant Q/A on "turant"',
      draw(lt, d, t) {
        K.enter(pop(lt, ws), 200, 470, () => K.browser(40, 360, 330, 300, 'yourbrand.in', (x, y, w) => {
          ['Courses', 'Fees & EMI', 'Placements', 'Admissions'].forEach((s, i) => { const yy = 30 + i * 58; rr(16, yy - 18, w - 32, 44, 10); ctx.fillStyle = C.soft; ctx.fill(); txt(s, 32, yy + 4, { font: `600 16px ${SANS}`, fill: C.ink });
            if (lt > sk + i * 0.2) K.checkRow(w - 50, yy + 4, '', { k: seg(lt, sk + i * 0.2, sk + i * 0.2 + 0.2) }); });
        }));
        const fk = seg(lt, sk - 0.2, sk + 0.4); if (fk > 0) { ctx.save(); ctx.globalAlpha = fk; ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = C.lime; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(372, 510); ctx.bezierCurveTo(430, 510, 430, 470, 470, 470); ctx.stroke(); ctx.restore(); }
        K.enter(pop(lt, sk), 560, 470, () => { K.card(470, 410, 210, 120, (X, Y) => { K.iconTile(X + 18, Y + 18, 42, 'spark', { bgc: C.cobalt, fg: C.lime }); txt('Agent', X + 72, Y + 40, { font: `800 20px ${SANS}`, fill: C.ink }); K.label('TRAINED ON SITE', X + 18, Y + 92, C.green, 11); }); });
        K.enter(pop(lt, tr - 0.5), 360, 800, () => { K.card(40, 700, 640, 250, (X, Y) => {
          K.label('LIVE CHAT · EXAMPLE', X + 22, Y + 28, C.faint, 11);
          K.bubble(X + 22, Y + 52, chatQ, { maxW: 360 }); K.bubble(X + 618, Y + 120, chatA, { mine: true, maxW: 400, k: seg(lt, tr - 0.1, tr + 0.2) });
          if (lt > tr) K.label('REPLY IN 2 SEC', X + 618, Y + 226, C.cobalt, 11, 'right'); }); });
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + ws, 'pop', { gain: 0.5 }); [0, 1, 2, 3].forEach((i) => cue(st + sk + i * 0.2, 'tock', { gain: 0.3 })); cue(st + tr, 'ding', { gain: 0.6 }); }

  // 05 · NO FORM: lead qualifies in conversation
  { const st = cut(4), fm = Wd('Form', 4) - st, nh = Wd('nahi', 4) - st, ql = Wd('qualify', 4) - st;
    add({ id: 'S05', at: st, theme: 'paper', num: 5, sec: 'the old way', label: 'FORM', value: 'skipped', note: 'form card gets SKIPPED stamp on "nahi", qualification checks on "qualify"',
      draw(lt, d, t) {
        K.enter(pop(lt, fm), 190, 560, () => { K.card(50, 370, 280, 330, (X, Y, w) => {
          K.label('LEAD FORM', X + 20, Y + 28, C.faint, 11); ['Name', 'Phone', 'Email', 'Course'].forEach((s, i) => { rr(X + 20, Y + 52 + i * 62, w - 40, 46, 10); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); txt(s, X + 34, Y + 76 + i * 62, { font: `500 15px ${SANS}`, fill: C.faint }); }); });
          const sk = eob(seg(lt, nh, nh + 0.3)); if (sk > 0) { ctx.save(); ctx.translate(190, 540); ctx.rotate(-0.18); ctx.scale(lerp(1.4, 1, sk), lerp(1.4, 1, sk)); ctx.globalAlpha *= clamp(sk * 2); rr(-110, -30, 220, 60, 8); ctx.strokeStyle = C.alert; ctx.lineWidth = 4; ctx.stroke(); txt('SKIPPED', 0, 2, { font: `800 30px ${SANS}`, fill: C.alert, align: 'center', track: 3 }); ctx.restore(); } });
        K.enter(pop(lt, ql - 0.6), 520, 560, () => { K.card(360, 370, 320, 330, (X, Y) => {
          K.label('IN THE CHAT', X + 20, Y + 28, C.faint, 11);
          [['Course', 'Online MBA'], ['Budget', 'EMI ok'], ['Start', 'Jan 2027']].forEach(([a, b], i) => { const y = Y + 76 + i * 64, k = seg(lt, ql - 0.3 + i * 0.25, ql + i * 0.25);
            txt(a, X + 22, y, { font: `500 14px ${SANS}`, fill: C.sub }); txt(b, X + 22, y + 22, { font: `700 18px ${SANS}`, fill: C.ink }); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; circle(X + 288, y + 10, 13, C.green); check(X + 288, y + 10, 12, '#fff', 3); ctx.restore(); } });
          const qk = eob(seg(lt, ql + 0.6, ql + 0.9)); if (qk > 0) { ctx.save(); ctx.globalAlpha *= clamp(qk * 2); K.statusPill('QUALIFIED LEAD', X + 22, Y + 292, { size: 13 }); ctx.restore(); } }); });
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + fm, 'pop', { gain: 0.5 }); cue(st + nh, 'thud', { gain: 0.6 }); [0, 1, 2].forEach((i) => cue(st + ql + i * 0.25, 'tock', { gain: 0.3 })); cue(st + ql + 0.65, 'ding', { gain: 0.6 }); }

  // 06 · NIGHT SHIFT: 3 AM, still answering
  { const st = cut(5), rt = Wd('raat', 5) - st, tb = Wd('teen', 5) - st, km = Wd('kaam', 5) - st;
    add({ id: 'S06', at: st, theme: 'blue', num: 6, sec: 'night shift', label: 'ONLINE', value: '24 × 7', note: 'moon + 3:00 AM clock card on "teen", agent replies on "kaam"',
      draw(lt, d, t) {
        K.enter(pop(lt, rt), 360, 520, () => { K.card(150, 380, 420, 250, (X, Y, w) => {
          K.glyph('moon', X + 46, Y + 46, 34, C.gold); K.label('LOCAL TIME', X + 80, Y + 46, C.faint, 12);
          const hh = lt > tb ? '3:00' : '11:58'; txt(hh, X + w / 2, Y + 140, { font: `800 96px ${SANS}`, fill: C.ink, align: 'center', track: -4 }); txt('AM', X + w / 2 + measure(hh, `800 96px ${SANS}`, -4) / 2 + 30, Y + 160, { font: `800 26px ${SANS}`, fill: C.cobalt, align: 'center' });
          K.label('SALES TEAM · OFFLINE', X + w / 2, Y + 218, C.alert, 12, 'center'); }, { border: C.dark, bw: 4 }); });
        K.enter(pop(lt, km - 0.2), 360, 760, () => { K.livePill('Agent · replying', 90, 700); K.bubble(80, 740, 'Kal 11 baje counsellor call kare?', { maxW: 330 }); K.bubble(640, 800, 'Haan, please!', { mine: true, bgc: C.lime, fg: C.ink }); });
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + tb, 'switch', { gain: 0.6 }); cue(st + km - 0.1, 'pop', { gain: 0.5 }); }

  // 07 · SALES TEAM: only hot leads
  { const st = cut(6), sl = Wd('Sales', 6) - st, gr = Wd('garam', 6) - st, ws = Wd('waste', 6) - st;
    add({ id: 'S07', at: st, theme: 'paper', num: 7, sec: 'sales team', label: 'HOT LEADS', value: 'only', note: 'dashboard tiles count up on "garam", hot rows; "waste" crosses out the cold pile',
      draw(lt, d, t) {
        const ck = eo(seg(lt, gr - 0.2, gr + 0.8));
        K.enter(pop(lt, sl), 360, 560, () => K.browser(40, 350, 640, 470, 'sales · lead inbox', (x, y, w) => {
          K.statTile(16, 14, 192, 120, 'CHATS', String(Math.round(120 * ck))); K.statTile(224, 14, 192, 120, 'QUALIFIED', String(Math.round(31 * ck)), C.cobalt); K.statTile(432, 14, 192, 120, 'HOT', String(Math.round(12 * ck)), C.alert);
          [['Riya · Online MBA', 'Jan 2027 · EMI'], ['Arjun · Data Science', 'Feb · full fee'], ['Neha · Online MBA', 'Jan · callback 11 AM']].forEach(([a, b], i) => { const yy = 166 + i * 74, k = seg(lt, gr + 0.2 + i * 0.2, gr + 0.4 + i * 0.2);
            if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; rr(16, yy, w - 32, 62, 12); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.stroke();
            K.iconTile(28, yy + 11, 40, 'user', { bgc: C.tint, fg: C.cobalt }); txt(a, 82, yy + 24, { font: `700 17px ${SANS}`, fill: C.ink }); txt(b, 82, yy + 45, { font: `500 13px ${MONO}`, fill: C.sub }); K.statusPill('HOT', w - 86, yy + 31, { bgc: C.alert }); ctx.restore(); });
          K.label('EXAMPLE NUMBERS', w - 20, 440, C.faint, 10, 'right');
        }));
        const wk = seg(lt, ws - 0.1, ws + 0.3); if (wk > 0) { ctx.save(); ctx.globalAlpha *= clamp(wk * 2); K.card(60, 860, 300, 70, (X, Y) => { K.glyph('clock', X + 34, Y + 35, 26, C.alert, 2.4); txt('Cold calls: 0 hrs', X + 62, Y + 36, { font: `700 18px ${SANS}`, fill: C.ink }); }); ctx.restore(); }
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + gr, 'sparkle', { dur: 0.8, gain: 0.4 }); [0, 1, 2].forEach((i) => cue(st + gr + 0.25 + i * 0.2, 'pop', { gain: 0.35 })); cue(st + ws, 'thud', { gain: 0.4 }); }

  // 08 · WHO TESTED IT
  { const st = cut(7), ug = Wd('upGrad', 7) - st, am = Wd('Amity', 7) - st, ts = Wd('test', 7) - st;
    add({ id: 'S08', at: st, theme: 'blue', num: 8, sec: 'who tested it', label: 'PILOTS', value: '2 brands', note: 'two pilot cards on their names, PILOTED pills on "test"',
      draw(lt, d, t) {
        K.brackets(30, 400, 660, 270, C.lime, seg(lt, ug - 0.1, ug + 0.2));
        K.enter(pop(lt, ug), 360, 460, () => K.agentCard(50, 420, 620, { icon: 'doc', iconBg: C.dark, kicker: 'EDTECH · INDIA', title: 'upGrad', sub: 'Engages students 24/7', status: lt > ts ? 'PILOTED' : 'TESTING', on: lt > ts }));
        K.enter(pop(lt, am), 360, 600, () => K.agentCard(50, 560, 620, { icon: 'doc', iconBg: C.green, kicker: 'EDUCATION GROUP', title: 'Amity Education', sub: 'Instant answers for students', status: lt > ts ? 'PILOTED' : 'TESTING', on: lt > ts }));
        K.enter(pop(lt, ts + 0.3), 200, 760, () => K.label('SOURCE: THINK WITH GOOGLE INDIA', 50, 740, 'rgba(255,255,255,0.7)', 12));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + ug, 'pop', { gain: 0.6 }); cue(st + am, 'pop', { gain: 0.6 }); cue(st + ts, 'ding', { gain: 0.5 }); }

  // 09 · THE CATCH: beta, ask your rep
  { const st = cut(8), bt = Wd('beta', 8) - st, rp = Wd('rep', 8) - st, ac = Wd('access', 8) - st;
    add({ id: 'S09', at: st, theme: 'red', num: 9, sec: 'the catch', label: 'STATUS', value: 'BETA', note: 'sticky note "Sabko mila?" NOT YET on "beta"; ask-your-rep card on "rep"',
      draw(lt, d, t) {
        K.halftone(360, 700, 360, 520, 'rgba(0,0,0,0.18)', seg(lt, 0, 0.4));
        K.brackets(60, 380, 300, 240, C.gold, seg(lt, bt - 0.1, bt + 0.2));
        K.stickyNote(80, 400, 260, 200, 'ACCESS', ['Sabko mil', 'gaya?'], 'NOT YET · BETA', { k: pop(lt, bt), stampK: seg(lt, bt + 0.2, bt + 0.4) });
        K.enter(pop(lt, rp - 0.1), 450, 780, () => K.card(200, 700, 470, 130, (X, Y) => {
          K.iconTile(X + 20, Y + 30, 70, 'phone', { bgc: C.cobalt }); K.label('NEXT STEP', X + 110, Y + 38, C.faint, 11);
          txt('Ask your Google Ads rep', X + 110, Y + 70, { font: `800 21px ${SANS}`, fill: C.ink, track: -0.4 });
          if (lt > ac) K.statusPill('REQUEST ACCESS', X + 110, Y + 104, { bgc: C.cobalt, size: 11 }); }));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + bt, 'thud', { gain: 0.6 }); cue(st + rp, 'pop', { gain: 0.5 }); cue(st + ac, 'switch', { gain: 0.5 }); }

  // 10 · DO THIS TODAY: update FAQ pages
  { const st = cut(9), fq = Wd('FAQ', 9) - st, up = Wd('update', 9) - st;
    add({ id: 'S10', at: st, theme: 'paper', num: 10, sec: 'do this today', label: 'TODO', value: 'FAQ pages', note: 'FAQ page browser, each question gets a check on "update"',
      draw(lt, d, t) {
        K.enter(pop(lt, fq - 0.2), 360, 600, () => K.browser(50, 360, 620, 470, 'yourbrand.in/faq', (x, y, w) => {
          txt('FAQ', 24, 40, { font: `800 30px ${SANS}`, fill: C.ink });
          ['Fees aur EMI kya hai?', 'Classes live hain ya recorded?', 'Placement support milta hai?', 'Admission ki last date?'].forEach((q, i) => { const yy = 84 + i * 80, k = seg(lt, up + i * 0.2, up + 0.2 + i * 0.2);
            rr(20, yy, w - 40, 64, 12); ctx.fillStyle = k > 0.5 ? C.greenSoft : C.soft; ctx.fill(); txt(q, 40, yy + 33, { font: `600 17px ${SANS}`, fill: C.ink });
            if (k > 0) { ctx.save(); ctx.globalAlpha *= k; circle(w - 52, yy + 32, 13, C.green); check(w - 52, yy + 32, 12, '#fff', 3); ctx.restore(); } });
        }));
        K.brackets(40, 350, 640, 490, C.cobalt, seg(lt, up - 0.1, up + 0.2));
        K.enter(pop(lt, up + 0.9), 200, 900, () => K.label('AGENT LEARNS FROM THESE', 60, 890, C.cobalt, 13));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + fq, 'pop', { gain: 0.5 }); [0, 1, 2, 3].forEach((i) => cue(st + up + i * 0.2, 'tock', { gain: 0.35 })); }

  // 11 · THE SHIFT (loops to the hook): no form, just a conversation
  { const st = cut(10), fm = Wd('form', 10) - st, bt = Wd('baat', 10) - st;
    add({ id: 'S11', at: st, theme: 'blue', num: 11, sec: 'the shift', label: 'NEXT CUSTOMER', value: 'chats', note: 'form icon crossed on "form", big ad + chat on "baat" (same as the hook)',
      draw(lt, d, t) {
        const fk = seg(lt, 0.05, 0.35), xk = seg(lt, fm + 0.25, fm + 0.5);
        K.enter(eo(fk) * (1 - seg(lt, bt - 0.3, bt)), 200, 480, () => { K.iconTile(130, 400, 140, 'form', { bgc: '#FFFFFF', fg: C.faint, r: 30 });
          if (xk > 0) { ctx.save(); ctx.strokeStyle = C.alert; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(130, 400); ctx.lineTo(130 + 140 * xk, 400 + 140 * xk); ctx.stroke(); ctx.restore(); } });
        K.enter(pop(lt, bt - 0.1), 360, 620, () => { K.searchAd(50, 540, 620, { site: 'yourbrand.in', head: 'Online MBA · Apply for 2027', desc: 'Ask anything, get answers instantly', chat: 1, h: 200 });
          K.bubble(670, 760, 'Hi! Kya jaanna hai?', { mine: true, maxW: 260, name: 'BRAND AGENT', bgc: C.lime, fg: C.ink, k: seg(lt, bt + 0.2, bt + 0.5) }); });
        K.brackets(38, 528, 644, 224, C.lime, seg(lt, bt, bt + 0.25));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + fm + 0.25, 'thud', { gain: 0.5 }); cue(st + bt, 'pop', { gain: 0.6 }); cue(st + bt + 0.3, 'ding', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
