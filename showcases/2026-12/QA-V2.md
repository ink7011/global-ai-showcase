# Global AI Showcase V2 QA Report

Run date: 2026-12-22

## Engineering

- `npm run test`: filter unit tests cover defaults, month, showcase type, media type, region, combined vendor/capability filtering, source/demo combinations, empty state and event-date sorting.
- `npm run validate`: validates approved scope, project schema, media manifest correspondence, date fields and evidence dimensions.
- `npm run build`: production output includes the V2 data, manifest, reports, month archive and local docs.
- `npm run check-links`: checked 102 external links and 2 local targets. 38 endpoints were network-unverified in the final run; none was confirmed broken. `WAIT UNVERIFIED` means this network could not repeat the request.

## Content Audit

- 19 project records retained; 15 approved vendors; 8 showcase-covered vendors.
- Each record has independent event, discovery and added dates.
- Each record has showcase type, source identity, attribution evidence, availability and reproducibility dimensions.
- Media manifest contains one entry for every case.
- Third-party media is source-linked, not re-hosted. No asset is marked licensed; `source_linked` is not a rights clearance.
- Qwen-Agent has no qualifying work preview. It remains searchable and its card says `Preview unavailable` rather than displaying an unrelated brand image.
- GLM-4.5 Open Deep Research event date is 2025-08-07 based on the repository update; discovered/added date is 2026-12-21. Its archive month remains 2026-12.
- Demo availability is represented as `live` only where a demo URL exists. A checked HTTP response does not prove a complete interactive user journey.
- The DeepSeek/Exa URL redirected to a generic Exa page during V2 recheck; it was removed from Live Demo and retained as a source-only project.
- The four remaining project-specific Live Demo URLs returned HTTP 200 in the latest HEAD recheck. This confirms endpoint reachability, not a completed interactive playthrough.

## Functional QA

Validated in the browser: landing page, mixed-aspect gallery, search, model/vendor/region/capability filters, showcase type/media type filters, sorting, featured filter, combinations, clear filters, details, mobile layout, empty state and subpath data loading. Individual video playback and all third-party demo journeys must be checked in their target environments; URL checks alone are not playback tests.

## Known Limits

- Only one case currently has no preview asset; the other 18 use original-source thumbnails or media.
- Browser preview screenshots are not attached by the CLI. Use the live page and detail buttons for review.
- External creator assets can change, be removed, or have embed restrictions after this run.
- Daily refresh is scheduled for 01:00 UTC and now runs validation, link checks, build and Pages deployment. It never generates content automatically.
- Desktop, gallery, detail and mobile screenshots were captured during browser QA; they are visible in the review conversation and were not committed as repository assets.
- Model Edition QA: the deployed default view renders 10 GPT-6.3 Astra cards in source rank order; the Research Archive switch restores all 19 monthly cases.
- Edition provenance: Top 10 case fields are derived from the public `Awesome GPT-6.3 Astra` JSONL snapshot dated 2026-12-14; engagement counters are source-reported and are not capability measurements.
- Cross-model positioning QA: the live hero uses “Real work. Across models.”; the lead edition is explicitly scoped to GPT-6.3 Astra, the Research Archive switch retains 19 cases, and seven approved vendors appear as watchlist-only where evidence is not sufficient.
- Edition filter QA: edition view omits cross-model model/vendor dropdowns that would incorrectly empty a fixed-version Top 10. Research Archive retains those filters.
- Model-signal QA: 8 observed model/version signals are shown (Astra, Helium, Qwen, DeepSeek R1 attribution, GLM-4.5 historical, Kimi family, HunyuanWorld-Voyager, MiniMax M2.5). Only Astra currently has ten qualifying edition items; seven approved vendors without current cases remain separately watchlisted.
