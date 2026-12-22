# Architecture Audit — 2026-12-22

## Repository

- Repository: `ink7011/global-ai-showcase`
- Deployment: GitHub Pages via GitHub Actions
- Frontend: Vite + vanilla JavaScript + CSS
- Data: JSON-driven, no backend
- Current branch: `main`

## Current coverage

- Approved vendor coverage: 15
- Showcase vendor coverage: 8
- Case count: 19
- Effective Live Demo count: 4 after removing the DeepSeek/Exa redirect
- GitHub project links: 7
- Media manifest records: 19

## Data architecture

- `data/vendors.json`: approved observation scope and official vendor URLs.
- `data/models.json`: model family records, official pages/docs and observation status.
- `data/projects.json`: case records, V2 media fields, evidence dimensions and dates.
- `data/media-assets.json`: normalized media manifest per case.
- `data/attribution-evidence-report.json`: per-case evidence/media audit rows.
- `data/pending-vendors.json`: approved vendors without a current qualifying case.
- `data/months.json`: month archive index.

## Site information architecture

```text
Home
├── Hero: See what AI can create
├── Monthly archive navigation
├── Visual Gallery
│   ├── mixed-aspect media cards
│   ├── live demo / video / project preview cues
│   └── evidence-aware fallback for unavailable preview
├── Discovery controls
│   ├── search
│   ├── model / vendor / region / capability
│   ├── showcase type / media type
│   ├── source / demo / featured
│   └── latest / featured / oldest sort
├── Coverage strip
├── Capability rail
├── Case detail panel
│   ├── media first
│   ├── what you are seeing
│   └── technical and evidence trail
└── Contribution / source policy
```

## Data-source audit

The source model is evidence-first: official sources support official claims; creator posts remain creator-reported; developer repositories support developer tooling; community roundups are discovery leads only. The current approved international and China coverage is intentionally unbalanced because the archive does not fabricate work to fill vendors.

## Known limitations

- Most media is remotely linked to original source hosts; no third-party license is implied.
- Some video hosts and social platforms are network-sensitive or block automated checks.
- Browser QA verifies DOM behavior and endpoint reachability; it does not replace a human full-playthrough of every third-party Demo.
- Daily automation runs tests, validation, link checks, build and Pages deployment; content additions still require human review.
