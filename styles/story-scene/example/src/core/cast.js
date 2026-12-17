// Story Scene 3D: THE CAST. One look per character, same look in every video. Skin tones go in `head` (Toon draws the head in L.head).
// Recipe: round head with a skin tone, bean body, stick limbs, ONE hat or hair + ONE neck thing, and a signature extra.
import { Toon, ImageToon } from './toon.js';

export const SKIN = { wheat: '#E8B88A', brown: '#C98F5F', tan: '#D9A877', deep: '#A8703E', light: '#F2CBA2' };
export const LOOK = {
  sharma:  { head: SKIN.tan,   body: '#F4EFE4', pattern: 'kurta', patCol: '#E2B33C', hat: 'topi', hatCol: '#F4EFE4', neck: 'scarf', neckCol: '#E8A33A', extra: ['mustache', 'tilak'] },         // Sharma ji, the sweet-shop owner
  mama:    { head: SKIN.deep,  body: '#D8509A', pattern: 'kurta', patCol: '#F2C230', hat: 'pagdi', hatCol: '#E8573D', band: '#F2C230', extra: ['mustache', 'blush'] },              // Mama ji, proud uncle
  customer:{ head: SKIN.wheat, body: '#3C6FB6', pattern: 'shirt', hat: 'hair', hatCol: '#2A2420', neck: 'none', extra: ['glasses'] },                                                // a customer / client
  aunty:   { head: SKIN.light, body: '#8C6FC9', hat: 'bun', hatCol: '#2A2420', pattern: 'apron', patCol: '#F4EFE4', extra: ['blush', 'glasses'] },                                    // Sharma aunty / a neighbour
  staff:   { head: SKIN.brown, body: '#2E8A5A', pattern: 'apron', patCol: '#F4EFE4', hat: 'cap', hatCol: '#F4EFE4', extra: ['freckles'] },                                            // shop helper
  kid:     { head: SKIN.wheat, body: '#F2C230', hat: 'hair', hatCol: '#2A2420', kid: true, pattern: 'stripes', patCol: '#E8A33A' },                                                   // child / delivery boy
  boss:    { head: SKIN.tan,   body: '#4A4560', pattern: 'vest', patCol: '#2A2638', neck: 'tie', neckCol: '#D8343F', hat: 'hair', hatCol: '#3A3A44', extra: ['mustache', 'monocle'] },    // a bigger client / banker
};
export const person = (k, opts) => new Toon({ ...LOOK[k], extra: [...(LOOK[k].extra || [])] }, opts);
/** Sagar: the owner's own cartoon (a flat PNG cut-out). Put assets/sagar.png in the project. */
export const sagar = (opts = {}) => new ImageToon('assets/sagar.png', { height: 1.78, mouth: { x: 228, y: 280, w: 11 }, ...opts });
