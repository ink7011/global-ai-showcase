# Global AI Showcase

**全球前沿基础模型能力的月度作品档案。**

> **Demo First · Evidence First · Global by Design**

<div align="center">

## [↗ 在线网站 — 看见 AI 能创造什么](https://ink7011.github.io/global-ai-showcase/)

[GitHub 项目仓库](https://github.com/ink7011/global-ai-showcase) · [架构审计](reports/architecture-audit-2026-12-22.md) · [媒体清单](data/media-assets.json)

</div>

## 模型版本专题：GPT-6.3 Astra Top 10

网站是跨模型产品，不属于单一模型。首页当前主推 GPT-6.3 Astra 公开 Top 10，保留原帖、封面、视频、Recipe、Demo 和归因证据。排序来自来源索引的公开互动顺序，**不是模型能力或作品质量排名**。完整的 19 条月度数据仍可通过 **Research Archive** 查看。这不是全站只看 Astra：页面还展示 Gemini Helium、Qwen、DeepSeek、GLM、Kimi、Hunyuan、MiniMax 的最新已观察版本与案例数。少于十条合格作品的版本标为“样本未满”，不凑数；其他批准厂商也保留在待观察清单。

- [阅读 GPT-6.3 Astra Top 10 方法说明](showcases/2026-12/gpt-6-3-astra-top10.md)
- [查看专题数据](data/model-editions.json) · [查看各模型最新信号](data/model-signals.json)

Global AI Showcase 是 SHUAMONE 维护的基础模型作品索引。我们记录模型实际参与构建的作品、可运行 Demo、源码、制作过程和原始来源，而不是模型新闻、产品目录或排行榜。

## 最新月度 Showcase

### [2026 年 12 月 — Demo First](showcases/2026-12/README.zh-CN.md)

首期保留 **19 个可追溯研究案例**，覆盖互动创作、3D 重建、多模态推理、编码和机器人工作流。首页当前主推 GPT-6.3 Astra 十条精选；其他批准模型仍可在 Research Archive 和待观察清单查看，达到十条可靠信源后再开独立版本专题。

![Global AI Showcase V2 架构示意图](docs/architecture.svg)

- [在线 Showcase 网站](https://ink7011.github.io/global-ai-showcase/) · [GitHub 项目仓库](https://github.com/ink7011/global-ai-showcase)
- [阅读月度能力观察](showcases/2026-12/README.zh-CN.md)
- [查看统一项目数据](data/projects.json)
- [媒体清单](data/media-assets.json) · [媒体与证据审计](showcases/2026-12/V2-AUDIT.md) · [归因报告](data/attribution-evidence-report.json)

## 精选 Demo

- [HELIOS STATION](https://ashutoshai.com/showcase/d/helios-station?launch=1)：使用 Gemini Helium 进行工程协作说明的可玩 WebGL2 沙漠 FPS。
- [Slopwater](https://games.tslop.org/slopwater/)：与 GPT-6.3 Astra 相关的水下浏览器游戏。
- [Aftershock](https://www.spawn.co/@mattshumer/aftershock)：作者将其归因于 GPT-6.3 Astra 的浏览器破坏游戏。
- [OpenShanshui 浏览器 Demo](https://flowith-ai.github.io/OpenShanshui/examples/web/)：一个开源 3D 作品，也可作为证据链收集方式的参考。

第三方 Demo 的可用性可能变化；仓库只记录来源和核验时间，不下载或重新托管第三方作品。

## 按模型、厂商和能力浏览

- [模型数据库](data/models.json)：列出批准范围内的模型系列、官方模型页面、文档和观察状态。
- [厂商数据库](data/vendors.json)：列出 15 家批准观察的基础模型厂商。
- [项目数据库](data/projects.json)：包含统一字段、来源 URL、证据等级和核验状态。
- 能力分类：Coding & Engineering、Agentic Execution、3D & Physical World、Multimodal Reasoning、Interactive Creation、Scientific & Technical。

厂商进入观察范围不代表每个版本或每个月都必须有案例。没有可靠作品时，宁可保持 watchlist，也不补写未经证实的内容。

查看[待收录厂商清单](data/pending-vendors.json)和[架构审计](reports/architecture-audit-2026-12-22.md)，了解数据来源、信息架构和当前 7 家待收录厂商。

## 证据规范

每个案例都必须有来源 URL 和证据等级：`official-confirmed`、`creator-reported`、`independently-verified` 或 `community-reported`。证据等级描述来源和模型归因的可信度，不是作品质量排名。作者自述不会被改写成独立评测；未知字段使用 `null`，不猜测。

## 本地运行

```bash
npm install
npm run dev
npm run build
npm run validate
npm run check-links
```

网站使用 Vite、原生 JavaScript、CSS 和 JSON。月度内容在 `showcases/YYYY-MM/` 下独立维护；GitHub Pages 部署配置位于 `.github/workflows/deploy.yml`。

`Daily Showcase Refresh` 每天 01:00 UTC 自动执行数据校验、外链检查和生产构建；不会自动虚构案例，新内容仍需人工审核。

## 如何贡献

提交前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。欢迎真实 Demo、源码、制作过程和谨慎的更正。请提供原始来源，说明基础模型具体承担了什么工作，并披露多模型协作。

## 许可与版权

仓库自有代码、文档和索引数据使用 [LICENSE](LICENSE) 中的 MIT License。第三方作品、名称、图片、视频和链接的版权仍属于原作者，仓库许可证不授予复制或重新托管权利。
