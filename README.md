# Claude Wrapped Plus

Your year with Claude Code as a 16:9 story you can present on a big screen: project eras, a rhythm heatmap, the race between your projects, a Claude personality, a Claude Soulmate, team blend codes and share cards for Instagram, LinkedIn and X.

Built on top of [claude-wrapped](https://github.com/nateherkai/claude-wrapped) by nateherkai. Unofficial, not affiliated with Anthropic, Spotify or YouTube.

![Cover slide](docs/cover.jpg)

The screenshots below use made-up data for a sample user called Alex. Yours will show your own numbers.

| | |
|:---:|:---:|
| <img src="docs/evolution.jpg" width="420" alt="Your year in eras"> | <img src="docs/race.jpg" width="420" alt="Top projects month by month"> |
| Your year in eras | Top projects, month by month |
| <img src="docs/rhythm.jpg" width="420" alt="Every day of the year"> | <img src="docs/persona.jpg" width="420" alt="Claude personality"> |
| Rhythm | Personality |
| <img src="docs/soulmate.jpg" width="420" alt="Claude soulmate"> | <img src="docs/share.jpg" width="420" alt="Share studio"> |
| Soulmate | Share studio |

## What's in it

- **A full year, not 30 days.** Reads `~/.claude/history.jsonl` too, so projects from before your session logs still count.
- **Eras and a project race.** Your year split into chapters by what you worked on most, and your top six projects month by month.
- **Rhythm.** Every day of the year as a heatmap, plus your hour-by-weekday clock.
- **Personality and Soulmate.** One of 12 Claude personalities, and the one that would balance you out, with the fit formula on the slide.
- **Team blend.** Each person gets a code. Paste teammates' codes to get match scores, duo names and team awards. Codes carry habit scores and totals only, never prompts or project names.
- **Share studio.** Cards at 1080x1920 (Story), 1080x1350 (feed), 1080x1080, 1200x627 (LinkedIn) and 1600x900 (X), in four colors, with a suggested caption.
- **Client-safe mode.** Press S to swap project names for Project A, B, C and hide your first prompt before you present.

## Install

You need [Claude Code](https://claude.com/claude-code) and Node 18 or newer.

Mac or Linux:

```bash
git clone https://github.com/SujalPradhan/claude-wrapped-plus ~/.claude/skills/claude-wrapped-plus
```

Windows (PowerShell):

```powershell
git clone https://github.com/SujalPradhan/claude-wrapped-plus "$env:USERPROFILE\.claude\skills\claude-wrapped-plus"
```

## Run

In a new Claude Code chat, type `/claude-wrapped-plus`, or ask for "my Claude Wrapped Plus".

Or run it yourself:

```bash
node ~/.claude/skills/claude-wrapped-plus/scripts/wrapped.mjs --name Alex
```

Options: `--year 2026`, `--name <first name>`, `--chat <claude.ai export zip>`, `--out <folder>`, `--no-open`.

The page is saved to `~/claude-wrapped/claude-wrapped-plus-<year>.html`.

## Presenting

- Arrow keys or click to move. P pauses, M mutes, S toggles client-safe mode.
- `?safe=1` opens in client-safe mode, `?mute=1` opens muted, `?slide=<id>` jumps to a slide.

## Privacy

Everything runs on your computer and nothing is uploaded. The page shows your project folder names and your first prompt. Client-safe mode hides them on screen, but the data inside the HTML file still has them, so share your screen or a share card, not the file itself. Share cards leave out prompts and project names.

## Honest numbers

Claude Code keeps full session logs for 30 days by default. Hours, models, tokens and cost come only from days with full logs, and those slides say how many days that is. For a whole year next time, add this to `~/.claude/settings.json`:

```json
{ "cleanupPeriodDays": 400 }
```

## Editing the template

Edit `assets/template.src.html`, then rebuild:

```bash
node scripts/build-template.mjs
```

## License

MIT. Original work copyright Nate Herk, additions copyright Sujal Raj Pradhan.
