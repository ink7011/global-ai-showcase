# December 2026 — Demo First

**What stood out this month?**

This research archive retains 52 public works with a traceable source trail: 29 third-party/developer-reported builds and 23 official showcases. The homepage's lead surface is the separate GPT-6.3 Astra Top 10 model edition. A monthly archive records what was collected and verified in the month; a project's original date can be earlier, as with the GLM-4.5 research-agent entry. All 15 approved vendors now have at least one record; 14 have at least three and NVIDIA currently has two, and it does not treat a single demo as proof of a general model capability.

## What Stood Out This Month?

1. **End-to-end creative claims are becoming concrete artifacts.** The GPT-6.3 Astra launch film, browser games and Blender reconstructions move the discussion from “can it code?” toward finished, inspectable outputs. The sources still disclose uneven amounts of process, so the archive preserves the claims without turning them into a benchmark.
2. **The browser is a compelling proof surface.** Slopwater, Aftershock, the Tokyo station scene and HELIOS STATION make capability legible through interaction rather than a screenshot alone. Live availability is recorded separately from the attribution evidence.
3. **3D work is increasingly an orchestration problem.** The Astra reconstructions and Gemini Helium robotics material connect model reasoning to Blender, Three.js, MuJoCo, calibration, hardware design and simulation. The tools matter because they make the work inspectable, not because the model owns every step.
4. **Official and creator evidence answer different questions.** OpenAI and Google sources show what vendors choose to demonstrate. Creator posts show what builders attempted in the wild. Neither is an independent, controlled evaluation.

## Emerging Capabilities

- **Multimodal reasoning:** official Astra examples foreground motion and sound, while the creator archive includes interactive and video-led works.
- **Agentic execution:** HELIOS STATION documents a parallel coding workflow; Google’s robotics article describes agentic planning, calibration and simulation workflows.
- **Interactive creation:** games, WebGL scenes and one-file browser builds turn generated code into a user-facing test surface.
- **3D and physical-world reasoning:** Blender reconstructions and MuJoCo workflows show models being used around spatial representations, but the evidence does not establish reliable physical-world competence in general.

## Interesting Workflows

The strongest workflow pattern this month is a chain: a foundation model plans or writes code, specialist tools turn that plan into geometry or a running scene, and a human chooses what is worth showing. HELIOS STATION reports a 12-role Gemini Helium swarm around a Three.js/WebGL2 build. The Astra cases name Blender, Three.js, WebGPU, Unreal or browser hosting with very different levels of detail. The archive keeps those differences visible instead of flattening every tool-assisted build into “the model made it.”

## Cross-model Observations

This issue is not a model comparison. Fifteen vendors are in scope; all fifteen approved vendors currently have cases. GPT-6.3 Astra has more public works in the collected sources, while Gemini Helium, Qwen, DeepSeek, GLM, Kimi, Hunyuan and MiniMax appear through smaller official or creator-reported workflows. That difference is a function of discoverable sources and publication timing, not a ranking. The approved watchlist families remain open for future months until a source-backed work meets the inclusion standard.

## Open Questions

- How much human steering, correction and asset work sits behind each reported result?
- Can the reported 3D and robotics workflows be reproduced by an independent developer with the published materials?
- Which parts of an agentic swarm are model reasoning, and which are tool or workflow scaffolding?
- Do these examples generalize across tasks, or are they carefully selected demonstrations?
- How durable are the live demos and source links over time?

## Evidence Note

`official-confirmed` and `creator-reported` are source labels, not quality scores. See the [project index](index.json), [normalized data](../../data/projects.json) and [contribution rules](../../CONTRIBUTING.md).
