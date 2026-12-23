# Global AI Showcase V2 QA Report

Run date: 2026-12-22

## Engineering

- `npm run test`: filter unit tests cover defaults, month, showcase type, media type, region, combined vendor/capability filtering, source/demo combinations, empty state and event-date sorting.
- `npm run validate`: validates approved scope, project schema, media manifest correspondence, date fields and evidence dimensions.
- `npm run build`: production output includes the V2 data, manifest, reports, month archive and local docs.
- `npm run check-links`: checked 102 external links and 2 local targets. 38 endpoints were network-unverified in an earlier run; none was confirmed broken. `WAIT UNVERIFIED` means this network could not repeat the request.

## Content Audit

- 52 project records retained; 15 approved vendors; 15 showcase-covered vendors. Fourteen vendors have at least three source-linked starter cases; NVIDIA has two concrete cases and is short one case.
- Each record has independent event, discovery and added dates.
- Each record has showcase type, source identity, attribution evidence, availability, reproducibility, and a version-specific model ID.
- Media manifest contains one entry for every case.
- Third-party media is source-linked, not re-hosted. No asset is marked licensed; `source_linked` is not a rights clearance.
- Qwen-Agent has no qualifying work preview. It remains searchable and its card says `Preview unavailable` rather than displaying an unrelated brand image.
- GLM-4.5 Open Deep Research event date is 2025-08-07 based on the repository update; discovered/added date is 2026-12-21. Its archive month remains 2026-12.
- Demo availability is represented as `live` only where a demo URL exists. A checked HTTP response does not prove a complete interactive user journey.
- The DeepSeek/Exa URL redirected to a generic Exa page during V2 recheck; it was removed from Live Demo and retained as a source-only project.
- Four project-specific Live Demo URLs returned HTTP 200 in the latest project-specific recheck. This confirms endpoint reachability, not a completed interactive playthrough.

## Functional QA

Validated in the browser: landing page, mixed-aspect gallery, search, model/vendor/region/capability filters, showcase type/media type filters, sorting, featured filter, combinations, clear filters, details, mobile layout, empty state and subpath data loading. Individual video playback and all third-party demo journeys must be checked in their target environments; URL checks alone are not playback tests.

## Known Limits

- Only one case currently has no preview asset; the other 18 use original-source thumbnails or media.
- Browser preview screenshots are not attached by the CLI. Use the live page and detail buttons for review.
- External creator assets can change, be removed, or have embed restrictions after this run.
- Daily refresh is scheduled for 01:00 UTC and now runs validation, link checks, build and Pages deployment. It never generates content automatically.
- Desktop, gallery, detail and mobile screenshots were captured during browser QA; they are visible in the review conversation and were not committed as repository assets.
- Model Edition QA: the deployed default view renders 10 GPT-6.3 Astra cards in source rank order; the Research Archive switch restores all 52 monthly cases.
- Edition provenance: Top 10 case fields are derived from the public `Awesome GPT-6.3 Astra` JSONL snapshot dated 2026-12-14; engagement counters are source-reported and are not capability measurements.
- Cross-model positioning QA: the live hero uses “Real work. Across models.”; the lead edition is explicitly scoped to GPT-6.3 Astra, the Research Archive switch retains 52 cases, and 14 vendors have at least three source-linked cases. NVIDIA has two; no unsupported third case is fabricated.
- Edition filter QA: edition view omits cross-model model/vendor dropdowns that would incorrectly empty a fixed-version Top 10. Research Archive retains those filters.
- Model-signal QA: 15 approved vendor signals are shown. Latest version names are recorded when verified, otherwise the UI says version verification is pending. Only GPT-6.3 Astra currently has ten qualifying edition items.
- Case coverage: 14 vendors have at least three source-linked starter cases; NVIDIA has two concrete cases and remains short one distinct case pending a specific source-backed artifact.
