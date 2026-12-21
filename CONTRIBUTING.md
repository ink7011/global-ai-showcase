# Contributing to Global AI Showcase

Global AI Showcase is a research index, not a volume contest. A small, well-sourced submission is more useful than a large list of untraceable claims.

## Submit a Project

Open the [project submission issue](../../issues/new?template=submit-project.yml) and include:

1. A concise project title and date.
2. The approved foundation model and vendor.
3. The original source: author post, official showcase, project page or repository.
4. A live demo, video or GitHub link when one exists.
5. A plain-language explanation of the model's concrete contribution.
6. Toolchain and multi-model disclosure.
7. Country or region and the primary capability category.

Do not submit a generic AI application, a model announcement without a work, an unsupported performance claim, or a standalone generation product with no clear foundation-model role.

## Inclusion Standard

A project must have clear foundation-model involvement and a source that another researcher can inspect. Open-weight and closed-source foundation models are both eligible. Vendor balance is not a requirement, and an empty month is better than a fabricated case.

The approved observation scope is maintained in `data/vendors.json`. Do not add a vendor or model family outside that data file's approved scope. The project must be attributable to a foundation model, not only to a wrapper, framework, image/video product, or independent application.

## Model Attribution

Say exactly what the source says. Separate:

- The foundation model that is attributed to the work.
- The agent or application that orchestrated it.
- Tools and other models used in production.
- Creator claims versus independently observed facts.

If several models contributed, list each model and describe the division of labor. If the source does not disclose a detail, use `null` or state that it was not disclosed. Never infer a model's contribution from the visual result alone.

## Evidence Levels

- `official-confirmed`: an official vendor source directly confirms the work and model attribution.
- `creator-reported`: the creator or builder reports the model's involvement in a primary source.
- `independently-verified`: an independent source reproduces or inspects the claim with enough detail to verify it.
- `community-reported`: a secondary community source reports the work, without a stronger primary trail.

Evidence level describes source confidence, not quality, intelligence, speed or general capability.

## Link Verification

Every project needs a working `source_url`. Prefer a permanent project page or original post. Check demo, video, GitHub, guide and cover URLs before submission and record `verified_at` as `YYYY-MM-DD`. A link that returns an access challenge may be listed only when the source is still identifiable; do not claim the work was played or reproduced unless it was.

Run:

```bash
npm run validate
npm run check-links
```

## Images and Video

Do not download, re-host or commit third-party images, videos, screenshots, logos or other assets without permission. Use the original URL as a remote reference and respect the creator's license. If a creator asks for removal or the external asset is not licensed for embedding, remove the reference promptly.

## Corrections and Removal

Open an issue with the project ID, the source URL and the requested correction. For removals, explain the rights, privacy, safety or factual reason. Maintainers may downgrade an evidence level, set an unavailable URL to `null`, or remove a project when its primary attribution cannot be sustained.

## Pull Requests

Keep project data, monthly indexes and monthly notes in separate, reviewable changes. Do not reformat unrelated records. Include the command output from `npm run validate`; include link-check output when external URLs changed.
