# Claude video editing and prompting skill

Claude Code skills I use to make short-form AI videos.

## Skills

### `animated-story-shorts`

Make short, hand-drawn-style animated story Reels and manga-to-anime split screens with [DomoAI](https://www.domoai.app) and Claude.

It covers the whole process:

1. **Analyse reference videos** for free: frame sheets, cut detection, transcription, style notes.
2. **Write the story** as 9 beats that read with no text, with a clear visual link for every twist.
3. **Draw a manga page**: one 4K image with 3 strips of 3 slanted panels, cut into strips with code.
4. **Make character sheets** and a **style frame** that locks the final look.
5. **Write the video prompt** for Seedance 2.5: look, character locks, timed shots, sound.
6. **Edit** the vertical video: hook first, the clip on top, the matching manga strip below, logos in the header.

It also keeps the rules that save credits: check the exact price with a free dry run, test with a cheap still
before an expensive video, and never generate without an explicit "generate".

```
animated-story-shorts/
├── SKILL.md              # the workflow, rules, prices and lessons
├── references/
│   └── prompts.md        # the exact prompts that worked, with notes on each result
├── assets/               # header logos for the edit
└── templates/
    └── tutorial-reel/    # code for white-grid tutorial reels (HTML + JS, rendered with Playwright)
```

First project made with it: **The Night Light**, a puppy whose shadow becomes a giant wolf to protect a sleeping boy.
It also covers realistic AI people: a reusable reaction hook for tutorial reels and the prompt structure that makes AI footage look real.
And tutorial reels: a white-grid motion-graphics layout built as code and cut to the voiceover word by word.

## Install

Copy a skill's folder into your Claude Code skills folder:

```bash
git clone https://github.com/rootluca/claude-video-editting-and-prompting-skill.git
```

```bash
cp -r claude-video-editting-and-prompting-skill/animated-story-shorts ~/.claude/skills/
```

Claude Code picks it up in the next session. Ask for an animated story short, a manga page or character sheets,
or ask it to analyse a reference video.

## Requirements

- [Claude Code](https://claude.com/claude-code)
- A DomoAI account and the DomoAI CLI: `npm i -g @domoai/cli`
- `ffmpeg` and Python 3 with `opencv-python-headless`, `pillow` and `faster-whisper` for analysis and editing

## Notes

Logos in `assets/` belong to their owners (DomoAI, Anthropic) and are included only for the video header.
Prices in `SKILL.md` were checked in December 2026 and may change.
