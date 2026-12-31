# UI LOOPS: the daily look from 31 Dec 2026 (owner: "esi type ki ui ux videos dalna, ek amazing ui")
One invented interface, one physical event, one joke, a seamless loop. 8 to 11 seconds, 1080x1920, 60 fps, no voice, no captions, only interface sounds.
Eight finished projects to copy from: `shred/` (paper shredder), `budget/` (coin tank), `logo/` (balloon logo and a client chat), and on the shared kit `_lib/`: `inbox/` (matter.js envelopes that fly into a button), `monday/` (bent paper pages), `call/` (jelly block that squeezes a calendar), `password/` (padlocks on chains, snapping cables), `deadline/` (rubber band and a tower of blocks).

## What reach depends on (checked 31 Dec 2026)
- Instagram: watch time, sends per reach and likes per reach. Sends count a little more for people who do not follow us (Mosseri, reported by Buffer and others). So each video needs a person you would send it to: a client, a designer friend, a boss.
- YouTube Shorts: a small first audience watches or swipes away, and that decides how far it goes. Rewatches help. So the first frame must already move and the end must run into the start.
- Nobody can promise a number of views. Compare every video with the one before and keep what worked.

## Rules
1. FRAME 0 IS MOVING. Rotate the loop (SHIFT in main.js, np.roll in sound.py, the same value) so it opens inside the action: coins already falling, the hand already on the button. Never open on an empty, still screen.
2. ONE idea that a stranger gets with the sound off in 2 seconds, about something everybody at work knows. No insider ad terms as the main joke.
3. Shape: normal request (0 to 2 s), it escalates and gets faster (2 to 5 s), one big physical release (coins drop, balloon pops, paper is cut) at about 45 to 55 percent, a dry one-line punch, undo or try again, back to frame 0.
4. A real material does the acting: paper, coins, rubber, glass, water, dominoes, ice, magnets, dough. Simulate it or drive it with springs, so that every part reacts (the thumb stretches, the card trembles, the button dips when it is hit).
5. Look: airy white background with a soft tint of the accent, title 80 px and coloured subtitle on top, a dark graphite device or a white card in the middle, big text state (50 px) with a grey dry line (31 px), one button, black cursor with white outline. ONE accent colour a video: red-orange, cobalt, violet have been used; next: green, pink, amber, teal.
6. Text: English, short, dry. Example numbers are obviously examples. Never real brands, logos, app screens or people. Never copy another creator's video, idea for idea: invent.
7. Sound: every visible hit is audible at the same moment (take the times from the simulation), clicks, material, one low thump at the release, one small funny or sad sound at the punch. The release is the loudest moment. Around -16 to -18 LUFS, peak at or below -1.5 dB.
8. The video has no CTA. IG caption: hook line, "send this to the friend/client who ...", one easy question, "Save kar lo", 5 hashtags. YouTube text: English, no CTA, no angle brackets.

## Make one
`bash styles/ui-loops/_lib/new.sh <slug>` makes a new folder next to the examples with the kit (`src/ui.js`: text, device, button, label, cursor, state changes, boot; `src/matter.min.js`; `snd.py`: sounds and the mix; `make.sh`). Read `inbox/` or `deadline/` first, then write `src/main.js`, `src/sim.mjs` when there is physics (record it once, then draw from the record), and `sound.py`.
Physics: `node src/ev.cjs` writes data/ev.json with every hit; sound.py plays those times. Then `node tools/capture.mjs check` (CHECK OK), `bash sheet.sh q.jpg "0,0.5,1,..."` and look at about 20 moments, fix, and `./make.sh Name <duration> <cover time>` (sound, 60 fps in two halves, MP4, cover; needs numpy, scipy, soundfile). `./make.sh Name d t audio` only renews the sound.
QA: readable at phone size, text never covered for more than a second, nothing left over after the release, last frame runs into the first, the joke makes sense without sound. A weak video is not posted: make a simpler idea well instead.
Bundle as always: f<N>-ig.mp4 and f<N>-yt.mp4 (the same file), f<N>-cover.jpg = the most dramatic full frame, meta.json.

## Ideas (first unused one is next)
- 1 to 7 Jan are ready bundles: Ad budget, Logo size, Inbox, Skip Monday, Quick call, Password, Deadline.
- 8 Jan: Discount / Dial. Turn the price dial down and customers roll in like marbles; at 90% the shop tips over. "Sold out. Also, broke." Amber.
- 9 Jan: Battery / 1%. Every open tab is a little creature drinking from the battery through a straw; close one and it burps. Green.
- 10 Jan: Followers / Buy. Press Buy: 10,000 cardboard people drop in. Press Ask them to like: they fall over one after the other like dominoes. Violet.
- 11 Jan: Snooze / Alarm. Each press inflates the pillow on top of the alarm clock until it slides out of the bed. Cobalt.
- 12 Jan: Cookies / Accept. Reject all is a tiny button that runs away; Accept all buries the page in real biscuits. Brown and cream.
- 13 Jan: Free trial / Cancel. The Cancel button is glued on; pulling it stretches the whole page like chewing gum. Pink.
- 14 Jan: To-do / Add. Each new task is a heavier dumbbell on a shelf that bends; ticking one off adds two. Teal.

## Sources
https://buffer.com/resources/instagram-algorithms/ , https://outlierkit.com/resources/youtube-shorts-algorithm/ , https://fliki.ai/blog/youtube-shorts-algorithm , https://vidiq.com/blog/post/youtube-shorts-algorithm/
