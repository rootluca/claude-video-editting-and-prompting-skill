---
name: "animated-story-shorts"
description: "Make short hand-drawn-style animated story Reels (and manga-to-anime split screens) with DomoAI: analyse reference videos, write the story, build manga pages, character sheets and style frames, write the Seedance video prompt, and plan the hook. Use when the user wants an AI-animated story short, a manga page, character sheets, or to analyse viral animation references. Also covers realistic AI people (reaction hooks, phone-footage realism) and tutorial reels in the white-grid SPECIAL format. Always get the user's explicit 'generate' before spending credits."
---

# Animated story shorts with DomoAI

Short (10-30s) vertical Reels that tell a tiny story in animation: calm, threat, reversal, payoff, back to calm.
First project: "The Night Light" (a puppy whose shadow becomes a giant wolf to protect a sleeping boy).
Exact prompts that worked are in `references/prompts.md`.

## 1. The user's rules (most important, learned the hard way)
- **Never generate without the user explicitly saying "generate"** (or clearly approving that exact generation).
  Picking a style, answering a question or saying "that's the logical next step" is NOT approval.
- **Before every generation, show:** the exact prompt, which images go in as references (and why), the exact
  price from a free `--dry-run`, and what could go wrong. Then wait.
- **Taste decisions belong to the user.** Style, mood, character design, format: ask, or show frames from their own
  references side by side (free). Do not pick a look yourself and spend credits to find out.
- **When unsure what they mean, ask instead of assuming.** Guessing burns their credits and upsets them.
- **Test cheap before expensive:** one 15-credit still (style frame) before a 470-credit video.
- **Be honest in reviews:** check results frame by frame at full resolution, list what works and what is off.
- **Get edits right in one go.** Before showing any edit, apply every rule in Section 11 and run its
  self-review checklist yourself (frames every 0.5s + loudness per section). Fix what it finds first.
- Original characters only. No real people's faces without consent, no existing copyrighted characters.
- **Ask often whether to save things to this skill.** When the user seems to like something (a look, a layout,
  a prompt, a habit), ask if it should go in the skill. Only add or push it to GitHub when they say yes.

## 2. Taste: what this user likes and dislikes
- LIKES: **hand-drawn illustration** look (their "dog vs ghost" reference): loose visible pencil and ink lines with
  hatching left in, watercolor/gouache washes, rough paper texture, film grain, warm amber lamp light against cold
  deep-blue shadows, imperfect and hand-made. Also high-end anime *film* look (painted textured backgrounds, soft
  volumetric light, emotional acting).
- LIKES for manga: modern shonen ink style (their reference page): crisp confident tapered lines, big solid blacks,
  high contrast, fine controlled hatching, intense detailed eyes, bold slanted panel borders.
- DISLIKES: clean, flat, vector-like "generic AI anime"; soft grey pencil manga; cozy-cute when it should be intense.
- Reacts badly to: me making style choices on my own, and repeated redos.

## 3. DomoAI CLI (no MCP needed)
- Install: `npm i -g @domoai/cli` (v0.3.0+). Always run with `NODE_USE_ENV_PROXY=1 NODE_NO_WARNINGS=1`.
- Sign in: `domoai login --start` (show the user the URL + code), then `domoai login --finish --wait 600`
  in the background. Max 5 signed-in devices per account.
- `domoai balance`, `domoai models --capability reference_to_video` (full limits), `domoai status --post-id <id>`.
- Create = `--dry-run` (free, gives `price` + `plan_digest`) then the same command with
  `--confirm --plan-digest <digest>`. Local files go in with repeated `--image-urls <path>`.
- Status: poll `data.outcome` (`succeeded` / `failed`); `data.status` reads `COMPLETION` when done.
  Images take ~1 min, a 15s video a few minutes. Download `data.generated_assets[0].url` with curl.
