// Story Scene 3D: the Indian small-business worlds (built on the Tall Tale world kit).
//   bazaar(E, opts)    -> { scene, sun, people, buildings }  a busy Indian market street (marigold bunting, shop signs)
//   mithaiShop(E, opts)-> { scene, sun, counter, ... }       a sweet shop interior: glass display counter, jars, rate board
//   homeOffice(E, opts)-> { scene, sun, ... }                a freelancer desk with a laptop, lamp, chai, shelf
import * as THREE from 'three';
import * as WD from './world.js';
const { mat, canvasTex, signBoard, T } = WD;

const box = (w, h, d, m, x, y, z, parent) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; if (parent) parent.add(o); return o; };
const cyl = (rt, rb, h, m, x, y, z, parent, seg = 16) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = true; if (parent) parent.add(o); return o; };

export const INDIA_SHOPS = [['MITHAI', '#E8A33A', 'brick', '#D8343F'], ['KIRANA', '#6FA3B8', 'wood', '#F2C230'], ['CHAI', '#E58A6A', 'wood', '#2E4E3F'], ['SAREE HOUSE', '#B98ACF', 'brick', null],
  ['MOBILE', '#5FA39A', 'wood', '#D8343F'], ['DAIRY', '#C7B79A', 'brick', '#3C6FB6'], ['JEWELLERS', '#9E4A3A', 'brick', null], ['SALON', '#E3C16F', 'wood', '#3C6FB6'],
  ['PHARMACY', '#7FA36A', 'wood', '#D8343F'], ['BOOKS', '#C9603F', 'brick', '#2E4E3F'], ['SWEETS & NAMKEEN', '#D9A34A', 'brick', '#D8343F'], ['CLOTH STORE', '#A3485A', 'brick', '#F2C230']];

/** the bazaar: mainStreet with Indian shop names, marigold garlands across the road, a few rickshaw-yellow cars */
export function bazaar(E, { dusk = false, shops = INDIA_SHOPS } = {}) {
  const S = WD.mainStreet(E, { shops, dusk, cars: true });
  const cols = ['#F2A33A', '#E8573D', '#F2C230', '#D8509A'];
  for (let z = -6; z > -50; z -= 9) { const g = WD.bunting(new THREE.Vector3(-5.6, 5.2, z), new THREE.Vector3(5.6, 5.2, z), cols); if (g) S.scene.add(g); }
  return S;
}

/** sweet shop interior. Counter (glass display) runs along x 1.3..2.8; the shopkeeper stands behind it at x ≈ 3.2 */
export function mithaiShop(E, { signText = 'SHARMA SWEETS', view = null } = {}) {
  const IN = WD.interior(E, { wall: '#F0C65A', motif: '#E8A33A', floor: '#C98A52', ceiling: '#B5372E', signText: null, view, picture: false, counterOn: false, litter: false, bulbs: true });
  const s = IN.scene, w = IN.w, depth = IN.depth;
  // sign above the back wall
  const sb = signBoard(signText, { w: 3.4, h: 0.62, bg: '#B5372E', fg: '#FFE9A8', font: 'Inter' }); sb.position.set(-1.2, 3.55, -depth + 0.18); s.add(sb);
  // glass display counter (left of the shopkeeper)
  const wood = mat({ map: T.planks('#7A3E24', [1, 1]) }), glass = new THREE.MeshPhysicalMaterial({ color: '#CFE8F2', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0 });
  const C = new THREE.Group(); C.position.set(2.0, 0, -2.4); s.add(C);
  box(1.3, 0.9, 3.6, wood, 0, 0.45, 0, C);
  box(1.34, 0.06, 3.64, mat({ color: '#F4EFE4' }), 0, 0.93, 0, C);
  box(1.2, 0.55, 3.5, glass, 0, 1.24, 0, C);                                   // glass case
  const sweets = ['#F2A33A', '#E8573D', '#F4EFE4', '#8DBE5A', '#F2C230', '#D8509A'];
  for (let i = 0; i < 6; i++) { const tray = box(1.0, 0.04, 0.5, mat({ color: '#C9C9D2', metalness: 0.6, roughness: 0.3 }), 0, 0.99, -1.35 + i * 0.54, C);
    for (let k = 0; k < 8; k++) { const sw = (i % 2) ? new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mat({ color: sweets[i], roughness: 0.5 })) : new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.07, 0.13), mat({ color: sweets[i], roughness: 0.5 }));
      sw.position.set(-0.36 + (k % 4) * 0.24, 1.07, -1.35 + i * 0.54 + (k < 4 ? -0.1 : 0.12)); sw.castShadow = true; C.add(sw); } }
  // jar shelves on the back wall
  const shelf = new THREE.Group(); shelf.position.set(-2.4, 0, -depth + 0.25); s.add(shelf);
  [1.2, 1.9, 2.6].forEach((y, r) => { box(3.0, 0.06, 0.4, wood, 0, y, 0, shelf);
    for (let k = 0; k < 6; k++) { const jc = ['#E8573D', '#F2A33A', '#F4EFE4', '#8DBE5A', '#D8509A', '#F2C230'][(k + r) % 6]; cyl(0.17, 0.17, 0.32, mat({ color: jc, roughness: 0.4 }), -1.25 + k * 0.5, y + 0.19, 0, shelf, 14); cyl(0.14, 0.14, 0.05, mat({ color: '#C9A13B', metalness: 0.6, roughness: 0.3 }), -1.25 + k * 0.5, y + 0.37, 0, shelf, 14); } });
  // rate board
  const rb = canvasTex('ratebrd', 320, 420, (g, cw, ch) => { g.fillStyle = '#1F3F2F'; g.fillRect(0, 0, cw, ch); g.strokeStyle = '#E9C46A'; g.lineWidth = 8; g.strokeRect(10, 10, cw - 20, ch - 20); g.fillStyle = '#FFE9A8'; g.textAlign = 'center'; g.font = '800 34px Inter'; g.fillText('RATE LIST', cw / 2, 62);
    g.font = '700 28px Inter'; [['Kaju Katli', '800'], ['Jalebi', '240'], ['Laddoo', '360'], ['Rasgulla', '300'], ['Samosa', '20']].forEach(([a, b], i) => { g.textAlign = 'left'; g.fillText(a, 28, 130 + i * 58); g.textAlign = 'right'; g.fillText(b, cw - 28, 130 + i * 58); }); });
  const rbm = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.18), new THREE.MeshBasicMaterial({ map: rb, toneMapped: false })); rbm.position.set(2.7, 2.2, -depth + 0.16); s.add(rbm);
  // marigold garland over the door side
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat({ color: i % 2 ? '#F2A33A' : '#E8573D', roughness: 0.6 })); m.position.set(-3.4 + i * 0.5, 3.75 - Math.sin(i / 13 * Math.PI) * 0.35, -depth + 0.4); s.add(m); }
  IN.display = C; return IN;
}

