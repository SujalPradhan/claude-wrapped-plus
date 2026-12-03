---
name: claude-wrapped-plus
description: Use when someone asks for "Claude Wrapped Plus", a presentation-ready Claude Wrapped, or a Wrapped to show a team or clients. Builds a 16:9 desktop story of their local Claude Code history with year-long project eras, rhythm heatmaps, model mix by month, a Claude personality, a Claude Soulmate match, team blend codes, client-safe mode, and share cards sized for Instagram, LinkedIn and X. Nothing is uploaded.
argument-hint: [--year 2026] [--name Alex] [--chat <claude.ai export zip>]
---

# Claude Wrapped Plus

A presentation version of claude-wrapped. Same local scan, plus a full-year view built from `~/.claude/history.jsonl`, so projects older than the 30-day transcript window still count.

## Run it

1. Check Node 18 or newer: `node --version`.
2. Build:

   ```bash
   node "<this skill folder>/scripts/wrapped.mjs" --name <first name> [--chat "<export path>"]
   ```

   It writes `~/claude-wrapped/claude-wrapped-plus-<year>.html` and `.json` and opens the page. `--out <dir>` and `--no-open` work as in the original.
3. If you edit `assets/template.src.html`, rebuild the template first: `node scripts/build-template.mjs`.

## Presenting

- Arrow keys or click to move, P pauses, M mutes, S toggles client-safe mode.
- `?safe=1` starts in client-safe mode: project names become Project A, B, C and the first prompt is hidden. The raw data embedded in the HTML file still has real names, so share the screen or a share card, not the file.
- `?mute=1` starts muted. `?slide=<id>` jumps to a slide. `?static=1` turns off animation for screenshots.

## Honesty rules the page follows

- Hours, models, tokens, value, crew and shipped stats come only from days with full session logs. Those slides say how many days that is.
- On days where only message counts survive, daily prompts are estimated at 4 messages per prompt, and the rhythm slide says so.
- The soulmate fit score is a fixed formula shown on the slide. Team blend codes carry 11 habit scores and 6 totals, never prompts or project names. Sample teammates are labelled SAMPLE.

## Credits

Based on claude-wrapped by nateherkai (MIT). Unofficial, not affiliated with Anthropic, Spotify or YouTube. The AIS logo is not used here.
