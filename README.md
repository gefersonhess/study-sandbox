# Cryptography & Identity — Study Hub

Self-paced, source-backed guided study sites for two tracks:

1. **Key Management Cryptography** (`sites/kms-cryptography/`)
2. **Authentication & Authorization** (`sites/authn-authz/`)

Each track is a static website (plain HTML/CSS/JS, no build step, no dependencies)
with stage-by-stage navigation, checkable sources and checkpoints, progress saved
in your browser, an annotated reading list, open research topics (Masters/PhD), and
blog/essay prompts. Markdown versions of some notes live in `notes/`.

---

## Run it — three ways

### 1. Just open it (simplest)
Open `index.html` in any browser (double-click, or `open index.html` on macOS).
Works offline except the Mermaid diagrams, which load from a CDN.

### 2. Local web server (recommended if anything looks off on file://)
```sh
./serve.sh          # then open http://localhost:8000
# or:
python3 -m http.server 8000
```

### 3. From any device, anywhere — publish it (free static hosting)
Because it's 100% static, any static host works. Two easy options:

**GitHub Pages**
```sh
# one-time: create the repo on GitHub and push (GitHub CLI shown; or use the web UI)
gh repo create crypto-identity-study --public --source=. --remote=origin --push
# then enable Pages:
gh api -X POST repos/:owner/crypto-identity-study/pages -f build_type=legacy \
  -f 'source[branch]=main' -f 'source[path]=/' 2>/dev/null || \
  echo "Enable Pages in the repo Settings → Pages → Branch: main / root"
```
Your site will be at `https://<your-user>.github.io/crypto-identity-study/`
(a `.nojekyll` file is included so Pages serves all files as-is).

**Netlify (drag & drop, no account commands)**
Go to app.netlify.com/drop and drag this folder in. You get an instant URL.

> Note: once hosted, the site is public. It contains only study notes and links to
> public sources — no secrets — but review before publishing if you added anything
> personal (e.g. a real KMS gap analysis).

---

## Clone and use anywhere
```sh
git clone <your-remote-url> crypto-identity-study
cd crypto-identity-study
open index.html        # or ./serve.sh
```
Progress tracking uses each browser's `localStorage`, so it is per-device/browser
(the two tracks use distinct storage keys and never collide).

---

## Repository layout
```
.
├── index.html                 # landing page linking to both tracks
├── serve.sh                   # tiny local-server helper
├── .nojekyll                  # tell GitHub Pages to serve files verbatim
├── sites/
│   ├── kms-cryptography/       # Track 1 site (index.html, data.js, app.js, styles.css)
│   └── authn-authz/            # Track 2 site
└── notes/                      # Markdown notes
```

## Editing
All content lives in each track's `sites/<track>/data.js` (the `COURSE` object).
Source/checkpoint IDs key the progress tracking — keep them unique and stable.
After editing, sanity-check:
```sh
node --check sites/kms-cryptography/data.js && node --check sites/kms-cryptography/app.js
node --check sites/authn-authz/data.js   && node --check sites/authn-authz/app.js
```

## Provenance
Source links in each track were verified on 2026-12-19. Items labeled `[classic]`
or `[pre-DOI]` predate stable DOIs and point to their venue or an archive. NIST
SP 800-162 is intentionally marked **withdrawn**. Cited works belong to their
authors/organizations; this hub is personal study material.