/** a freelancer's desk: laptop with a chart on screen, desk lamp, chai cup, notebook, plant, shelf */
export function homeOffice(E, { screen = 'chart' } = {}) {
  const IN = WD.interior(E, { wall: '#3E5F8A', motif: '#4B70A0', floor: '#A8693E', ceiling: '#E8DCC0', signText: null, picture: false, counterOn: false, litter: false, bulbs: true });
  const s = IN.scene, depth = IN.depth;
  const wood = mat({ map: T.planks('#6B3E26', [1, 1]) });
  const D = new THREE.Group(); D.position.set(0.6, 0, -3.2); s.add(D);
  box(2.4, 0.08, 1.0, mat({ color: '#D8B27A' }), 0, 0.82, 0, D); [[-1.1, -0.4], [1.1, -0.4], [-1.1, 0.4], [1.1, 0.4]].forEach(([x, z]) => box(0.07, 0.8, 0.07, wood, x, 0.4, z, D));
  const scr = canvasTex('lapscr' + screen, 512, 320, (g, cw, ch) => { g.fillStyle = '#0F1530'; g.fillRect(0, 0, cw, ch); g.fillStyle = '#1B2350'; g.fillRect(14, 14, cw - 28, ch - 28); g.strokeStyle = '#C6FF3D'; g.lineWidth = 8; g.beginPath(); g.moveTo(40, 250); [[110, 200], [180, 220], [260, 140], [340, 160], [470, 60]].forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); g.fillStyle = '#7C88FF'; for (let i = 0; i < 5; i++) g.fillRect(50 + i * 80, 280 - (i + 1) * 12, 40, (i + 1) * 12); });
  box(0.7, 0.03, 0.5, mat({ color: '#B8BCC8', metalness: 0.7, roughness: 0.3 }), 0, 0.87, 0.02, D);
  const lid = new THREE.Group(); lid.position.set(0, 0.88, -0.22); lid.rotation.x = -0.12; D.add(lid); box(0.7, 0.45, 0.025, mat({ color: '#B8BCC8', metalness: 0.7, roughness: 0.3 }), 0, 0.23, 0, lid);
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.4), new THREE.MeshBasicMaterial({ map: scr, toneMapped: false })); sm.position.set(0, 0.23, 0.014); lid.add(sm);
  cyl(0.05, 0.05, 0.1, mat({ color: '#F4EFE4' }), 0.85, 0.91, 0.1, D); box(0.45, 0.02, 0.32, mat({ color: '#F2C230' }), -0.8, 0.87, 0.15, D);
  cyl(0.02, 0.02, 0.38, mat({ color: '#3A3A44' }), -1.0, 1.05, -0.3, D, 8); const lampHead = cyl(0.04, 0.14, 0.14, mat({ color: '#E8573D' }), -0.95, 1.28, -0.28, D, 14); lampHead.rotation.z = 0.6;
  const pl = new THREE.PointLight('#FFD9A0', 2.5, 4, 1.6); pl.position.set(-0.8, 1.2, -0.2); D.add(pl);
  const shelf = new THREE.Group(); shelf.position.set(-2.2, 0, -depth + 0.25); s.add(shelf);
  [1.4, 2.2].forEach((y) => { box(2.2, 0.06, 0.36, wood, 0, y, 0, shelf); for (let k = 0; k < 7; k++) box(0.1 + (k % 3) * 0.03, 0.34 + (k % 2) * 0.06, 0.24, mat({ color: ['#D8343F', '#F2C230', '#3C6FB6', '#2E8A5A', '#B98ACF'][k % 5] }), -0.9 + k * 0.28, y + 0.2, 0, shelf); });
  const pot = cyl(0.12, 0.09, 0.2, mat({ color: '#C9603F' }), 1.6, 0.1, -depth + 0.7, s, 12); const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat({ color: '#4E9A3C' })); leaf.position.set(1.6, 0.4, -depth + 0.7); s.add(leaf);
  IN.desk = D; return IN;
}
