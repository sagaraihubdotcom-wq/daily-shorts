# Blue Grid: build-up explainers on a white grid that cuts to cobalt and red, 9:16

Talking-head-free "here's the system" reels for marketing, AI tools, automation and business ideas: a sentence builds up
top-left as it is spoken, one or two words turn into a big italic serif accent, and clean white UI cards (agent cards,
dashboards, chats, search ads, price signs) pop onto a gridded stage that hard-cuts between paper white, cobalt blue and
a red "problem" stage. A small cartoon narrator sits bottom-right and lip-flaps with the voice.
Look at `style-sheet.png` before planning. Example: `example/` (Google's Business Agent for Leads, Hinglish).

## 1. The look (rules from the sheet: do not break them)
- **Three stages, hard cuts.** `paper` #F4F5F9 with a faint cobalt grid (cell 40) is home. `blue` #2B34EE (white grid)
  for news, numbers and the "fix". `red` #E5484D only for the problem / the catch / money lost. Alternate them: never
  more than 2 shots in a row on the same stage. The colour cuts instantly with the shot; only cards ease in.
- **Captions are the headline** (section 3): top-left, sentence case, Inter 500, with italic serif accents.
- **Cards:** pure white, radius 16-18, soft blue-grey drop shadow, no outlines except a 3-4 px dark or lime border on the ONE
  card that matters. Inside: mono micro-labels in caps with tracking (`AGENT 01`, `LEADS TODAY`), bold Inter titles,
  grey sub-lines, green `LIVE` / grey `OFF` pills.
- **Focus brackets** (`K.brackets`): four corner marks around the thing being talked about, cobalt on paper, lime on blue,
  gold on red. They snap in on the key word.
- **Accent colour per stage:** cobalt on paper, lime #D2FF3A on blue, deep red on red. Green #1FB866 only means
  live / done / qualified; alert red #E23B3B only for stamps (`PAUSED`, `SKIPPED`, `NO REPLY`).
- **Objects:** flat-shaded, code-drawn (coins, sticky notes, hanging price sign, phone, browser). Never real brand logos or
  screenshots: generic glyphs on coloured tiles; brand NAMES as text are fine when they are the topic.
- **Chrome on every frame:** header `// 03 — the scene` (mono, left) + `LABEL value` (right, value bold in the accent),
  handle bottom-left (mono), narrator avatar bottom-right (r 52, white ring). Keep content out of the avatar's corner
  (x > 560, y > 1040).

## 2. Format
- **1080x1920, 30 fps, 35-60 s**, drawn in a 720 x 1280 design space scaled 1.5x by `main.js`.
- **Story shape** (the reference's rhythm): hook (what you'll be able to do / a bold scene) → the news or the price on blue →
  "ek chhota sa scene samjho" on paper → the problem on red (questions as sticky notes, money leaking) → "bas, yahin par kaam
  aate hain…" the fix on blue → one shot per piece of the system (`03 / 04 Agent` badges) → the owner's dashboard → the CTA
  or loop line.
- **One line = one shot** (1.8-5 s). Within a shot, 2-4 things appear, each on its word. Header number = shot number.
- **Narration:** fast, casual, friend-to-friend Hinglish ("tum", "socho", "samjho", "bas"), ~3 words/s. With the channel's
  F5 voice use `"f5_speed": 1.15, "gap": 0.1` in `script.json`; with Kokoro use speed 1.25.
- **Sound = the reel sound** (`"music": "lofi"`, the default): a relaxing 88 BPM lo-fi bed (Rhodes chords, sub bass, soft
  kick/rim/shaker, vinyl crackle, glock answers) side-chained under the voice; bright cut swishes, glock `chime`s on payoffs,
  `click`s on checks, a `riser` into a reveal, a `drop` (sub boom) on the hook's punchline; voice polished (warmth, presence,
  air, de-ess, compression) and the whole mix mastered to -14 LUFS. Old `whoosh/ding/tock` cues are swapped for
  `swish/chime/click` automatically.
- **Delivery:** punchy, attention-seeking reel voice: a question hook, then a one-line punchline with a beat after it
  ("Mubarak ho!"), a vivid everyday metaphor ("aap kiraye ki dukaan mein baithe ho"), short sentences, "aap" form.
- Numbers on screen that are illustrations carry a tiny `EXAMPLE` label. No income or guaranteed-result claims.

## 3. Captions (the signature)
`script.json` line: `{ "text": "...", "say": "...", "caps": "Socho, koi *Google pe search kare aur tumhara *ad khud usse *baat kare." }`
- The whole line (or each `|` block) is ONE caption block that **builds up word by word**, top-left (`CAP`: x 50, y 172,
  Inter 500 40 px, line height 54, wraps at 610 px, up to 3 rows). Said words are full colour (they rise 6 px as they land);
  **the next word waits in ghost grey**; later words are not shown yet.
