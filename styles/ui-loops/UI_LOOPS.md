# UI LOOPS: the daily look from 31 Dec 2026 (owner: "esi type ki ui ux videos dalna, ek amazing ui")
One invented interface, one physical event, one joke, a seamless loop. 8 to 11 seconds, 1080x1920, 60 fps, no voice, no captions, only interface sounds.
Three finished projects to copy from: `shred/` (paper shredder), `budget/` (coin tank with real physics), `logo/` (balloon logo and a client chat).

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
`cp -r styles/ui-loops/budget /home/claude/uiux-<slug>`; rewrite src/main.js (keep `window.OP`, helpers, button, swap, cursor), sound.py (needs numpy, scipy, soundfile), then:
`node tools/capture.mjs check` (CHECK OK), `bash sheet.sh q.jpg "0,0.5,1,..."` (look at 20 moments and 2 full frames), `python3 sound.py`,
`FPS=60 node tools/capture.mjs video renders/a.mp4 0 <half>` and the second half, concat, add data/mix.wav (AAC 192k), CRF 16.
QA: readable at phone size, text never covered for more than a second, nothing left over after the release, last frame runs into the first, the joke makes sense without sound. A weak video is not posted: make a simpler idea well instead.
Bundle as always: f<N>-ig.mp4 and f<N>-yt.mp4 (the same file), f<N>-cover.jpg = the most dramatic full frame, meta.json.

## Ideas (first unused one is next)
- 1 Jan: Ad budget / Slider (ready). 2 Jan: Logo size / Client feedback (ready).
- 3 Jan: Quick call / Slider. "2 minute call?" The time slider is made of dough: the caller stretches it, it sags over the whole calendar and swallows lunch. Teal.
- 4 Jan: Unread mail / Counter. Letters pile up behind a glass door marked 1; opening one lets 999 fall out. "Mark all as read" sweeps them away with a broom. Pink.
- 5 Jan: Monday / Toggle. Switch Monday off: the day falls off the calendar, Tuesday slides over, looks around and turns into Monday. Amber.
- 6 Jan: Password / Strength. Each rule adds a real padlock to the field until the chain snaps. "Your password was: 1234." Green.
- 7 Jan: Discount / Dial. Turn the price dial down and customers (dots) roll in like marbles; at 90% the shop card tips over. Red-orange.
- 8 Jan: Deadline / Drag. Push the deadline card to tomorrow, it is on elastic and shoots back. Cobalt.
- 9 Jan: Battery / 1%. Every open tab is a creature drinking from the battery through a straw. Green.

## Sources
https://buffer.com/resources/instagram-algorithms/ , https://outlierkit.com/resources/youtube-shorts-algorithm/ , https://fliki.ai/blog/youtube-shorts-algorithm , https://vidiq.com/blog/post/youtube-shorts-algorithm/
