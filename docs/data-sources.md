# Data Sources & Collection Policy

Updated: 2026-12-22

## Source hierarchy

| Source class | Use | Attribution treatment |
| --- | --- | --- |
| Official vendor page, launch post, model card | Official model capability or official experiment | `official-confirmed` only when the official source directly supports the claim |
| Original creator post / project page | Third-party build and model use claim | `creator-reported` |
| Developer repository / documentation | Tooling, agent, workflow or reproducible implementation | `developer-reported` |
| Research repository / paper / model release | Open model and runnable research artifact | `official-confirmed` or `developer-reported` depending on who makes the claim |
| Community or secondary roundup | Discovery lead only | Never upgraded without a primary source |

## Current source inventory

- OpenAI: official launch and developer sources plus creator posts from the December 2026 Astra collection.
- Google DeepMind: official Gemini Helium launch/robotics sources plus the HELIOS STATION creator guide.
- Alibaba / Qwen: Qwen-Agent repository and official documentation.
- DeepSeek: Exa & DeepSeek R1 repository and demo reference; current demo redirect is source-only.
- Z.ai: GLM Open Deep Research repository documenting GLM-4.5 support.
- Moonshot AI: Kimi Code repository and documentation.
- Tencent: HunyuanWorld-Voyager repository, project page, report and demo assets.
- MiniMax: Mini-Agent repository and demo assets.

## Approved scope

The only approved vendors are the 15 records in `data/vendors.json`: OpenAI, Google DeepMind, Anthropic, xAI, Meta, Mistral AI, Amazon, NVIDIA, Cohere, DeepSeek, Alibaba, Z.ai, Moonshot AI, Tencent and MiniMax.

Scope inclusion is not case inclusion. Empty vendor coverage is intentional when no qualifying, source-backed work is available.

## Collection rules

- Every case needs an original `source_url`.
- Do not infer model authorship from output appearance.
- Keep `event_date`, `discovered_at` and `added_at` separate.
- Keep `showcase_type`, `source_identity`, `attribution_evidence`, `availability_status` and `reproducibility` separate.
- Unknown facts remain `null`, `unknown` or `not_available`.
- Third-party media remains source-linked; the repository does not claim a third-party license by embedding a URL.
- A working HTTP response is endpoint reachability, not proof of a successful interactive session.
- A model release, wrapper or generic AI application is not automatically a Showcase work.

## Refresh policy

The weekly workflow runs `npm run validate`, `npm run check-links` and `npm run build`. It does not invent new cases or silently rewrite attribution. Human review is required for new records, changed model attribution, removed demos, rights questions and evidence-level changes.
