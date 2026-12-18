---
name: "animated-story-shorts"
description: "Make short hand-drawn-style animated story Reels (and manga-to-anime split screens) with DomoAI: analyse reference videos, write the story, build manga pages, character sheets and style frames, write the Seedance video prompt, and plan the hook. Use when the user wants an AI-animated story short, a manga page, character sheets, or to analyse viral animation references. Also covers realistic AI people (reaction hooks, phone-footage realism). Always get the user's explicit 'generate' before spending credits."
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

## 10. Assets in this skill
- `assets/domoai-seedance-logo.png`: the user's "DomoAI / SEEDANCE 2.5" logo (transparent PNG).
- `assets/claude-logo.png`: the Claude logo the user gave (transparent PNG, 94px, use small).
- `assets/header-domoai-claude.png`: the ready-made header (DomoAI logo + "+" + Claude logo + "Claude"),
  720 wide; crop to its bounding box and scale to 90px tall for the split layout.
