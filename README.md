# Khang Tran · portfolio

Bilingual (EN/VI) portfolio built as a **live surface**: the page is Khang's
workspace, not a brochure about it. Pick a sample brief in the inbox, scroll,
and the agent team runs it through seven delivery phases with a human sign-off
at each gate. The picked brief then opens the matching case study and is quoted
in the message draft.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
npm run lint
```

## Where things live

| Path | What |
|---|---|
| `lib/content.ts` | CV facts, EN and VI (profile, case studies, workflow phases, career, skills) |
| `lib/surface.ts` | Interface copy and the three sample briefs |
| `lib/run.ts` | Maps scroll progress to a run frame (pure function) |
| `components/surface/` | Sidebar, top bar, status bar and each section |
| `app/scrollcraft.css`, `public/scrollcraft/scrollcraft.js` | scroll-craft engine, copied verbatim. Do not edit |
| `app/globals.css` | Brand tokens and page styles |

## scroll-craft

The design follows the [scroll-craft](https://github.com/nateherkai/scroll-craft)
skill (MIT), installed as a project skill in `.claude/skills/scroll-craft/`, so
Claude Code picks it up automatically in this repo.

- Brief, feeling curve, peak and score: `scrollcraft/builds/khang-portfolio/BRIEF.md`
- Fingerprint registry for future builds: `scrollcraft/FINGERPRINTS.md`
- Workspace config: `.scrollcraft.json`

Verify after changes (screenshots go to `scrollcraft/lab/`, which is ignored):

```bash
npm run build && npm run start &
S=.claude/skills/scroll-craft/scripts
node $S/doctor.mjs
node $S/shoot.mjs --url http://localhost:3000 --out scrollcraft/lab/desktop
node $S/shoot.mjs --url http://localhost:3000 --out scrollcraft/lab/mobile --width 390 --height 844
node $S/shoot.mjs --url http://localhost:3000 --out scrollcraft/lab/reduced --reduced-motion
```

Then open each `sheet.png`. Set `SCROLLCRAFT_CHROME` if Chrome is not found.
