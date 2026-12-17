// The Story Scene 3D style sheet: every picture is drawn by the style's own engine (3D Indian sets + 2D cut-out people).
import * as THREE from 'three';
import { ctx } from './core/lib.js';
import { startBoard, panel, frame, small, rules } from './core/board.js';
import { makeEngine, camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as IN from './core/india.js';
import { drawToon, PROPS } from './core/toon.js';
import { captionText, locTag } from './core/captions.js';
import { LOOK, person, sagar } from './core/cast.js';

await document.fonts.load('900 40px Inter'); await document.fonts.load('800 40px Inter'); await document.fonts.load('700 40px Caladea');
const GL = document.getElementById('gl'), GL2 = document.getElementById('gl2');
GL.width = 648; GL.height = 1152;
const E = makeEngine(GL, { w: 648, h: 1152, samples: 0 }), E2 = makeEngine(GL2, { w: 1280, h: 860, samples: 0 });
const cam = camera(36);
const B = startBoard(document.getElementById('cv'), { title: 'STORY SCENE 3D: VIDEO STYLE SHEET', author: 'SAGAR AI HUB · 2026', bg: '#16182B', line: '#3E4166', head: '#FFF6E6', accent: '#FFD43B' });
const shot = (x, y, w, renderFn, over) => frame(x, y, w, () => { renderFn(); ctx.drawImage(GL, 0, 0, 1080, 1920); if (over) over(); });
const img = new Image(); img.src = 'assets/sagar.png'; await new Promise((r) => (img.complete ? r() : (img.onload = r, img.onerror = r)));

// sets
const BZ = IN.bazaar(E); BZ.sun.key.target.position.set(-1, 0, -3); BZ.sun.key.position.set(6, 13, 4);
const sharma = person('sharma'); BZ.scene.add(sharma.group);

// 1 · hero frame
let b = panel(20, 80, 560, 520, 1, 'HERO FRAME');
shot(b.x + 4, b.y, 246, () => {
  sharma.at(-0.9, 0, -3); sharma.set({ mood: 'shock', armL: [40, -40], armR: [40, -40] });
  cam.position.set(-0.4, 1.5, 0.1); cam.lookAt(-0.9, 1.35, -3); sharma.face(cam); BZ.faceAll && BZ.faceAll(cam);
  E.render(BZ.scene, cam, { focus: 3.1, aperture: 0.0012, maxblur: 0.008, bloom: 0.15 });
}, () => { locTag('SHARMA SWEETS · DIN 1', 1, 4, 40, 110); captionText('POORE *INDIA MEIN?!', 540, 1560, 0.8, true); });
[['2D PEOPLE, 3D PLACES', 'real shops, real streets'], ['EVERY SCENE HAS A PLACE', 'bazaar · shop · home'], ['CAMERA ALWAYS MOVES', 'push-ins, pans, fly-overs'], ['A CLIENT STORY', 'funny, then useful'], ['TAG + DOTS ON TOP', 'where we are, which step']]
  .forEach(([a, c], i) => { small(a, b.x + 270, b.y + 34 + i * 86, 'left', 16, '#FFF6E6'); small(c.toUpperCase(), b.x + 270, b.y + 58 + i * 86, 'left', 12, '#A9A6C8'); });

// 2 · cast
b = panel(590, 80, 760, 520, 2, 'THE CAST');
{
  const g = B; g.save(); g.beginPath(); g.roundRect(b.x, b.y, b.w, b.h - 8, 12); g.clip();
  const gr = g.createLinearGradient(0, b.y, 0, b.y + b.h); gr.addColorStop(0, '#FFC48A'); gr.addColorStop(0.7, '#F6DDB0'); gr.addColorStop(0.7, '#D9A877'); gr.addColorStop(1, '#B98558');
  g.fillStyle = gr; g.fillRect(b.x, b.y, b.w, b.h);
  const roles = [['sagar', 'SAGAR', null], ['sharma', 'SHARMA JI', { mood: 'proud', armL: [30, -70], holdL: PROPS.cup }], ['mama', 'MAMA JI', { mood: 'laugh', armR: [150, 20] }], ['customer', 'CUSTOMER', { mood: 'happy' }],
    ['aunty', 'AUNTY', { mood: 'smug' }], ['staff', 'HELPER', { mood: 'worried', armR: [20, -100] }], ['kid', 'KID', { mood: 'happy', legs: 'jump', armL: [140, 10], armR: [140, 10] }]];
  roles.forEach(([k, name, st], i) => {
    const cx = b.x + 2 + i * 100;
    if (k === 'sagar') { const h0 = 205, w0 = img.naturalWidth / img.naturalHeight * h0; g.drawImage(img, cx + 40 - w0 / 2 + 6, b.y + 220 - h0 + 90, w0, h0 + 0); }
    else { g.save(); g.translate(cx, b.y + 40); g.scale(0.19, 0.19); drawToon(g, LOOK[k], st); g.restore(); }
    small(name, cx + 46, b.y + b.h - 30, 'center', 12, '#3A2A22');
  });
  g.restore();
  small('RECIPE: SKIN-TONE HEAD · BEAN BODY · STICK LIMBS · ONE HAT/HAIR + ONE NECK THING + A SIGNATURE EXTRA', b.x + b.w / 2, b.y + b.h + 6, 'center', 11, '#A9A6C8');
}

// 3 · faces (Sharma ji)
b = panel(1360, 80, 540, 520, 3, 'FACES DO THE ACTING');
{
  const moods = ['neutral', 'smug', 'happy', 'laugh', 'shock', 'worried', 'angry', 'sad', 'sly', 'proud', 'tired', 'dizzy'];
  moods.forEach((m, i) => {
    const cx = b.x + 40 + (i % 4) * 124, cy = b.y + 14 + Math.floor(i / 4) * 150;
    B.save(); B.beginPath(); B.roundRect(cx - 54, cy, 108, 118, 10); B.fillStyle = '#2A2C48'; B.fill(); B.clip();
    B.translate(cx - 90, cy + 0); B.scale(0.35, 0.35); drawToon(B, LOOK.sharma, { mood: m, look: m === 'sly' ? [1, 0] : [0, 0] }); B.restore();
    small(m.toUpperCase(), cx, cy + 136, 'center', 11, '#FFF6E6');
  });
}

// 4 · worlds
b = panel(20, 610, 880, 456, 4, 'WORLDS');
const sw = 190, sx = (i) => b.x + 14 + i * (sw + 30);
{
  shot(sx(0), b.y, sw, () => { sharma.at(0.6, 0, -6); sharma.set({ mood: 'happy', legs: 'walk', phase: 0.8 }); cam.position.set(-1.6, 2.6, 4); cam.lookAt(0.6, 1.6, -14); sharma.face(cam); BZ.faceAll && BZ.faceAll(cam); E.render(BZ.scene, cam, { focus: 10, aperture: 0.0004, bloom: 0.15 }); });
  const MS = IN.mithaiShop(E), sh2 = person('sharma'), mm = person('mama'); MS.scene.add(sh2.group, mm.group);
  sh2.at(3.35, 0, -2.4); sh2.set({ mood: 'proud', armL: [30, -70] }); mm.at(0.9, 0, -2.0); mm.set({ mood: 'laugh', armR: [150, 20] });
  shot(sx(1), b.y, sw, () => { cam.position.set(0.0, 1.7, 2.6); cam.lookAt(2.0, 1.25, -2.4); sh2.face(cam); mm.face(cam); E.render(MS.scene, cam, { focus: 5.2, aperture: 0.0008, bloom: 0.3 }); });
  const HO = IN.homeOffice(E), sg = sagar(), cu = person('customer'); HO.scene.add(sg.group, cu.group); sg.at(-0.2, 0, -2.0); sg.set({ talk: 0.8 }); cu.at(1.9, 0, -2.0); cu.set({ mood: 'happy' });
  shot(sx(2), b.y, sw, () => { cam.position.set(0.7, 1.55, 2.6); cam.lookAt(0.7, 1.2, -2.4); sg.face(cam); cu.face(cam); E.render(HO.scene, cam, { focus: 5, aperture: 0.0008, bloom: 0.3 }); });
  const dusk = IN.bazaar(E, { dusk: true }), sh3 = person('sharma'); dusk.scene.add(sh3.group); sh3.at(0.4, 0, -4); sh3.set({ mood: 'smug' });
  shot(sx(3), b.y, sw, () => { cam.position.set(-1.2, 1.5, 0.6); cam.lookAt(0.4, 1.3, -4); sh3.face(cam); dusk.faceAll && dusk.faceAll(cam); E.render(dusk.scene, cam, { focus: 4.8, aperture: 0.001, bloom: 0.35 }); });
}
['(A) BAZAAR, DAY', '(B) MITHAI SHOP', '(C) HOME OFFICE', '(D) BAZAAR, SUNSET'].forEach((t, i) => small(t, sx(i) + sw / 2, b.y + sw * 16 / 9 + 22, 'center', 12));

// 5 · captions + tag
b = panel(910, 610, 520, 456, 5, 'CAPTIONS + TAG');
{
  const w2 = 1280, h2 = 860; E2.render(BZ.scene, (() => { const c3 = new THREE.PerspectiveCamera(32, w2 / h2, 0.05, 800); sharma.at(-0.2, 0, -3); sharma.set({ mood: 'laugh' }); c3.position.set(0.5, 1.5, 0.6); c3.lookAt(-0.2, 1.4, -3); sharma.face(c3); return c3; })(), { focus: 3.4, aperture: 0.003, maxblur: 0.012, bloom: 0.15 });
  B.save(); B.beginPath(); B.roundRect(b.x, b.y, b.w, b.h - 10, 12); B.clip(); B.drawImage(GL2, b.x, b.y, b.w, b.h - 10);
  B.save(); B.translate(b.x - 30, b.y + 20); B.scale(0.5, 0.5); locTag('SHARMA SWEETS · DIN 1', 2, 4, 90, 40); B.restore();
  B.save(); B.translate(b.x + b.w / 2, b.y + 250); B.scale(0.5, 0.5); captionText('MAMA JI NE', 0, 0, 1, false); B.restore();
  B.save(); B.translate(b.x + b.w / 2, b.y + 310); B.scale(0.5, 0.5); captionText('LIKE KIYA', 0, 0, 1, true); B.restore(); B.restore();
  small('LOWER THIRD · WHITE · YELLOW ON THE KEY WORD', b.x + b.w / 2, b.y + b.h - 28, 'center', 12, '#FFFFFF');
}

// 6 · rules
b = panel(1440, 610, 460, 456, 6, 'RULES');
rules(b, ['ONE PLACE PER SCENE: SHOP, STREET, HOME.', 'THE STORY IS SHOWN, NOT TOLD.', 'SAME LOOK FOR EACH CHARACTER ALWAYS.', 'CAMERA ALWAYS MOVES; FACES ACT.', 'TAG + DOTS TOP, CAPTION BOTTOM.', 'FUNNY FIRST, THEN 3 STEPS.', 'END ON A PUNCHLINE + GUIDE CTA.'], b.y + 20, 14, 48);
window.SHEET_READY = true;
