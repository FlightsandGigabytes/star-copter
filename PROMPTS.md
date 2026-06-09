# Star Copter — Execution Playbook (PROMPTS.md)

> SCOPE: Stages 1–4 build ONE email-capture landing page (form + Neon DB + live signup
> counter). No game is built here. Stage 5 (a real game) is a separate session.

Copy-paste prompts for Claude Code, in order. Each names the subagent(s) to use. Steps
marked **[YOU]** are things only you can do (browser, credentials, authorize clicks); the
agents will never do these.

---

## Setup (one time, before any prompt)

**[YOU]** In a terminal:
```
mkdir -p /Users/nandodesktop/Desktop/Cowork_Sandbox/Star-Copter
```
Place `CLAUDE.md` at the repo root, and the three agent files in `.claude/agents/`.
Then open Claude Code in that folder.

---

## Prompt 0 — Brief check (no code)

```
Read CLAUDE.md and the three files in .claude/agents/. In one short paragraph, read back
the mission, the locked stack, the charcoal/gold no-blue theme, the secrets policy
(DATABASE_URL never committed or pasted), and the 4-stage plan. Do not write any code yet.
```

---

## Stage 1 — Scaffold + GitHub

### Prompt 1 (devops-deploy)
```
Use the devops-deploy subagent. We are in /Users/nandodesktop/Desktop/Cowork_Sandbox/Star-Copter,
which currently holds only CLAUDE.md and .claude/. Scaffold a Next.js app here with a
non-interactive create-next-app: App Router, TypeScript, Tailwind, ESLint, src/ dir, import
alias @/*, npm. If create-next-app refuses because the directory is not empty, scaffold into
a temp subfolder and move everything up, preserving CLAUDE.md and .claude/. Then confirm
.gitignore covers .env* and node_modules, run npm run build to prove it compiles, git init,
stage all, and make an initial detailed commit. Do NOT push yet. Report the commit hash and
the local dev URL.
```

### Prompt 2 (devops-deploy)
```
Use the devops-deploy subagent. Create a new PRIVATE GitHub repo named star-copter under my
account, add it as origin, and push main. Prefer the GitHub MCP; use gh CLI only if needed.
Run the pre-commit secret scan first. If any step needs my password or an authorize click,
stop and tell me exactly what to click. After pushing, give me the repo URL and confirm the
code is visible on GitHub.
```

---

## Stage 2 — Vercel deploy

**[YOU]** Go to vercel.com → Add New → Project → Import `star-copter`. Accept the detected
Next.js defaults. Click Deploy. When it is live, copy the production URL.

### Prompt 3 (devops-deploy)
```
Use the devops-deploy subagent to verify the Vercel production deployment for star-copter via
the Vercel MCP: confirm the latest build succeeded, the framework was detected as Next.js, and
the production URL returns 200. Report the production URL and build status.
```
Production URL: ______________________

---

## Stage 3 — Feature branch → preview

### Prompt 4 (frontend-design, then devops-deploy)
```
Use the frontend-design subagent to create branch feat/tactical-theme-tweak and make one small
but obviously visible change to the landing page consistent with the modern-tactical palette in
CLAUDE.md (for example deepen the charcoal base and add a thin gold top-border accent rule).
Then use the devops-deploy subagent to run the secret scan, commit with a detailed message, and
push the branch with -u. Do NOT merge to main. Tell me the branch name so I can watch the Vercel
preview deployment appear.
```

**[YOU]** In Vercel, watch the new **Preview** deployment for the branch appear and click into it.
**[YOU] DELIVERABLE:** screenshot the Vercel project showing **Production + Preview** deployments.

---

## Stage 4 — Email capture + Neon + counter

### Prompt 5 — provision the database
**[YOU]** In Vercel: Storage → Create Database → **Neon Serverless Postgres** → Free → link to
**Production**. Vercel will add the connection env var to the project for you.

```
Use the devops-deploy subagent. Run `vercel link` for this project, then
`vercel env pull .env.local` to bring the Neon connection into local dev as DATABASE_URL.
Do NOT print the connection string. Confirm .env.local exists, contains DATABASE_URL, is
covered by .gitignore, and is NOT tracked by git. Reply only with "env ready" plus the list of
env var NAMES (not values) you pulled.
```

> Note: do not paste the connection string into chat at any point. The `vercel env pull` flow
> moves it for you. If Vercel did not auto-add it, set it in the Vercel dashboard env settings
> (Production), then re-run the pull.

### Prompt 6 — build the feature (backend-database, then frontend-design)
```
Use the backend-database subagent to: create the subscribers table in Neon (id serial PK, email
text unique, created_at timestamptz default now()) idempotently; add POST /api/subscribe (validate
the email, insert with ON CONFLICT (email) DO NOTHING, return JSON { created, count } where created
is true only for a new row and count is the total unique subscribers) and GET /api/count (return the
total) using @neondatabase/serverless reading process.env.DATABASE_URL.
Then use the frontend-design subagent to build the Star Copter landing page (this is the whole
app, a single signup page, no game and no gameplay) in the charcoal/gold modern-tactical theme:
a short hero (early access to the upcoming Star Copter helicopter game as the pretext), an email
capture form wired to /api/subscribe with clear success/error states, and a live signup counter
that reads /api/count on load, increments after a successful submit, and still shows the right
number after a hard reload. Run npm run build. Then use the devops-deploy subagent to run the secret
scan, create branch feat/email-capture, commit in detail, and push the branch. Give me the branch
name and the exact steps to test the preview.
```

**[YOU]** Open the preview, submit a test email, reload, confirm the counter holds.

### Prompt 7 — verify + promote to production (devops-deploy)
```
Use the devops-deploy subagent. I confirmed the preview works. Promote feat/email-capture to
Production by merging into main (terminal fast-forward or PR merge), after re-running the secret
scan. Confirm DATABASE_URL is set in the Vercel Production environment; if not, stop and tell me to
add it. Then verify via the Vercel MCP that the production deploy succeeded and the production
/api/count responds. Report the production URL and final count.
```

**[YOU] DELIVERABLE:** screenshot the Vercel deployment screen showing **Production + Preview** of
the email-capture app. Submit this plus the Stage 3 screenshot.

---

## Quick reference

- Branches: `feat/<slug>`; `main` = production.
- Build gate: `npm run build` green before every commit.
- Secret gate: devops-deploy greps the staged diff before every commit.
- You handle: all account, credential, OAuth, and authorize/deploy-confirm clicks.
- Stage 5 (porting the real game to Next.js + Vercel) is a separate session.
