# Authentication & Authorization — Guided Study Site

A self-contained static website covering authentication AND authorization, from
formal foundations to the research frontier. Same engine as the KMS study site;
different content.

## Open it

Double-click **`index.html`** (or `open index.html` on macOS). No server, no build.

- Progress is saved in **your browser's localStorage** (private, nothing uploaded).
  Note: this site uses its own storage key, so its progress is independent from the
  KMS site. "Reset all progress" on the Overview page clears it.
- The field-map **diagram** renders via Mermaid from a CDN (needs internet).
  Everything else works fully offline.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page shell + loads the scripts |
| `styles.css` | Styling (auto light/dark) |
| `data.js`    | All study content and verified source links |
| `app.js`     | Rendering, hash-routing, progress tracking |

## What's inside

- **Overview** — field map, the 7-stage path, a progress dashboard.
- **Stages 1–7** — Foundations & formal definitions → AKE & secure channels →
  Passwordless/FIDO2 → Federation (OAuth/OIDC/SAML/JWT) → Authorization models
  (RBAC/ABAC/ReBAC, HRU) → Authorization systems at scale (Zanzibar/Cedar/OPA/
  macaroons) → Privacy-preserving & decentralized identity. Each has checkable
  sources, key concepts, and a checkpoint.
- **Reading List** — landmark→frontier annotated papers in 6 tracks (23 papers)
  with *what it is / take-away / in practice* notes, a sequenced order, capstone.
- **Open Research Topics** — 8 Masters/PhD directions with open question, why it's
  open, Masters & PhD angles, and recent primary-work anchors.
- **Blog & Essay Ideas** — tiered, specific writing prompts (Explainer / Teardown /
  Argument) tied to each stage and checkpoint, plus a multi-part series idea, to
  consolidate learning by writing in public.
- **Community & Opportunities** — SACMAT, USENIX/S&P/CCS/NDSS, IETF OAuth WG, W3C,
  FIDO Alliance, OpenID Foundation, OASIS, NIST, IIW.

## Provenance

All links verified **2026-12-19**. Items labeled **[classic]** predate stable DOIs
(Lowe 1997, HRU 1976, Fong 2011) — find via venue or DBLP. One deliberate accuracy
note in the UI: **NIST SP 800-162 (ABAC guide) was withdrawn in 2023** and is
presented as historical context, not current guidance.

## Editing

Edit `data.js` only (the `COURSE` object). Source/checkpoint IDs key the progress
tracking — keep them unique and stable. After editing:

```sh
node --check data.js && node --check app.js
```
