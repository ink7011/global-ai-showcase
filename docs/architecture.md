# Global AI Showcase Architecture

Updated: 2026-12-22

## Public entry points

- **Live site:** https://ink7011.github.io/global-ai-showcase/
- **Repository:** https://github.com/ink7011/global-ai-showcase
- **Primary README:** `README.md` / `README.zh-CN.md`
- **Monthly archive:** `showcases/YYYY-MM/`

## Visual system

```mermaid
flowchart LR
  A[GitHub Pages] --> B[index.html]
  B --> C[src/main.js]
  C --> D[src/app.js]
  D --> E[loadData]
  E --> F[data/projects.json]
  E --> G[data/models.json]
  E --> H[data/vendors.json]
  E --> I[data/months.json]
  D --> J[Visual Bento Gallery]
  D --> K[Search + Filters]
  D --> L[Case Detail Evidence Panel]
  L --> M[Media Asset Manifest]
```

## Information architecture

1. **Landing / Visual Gallery** — Hero, archive month, mixed-aspect work gallery, media labels and live demo cues.
2. **Discovery controls** — Search, vendor, model, country/region, capability, showcase type, media type, source, demo, featured and sort.
3. **Monthly archive** — Month navigation and month-specific notes under `showcases/YYYY-MM/`.
4. **Capability rail** — Coding, agentic execution, 3D/physical world, multimodal reasoning, interactive creation and scientific/technical.
5. **Case detail** — Media first; project summary; model contribution; showcase type; source identity; evidence; availability; reproducibility; dates; toolchain; original source; GitHub; technical documentation; media source.
6. **Research data** — Normalized projects, vendors, models, months, media manifest and attribution/evidence report.
7. **Contribution and governance** — `CONTRIBUTING.md`, issue template and evidence policy.

## Runtime and deployment

- **Frontend:** Vite + vanilla JavaScript + CSS.
- **Data:** JSON files loaded at runtime; no backend or database.
- **Build:** `npm run build` creates `dist/` and copies data, monthly archives, QA reports and docs.
- **Quality:** `npm run test`, `npm run validate`, `npm run check-links`.
- **Deployment:** `.github/workflows/deploy.yml` validates, builds and deploys to GitHub Pages.
- **Subpath:** `vite.config.js` uses `base: './'`, so the site works at `/global-ai-showcase/`.

## Data flow

```text
Source URL → research record → data/projects.json
          → data/media-assets.json
          → data/attribution-evidence-report.json
          → browser filters and case detail
          → monthly archive and QA report
```

The site deliberately separates vendor coverage from showcase coverage. A vendor can be in the approved observation scope without having a qualifying work in the current month.
