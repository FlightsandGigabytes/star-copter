# Trail Blazed Landing Page — Project Brief (CLAUDE.md)

This file is the standing context for every Claude Code session in this repo. Read it
first, every time. The three subagents in `.claude/agents/` inherit this brief.

## Mission

Ship the Vercel deployment assignment, Stages 1 through 4, in a clean, repeatable flow.
The entire app is ONE email-capture landing page, nothing more: a visitor enters their
email, we accept them as an early signup, write the address to a Neon Postgres database,
and a live counter on the page ticks up to reflect the number of signups. That is the
whole product.

"Trail Blazed, a pixel-art Oregon Trail platformer coming soon" is only the marketing
pretext on the page explaining what people are signing up for. NO game, gameplay, canvas,
sprites, or game logic is built in this repo. The actual Trail Blazed game is a separate
project (`FlightsandGigabytes/trail-blazed`) and is read-only reference here — we match its
look, we never modify it.

## Lead and crew

A senior developer (the human, Nando) leads. Three subagents do the work:

- **frontend-design** — Next.js UI, theme, landing page, email form, live counter UI.
- **backend-database** — Neon Postgres schema, API routes, env wiring, data integrity.
- **devops-deploy** — git, GitHub, Vercel, branches, previews, production promotion.

Delegate by naming the subagent in the prompt ("Use the devops-deploy subagent to ...").
When a task spans two agents (build then ship), invoke them in sequence in one prompt.

## Tech stack (locked)

- Next.js (App Router) + TypeScript + Tailwind CSS, scaffolded with `create-next-app`.
- `src/` directory, import alias `@/*`, ESLint on, npm as the package manager.
- Database: Neon Serverless Postgres (free tier), accessed via `@neondatabase/serverless`.
- Host: Vercel (free tier), connected to a GitHub repo named `trail-blazed-landing-page`.
- Local repo path: `/Users/nandodesktop/Desktop/Cowork_Sandbox/AI_Masters_Projects/Trail-Blazed-Landing-Page`.

## Design system — Sunset Prairie (Trail Blazed)

Re-skinned to match the real Trail Blazed game (HTML5 Canvas, SNES-style Oregon Trail
platformer). Dusk-over-the-prairie feel: a deep night-blue sky warming toward a gold sun
and a peach/sand horizon, gold as the primary accent, the signup card framed exactly like
the game canvas (gold border + gold/ember glow), everything set in Courier New — the game's
only typeface. Tokens below were pulled straight from the game source and live in
`src/app/globals.css` as the single source of truth.

```
/* night sky / chrome */
--night-950: #0a0510   /* game body bg — deepest base */
--sky-900:   #0d1f5c   /* deep night sky */
--sky-800:   #152a70   /* sky gradient top */
--sky-600:   #2a5aa0   /* mid sky blue */
--ui-dark:   #0a0a18   /* game UI panels */
/* sunset horizon (drawSky gradient) */
--horizon-peach: #e8a06a
--horizon-sand:  #f0c080
/* gold — sun / frame / numerals / title */
--gold-500: #ffd700    /* primary accent */
--gold-600: #e8a800    /* hover */
--gold-700: #b87800    /* active */
--gold-shadow: #8b4a00 /* title drop shadow */
/* prairie */
--grass-500: #4a8c3f
--grass-700: #2d5a28
--dirt-500:  #7a4f2a
/* parchment text */
--text-cream:     #e8d090  /* headings / bright body */
--text-parchment: #c8c8a0  /* secondary */
--text-muted:     #7a6a40  /* captions */
/* embers — warm error state */
--ember-500: #e84242
--ember-600: #c83232
```

- Typeface: Courier New monospace throughout (the game's font) — typewriter / trail-journal feel.
- Title "TRAIL BLAZED": gold with a `--gold-shadow` drop shadow + gold glow, like the title screen.
- Counter numerals: gold monospace readout with a soft gold glow, like the game's UI numbers.
- Feedback states use gold (success) and ember red (error); never blue. Keep contrast AA on the dark sky.
- Tasteful only. Sun-glow, horizon, and prairie-ground motifs are welcome; no clip-art.

## Stage plan (1–4)

1. Scaffold blank Next.js app, prove it builds, git init, push to a new private GitHub repo.
2. Connect Vercel to the repo and deploy to Production.
3. Create a feature branch, make one visible theme tweak, push, confirm a Vercel preview deploy.
4. Build the email-capture landing page (this is the whole app, a signup page and nothing
   more): Neon DB, `POST /api/subscribe`, `GET /api/count`, and a live counter that
   reflects signups. Ship via preview, then promote to Production.

Counter default: counts UNIQUE subscribers (one row per email). A repeat email is accepted
gracefully but does not double-count. See backend-database for the dedupe rule.

## Conventions

- Branch names: `feat/<slug>` (e.g., `feat/email-capture`). `main` is production.
- Commits: detailed, imperative subject + short body explaining the why. No secrets, ever.
- Run `npm run build` locally before any commit that touches code. Green build or no commit.
- Prefer terminal for git (commit/merge) and the `vercel` CLI for env pulls and deploy checks.
- Use the GitHub and Vercel MCP servers where available; fall back to `gh` / `vercel` CLI.

## Secrets policy (non-negotiable)

The Neon connection string is the crown jewel. It is NEVER committed, NEVER pasted into
chat, NEVER placed in a URL or query string.

- Local: lives only in `.env.local` (which `.gitignore` must cover via `.env*`).
- Production/Preview: lives only as a Vercel environment variable (`DATABASE_URL`).
- Pull it locally with `vercel env pull .env.local` after `vercel link`. Do not type it by hand.
- Before any commit, the devops-deploy agent greps the staged diff for connection-string
  patterns (`postgres://`, `postgresql://`, `neon.tech`, `sslmode=`) and blocks the commit
  if any appear outside `.env*`.

## Risk register (crew assessment)

| Risk | Raw level | Mitigation | Residual |
|------|-----------|------------|----------|
| Secret leaked into a public/private repo | HIGH | env vars only, `.env*` gitignored, pre-commit secret grep, `vercel env pull` instead of hand-typing | LOW |
| Account creation / credential entry by an agent | HIGH | Agents never do this. Human performs all sign-up, OAuth, and authorize clicks. MCP is already authed. | LOW |
| One shared Production DB (no separate preview DB) | MEDIUM | Accepted for Stages 1–4 per assignment; flagged to add a preview DB before real use. | MEDIUM (accepted) |
| Private repo hides work from graders | MEDIUM | Grading is off the Vercel deployment screenshot, not the repo. Flip to public on request. | LOW |
| `create-next-app` refuses a non-empty dir | LOW | Scaffold into a temp subfolder and move files up, preserving CLAUDE.md and `.claude/`. | LOW |

## Hard stops (escalate to the human, do not improvise)

Stop and ask before: creating any account, entering any password/credential, granting
OAuth/SSO, accepting terms, deleting data, changing access/sharing, or clicking any
irreversible "submit/authorize/confirm" in a third-party UI. These are the human's job.
