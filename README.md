# Global AI Showcase

**A Monthly Archive of Frontier Foundation Model Capabilities.**

> **Demo First. Evidence First. Global by Design.**

<div align="center">

## [↗ LIVE WEBSITE — SEE WHAT AI CAN CREATE](https://ink7011.github.io/global-ai-showcase/)

[GitHub Repository](https://github.com/ink7011/global-ai-showcase) · [Architecture Audit](reports/architecture-audit-2026-12-22.md) · [Media Manifest](data/media-assets.json)

</div>

## Model Edition: GPT-6.3 Astra Top 10

The default gallery is now a focused **Top 10 model-version edition** for GPT-6.3 Astra, built from original posts, covers, videos, recipes and source trails. It is ranked by public engagement order in the source index — **not** by model capability or quality. The complete 19-case month remains available through the site's **Research Archive** view.

- [Read the GPT-6.3 Astra Top 10 methodology](showcases/2026-12/gpt-6-3-astra-top10.md)
- [Open the edition data](data/model-editions.json)

Global AI Showcase is SHUAMONE's editorial archive of what approved frontier foundation models actually build. It is not a model leaderboard, product directory, or news feed. Each entry is a work with a source trail, a concrete model attribution, and the strongest available path to a live demo, video, or code.

## Latest Monthly Showcase

### [December 2026 — Demo First](showcases/2026-12/README.md)

The first issue contains **19 traceable works** across interactive creation, 3D reconstruction, multimodal reasoning, coding and robotics. The observation scope covers 15 approved vendors; 8 currently have qualifying showcase cases. The collection does not balance vendor counts by inventing or removing work. One archive record has no qualifying work preview and is labelled accordingly; it is preserved after visually available work.

![Global AI Showcase V2 architecture](docs/architecture.svg)

- [Live Website](https://ink7011.github.io/global-ai-showcase/) · [GitHub Repository](https://github.com/ink7011/global-ai-showcase)
- [Read the monthly capability notes](showcases/2026-12/README.md)
- [Open the normalized project data](data/projects.json)
- [View the media manifest](data/media-assets.json) · [Media and evidence audit](showcases/2026-12/V2-AUDIT.md) · [Attribution report](data/attribution-evidence-report.json)

## Featured Demos

- [HELIOS STATION](https://ashutoshai.com/showcase/d/helios-station?launch=1) — a playable four-stage WebGL2 desert FPS documented as a Gemini Helium engineering build.
- [Slopwater](https://games.tslop.org/slopwater/) — an underwater browser game shared as an early GPT-6.3 Astra build.
- [Aftershock](https://www.spawn.co/@mattshumer/aftershock) — a browser destruction game attributed by its creator to GPT-6.3 Astra.
- [OpenShanshui browser demo](https://flowith-ai.github.io/OpenShanshui/examples/web/) — a related open-source 3D work and reference for how evidence-rich case collection can link to source code.

Live availability can change. The repository records the verification date and does not re-host third-party works.

## Explore by Model

[GPT-6.3 Astra](data/models.json), [Gemini Helium](data/models.json), Qwen, DeepSeek, GLM, Kimi, Hunyuan and MiniMax appear in the archive. The remaining approved model families are tracked as watchlist entries until a qualifying, source-backed work is collected.

## Explore by Vendor

The observation scope contains 15 approved foundation-model vendors across international and China regions. See the full [vendor database](data/vendors.json) and [model database](data/models.json). Vendor inclusion does not imply that every release or month will have a case.

See the [pending vendor register](data/pending-vendors.json) for the seven approved vendors currently on watchlist without a qualifying case. The [architecture audit](reports/architecture-audit-2026-12-22.md) explains the data sources, pipeline and information architecture.

## Explore by Capability

The site organizes work by capability rather than industry:

- Coding & Engineering
- Agentic Execution
- 3D & Physical World
- Multimodal Reasoning
- Interactive Creation
- Scientific & Technical

The site also has two complementary views: a monthly Showcase for newly collected work, and a Model Capability Archive for historical exploration by vendor, model and capability.

## Evidence Policy

Every project has a source URL and an evidence level: `official-confirmed`, `creator-reported`, `independently-verified`, or `community-reported`. Evidence level describes the attribution trail, not project quality. A creator's claim is preserved as a creator's claim; it is not rewritten as an independent benchmark. Unknown fields are `null`, not guesses.

V2 additionally separates `showcase_type`, `source_identity`, `attribution_evidence`, `availability_status`, `reproducibility`, `event_date`, `discovered_at` and `added_at`. These are separate research dimensions, not a single confidence score. Preview-unavailable records remain in the archive without substitute imagery.

## Run Locally

```bash
npm install
npm run dev
npm run build
npm run validate
npm run check-links
```

The site is a Vite + vanilla JavaScript application. Content lives in JSON, and each month has its own archive index and capability report. GitHub Pages deployment is configured in `.github/workflows/deploy.yml`.

`Daily Showcase Refresh` runs every day at 01:00 UTC to validate data, check links and build the site. It never fabricates cases; new content still requires human review.

## How to Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a project. We welcome original demos, source code, production notes and careful corrections. Please submit the primary source, explain what the foundation model actually did, and disclose multi-model workflows.

## Ownership and Licensing

Repository code, documentation and index data are MIT licensed in [LICENSE](LICENSE). Third-party works, names, images, videos and links remain owned by their respective creators; the repository license does not grant rights to copy or re-host them.

## Maintainer

SHUAMONE · [global-ai-showcase](https://github.com/ink7011/global-ai-showcase)