- Prices seen (2026-12, Pro plan, exact from dry runs):
  - GPT Image 2.6 Sunburst (22008): 2K = 15, 4K = 25 (with up to 3 reference images). Nano Banana 3 (22009): 2K = 7, 4K = 16.
  - Seedance 2.5 (23002) Omni Reference: 10s 720p = 315, 15s 720p = 470, 30s 720p = 935, 15s 1080p = 1155.
    Sound on/off costs the same. Seedance 2.5 Flash (23005): 10s 720p = 205, 15s = 310.
  - Seedance 2.5 takes 4-30s in one generation, up to 30 reference images, prompts up to 15,000 chars.

## 4. Analysing reference videos (free)
- Frame sheet: `ffmpeg -vf "fps=N/duration,scale=180:-1,tile=8x4"`; cuts: `select='gt(scene,0.3)',showinfo`.
- Transcribe with faster-whisper; decode audio to 16 kHz wav with ffmpeg and pass the array via soundfile
  (the bundled `av` breaks on file paths). Most viral animation refs are music-only.
- Always look at a few full-resolution frames before judging style.
- AI tell for "real" people in videos: garbled lettering on posters/signs in the background.

## 5. Pipeline that worked
1. **Story** in 9 beats that read with no text. Give every twist a *visual link* (e.g. the wolf shadow is
   attached to the puppy's paws; the lamp, puppy and wall in one shot). End with a callback image.
2. **Manga page (optional, for manga-to-anime splits):** ONE 4K portrait image = 3 strips x 3 slanted panels =
   9 panels for 25 credits. Cut strips with code by finding the dark gutter rows (row mean < 40).
   - Style reference image with: "Image 1 is a STYLE reference only ... copy nothing else from image 1".
   - Ask for "clean AND detailed". "Fewer lines, no texture" alone overcorrects into a flat webcomic.
   - To fix rendering without changing composition: **edit**, giving the current page as image 1
     ("keep every panel's composition exactly") and the style ref as image 2 ("re-ink in this style").
3. **Character sheets:** one per character, colour, plain mid-grey background, front/side/back full body +
   3 expression heads. Crop design refs from the manga panels. Sheets are only for design consistency.
4. **Style frame (key step):** one fully lit 2K landscape still of the key moment in the target look, using a frame
   from the user's reference video as STYLE-only ref plus the sheets for design. Seedance copies the *look* of its
   reference images: flat sheets in means flat video out. The style frame is the main video reference.
5. **Video:** Seedance 2.5, 720p, landscape (placed letterboxed in a vertical frame, like the refs).
   Prompt = look paragraph + character locks + timed shots + sound. See `references/prompts.md`.
6. **Edit:** letterbox into 720x1280, hook first, then the story.
   - **Safe zones (Instagram Reels + YouTube Shorts), at 720x1280:** keep the header below y = 167 (top app UI)
     and the main action out of the very bottom (caption, username, title). Do NOT shrink the video to fit strict
     zones: the user found that "overkill". Keep the video FULL WIDTH.
   - Layout after that feedback (v4 of The Night Light): header (logos) 90px tall at y=140, clip 720x405 at y=280,
     manga strip cropped to 720x360 (about 2:1, shorter than the raw 1.73:1 strip) at y=701, leaving a 16px black
     gap under the clip (the user wanted a gap; v5 was "almost perfect" before it). Crop strips centred,
     but shift the crop window when heads or key shapes sit near an edge.
   - Branding the user gave: their "DomoAI / SEEDANCE 2.5" logo image + "+" + the Claude logo with the word
     "Claude" typed after it.

## 6. Video prompt lessons
- Too many shots in 15s rushes the key moment (the wolf got ~0.5s). Give the money shot 3-4 seconds; 5-6 shots max for 15s.
- "Eye snaps open" style micro-actions get skipped; make the action bigger or give it its own shot.
- Hand-drawn texture softens in motion into a smoother painted look; expect it.
- The model may swap effects (asked for black smoke, got golden sparkles). Say what you do NOT want if it matters.
- Small details from the style frame carry over (the smiley face on the lamp); the user liked keeping it.

## 7. Hooks and formats
- First 1-2 seconds must not be calm. Best free fix: flash-forward cold open (the scariest frame, ~1.5s, with a
  sound hit), then cut back to the calm start. Alternatives: open on the character's most striking close-up, or the
  manga-to-anime split screen.
- A climbing view counter on the reference clip (100K -> 2.4M, lands orange) can help hook retention; see
  Section 11.
- Viral formats from the user's refs: manga strip under the anime clip (strip changes every ~4-5s);
  process-vs-result split screens (Blender blockout vs AI result); reaction hook + tutorial ("Day 8 of becoming an
  AI animator", the user's SPECIAL reference: reaction face with the clip over his phone, then a white
  motion-graphics tutorial, then "Comment MANGA" CTA). Comment-for-DM CTAs work for this user.

## 8. Realistic AI people (lessons from the user's realism reference, 2026-12)
Prompt structure that makes Seedance footage read as real (from a viral creator's on-screen prompt):
1. **Reference map:** give every image a job. Start frame = person, framing, room. Identity refs say
   "identity only: ignore the sunglasses / shirt". Separate refs for props and wardrobe, each "ignore everything else".
2. **Shot setup:** one continuous shot, no cuts. Say what the camera is (phone selfie, phone on tripod) and fake its
   flaws: handheld micro-shake from breathing (or faint tripod vibration), autofocus that breathes or hunts once,
   auto-exposure nudges. "No stabilizer, no cinematic moves."
3. **Beats with exact seconds** (0.0-1.5s, 1.5-3.5s...), each ending "flows into the next" so nothing resets.
   Map every key word or moment to one micro-gesture (brow lift, chin dip, small head shake). Give the eye-line
   (on the lens, drifts, natural blinks).
4. **Ambient life:** breeze in hair, background movement, room sounds.
5. **Realism lines:** visible pores, faint stubble, shine only where light hits, no beauty filter, no plastic or
   over-symmetrical AI face, "everything slightly imperfect and spontaneous, nothing choreographed-looking; real
   weight, real timing". Phone-mic audio.
6. **Negatives:** no cuts, no slow motion, no gimbal, no morphing face or hands, no text or logos.
What makes a reaction look AI (the user's first attempt): one big expression held for seconds, reacting to
nothing visible, a frozen body (no breathing or fidgeting), an instant perfectly symmetric smile, waxy skin,
even beauty-style lighting.
**Lighting lesson:** Seedance keeps the start image's lighting even when the prompt asks to relight; it barely
changed. Fix the light in the still first (an edit, ~15 credits), not in the video prompt. A local ffmpeg grade
(side gradient multiply at ~35%, warm tint, vignette, less sharpening, grain) helps a little but cannot change
light direction. In the still, ask for light that clearly comes from lamps visible in the room, one side in shadow.
**Seedance may speak** even when told "no speech": it said "Wait... what?" and "How?". Transcribe and check.

## 9. The reusable reaction hook (the user's character)
- Purpose: one reaction clip reused at the start of every tutorial reel, with each reel's result clip pasted over
  the middle, like the SPECIAL reference. The phone screen never has to look real: the overlay covers it.
- Character: young man, curly black hair, thin metal glasses, black knit sweater. Room: retro tech room (shelves of
  old camcorders, film cameras, reels, VHS), pink-red neon film-camera icon, warm desk lamp. Tripod camera.
- Layout: face in the top part, hands holding the phone sideways at the bottom. At 720x1280 the result clip goes
  720x405 at y=690; the hands show below it.
- Reaction arc (10s, varied so it fits any clip): calm and focused, lean-in "wait, what?", impact moment, slow
  uneven smile with a small head shake, a second bigger reaction, then he looks up into the lens with a "how?" face.
- The user cut a squeezed-eyes grimace at 4.79-5.21s ("very very... gotta cut that off"): avoid big winces/grimaces.
  They judged the result usable after a light grade.
- Cost: start frame 15 (GPT Image 2.6, 2K portrait) + video 315 (Seedance 2.5, 10s, 720p portrait).
- Prompts: `references/prompts.md` ("Reaction hook").

## 11. Tutorial reels in the SPECIAL format (first one: "how to make animations like this", 2026-12-19)
Built as code (HTML/CSS/JS rendered frame by frame), not in an editor. Template: `templates/tutorial-reel/`
(the final approved cut, v18: v15 + the hook view counter). It took 14 versions; every rule below is a fix the user asked for. Apply all of them in
the FIRST cut, then run the self-review checklist at the end before showing anything.

### Structure (final, approved)
1. Hook, about 7s: the reaction clip (Section 9) with the viral clip over the middle. Start the reaction just
   before his first line ("Wait... what?"), not on the calm opening (9.6s was cut to 7.3s).
2. White tutorial layout from the first voiceover word: result card + story prompt card typing, then
   "You need three things", step 1 (style frame), step 2 (character sheets), step 3 (the tool, recorded),
   "Hit generate", the result, "Comment KEYWORD" with the comment box and 3 thumbnails.

### Look
- Copied from the SPECIAL reference ("keep the colours, logo and formatting very similar"): white background,
  faint 54px grid, orange #F07A2B, peach #FDDCC6 keyword boxes with orange bars, ink #151515. Orange-bordered
  cards with a corner square and pill tags, step tabs, a design-app cursor with an orange name tag **"Domo"**.
- Header: @domo.tutorials left, small dark DomoAI logo centre (about 40px tall,
  `assets/domoai-logo-dark-header.png`; the user said "smaller" at 60px), "AI animation" right.
- **No logo in the hook** ("avoid using the domoai logo in intro"). No "Day N" line. No captions (the user adds
  them). Credit the viral creator in the post caption, not on screen; keep their watermark.

### Hook title
- NOT plain text slapped in a corner ("make it look creative not something just slapped randomly"), and NOT a big
  stacked title either ("the intro is too much").
- Approved: handwritten "how to / do this" in Permanent Marker (76px, white, soft shadow, rotated -8deg), on the
  right beside his face, with a hand-drawn arrow curving down into the clip. It writes on line by line
  (0.1-0.8s), then the arrow draws (0.8-1.2s). In `index.html` it is `#htNote` + `#htArrow`.

### Hook retention: the view counter (v18, approved)
- A view counter on the viral clip can lift hook retention: an eye icon + number + "views" in a dark glass pill
  (rgba(10,10,10,.62), thin white border) pinned to the **top-left corner of the reference clip, inside it**
  (the user moved it there from above the clip). Anton 58px number, Poppins 30px "views", 42px eye icon.
- It climbs 100K -> 2.4M from 0.35s to about 4.5s on a log scale with ease-in-out (slow start, fast middle),
  shown as "432K", "1.1M"... At the top the number turns orange #F07A2B and bumps once (+16% over 0.45s),
  timed just before his big reaction. Keep it clear of the creator's watermark. `#vc` in the template.
- Use a believable number for the clip (here 2.4M); never claim a real view count you have not checked.

### Fixing retention: be creative, don't chop (learned the hard way)
- When insights show viewers leaving early, add things that make people stay (counter, on-screen promise,
  a visual change every 1.5-3s) instead of cutting the hook or splicing the voiceover. A re-cut that started
  the voiceover in the hook, swapped the clip and cut lines was called "a buggy mess" and reverted.
- The viral example must play at least 5-6s. Keep the approved voiceover and pacing unless the user asks.
- Check every new cut at 3-8 frames per second, not 1: blank flashes between sections and white flash frames
  only showed up there.

### Script and voiceover
- Only say what the tool really does. The user cut "It turns it into timed shots, camera moves and sounds"
  because it was not verified. Ask before keeping any claim you cannot check.
- Say where to go first: "First, open domoai dot app, then head to Inko A.I. Agent". Spell it like that for
  ElevenLabs. InkoAI Agent lives inside DomoAI: domoai.app -> InkoAI Agent -> Skills -> "Anime Video" -> add the
  style frame and character sheets -> describe the story -> send.
- Words and pictures must match: "three images" = exactly 3 image cards (1 style frame + 2 sheets);
  "one style frame / one still" = one style frame card (plus a close-up crop of it), not several screenshots.
- Pace: do not rush the UI. Where the screen changes (a click, a page load, a menu), add a pause in the voiceover
  (0.6-0.8s) so the click lands before the next words. After the payoff line ("here you go") add about 1s so
  the result plays before the CTA. Pauses are free: insert silence at a gap found with silencedetect.

### Screen recording
- Never show the reference images inside the recording: paint them out (ffmpeg drawbox) and pop them in as
  separate big cards (about 300x169 each, labelled "YOUR 3 IMAGES"), then fly them into the upload box.
- Crop so the URL bar is visible (it was cut off at first). Crop out any sidebar with an account name or credits
  (recordings can come from two accounts).
- **Zoom and highlight every step the voice names** ("when it says domoai dot app zoom towards the url bar and
  highlight the link, when im clicking inko highlight it, etc"): URL bar, InkoAI Agent card, Skills button,
  Anime Video row, Anime Video chip, send button. Orange 5px rounded box with a glow, a small pulse, coordinates
  in recording-frame pixels, zoom by scaling the image from a corner origin so no edge shows.
- Line highlights up with the real frames: find the click/submit frame by frame difference, not by guessing.
  The highlight ends when the UI changes.
- Use the tool's real button for "Hit generate" (the send button in the recording), not a made-up Generate card.
- No glitch frames: hold the last good frame before the UI clears (the empty grey box after send looked broken).

### Instagram / Shorts safe zones (missed until v15)
- At 1080x1920 keep everything that matters out of: the top bar (y < 220), the caption + username area
  (y > 1500), and the like/comment/share column on the right (x > 940 for y 1050-1500).
- Do it by scaling the whole tutorial layout into the safe area, not by cramming: one wrapper
  (`#safe`, `transform: translate(97px,215px) scale(0.82)`) holds header, cards, checklist, CTA and cursor.
  The grid background stays full-bleed. The user called a too-small, boxed-in layout "overkill": keep it wide.
- The hook too: the viral clip over the reaction must end above y 1500 (960x539 at x 60, y 960).
- Check it: draw the three zones as red boxes over frames from every section before rendering.

### Fill the frame, no dead beats
- The bottom half must never sit empty. During the recording, show a step checklist card under it
  (Go to domoai.app / Open InkoAI Agent / Pick the Anime Video skill / Add your 3 images / Describe your story /
  Hit generate): the current step peach, done steps ticked, each switching on its spoken word.
- Pop each step's card on its first word ("One,", "Two,"), not a second later.
- Cursor never wanders. It parks still in a corner and moves only to do something (click a tab, drag the
  images, click send). A 9s slow drift across the screen was called out.

### Audio
- Hook and voiceover section at the same loudness (within about 1 dB; measure each part with ebur128).
  The user did NOT want his reaction voice raised over the viral audio.
- Music: not ambient/calm ("will make someone sleepy"), not musical with chords or melody ("too musical"),
  not a four-on-the-floor club beat ("sounds wrong"). Approved: a simple light pop drum beat, 122 BPM, kick +
  clap + soft shaker, no notes (`templates/tutorial-reel/beat.py`). Volume 0.1 before the final loudnorm, ducked
  under the voice with sidechaincompress (threshold 0.02, ratio 5, attack 15, release 280). When unsure,
  send 2-3 short beat samples under the voiceover and let the user pick.
- Soft clicks at cursor clicks; the result's own audio at about 0.22; final loudnorm I=-14.

### Workflow that saved time
- Show 2-3 options as stills before any full render (title designs, logo size). Re-render only the part that
  changed (`START=27 END=41 node render.js video part.mp4`, then splice by frame number), and remux audio-only
  changes without re-rendering video.
- Changing the voiceover: record only the new sentence, splice at silences, then remap time in `timeline.js`
  (`V(t)` old voiceover time -> global time, `W` adds the pauses). Everything keyed to word times moves by itself;
  re-check highlights and anything squeezed by a cut.

### Reskinning an approved tutorial for a new video (football / Ronaldo swap, 2026-12-21)
The user asked for "a similar tutorial now for this football thing, no need to recreate voiceover" and chose to keep
the old voiceover lines, the same InkoAI steps, and to "add the assets using your ui thing". Done in one pass, no
credits, about 30 minutes of work plus a 9-minute render:
- Copy the template folder; symlink the unchanged recording frames (react, c1_home_to_agent, c1b_skill, c3p, c4p).
  Keep the voiceover, `timeline.js` word times, cursor, highlights and checklist exactly as they are.
- Swap only the media. The hook (`vhook`) and the "going viral" card (`vcont`, continuing where the hook ends) keep
  the ORIGINAL viral video ("in the intro we will keep the one with messi"); our version first appears on "you can
  make one", so the swap shows itself. Start the hook clip 2.3s before its strongest moment (here the goal) and on a
  clean shot: a 0.15s tail of the previous shot read as a blurry flash on the first frame. Then the result clip (`nl`), the style frame + close-up crop, the two sheet cards, the 3 upload
  thumbnails, the CTA thumbnails, the story text and the callout words (keep them true to the new style frame).
- "Three images" must still be 3 cards: with one character, use the turnaround sheet + a face-angles sheet built
  from its head crops (no new generation).
- The recording shows the OLD story typed in the prompt box. Cover it with a box in the prompt box's colour
  (#1f1f1f, inside its edges, not over the border) in a `#recOv` layer that copies the recording's zoom transform,
  and type the new story there in step with the original: measure bright text pixels per frame in that region and
  map them to characters (the old story's first line was typed, the rest pasted at frame 166).
- Rebuild the audio mix from the same stems with the new clips, matching each clip's loudness to the one it replaces
  (measure with ebur128), then check hook vs voiceover within about 1 dB.
- Tell the user before posting: if the tutorial shows a different route from the one really used (here InkoAI
  with 3 images vs Seedance 2.6 with a video reference), the DM prompts must be the real method; credit the
  original creator in the caption.

### Self-review before showing the user (the user asked "analyze what feels wrong" - do this first)
Make a sheet of one frame every 0.5s and measure loudness per section, then check:
- any frame where the bottom half is empty, or a beat with nothing new on screen for over 1s
- any said number or claim that does not match what is shown
- any rushed UI step (words arrive before the click lands), and whether the payoff gets at least ~1.5s alone
- every named UI element zoomed + highlighted at the right frame; no grey/blank/glitch frames
- cursor idle drift; text overlapping faces, cards or the header
- hook vs voiceover loudness; music present, simple, ducked, not too loud
- logo only in the header, small; nothing on screen the user said to avoid
- nothing important inside the Instagram/Shorts red zones (top bar, caption area, right-side buttons)

### Build notes
- Pre-extract every clip as JPG frames at 30fps; each frame sets `img.src` and waits for `img.decode()`.
  Render with Playwright from Node (`require('playwright')`), pipe JPEG screenshots into ffmpeg (crf 17).
  About 9 minutes for 48s on the cloud box.
- Fonts from jsdelivr @fontsource: Plus Jakarta Sans 800/700, Poppins 500/600, Permanent Marker (hook), Anton.
- Voiceover: transcribe with faster-whisper (word timestamps) and drive every beat from word times.
- libx264 needs even sizes (720x404, not 720x405). scipy may need `pip install scipy` for beat.py.

## 10. Assets in this skill
- `assets/domoai-seedance-logo.png`: the user's "DomoAI / SEEDANCE 2.5" logo (transparent PNG).
- `assets/claude-logo.png`: the Claude logo the user gave (transparent PNG, 94px, use small).
- `assets/header-domoai-claude.png`: the ready-made header (DomoAI logo + "+" + Claude logo + "Claude"),
  720 wide; crop to its bounding box and scale to 90px tall for the split layout.
- `assets/domoai-logo-dark-header.png`: DomoAI robot + "DomoAI" with dark lettering, for white backgrounds.
- `templates/tutorial-reel/`: the approved v14 code. `index.html` (layout), `timeline.js` (all timing, keyed to
  voiceover word times), `render.js` (stills, full video, or a START/END part), `beat.py` (the approved simple
  drum beat). Clip frames and assets are not included; rebuild them per reel.
