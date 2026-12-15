---
name: "animated-story-shorts"
description: "Make short hand-drawn-style animated story Reels (and manga-to-anime split screens) with DomoAI: analyse reference videos, write the story, build manga pages, character sheets and style frames, write the Seedance video prompt, and plan the hook. Use when the user wants an AI-animated story short, a manga page, character sheets, or to analyse viral animation references. Always get the user's explicit 'generate' before spending credits."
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

