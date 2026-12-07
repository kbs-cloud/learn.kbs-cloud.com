# KBS Learn (`learn.kbs-cloud.com`)

A free, public, ad-free, print-ready educational website for learners ages 3–12, parents, and teachers.

For project sessions, start with [AGENTS.md](AGENTS.md).

## Features

- **5-Phase Learning Pathways (Pre-K to Grade 6)**:
  - **Phase 1 — Little Explorers** (Ages 3–4, Pre-K, Level A–B)
  - **Phase 2 — Early Readers** (Ages 4–5, Kindergarten, Level C–E)
  - **Phase 3 — Growing Readers** (Ages 6–7, Grades 1–2, Level F–J)
  - **Phase 4 — Confident Learners** (Ages 8–9, Grades 3–4, Level K–P)
  - **Phase 5 — Independent Thinkers** (Ages 10–12, Grades 5–6, Level Q–T)
- **Progressive Book Library (`/books`)**:
  - 10 original, illustrated multi-page books across all 5 phases.
  - Interactive reader with Web Speech API **Read Aloud**, **Dyslexia-Friendly** spacing toggle, vocabulary highlights, and comprehension check questions.
  - **Printable Foldable Booklet Mode (Double-Sided Landscape)** with automatic saddle-stitch imposition (`4N` pages), center fold & staple markers, plus **Full-Page Single-Sided** mode and a printable **Booklet Assembly Guide**.
- **Early-Level Printable Worksheets Studio (`/worksheets`)**:
  - **Handwriting & Letter Tracing** (A–Z or custom child's name/words on primary dashed lines)
  - **Math Practice Sheets** (Phases 1–5 with optional Page 2 Answer Key)
  - **Cut-Out Flashcards** (Alphabet, Sight Words, CVC Phonics, Shapes & Colors)
  - **Shapes, Patterns & Counting** (black-and-white ink-saving SVG line art)
- **Word Search Studio (`/word-search`)**:
  - 8 curated packs across Phases 1–5 + Custom Word List Generator + interactive play + printable Answer Key.
- **Crossword Puzzles (`/crosswords`)**:
  - 6 curated packs for Phases 3–5 + Custom Crossword Builder + interactive keyboard play + printable Answer Key.
- **Learner profiles** (`/profiles`) keep each student's completions and favorites together. Existing browser progress appears under **My learner**, which can be renamed. A parent can open a learner's dashboard to see the actual titles completed across books, puzzles, quizzes, spelling, and flashcards.
- Books, worksheets, and puzzles open with or without a selected learner. Use the learner switcher on an activity to record work for a particular student or browse without saving. A family can choose **Open by default on this browser** on an unpinned account profile. A shared classroom browser can leave the default unset and select a student for each tab. Closing the profile clears the default.
- **Optional KBS Cloud sign-in** lets an owner create account profiles or explicitly copy a device profile into their account. Each learner has a persistent ID independent of their name or teachers. The device original stays separate after copying.
- **Shared access** lets the owner assign Teacher or Student to another KBS account by email for one learner at a time. Both roles support **Can view** and **Can edit progress**. Only the owner can rename or share that learner. Owners can update or remove access in the selected profile.
- **Offline practice** works after the production site has loaded once and cached its learning materials. Profiles, completions, and favorites persist in IndexedDB. Each browser can set a 4–8 digit PIN for opening a profile. Close the profile when handing the device to another learner. A device PIN is a convenience on a trusted browser. Separate KBS sessions enforce account permissions.

---

## Local Development

Use Node.js 22.13 or later. Run the client and API in separate terminals.

```bash
npm install
npm run dev:server
# Second terminal
npm run dev
```

The defaults work without a configuration file. For local overrides, copy `.env.example` to `.env`. To load it into the API, run `npm run build:server` followed by `node --env-file=.env dist-server/index.js --dev` in the API terminal. Keep real values in the ignored file.

- Vite dev server runs at `http://localhost:5173` (with `/api` proxied to `http://localhost:9042`).
- Run TypeScript typechecking:

```bash
npm run typecheck
npm test
```

## KBS Cloud accounts and sync

The app uses the KBS authorization-code flow with client ID `kbs-learn` and callback `https://learn.kbs-cloud.com/api/auth/callback`. The server exchanges the one-time code for the KBS account identity and issues its own HTTP-only session cookie. Learn requests no additional Google scopes.

The client is registered in the production and development hub databases. The hub listing is unpublished. To apply the same registration to a restored hub, use the maintenance tunnel documented in Dial and Drift's `AGENTS.md` and run from this repository in PowerShell:

```powershell
$OutputEncoding = [System.Text.UTF8Encoding]::new($false)
Get-Content -Raw -Encoding utf8 ops/register-hub.py | ssh -4 -o BatchMode=yes -p 9022 127.0.0.1 "python3 -"
```

The hub catalog holds app registration. The Learn server stores profiles, per-account access, sessions and progress in its own SQLite database. Configure the deployment with:

| Setting | Default | Purpose |
| --- | --- | --- |
| `LEARN_ORIGIN` | `https://learn.kbs-cloud.com` (`http://localhost:5173` for `dev:server`) | Exact public origin used for the callback and authenticated writes. For a local production-build test set this to `http://localhost:9042`. |
| `LEARN_DB_PATH` | `data/learn.sqlite` in the server working directory | Use persistent storage and include the database in backups. Use SQLite's online backup API or stop the service before copying the database and its WAL files. |

Account changes queue on the device and sync on edits, reconnect, page focus, or **Sync now**. Retries are idempotent. Edits to different items are independent. If devices disagree about the same item, its last newly accepted edit wins. Shared access is checked on the server for each write. A device that is already offline can display its cached data until it reconnects. Sign out online to clear that account's cache from a shared browser. Device-only profiles stay available.

## Production Build & Node.js Server

```bash
npm run build
npm start
```

The Express server (`server/index.ts`, compiled to `dist-server/index.js`) listens on `0.0.0.0:9042` (configurable via `PORT` env var) and provides:
- `GET /api/health` — JSON health check
- Static serving of `dist/` with SPA fallback

---

## Reverse Proxy & Domain Setup (`learn.kbs-cloud.com`)

Once your DNS `A`/`AAAA` record for `learn.kbs-cloud.com` points to your server, use **Caddy** (automatic HTTPS) or **Nginx**:

### Option A: Caddy (Recommended)

```caddyfile
learn.kbs-cloud.com {
    reverse_proxy 127.0.0.1:9042
}
```

### Option B: Nginx

```nginx
server {
    listen 80;
    server_name learn.kbs-cloud.com;

    location / {
        proxy_pass http://127.0.0.1:9042;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Option C: Docker

```bash
docker build -t kbs-learn .
docker run -d -p 9042:9042 -v kbs-learn-data:/app/data --name kbs-learn --restart unless-stopped kbs-learn
```
