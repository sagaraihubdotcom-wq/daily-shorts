# Story Scene 3D (Sagar AI Hub house style for client-story reels)
Reference: the 3D hotel story reel (Video-24911). Built on the Tall Tale 3D engine ("2D people, 3D places"). See `style-sheet.png`.

## Look rules
1. ONE PLACE PER SCENE: the story is SHOWN. Mithai shop = a real mithai shop (glass counter, trays, jars, rate list). Mama ji = Mama ji on screen. Every named person appears, talking or reacting.
2. 3D world, 2D cut-out people (round skin-tone head, bean body, stick limbs, ONE hat/hair + ONE neck item + a signature extra).
3. The camera never stops (push-in, pan, small dolly). New shot every 1.5-4 s. Faces act (moods).
4. Top: location tag chip ("SHARMA SWEETS · DIN 1") + progress dots. Bottom: big white caption 2-3 words, key word yellow (`*word`), chunks split with `|` in script caps.
5. Funny story first, then a 3-step guide. IG/FB end with the keyword CTA, YouTube has none.

## Cast (src/core/cast.js, same look every video)
Sagar (assets/sagar.png, user's own character, ImageToon) · Sharma ji (topi, mustache, tilak, kurta, scarf) · Mama ji (red pagdi, pink kurta, mustache) · Customer (glasses, blue shirt) · Aunty (bun, glasses) · Helper (cap, apron) · Kid · Boss (tie, monocle).

## Worlds (src/core/india.js)
`bazaar(E,{dusk})` marigold bunting + Indian shop names · `mithaiShop(E,{signText})` · `homeOffice(E)` laptop with chart. Add new worlds here (kirana, chai tapri, salon, office).

## Build
Copy `example/` (new_video.sh copies the style; three.js comes from shared/three-vendor as `vendor/`). Write script.json (+ `say` Devanagari), voice, then `words`/lines times, rewrite `src/shots.js`, `node tools/capture.mjs check`, `sheet`, then render without a GPU:
`SOFTWARE_GL=1 QS='&res=0.6&aa=0&shadow=1024' FPS=24 node tools/capture.mjs video renders/x.mp4` (about 0.5 s per frame; 21 s video ≈ 5 min).
Style sheet: `SOFTWARE_GL=1 PAGE=sheet.html node tools/capture.mjs stylesheet ../style-sheet.png`.
