// SHARMA JI KI DUKAAN: Story Scene 3D example. One place per line; the camera never stops; tag + dots on top.
import * as THREE from 'three';
import { ctx, clamp, lerp, eio } from './core/lib.js';
import { L, T } from './core/timing.js';
import { camera } from './core/engine.js';
import * as IN from './core/india.js';
import { PROPS } from './core/toon.js';
import { person, sagar } from './core/cast.js';
import { locTag } from './core/captions.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const talk = (t) => 0.25 + 0.75 * Math.abs(Math.sin(t * 13)) * (0.6 + 0.4 * Math.sin(t * 5.3));
const blink = (t, o = 0) => (((t + o) % 3.3) < 0.12 ? 1 : 0);

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o);
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const cam = camera(36);
  const LK = { street: { bloom: 0.15, aperture: 0.0012, maxblur: 0.008 }, room: { bloom: 0.3, aperture: 0.001, maxblur: 0.008 } };
  const shoot = (scene, people, from, to, at, at2, k, look) => {
    cam.position.copy(mix(from, to, k)); const tg = at2 ? mix(at, at2, k) : at; cam.lookAt(tg);
    people.forEach((p) => p.face(cam));
    E.render(scene, cam, { ...look, focus: cam.position.distanceTo(tg) });
  };
  const tag = (step, place = 'SHARMA SWEETS') => locTag(place + ' · DIN ' + step, step, 4, 60, 110);

  // sets
  const BZ = IN.bazaar(E); BZ.sun.key.target.position.set(-1, 0, -3); BZ.sun.key.position.set(6, 13, 4);
  const DU = IN.bazaar(E, { dusk: true });
  const MS = IN.mithaiShop(E), HO = IN.homeOffice(E);
  const mk = (scene, list) => list.map(([k, x, z]) => { const p = person(k); p.at(x, 0, z); scene.add(p.group); return p; });
  const [bzSharma, bzMama, bzAunty, bzCust, bzStaff, bzKid] = mk(BZ.scene, [['sharma', -0.6, -3], ['mama', 0.9, -3.6], ['aunty', -1.4, -4.4], ['customer', 0.2, -5.2], ['staff', -1.0, -6.2], ['kid', 1.0, -6.8]]);
  const bzAll = [bzSharma, bzMama, bzAunty, bzCust, bzStaff, bzKid];
  const msSharma = person('sharma'), msMama = person('mama'); MS.scene.add(msSharma.group, msMama.group); msSharma.at(3.35, 0, -2.4); msMama.at(0.9, 0, -1.6);
  const hoSagar = sagar(), hoSharma = person('sharma'); HO.scene.add(hoSagar.group, hoSharma.group); hoSagar.at(0.2, 0, -2.0); hoSharma.at(1.2, 0, -2.0);
  const duSharma = person('sharma'), duSagar = sagar(); DU.scene.add(duSharma.group, duSagar.group); duSharma.at(0.8, 0, -3.4); duSagar.at(-0.2, 0, -3.4);

  // 0 · intro: Sharma ji in front of his shop
  add({ id: 'S01', at: cut(0), note: 'bazaar day: Sharma ji proud outside his mithai shop, push-in', draw(lt, d, t, blit) {
    const k = eio(clamp(lt / d)); bzAll.forEach((p) => p.group.visible = false); bzSharma.group.visible = true;
    bzSharma.at(-0.9, 0, -3); bzSharma.set({ mood: 'proud', armL: [30, -70], holdL: PROPS.cup, blink: blink(t), talk: talk(t) });
    shoot(BZ.scene, [bzSharma], V3(-2.4, 1.7, 1.4), V3(-0.4, 1.5, 0.0), V3(-0.9, 1.3, -3), null, k, LK.street); BZ.faceAll && BZ.faceAll(cam); blit(); tag(1); } });
  // 1 · empty shop
  add({ id: 'S02', at: cut(1), note: 'inside the shop, nobody comes: Sharma ji worried behind the glass counter', draw(lt, d, t, blit) {
    const k = eio(clamp(lt / d)); msMama.group.visible = false; msSharma.set({ mood: lt > 0.9 ? 'sad' : 'worried', armR: [20, -100], blink: blink(t), talk: 0 });
    shoot(MS.scene, [msSharma], V3(1.0, 1.7, 1.2), V3(1.6, 1.6, 0.6), V3(2.6, 1.2, -2.4), V3(3.0, 1.3, -2.4), k, LK.room); blit(); tag(1); } });
  // 2 · Sharma ji asks Sagar
  add({ id: 'S03', at: cut(2), note: 'Sagar\'s desk: Sharma ji says run ads', draw(lt, d, t, blit) {
    const k = eio(clamp(lt / d)); hoSagar.set({ talk: 0 }); hoSharma.set({ mood: 'happy', armR: [150, 20], talk: talk(t), blink: blink(t) });
    shoot(HO.scene, [hoSagar, hoSharma], V3(1.6, 1.5, 2.0), V3(1.0, 1.45, 1.4), V3(0.7, 1.15, -2.0), null, k, LK.room); blit(); tag(2, 'SAGAR KA DESK'); } });
  // 3 · Sagar targets (laptop chart)
  add({ id: 'S04', at: cut(3), note: 'Sagar talks, laptop chart rising', draw(lt, d, t, blit) {
    const k = eio(clamp(lt / d)); hoSagar.set({ talk: talk(t) }); hoSharma.set({ mood: 'smug', blink: blink(t, 1) });
    shoot(HO.scene, [hoSagar, hoSharma], V3(-0.4, 1.6, 1.8), V3(1.4, 1.4, 1.2), V3(0.7, 1.15, -2.0), null, k, LK.room); blit(); tag(3, 'ADS SET HO RAHE HAIN'); } });
  // 4 · crowd outside
  add({ id: 'S05', at: cut(4), note: 'a line outside the shop: customers, Mama ji, aunty, kid', draw(lt, d, t, blit) {
    const k = eio(clamp(lt / d)); bzAll.forEach((p, i) => { p.group.visible = true; });
    bzSharma.at(-0.3, 0, -3); bzSharma.set({ mood: 'laugh', armL: [150, 20], armR: [150, 20], talk: talk(t) });
    [bzMama, bzAunty, bzCust, bzStaff, bzKid].forEach((p, i) => p.set({ mood: i % 2 ? 'happy' : 'smug', legs: 'stand', blink: blink(t, i) }));
    shoot(BZ.scene, bzAll, V3(-1.2, 1.9, 2.4), V3(0.4, 1.7, 1.6), V3(0.0, 1.1, -5), V3(0.0, 1.1, -6), k, LK.street); BZ.faceAll && BZ.faceAll(cam); blit(); tag(4, 'DUKAAN KE BAHAR'); } });
  // 5 · sunset lesson
  add({ id: 'S06', at: cut(5), note: 'sunset: Sagar and Sharma ji, the rule', draw(lt, d, t, blit) {
    const k = eio(clamp(lt / d)); duSagar.set({ talk: talk(t) }); duSharma.set({ mood: 'proud', blink: blink(t) });
    shoot(DU.scene, [duSharma, duSagar], V3(-0.8, 1.5, 0.4), V3(0.4, 1.5, -0.2), V3(0.2, 1.2, -3.4), null, k, LK.street); DU.faceAll && DU.faceAll(cam); blit(); tag(4, 'YAAD RAKHO'); } });
  return { shots: S, cues: CUES };
}
