# KMS Cryptography — Guided Study Site

A self-contained static website that turns the curriculum + Stage 5 reading list
into an interactive, guided study experience.

## Open it

Just double-click **`index.html`** (or drag it into a browser). No server, no build
step, no install.

- Progress (which sources you've read, which checkpoints you've done) is saved in
  **your browser's localStorage** — private to this machine/browser, nothing is
  uploaded. Use "Reset all progress" on the Overview page to clear it.
- The two architecture/dependency **diagrams** render via Mermaid from a CDN, so
  they need an internet connection. Everything else (navigation, content, progress
  tracking, all source links) works fully offline.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page shell + loads the scripts |
| `styles.css` | Styling (auto light/dark via `prefers-color-scheme`) |
| `data.js`    | All study content and verified source links |
| `app.js`     | Rendering, hash-routing, progress tracking |

## What's inside

- **Overview** — the field map, the 6-stage path, a progress dashboard.
- **Stages 1–6** — each with: why it matters, checkable core sources, key concepts,
  and a checkpoint. Guided prev/next navigation.
- **Stage 5 Reading List** — the full annotated classics→frontier list (6 tracks,
  18 papers) with per-paper *what it is / take-away / for your KMS* notes, a
  sequenced reading order, and the capstone exercise.
- **Open Research Topics** — 8 genuinely-active directions for a Masters or PhD,
  each with the open question, why it's open, a Masters angle, a PhD angle, and
  recent primary-work anchors. Includes Masters-vs-PhD framing and proposal tips.
- **Blog & Essay Ideas** — tiered, specific writing prompts (Explainer / Teardown /
  Argument) tied to each stage and checkpoint, plus a multi-part series idea, to
  consolidate learning by writing in public.
- **Community & Opportunities** — venues, standards bodies, and how to engage.

## Provenance

All links were verified on **2026-12-19**. Items labeled **[pre-DOI]** predate
stable DOIs; find them via their venue or the IACR ePrint Archive
(https://eprint.iacr.org). Content mirrors the two companion Markdown artifacts:
`../kms-cryptography-curriculum.md` and
`../kms-stage5-distributed-trust-reading-list.md`.

## Editing

To add or change content, edit `data.js` only (the `COURSE` object). The IDs on
sources/checkpoints are what progress tracking keys on — keep them unique and
stable (changing an ID resets that item's saved state). After editing, you can
sanity-check with:

```sh
node --check data.js && node --check app.js
```