- `*word` = accent: **italic Instrument Serif, 1.22x bigger, faux-bold, in the stage's accent colour**. 1-3 per line, on the
  words that carry the meaning (names, numbers, the twist). Never accent filler words.
- `caps` must have the same word count as `text` (words are timed by position). Keep lines ≤ 15 words so blocks stay ≤ 3 rows.

## 4. Engine map (`example/`)
| file | gives you |
|---|---|
| `script.json` | title, handle, voice, lead, outro, gap, music, sources, lines `{text, say, caps}` (+ `f5_speed` for the F5 voice) |
| `src/shots.js` | **the per-video file**: shots `{at, theme, num, sec, label, value, draw(lt, d, t)}` + sound cues |
| `src/core/kit.js` | stage, chrome, components (below), `styleSheet()` |
| `src/core/lib.js` | `W H FPS SC`, palette `C`, `THEME` (per-stage colours), fonts, math, `rr circle txt measure shadow glow check wrap`; timing `L Le Wd T`, `talking(t)` (mouth), build-up captions |
| `src/main.js` | boot, stage per shot, card ease-in + slow push, header/handle/avatar, captions, end fade, `window.OP` |
| `tools/capture.mjs` / `tools/mix.py` / `fonts/fonts.css` | same as Glow Steps (check · cues · sheet · frames · video · stylesheet) |

## 5. Components (`import * as K from './core/kit.js'`)
**Stage/chrome** (main.js draws these) `bg(theme)` · `header(theme, num, sec, label, value)` · `handle(theme, s)` · `avatar(theme, x, y, r, mouth, blink)`.
**Motion** `enter(k, cx, cy, fn)` rise + scale-in (use `eob(seg(lt, w-0.08, w+0.22))`) · `brackets(x, y, w, h, color, k)`.
**Cards** `card(x, y, w, h, fn(X,Y,W,H), {border})` · `agentCard(x, y, w, {icon, iconBg, kicker, title, sub, status, on})` ·
`numberCard(x, y, w, h, label, value, {color, sub})` · `statTile` · `browser(x, y, w, h, address, fn)` · `phone(x, y, w, h, fn(w,h))` ·
`searchBar(x, y, w, query, p)` · `searchAd(x, y, w, {site, head, desc, chat})` · `hangSign(cx, top, w, h, t, fn)` ·
`stickyNote(x, y, w, h, kicker, lines, stamp, {k, stampK})`.
**Small** `bubble(x, y, text, {mine, maxW, name, k})` (mine = cobalt, right-anchored) · `statusPill` · `livePill` ·
`stepBadge(x, y, '03 / 04', 'Agent')` · `checkRow` · `label(s, x, y, color, size)` · `iconTile(x, y, s, kind)` / `glyph`
(chat phone ads camera search spark bolt doc form user globe chart moon clock lock) · `coins` · `halftone` · `blob` · `inr(n)`.

## 6. A shot
```js
{ const st = cut(3), ws = Wd('website', 3) - st, tr = Wd('turant', 3) - st;
  add({ id: 'S04', at: st, theme: 'blue', num: 4, sec: 'how it learns', label: 'SOURCE', value: 'your website',
    draw(lt, d, t) {
      K.enter(pop(lt, ws), 200, 470, () => K.browser(40, 360, 330, 300, 'yourbrand.in', ...));
      K.enter(pop(lt, tr - 0.5), 360, 800, () => K.card(40, 700, 640, 250, ...));
    } });
  cue(st, 'whoosh', { gain: 0.6 }); cue(st + tr, 'ding', { gain: 0.6 }); }
```
`cut(i)` = line start − 0.06. Content lives in y 340-1040 (captions above, avatar bottom-right). Cue types: whoosh (every
cut), pop (cards), tock (checks), ding (the payoff), thud (stamps), switch, type, slide, sparkle.

## 7. QA pitfalls
- A caption block longer than 3 rows runs into the cards: shorten the line or split it with `|`.
- Cards entering before their word; every element should land on a word you can name.
- Same stage three shots in a row; a red stage used for something positive.
- Text in cards overflowing (long Hinglish strings): check full-size frames, not just the sheet.
- Content under the avatar (bottom-right) or the handle.
- Count-ups that start at a wrong value on the first frame of the shot.

## 8. What this style does NOT do
No photos, no AI images, no real logos or app screenshots, no 3D. No face of a real person: the narrator is an original cartoon.
