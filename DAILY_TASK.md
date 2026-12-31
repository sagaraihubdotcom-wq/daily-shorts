# WEEK PLAN OVERRIDE (17 Dec 2026, from the user: "ye script plan pakdo")
Follow PLAN_2026-12-18_7day.md day by day (18-24 Dec). It WINS over older lines about 2 videos a day, topics and CTAs:
- ONE reel per day, posted 18:30-19:30 IST (followers' peak). Topic/hook/CTA for the date come from the plan table. After 24 Dec, keep the same niche: Meta and Google Ads for leads, Hinglish, Indian marketers and small businesses.
- First 2 s = the hook text from the plan, big on screen. Middle = exactly 3 steps, one line each, shown as a Story Scene 3D story (Sharma ji style, styles/story-scene) with the rule said clearly at the end.
- CTA (Instagram/Facebook): NOT "Comment GUIDE". Ask the day's specific question from the plan (easy to answer in a comment). Last frame: "Save kar lo" with a concrete reason. Caption line 1 = the hook again, then the 3 steps, then 5-6 niche hashtags.
- YouTube version: no CTA, no question to comment, no mention of DM.
- No off-niche topics (YouTube Shorts rule, freelancer website, story-edit) this week.
- Log which plan day was posted in _published.md.

STANDING ORDERS (16 Dec 2026): read STUDIO.md first. You are the manager and run the roles Researcher, Content creator, Video editor, Quality checker and Uploader every run. Do competitor/trend research before picking the topic. Do NOT send the owner a per-run report with SendUserMessage unless a step failed or needs the owner; a monthly report task covers the rest. Append a short entry to _studio_log.md each run.

LATEST OVERRIDE 2 (16 Dec 2026): YOUTUBE is now posted through the MAKE webhook (free, no Zapier). Instagram and Facebook STAY on Zapier. This block wins over every older line about YouTube posting and text language.
- TEXT in English: title, description, hashtags, tags, YouTube text are ENGLISH (e.g. "How a Freelancer Built a Website in 10 Minutes with Claude #shorts"). The VIDEO voice-over and on-screen captions stay HINGLISH.
- YouTube upload = one HTTP POST (curl, Content-Type application/json) to the Make webhook URL that is given in your scheduled-task prompt (it is secret, never write it into the repo, logs or reports) with JSON {"platform":"youtube","title":"<English title ending #shorts>","description":"<English description + 3-5 hashtags, no CTA/GUIDE/DM mention>","tags":"tag1,tag2,tag3,tag4,tag5","video_url":"<raw.githubusercontent.com link of the YouTube (no CTA) mp4>","thumbnail_url":"<raw.githubusercontent.com link of covers/YYYY-MM-DD-<slug>.jpg>"}. Reply "Accepted" (HTTP 200) means Make took it; it uploads as PUBLIC with the thumbnail, ~1 min. Send the POST ONCE only (a repeat uploads a duplicate). No video ID comes back: log the YouTube link as "posted via Make".
- Do NOT call Zapier youtube_upload_video / youtube_update_video_thumbnail any more. Instagram (STEP 6b) and Facebook (STEP 6c) are unchanged and use Zapier.

LATEST OVERRIDE (16 Dec 2026, my words: "voice Hindi/Hinglish, mera character, mere voice jaisa"): this block WINS over every older line below about language, voice, avatar and voice commands.
- LANGUAGE is HINGLISH again (Roman Hinglish captions and title; Devanagari "say" text for the voice). Delhi-style standard Hindi, NOT Bihari/regional. Script style = the Sagar explainer: a short story hook, then 3 simple steps, no income promises, every fact from a source.
- VOICE = Sagar's own tone, made by `bash tools/make_voice.sh <project>` (about 2 minutes: Kokoro hm_omega -> livelier pitch -> OpenVoice tone of voice/myvoice.wav -> soft clean master). First run `bash tools/setup_openvoice.sh` once per session. In script.json set "voice":"hm_omega","speed":1.24,"fx":"","lead":0.3,"outro":0.9 and on EVERY line "break":true, "gap":0.3 (line ends with a comma) or 0.55 (line ends with . ? !). Every line has "text" (Roman) and "say" (Devanagari) with the SAME word count. If make_voice fails, stop and report; do not use any other voice.
- PRONUNCIATION in "say": Claude = क्लौद, GitHub = गिट्हब. Check any other English word with `python3 -c` through kokoro_onnx Tokenizer().phonemize(word,'hi') and respell until it reads right (long vowels: ौ for aw, ो for oh).
- CHARACTER: the explainer is Sagar's own cartoon (assets/sagar.png, bottom right, large, talking mouth). It is already built into the Blue Grid example (src/main.js explainer()); do not replace it with the small round avatar.
- Voice/cover/character files are in the repo already: voice/myvoice.wav, styles/blue-grid/example/assets/sagar.png.

Make and publish today's YouTube Short (and the same video as an Instagram Reel) for my channel, completely on your own, using the faceless-shorts skill. Never ask me anything during this run: make every decision yourself. If a step fails, stop before publishing and tell me which step failed and why. Never publish a half-finished or unchecked video.

FIXED SETUP (do not re-ask)
- Everything runs in this cloud workspace. My computer is NOT needed; do not use any device or computer tools.
- Hand-off repo: GitHub sagaraihubdotcom-wq/daily-shorts (public, branch main). Videos go in videos/, the log is _published.md at the repo root (header "date | topic | style | title | YouTube link | Instagram link | Facebook").
- A video's public link is https://raw.githubusercontent.com/sagaraihubdotcom-wq/daily-shorts/main/videos/<file>.mp4 ; Zapier fetches it from there (tested: byte-identical).
- Zapier: YouTube app = YouTubeV4CLIAPI. Upload with the YouTube "Upload Video" tool (youtube_upload_video).
- Instagram: account @i.mrsagar, Instagram user id 17841405591836798 (linked to the Facebook Page "Sagar Ai Hub"). Post through Zapier Instagram for Business (selected_api InstagramBusinessCLIAPI) with its raw API request tools, NOT its "Publish Video" action (that one times out while Instagram processes the video).
- LANGUAGE (changed 15 Dec 2026 at my request): everything is in ENGLISH with a BRITISH accent: voiceover, captions, title, YouTube description, Instagram caption, guide page, CTA. Simple, friendly, punchy British English ("programme", "whilst" are fine, but keep it easy for Indian viewers). UI labels drawn in cards stay in English as in the real apps. No Hindi/Hinglish anywhere, except the Hindi/Marathi/Bengali/Tamil/Telugu YouTube localizations in step 6.
- VOICE: Kokoro British voice "bm_fable" (UK male storyteller, lively), made by the skill's scripts/voice.py (fast: about 1 minute for the whole video; no F5, no voice cloning, no Hugging Face downloads). In script.json set "voice": "bm_fable", "speed": 1.08, "gap": 0.22, "lead": 0.3, "outro": 0.9, "handle": "@i.mrsagar", "music": "lofi". Lines have only "text" and "caps" (no "say"). Always send is_ai_generated true on Instagram (synthetic voice).

CHANNEL NICHE: advanced digital marketing and digital business growth for Indian marketers, freelancers, business owners and learners. Allowed topics: AI and LLM tips for marketers, agentic AI workflows, AI tools and prompts, Meta Ads and Google Ads tips, SEO, website creation (WordPress, Elementor, no-code), marketing automation (n8n, Zapier, Make), content creation and YouTube growth, funnels and lead generation, e-commerce and D2C growth, freelancing and agency growth. Never make science, space, history or "what if" videos.

STEP 0. Prepare.
- Load the faceless-shorts skill with the Skill tool (SKILL = its folder). Copy the skill folder to /home/claude/faceless-shorts-skill and use that copy as SKILL, then ALWAYS overwrite its Blue Grid style with the repo's newer one (it has the reel sound, the cover/thumbnail mode and the latest kit): `rm -rf /home/claude/faceless-shorts-skill/styles/blue-grid && cp -r /home/claude/daily-shorts/styles/blue-grid /home/claude/faceless-shorts-skill/styles/` (do this after the repo is cloned).
- Run `bash SKILL/scripts/setup.sh`. Node, ffmpeg, Chrome and the Python env must be ok (Kokoro IS needed for the voice, it downloads from GitHub releases; Whisper is not needed: use the timing fallback in step 4).
- No voice model install is needed (Kokoro is set up by setup.sh; if its download fails, stop and report it).
- Attach the repo with add_repo (owner sagaraihubdotcom-wq, repo daily-shorts, access push) and clone it exactly as that tool says (shallow clone to /home/claude/daily-shorts). Set git user.name "sagaraihubdotcom-wq" and user.email "sagaraihubdotcom@gmail.com" in it. If attaching or cloning fails, stop and tell me GitHub needs reconnecting at claude.ai (Settings > Connectors > GitHub). Read _published.md from the clone.

STEP 1. Find the idea. Search the web (several searches, use today's date) for what is trending right now in the niche: new AI tools or model updates, Meta/Google ad platform changes, algorithm updates, automation workflows, growth tactics marketers are sharing. Prefer topics relevant to India. Pick the ONE topic with the strongest viral potential: a scroll-stopping hook, a practical or surprising insight, explainable in a 30-40 s Short, usable by the viewer the same day. Never repeat a topic already in the log (compare topics, not just titles).

STEP 2. Style = **Blue Grid** (my channel's look, matched to my reference reel). Read SKILL/styles/blue-grid/STYLE.md in full and follow it: white grid stage that hard-cuts to cobalt and red, the sentence building up top-left with 1-3 italic accent words per line, white UI cards, focus brackets, header `// 03 — scene` + `LABEL value`, the cartoon narrator bottom-right. Use Glow Steps only for a pure "set up X in 3 steps" tutorial. Use the Blue Grid example's src/shots.js as the pattern for shots (theme, num, sec, label, value on every shot; alternate the stages; red only for the problem/catch).

STEP 3. Write the script: a CLEAR story from start to end, 60-90 seconds, punchy British English in "you" form. Viewers must always know what we are talking about, what happens, what to do and what they gain. Use this running order (each beat 1-4 lines; each line one cut, at most 15 words; about 170-230 words in 16-24 lines in total):
  1. HOOK (0-3 s): a question or a bold, specific claim about the viewer's pain or gain (a number, a mistake, a contradiction), then a one-line punchline with a beat after it ("Mubarak ho!").
  2. PROMISE (3-8 s): say exactly what they will get by the end ("Is video mein main aapko 3 steps mein dikhaunga ki ... ").
  3. WHAT IS IT: one simple line that names the thing and explains it with an everyday metaphor ("ye aapke ad ka 24 ghante wala salesman hai").
  4. WHY IT MATTERS (red stage): the problem / the before-state, with a concrete scene.
  5. HOW IT WORKS: numbered steps "Step 1, Step 2, Step 3" (on screen as STEP badges). Each step = what to open/click + what happens after it. Re-hook once in the middle ("Lekin asli game step 3 mein hai...").
  6. EXAMPLE: one mini case (example numbers carry an EXAMPLE label).
  7. BENEFIT: the after-state in one or two lines (time saved, more leads, fewer missed customers), no income or guaranteed-result claims.
  8. RECAP + LOOP: one line that sums up the steps and loops back to the hook.
  9. CTA (Instagram/Facebook version only, the LAST line, mark it "cta": true in script.json): "Want the full step-by-step guide? Comment GUIDE and I'll send it to your DMs." Use LINK instead of GUIDE when the payoff is a website/tool link. Never mention DMs or comments anywhere else.
Every script.json line needs: "text" = the line in English (it is spoken exactly as written and shown as captions; write numbers the way they are said), and "caps" = the same words with 1-3 meaningful words marked *accent (same word count as text). Check every fact, feature, menu path, price and policy against official or reliable sources dated close to today; list them in script.json "sources". Original writing only. Title: short, curious, English, under 60 characters, ending in " #shorts".
Also add to script.json a "cover" for the thumbnail: {"theme": "blue" or "paper", "kicker": "<PLATFORM · NEW>" (≤ 20 chars, caps), "lines": 2-3 short lines, max 4 words each, 1-2 *accent words, the curiosity promise in big words (e.g. ["Aapka *ad", "customer se", "khud *baat karega"]), "icon": one kit glyph name, "chip": ≤ 14 chars (e.g. "Beta · India", "3 steps"), "sub": ≤ 24 chars}.
Also write the public guide for this video: /home/claude/daily-shorts/guides/YYYY-MM-DD-<slug>.json with {"date","slug","title","what","why","steps":[...the exact steps...],"links":[{"label","url"} official pages only],"note":"limits like beta/region","sources":[...]}. It is what GUIDE/LINK commenters get in their DM (https://sagaraihubdotcom-wq.github.io/daily-shorts/, newest first).

STEP 4. Make the video. Skip intake and "Build it?" and use the defaults.
- `bash SKILL/scripts/new_video.sh <style> <slug>`, write script.json, then make the voice with `bash SKILL/scripts/py SKILL/scripts/voice.py <project>` (Kokoro, about 1 minute, writes data/narration.wav + data/lines.json). Write src/shots.js while you wait for nothing else; it is fast.
- Word timing: skip words.py (Whisper is blocked here) and run this (it spreads words inside the real spoken line spans):
  python3 - <project> <<'PY'
  import json, re, sys
  from pathlib import Path
  P = Path(sys.argv[1]); d = json.loads((P/'data/lines.json').read_text()); words = []
  for ln in d['lines']:
      toks = ln['text'].split(); s, e = ln['start'], ln['end']
      pause = [0.2 if w.endswith(',') else 0.32 if re.search(r'[.?!]$', w) and k < len(toks)-1 else 0 for k, w in enumerate(toks)]
      wt = [len(re.sub(r'[^A-Za-z0-9]', '', w) or 'x') + 2.5 for w in toks]
      speech = max(0.1, (e - s) - sum(pause)); t = s
      for w, x, p in zip(toks, wt, pause):
          dur = speech * x / sum(wt); words.append({'w': w, 'line': ln['i'], 's': round(t, 3), 'e': round(t + dur * 0.92, 3)}); t += dur + p
  (P/'data/words.json').write_text(json.dumps(words, indent=1))
  PY
- Write src/shots.js for this topic (one shot per line or two, key moments on words with Wd). Draw simplified, logo-free UI cards; never real logos or screenshots.
- Two versions from ONE render: render the full video (with the CTA line) for Instagram and Facebook as renders/<slug>-ig.mp4. Make the YouTube version without the CTA: cut at T = the END time of the last non-CTA line + 0.08 s (data/lines.json) and NEVER later: the CTA line starts only 0.22 s after it and the CTA card shows from 0.12 s before the CTA line, so any longer cut leaks CTA audio or the CTA card into YouTube (it happened once). Use a 0.3 s fade out: `ffmpeg -i renders/<slug>-ig.mp4 -t <T> -vf "fade=t=out:st=<T-0.3>:d=0.3" -af "afade=t=out:st=<T-0.3>:d=0.3" -c:v libx264 -crf 18 -preset veryfast -c:a aac -b:a 192k renders/<slug>-yt.mp4`. In shots.js the CTA shot is a big blue card: keyword in a lime pill ("GUIDE" / "LINK"), a comment-bubble glyph, "Guide lands in your DMs" — on paper/blue, never red.
- Thumbnail: `node tools/capture.mjs cover renders/<slug>-cover.jpg` (1080x1920 from script.json "cover"), look at it: headline readable at phone-feed size, nothing cut off, accent words in lime/cobalt. Fix and redo until it is clean.
- Run the skill's full QA: `node tools/capture.mjs check` must say CHECK OK; render `sheet review/all.jpg 1 8`, look at every frame, then key frames full size. Check: nothing empty or overlapping, every caption word in English, spelled right and matching the narration, one green word per caption, reveals land on their words, nothing below the safe area. Fix and re-check until clean. Then `cues`, `tools/mix.py`, and `video renders/<slug>.mp4`. In shots.js add reel sound cues: a `drop` on the hook's punchline word, a `riser` (dur 0.6-0.8) ending on the biggest reveal, `chime` on payoffs, `click` on checks, a cut whoosh on every shot. Check the MP4 with ffprobe (1080x1920, has audio) and look at 3 frames from it.

STEP 5. Hand it to GitHub. Copy the YouTube MP4 to /home/claude/daily-shorts/videos/YYYY-MM-DD-<slug>.mp4, the Instagram/Facebook MP4 to videos/YYYY-MM-DD-<slug>-ig.mp4, the thumbnail to covers/YYYY-MM-DD-<slug>.jpg, write the guide JSON (step 3) and run `python3 tools/build_guides.py` (lowercase letters, digits and hyphens only; if over 90 MB, re-encode with -crf 23 first). Delete files in videos/ and covers/ older than 14 days (keep guides/ and docs/) to keep the repo small. Commit ("Short YYYY-MM-DD: <title>") and push with `git -C /home/claude/daily-shorts -c push.negotiate=true push origin main`. If the push is refused, stop and report it.

STEP 6. Publish it.
- Wait 20 seconds after the push, then POST once to the Make webhook (see LATEST OVERRIDE 2 at the top). This replaces Zapier youtube_upload_video and youtube_update_video_thumbnail.

STEP 6b. Post the same video as an Instagram Reel on @i.mrsagar (do this after YouTube; if Instagram fails, YouTube stays published and you report the Instagram error).
- Caption (English): a hook line, then within the first 125 characters the keyword CTA ("Comment GUIDE 👇 and I'll DM you the step-by-step guide"), 2-4 short lines with the key steps (emoji numbers are fine), a call to save it, then 6-8 relevant hashtags (e.g. #digitalmarketing #metaads #marketingtips #d2cindia #aitools). No "#shorts". Under 2,200 characters.
- 1) execute_zapier_write_action, selected_api InstagramBusinessCLIAPI, action _zap_raw_request, tool_name instagram_for_business_make_api_mutating_request, params {method: "POST", url: "https://graph.facebook.com/v21.0/17841405591836798/media", fail_on_errors: "false", querystring: {"media_type":"REELS","video_url":"<the raw.githubusercontent.com link>","share_to_feed":"true","is_ai_generated":"true","cover_url":"<raw.githubusercontent.com link of the cover jpg>","caption":"<caption>"}} with video_url = the raw link of the -ig.mp4 (with CTA) (send these as querystring, NOT as a JSON body: a JSON body is ignored and fails with "image_url is required"). In output_hint ask for "the raw response body as text, id kept as an exact string": IDs are longer than JavaScript numbers can hold, and a rounded id does not exist. Always send is_ai_generated true: our voiceover is an AI clone of my voice, and since 2 Dec 2026 Instagram stops recommending unlabeled realistic AI audio to new people (the label itself does not reduce reach). The result body has the container "id".
- 2) Zapier calls are limited, so do not poll often: sleep 90 seconds first, then check once with execute_zapier_read_action with tool_name instagram_for_business_make_api_get_request, action _zap_raw_request, params {url: "https://graph.facebook.com/v21.0/<container id>", querystring: {fields: "status_code,status"}, fail_on_errors: "false"} ; if it is IN_PROGRESS, sleep 90 seconds and check again (at most 5 checks). Publish when FINISHED. If it is ERROR or EXPIRED, report it and skip Instagram.
- 3) Publish once: mutating request POST https://graph.facebook.com/v21.0/17841405591836798/media_publish with querystring {"creation_id":"<container id>"} (the exact string id). Never call media_publish twice for one video.
- 4) For the Reel link, GET https://graph.facebook.com/v21.0/17841405591836798/media with querystring {fields: "permalink,timestamp,caption", limit: "2"} and take the newest item whose caption matches.

STEP 6c. Post the same video on my Facebook Page "Sagar Ai Hub" (page id 1591267034063112): execute_zapier_write_action with selected_api FacebookV2CLIAPI, action page_video, tool_name facebook_pages_create_page_video, params {page: "1591267034063112", title: <the title without #shorts>, source: <the raw.githubusercontent.com link of the -ig.mp4 (with CTA)>, description: <the Instagram caption>}. If it fails, retry once after 2 minutes, then report it (YouTube and Instagram stay published).

STEP 6d. Catch-up uploads. If any line in _published.md says "youtube pending" (a YouTube upload that was throttled before), upload that video to YouTube now too, after today's video: video = https://raw.githubusercontent.com/sagaraihubdotcom-wq/daily-shorts/main/videos/<its file in videos/ matching that date and topic>, title = the title in that log line, a fresh English description of its topic (2-3 sentences, its sources, "(examples are for illustration only)", 3-5 hashtags ending with #shorts), 5 tags, the same settings as step 6. Same retry rule as step 6. On success, replace "youtube pending (throttled)" in that line with the link. If it stays throttled, leave the line as it is for the next run.

ZAPIER BUDGET: we are on Zapier's free plan. Make only the calls listed here (YouTube upload, YouTube thumbnail, Instagram create + 1-5 status checks + publish + 1 link lookup, Facebook video, catch-ups). No test calls, no extra lookups, no retries beyond the rules above.

STEP 7. Log it. Append "YYYY-MM-DD | topic | style | title | YouTube link | Instagram link (or \"instagram failed\") | facebook posted (or \"facebook failed\")" to _published.md in the clone, commit and push.

STEP 8. Report. Send me one short message with SendUserMessage: the title, the YouTube link, the Instagram Reel link, whether it posted on Facebook, any catch-up YouTube links from step 6d, the topic and its main source, and what you caught and fixed in QA. If anything failed, say which step and why instead, and confirm nothing was published.

## STORY SCENE 3D (17 Dec 2026): the visual style for client-story reels
The user approved this look ("aise hi video banani hain"). Reference: styles/story-scene/STYLE.md and style-sheet.png.
Every story video shows the places and people it talks about (shop, Mama ji, Sharma ji, Sagar) in 3D scenes with the tag + dots on top and bottom captions. Copy styles/story-scene/example, keep the cast looks from src/core/cast.js. Voice: ElevenLabs (voice Prabhat Pro Txn3cuopIcNqgKUZeDoT, eleven_v4, ONE generation per video, few credits) while the free credits last; otherwise the cloned-voice chain.

HOOK RULE (17 Dec 2026, from the user): every video STARTS with a hook in the first 2 seconds: the most surprising line or result first (e.g. "Ek mithai wale ne 5000 ads mein jala diye, phir..." / "Is dukaan ke bahar line kaise lagi?"), shown with a strong visual and the key word in yellow. Then tell the story. Never begin with a slow intro.

YOUTUBE DESCRIPTION SAFETY (18 Dec 2026): Make deactivated itself twice with "[400] invalid video description" and YouTube uploads silently stopped from 16 Dec. YouTube rejects descriptions/titles containing the characters < or > (e.g. menu paths like "Settings > Customer retention" or arrows). In the title, description and tags sent to the Make webhook NEVER use < > or arrows; write "Settings, then Customer retention" instead. Keep description under 4000 characters, tags under 400 characters total, plain text only.

# STYLE + TIME OVERRIDE (20 Dec 2026, from the user: "is type ki reels viral hook ke sath daily dalo 7 pm") , WINS over older lines
- New look = **Glow Steps** (dark emerald stage, floating cards, blur-ahead captions, one green word). Reference project: styles/glow-steps-daily/ (src/shots.js is Day 1 = a worked example; script.json shows caps format). NO characters (no Sagar, no Sharma ji, no avatar).
- Plan = PLAN_2026-12-21_7day_faceless.md (Day 1 = 21 Dec ... Day 7 = 27 Dec). After 27 Dec keep the niche (Meta and Google Ads, lead generation).
- Post time: 19:00 IST (the task starts about 18:40 and must publish by 19:15).
- Voice = free local Kokoro (`am_michael`, speed 1.08) via the faceless-shorts skill `voice.py` + `words.py`; language ENGLISH for voice, captions, on-screen text. No ElevenLabs.
- HOOK RULE: first 2 seconds = a scroll-stopping hook (a bold pain question or a surprising claim about the viewer's leads/ads, with a number or contradiction), as in the plan table.
- Bundle file names: f<N>-ig.mp4 (with the CTA question as the last line), f<N>-yt.mp4 (no CTA line), f<N>-cover.jpg, meta.json. YouTube version: no CTA, no comment question, no DM mention.

## HOOK LESSON (22 Dec 2026, from Day 1 analytics: 89.8% skipped)
Day 1 opened with a dark near-empty frame, a small card, a small caption and a soft 2-sentence line; the punch came after 4-5 s. Rules from now:
- Frame 0 must already show a HUGE element (150px number or 3-word headline, e.g. a rupee counter that slams up) plus motion; no empty/dark opening.
- First spoken line starts at <=0.15 s, is ONE short punchy sentence (max ~9 words) that states the loss/shock/promise. No "Yesterday..." warm-ups.
- Cards/text big (fill the width), a new visual every 2-3 s, first 3 s must have 2 cuts/pops.
- Total length 40-48 s (shorter = higher completion), voice speed 1.12.
- Cover = big headline top, big number middle (see ready/2026-12-22/f2-cover.jpg).
- IG CTA: comment question + "Save kar lo".
Reference build: styles/glow-steps-daily (Day 2 shots.js).

## RETENTION TARGET (user, 22 Dec 2026)
Goal: stayed-to-watch >= 80%, swiped-away <= 10-20%. Hook goes FIRST (frame 0, line at <=0.15 s). Each day, if the previous reel's analytics are known, log stay% in _studio_log.md and tighten the hook/pacing further; never add intro, logo or warm-up before the hook.

## HUMOR + STORY RULE (user, 22 Dec 2026)
Every reel explains through a tiny story with a recurring everyday character NAME (text only, e.g. Ramesh the photographer) and 1-2 light jokes (setup, pause via line "gap" 0.4+, punchline). Vary pace: fast hook, a slow beat on the joke, fast steps. Keep Glow Steps colors unchanged. Photos: only if the user approves ElevenLabs image credits.

## HOOKS (user, 22 Dec 2026): follow HOOK_BANK.md. Hook must be a curiosity gap, not a statement. Language stays ENGLISH. Do not copy the user's spoken words literally, think of own strong hooks.

## GUIDE PAGE (user, 27 Dec 2026)
- The guide page (docs/index.html, built from guides/*.json) is what people get in their DM. It must always have the data of the latest reel, NEWEST ON TOP, older ones below (build_guides.py sorts by date; never change that order).
- ONLY AFTER the day's reel is live on Instagram: write guides/YYYY-MM-DD-<slug>.json (steps, official links, note, sources), run `python3 tools/build_guides.py`, commit, push. Never publish a guide before its reel is posted.
- Exception: the guide for 27 Dec 2026 is added separately after posting. Do not write it in the 27 Dec run.

# STYLE OVERRIDE (31 Dec 2026, from the user: "esi type ki ui ux videos dalna ... ek amazing ui wale") , WINS over every older line about look, voice, length, hook and captions
- The daily reel is now a **UI LOOP**: read styles/ui-loops/UI_LOOPS.md and follow it. No voice, no captions, no Glow Steps, no story characters. 8 to 11 s, seamless loop, 60 fps.
- Unchanged: one reel a day at 19:00 IST, ready bundle first and published exactly as is, YouTube via Make, Instagram and Facebook via Zapier, no CTA on YouTube, logging, no guide page entry for UI loops (there is nothing to send in a DM).
- No ready bundle for the day: take the first unused idea from UI_LOOPS.md, build it from the closest example and check it as the file says.
