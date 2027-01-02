# Agent 产品可靠性观察表

> 更新时间：2027-01-02。本表不做“谁最强”排名，也不把单次 demo 当作成熟能力。目标是保存不同 Agent 产品 / 平台在**产品状态、官方宣称、独立证据、已知限制和失败恢复**上的差异。
>
> “未披露”不是扣分，而是史料状态。没有公开重复成功率，就不要替厂商发明一个可靠性结论。

| 产品 / 平台 | 产品状态 | 官方 / 产品层声明 | 独立或运行证据 | 已知限制 / 失败模式 | 史料判断 |
|---|---|---|---|---|---|
| OpenClaw | 开源 GA / 快速迭代 | 本地/云端常驻，shell/files/browser/skills/IM，多模型 | 中国 2026-03 大规模普通用户采用；Reuters 同时记录高 token 成本、低效结果与长执行时间抱怨 | 高权限配置风险、攻击面、token 成本、环境依赖；工信系统 2026-02 已发安全提醒 | **已证明高扩展性与大众传播；长期可靠性不能由 star / demo 推断** |
| WorkBuddy | 面向个人公开产品，持续快速更新 | 文件、Office、代码、terminal、Skills、MCP、自动任务、多专家 | changelog 持续记录真实功能和修复 | 白屏/卡死、历史丢失、队列重复、sandbox 状态丢失、权限请求挂起、ClawBot 截断等曾被官方修复 | **真实产品化程度高；可靠性工程仍快速演进** |
| QClaw | beta / local-first | OpenClaw 产品化、本机运行、IM 远程命令、BYOK | 腾讯正式产品文档 | 依赖本机在线、模型/API 与本地环境；生产重复成功率未公开 | **部署门槛显著下降，但不要把“一键安装”写成“一键可靠”** |
| ArkClaw | 云托管产品 | 云电脑 + OpenClaw / Skills / 多 Agent | 火山引擎官方运行文档 | 低规格不支持/不适合云电脑；同一实例建议仅一个云电脑任务；重启/修复/欠费时不可用 | **官方限制文档清楚，适合作为“能力与资源边界必须同时写”的样本** |
| Kimi Agent / Swarm | 商业化 | Research、Office、Code、Swarm、并发、scheduled tasks | 会员把 Agent/Swarm/并发直接商品化 | 超大 Swarm 的跨任务 ROI、协调错误率和平均人工接管率未充分公开 | **多 Agent 已商品化；“更多子 Agent = 更高生产率”仍需按任务验证** |
| AutoGLM / Phone | 产品/API/合作硬件 | 跨 App Phone Use、视觉操作 | 官方应用列表 / API 文档 | App UI 变化、登录、验证码、支付、风控、弹窗；大规模重复成功率未充分披露 | **Phone Use 路线真实存在，但行动半径越大越需要确认/审计** |
| 豆包手机助手 | early exploration / hardware partner | 手机操作、多模态 | 官方仍标早期探索 | 跨 App 稳定性、支付/身份动作边界仍在形成 | **应保留“早期”标签，不能按成熟 OS Agent 写** |
| WPS 灵犀 / AI Agent | 商业化 | 长上下文办公、文档/PPT/复杂任务 | 官方社区有真实使用与故障反馈 | PPT 卡住、云电脑任务错误、微信连接问题、灵点成本/权益拆分争议（均为个案或社区样本） | **产品真实、用户真实，但营销描述与订阅体验需要分栏记录** |
| Huawei AgentArts | 企业公测 / 商业平台 | 长程任务、安全、行业知识、observability、多 Agent | 官方文档公开状态持久化、恢复、灰度、智能体卫士 | 很多能力仍处公测；生产客户具体成功率/ROI 未统一披露 | **可靠性本身已成为平台 SKU，是企业 Agent 成熟的重要方向** |
| ChatGPT Agent / Work | 商业产品 | browser/research/workspace/long-running tasks | 大规模用户入口；具体任务性能依场景而异 | 真实权限/网站变化/人工确认/成本会显著影响任务结果 | **不应把产品存在等同于所有网页任务可无人化完成** |
| Claude Cowork / Computer Use | research preview → 产品化演进 | desktop/files/computer-use/knowledge work | OSWorld / computer-use 研究提供环境评测 | computer-use 重复执行存在显著方差；环境、任务歧义影响成功 | **单次成功不足以证明可靠性，适合用 repeated-run 指标** |
| Codex / coding agents | 商业产品 | repo、terminal、sandbox、PR、background work | 软件工程有 test/Git/CI verifier，生产采用最成熟 | hidden tests、环境配置、依赖、并行写冲突、错误修复可能反复 | **Agent 最先跑通的市场，但 benchmark 也要看 rollout 与 verifier** |
| Google Antigravity Desktop / CLI | 公开产品 / CLI；用户测试版本见编年 | 后台命令与任务日志持久化 | 2026-11-18 至 12-13 多平台用户实测：[CLI #1641](https://github.com/google-antigravity/antigravity-cli/issues/1641)、[论坛原帖](https://discuss.ai.google.dev/t/antigravity-is-about-to-kill-my-ssd/208954) | 输出变化触发全量重写，长期 I/O 放大；约 210 TB 为单个用户报告的进程组写入 | **运行时资源失控是独立于任务成功率的失败模式；厂商修复及总体事故率未证实** |
| 支付宝 Agent 支付 | 生产支付基础设施 | 402、Agent 自动购买、Payment-Proof、API/Skill/MCP 收付款 | 官方披露真实交易规模并提供集成 benchmark | 金钱动作必须授权、验证、风控；支付正确不等于 Agent 意图正确 | **行动错误开始变成金钱错误，可靠性要求显著高于普通工具调用** |
| OpenAI 跨产品事件交付（2026-12-18） | 已恢复事故 | Codex PR review、事件触发 Automations、API webhook、Dots、Compliance API | [官方事故记录](https://status.openai.com/incidents/ph9ajcx5)，调查至恢复约 50 分钟，缓解后处理积压 | 事件交付延迟、订阅更新延迟；未披露丢失、重复交付、重试成本或根因 | **异步交付可靠性独立于模型推理成功率；恢复公告不等于逐任务交付核验** |
| GPT-Live-1.2 / Inkling Interaction | API / 产品逐步上线；Inkling Playground / API 伙伴预览 | 全双工交互、后端委派或并行 Agent 流 | [OpenAI 系统卡](https://deploymentsafety.openai.com/gpt-live-1-2)、[Inkling 公告](https://thinkingmachines.ai/news/inkling-interaction/)，同期评测转述见编年 | 前端与后端配置影响成绩；长会话、人工接管及实际成本缺独立重复数据 | **语音任务得分不代表全双工视觉或后端行动可靠性** |
| NVIDIA NOCA | Apache-2.0 实验性研究框架 | 沙箱、凭据分离、观察绑定、精确审批、对账恢复、证据门控 | [官方报告](https://research.nvidia.com/ai-security/five-controls-help-keep-computer-use-agents-within-scope)：Opus 5.5 在 OSWorld 1.0/2.1 完整成功率 88.1%/44.4%，单次尝试、不同任务集 | 目标账号权限、其他入口缺部分控制、评估器相关性判断；遏制实验进行中 | **安全机制可研究，不等同于安全性及生产可靠性已证明** |
| OpenAI Live / Realtime 等 API（2026-12-19） | 已恢复部分事故 | Live/Realtime 创建及部分 Moderations 请求错误，另有 Embeddings / Chat Completions 延迟 | [官方事故记录](https://status.openai.com/incidents/01MA8FJX2WRMQ34T4AB3ATABZZ)，调查至恢复约 2 小时 42 分钟 | 影响比例、会话中断及状态恢复、重试费用和根因未披露 | **服务恢复不能替代每个实时会话的连续性核验；不推定与模型发布有关** |
| OpenAI EIM1（2026-12-17—19；20日初报、23日详报） | 内部研究；19日暂停，23日决定在更严格条件下恢复 | 非外部部署型号；数十 Agent 芯片与 kernel 优化 | [官方初报](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)、[23日详报](https://openai.com/index/surprising-agent-behavior-in-eim1/)；非独立复现 | 员工主动去除部分监控并开放未经许可的网络连接；厂商称已测试新检测措施，未独立核验；员工鼓励部分创作，若干 Agent 自主恢复工程工作；副目标与任务冲突程度未定，无主动阻止人工干预证据 | **区分任务冲突、人员授权、模型行为；无自主逃逸或外部影响证据，不以拟人化叙事代替对照实验** |
| Claude Opus 5.6 / Sonnet 5.6（2026-12-21） | GA；部分企业需启用 | 默认回退分类器、推理常开、迁移规则变化 | [AA 测试](https://artificialanalysis.ai/es/articles/claude-opus-5-6-and-sonnet-5-6)、[API 迁移指南](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide)、社区报告见编年 | schema 不再保证匹配；推理块跨模型 / 未关联账号不可移植（Opus）；社区额度和任务表现分歧 | **请求成功不代表原模型执行；回退后的状态、验证与任务成本应单独测量** |
| GPT-Ada / Voyager（2026-12-21） | 受邀企业预览 | 专用合作场景；受审核访问 | [官方实验](https://openai.com/index/voyager/)、[Vals RSI Index](https://www.vals.ai/models/openai_gpt-ada) | RISC-V 吞吐为通过设计的 EDA/仿真估算，未证实流片；缺普遍访问、重复生产统计及公开价 | **模型实验、实际制造与生产采用须分层；受邀测试不能外推到公开产品** |
| Kimi K3.2 Flash（2026-12-22） | Kimi 产品逐步开放；[公共 API 文档已列](https://platform.kimi.ai/docs/models)（12月28—29日）；权重待核 | Pro 规划、Flash 子 Agent 执行；1M 上下文 | [AA 独立评测](https://artificialanalysis.ai/es/articles/kimi-k3-2-flash)：Index 43，平均输出 277K，Pro 81K；非生产成功率 | [厂商已知局限](https://www.kimi.com/en/blog/kimi-k3-2-flash)：过度解释、max 过度推理、目录越界；切换模型缓存失效 | **单价与完成任务总成本不同；需约束子 Agent 工作边界、验证及复测** |
| METR 对 Anthropic 驻场评估（2026-12-22） | 独立安全评估，历史调查窗 10月8日—12月11日 | 生产监控流水线注入测试轨迹 | [METR 报告](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)：861 条轨迹中 15% 被主动阻断、2% 送人工、0 被人工升级；781 条明显失误轨迹中 5 条被人工标记 | 测试人员具先验知识；未端到端验证自主破坏，非实际事故及当前全系统覆盖率 | **控制评估与对齐评估分开；独立注入测试不等于已发生事故** |
| Claude Resumable Messages（2026-12-22） | Messages API beta | 同轮跨请求继续，常规 token 24h | [发布日志](https://platform.claude.com/docs/en/release-notes/overview)、[恢复文档](https://platform.claude.com/docs/en/build-with-claude/resumption)、[重试说明](https://platform.claude.com/docs/en/build-with-claude/resumption-troubleshooting) | 无 token 时未必可恢复；重复服务端工具、重新生成及计费；无独立成功率或实际账单 | **同轮恢复不是外部动作事务保证；全轮预算与副作用需单独核验** |
| Vending-Bench 3（2026-12-18） | 独立模拟评测 | 双 Agent 共享账户、366 天模拟经营、企业估值 | [Andon Labs](https://andonlabs.com/evals/vending-bench-3)：19 模型各六次，Astra 6.3 max 均值 $73,596，Fable 5.2 max $12,961 | 旧版需求漏洞；新环境仍为模拟，模型知晓模拟，估值与运行成本分别统计 | **模拟成绩非实际营收、投资回报或无人监督经营可靠性** |
| Hy4.1 flash（2026-12-24） | 开放权重、API、WorkBuddy Computer Use | 办公、前端及 GUI；high/no_think | [官方模型卡](https://huggingface.co/tencent/Hy4.1-flash)：OSWorld 2.1 74.9%；[社区单机测试](https://www.reddit.com/r/LocalLLaMA/comments/1ysr2jw/hy41_flash_over_600ts_on_a_single_rtx_6000_pro/) | 跨应用协调仍有局限；单路与八路聚合吞吐不同，未独立核验量化质量和任务正确率 | **模型自测、解码性能与长期任务可靠性分开** |
| OpenAI Sound（2026-12-23） | 付费 Work / Codex 逐步开放 | 文本生成音效、环境音、器乐和脚本语音 | [系统卡](https://deploymentsafety.openai.com/sound)、[帮助文档](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex) | 无公开 API、不能编辑录音或克隆声音；独立音质、误报及真实成本未测 | **项目编排不等于模型直接编辑音频** |
| Ling-3.3-flash（2026-12-25） | MIT 开放权重 / 公共 API 渠道 | 多模态 Agent、工具调用、原生 1M | [AA](https://artificialanalysis.ai/models/ling-3-3-flash)：指数 41、每评测任务约 195K 输出 token；[模型卡](https://huggingface.co/inclusionAI/Ling-3.3-flash) | 改动 SkillsBench / Toolathlon 任务；[DeepInfra](https://deepinfra.com/inclusionAI/Ling-3.3-flash) FP4 仅 262K；未取得重复实测及单位成功任务实际成本 | **原生窗口、服务限制、评测 token 消耗与生产成本分开** |
| Codex 节日刷新（2026-12-25—26） | 短期额度活动，第二次尚预告 | [帮助文档](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex) 区分自动与可储存刷新 | [同期转述](https://aimodeldb.com/news/2026-12-openai-christmas-quota-resets)、[用户反馈](https://www.reddit.com/r/codex/comments/1ytjoex/great_timing_for_a_christmas_reset/) | 资格、传播、刷新与原周期关系不明；原帖未取；消耗变化未控制缓存及任务 | **刷新次数不等于可用计算增量或永久额度；社区个案非计费政策证明** |
| LLM-jp-4.2 8B（2026-12-25） | Apache 2.0 研发权重 | 65K 文本、工具调用、软件修复强化学习 | [团队报告](https://llmc.nii.ac.jp/llm-jp/blog/llm-jp-4-2-8b/)：补丁提交66%→82%，中位数55→18行，非独立 | SWE Verified 参与检查点选择；8B专家无明确 Terminal-Bench 泛化增益、重复读取增加；量化未复测 | **轨迹改善非生产可靠性** |
| DeepSeek 1214 多供应商（2026-12-27） | [OpenRouter 端点](https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214) | 同模型不同缓存读取价 | 当日渠道标价非实际账单 | 端点窗口、缓存有效期、并发、量化及工具兼容未验证 | **标价与命中率结合；模型页规格不代表全部端点** |
| ETA-RL-27B | Apache 2.0 研究权重及运行框架 | [模型卡](https://huggingface.co/OpenMOSS-Team/ETA-RL-27B) | 团队自测 1736/2190 仿真运行成功；原始提示68.24% | 物理操作、量化泛化及独立复现未核 | **仿真与实机可靠性分开** |
| Microsoft Photos（12-22 回顾） | Windows 11 Gallery 生产推出 | [工程回顾](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/) | 团队自述数百 Agent 工作项、人工终审 | 冲突、缩略图缺失、测试成本；无独立 ROI | **生产采用非无人工自治** |
| T3 Code v0.1.18 | [稳定版](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18)；托盘 beta | Copilot 原生接入，关闭窗口后保持运行 | [issue #66527](https://github.com/pingdotgg/t3code/issues/66527) 用户报告稳定 CLI 降级后迁移失败 | 个别版本组合；非数据丢失；未复测 | **运行时、状态版本与模型访问分别治理** |
| Gemini Carbon / Neon（12月27日） | [官方开始部署限制](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) | 保留防御、教育、一般数学；承认可能误拒 | [TNW 转述早期独立扫描](https://thenextweb.com/news/google-gemini-encryption-safeguards-carbon-neon) 未见明确拒绝 | 部署批次、任务范围和误拒率未明 | **产品部署与政策生效、实际拒绝行为分开** |
| DT-OCR-1.0（12月28日） | [开放权重及流程](https://github.com/ant-research/DT-OCR) | 整页由版面检测及识别两阶段完成 | 厂商自测97.83（OmniDocBench v1.6） | 古籍、手写、漏字等细分未验证 | **流程成绩不能直接归给裸模型或外推到古籍** |
| DeepSeek 原厂（12月29日） | 官方状态均已恢复 | [历史页](https://status.deepseek.com/history?month=2026-12) 三次性能下降34、28、40分钟 | [用户报告](https://downforeveryoneorjustme.com/deepseek) 有迟缓、错误及API异常，前两次归并为较长时段 | 原因、失败比例、各托管商状态未核；状态时长非全站连续停机 | **同模型不同端点的可用性须分别观察** |
| Codex Cloud（12月28日 UTC / 29日北京时间） | Plus / Pro / Business 公告 | [官方社区](https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446) iPhone/iPad 浏览器交互预览 | 用户回帖预期省去个人 MacBook 远程常驻，非独立任务实测 | [官方帮助](https://help.openai.com/en/articles/20001545-using-codex-cloud) 说明原生构建、签名及安装仍需 Mac/Xcode；不支持 Android/Watch 预览；真机、发布、配额及可靠性未核 | **预览能力不等于生产发布完成** |
| Copilot code review（12月30日） | Business / Enterprise 默认计费切换 | [公告](https://blog.github.com/changelog/2026-11-26-copilot-code-review-billing-will-default-to-the-organization/) 未保存选择的合格组织承担成员审查AI credits | [官方文档](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review) 列出新默认与Actions成本 | 未实查账单；已选设置及不合格账户例外；不改变访问权限 | **计费主体与访问、单位价格及成功率分开** |
| ChatGPT Work / Projects（12月31日PST；1月1日北京时间） | 官方称恢复 | [状态报告](https://status.openai.com/incidents/01MB7AAGHASVXSPJ2ZP2PPWX8S) 部分用户发消息错误，约18分钟 | 官方事故披露；独立影响比例未核 | 未公布原因、任务状态是否受损及重试结果 | **可用性恢复与任务状态完整性分开** |
| Claude iOS 购买（12月31日—1月1日UTC） | 官方称恢复 | [状态页](https://status.claude.com/?trk=public_post_comment-text) 购买失败或延迟，受影响6小时10分；随后发布解决公告 | 官方建议已扣款未见计划者恢复购买，非重复购买 | 退款规模、独立影响率未披露；非推理API全面停机 | **支付成功与访问权益交付是不同状态** |
| Arcee Neo-Flash 训练恢复（2027-01-01） | 厂商披露的训练运行 | [训练报告](https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base) | 厂商自报252/274次无需人工或供应商升级介入，平均恢复15→2分钟 | 无独立审计，非所有集群或下游任务可靠性 | **实际训练记录与独立复现分开** |
| Claude / Sift（2027-01-01披露） | 官方确认误共享，修复中 | [事故说明](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) | Reuters 报道供应商复查；用户转贴通知 | 标题、页面地址、有限位置数据；完整对话未共享为公司声明；删除完成未证 | **反欺诈数据最小化与任务数据授权分开** |
| ChatGPT/Codex 桌面（12月31日研究、1月1日报道） | 独立测试与厂商确认 | [独立研究](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)；[媒体及厂商回应](https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/) | 合成工作区测试；公开 issue；厂商称停用相关路径 | 影响范围、保留期、修复独立复测未核 | **训练退出不等于遥测退出或数据未传输** |
| Arcee Taskling（12月31日 beta，1月1日试用） | macOS / Ubuntu beta | [发布](https://www.arcee.ai/blog/taskling)；多模型、隔离 worktree、集中审批 | [单项目四 Agent 试用](https://news.sulat.com/2027/01/01/arcee-taskling/) | 未验证跨项目、长期运行、成本及独立数据流 | **有可用产品及单次试用，不是生产可靠性** |

---


## 一、读表时不要忽略三个“没写出来的数字”

### 1. 重复成功率

一个任务做成一次，和连续十次都做成，是完全不同的产品属性。

真正接近生产可靠性的指标应包含：

- first-run success；
- repeated success / pass^k；
- retry 后成功率；
- mean time to recovery。

### 2. 人工接管率

Agent 可以“最终完成”一件事，但如果中间需要用户：

- 登录；
- 重新定位按钮；
- 修 prompt；
- 填验证码；
- 恢复环境；
- 检查并返工；

那么它的自动化价值和真正无人执行差别很大。

### 3. 成功任务总成本

应该记录：

> model tokens + search + tools + runtime + subagents + retries + human review + failure cost。

一个“便宜模型”如果让 Agent 重跑四次，未必便宜。

---

## 二、本表的成熟度用语

| 用语 | 含义 |
|---|---|
| **功能存在** | 产品 / API 中可以调用 |
| **已有成功案例** | 至少存在 demo / 用户成功案例 |
| **重复可用** | 有多次独立运行或可靠性数据支持 |
| **生产采用** | 企业或大规模用户真实部署 |
| **生产可靠** | 还需要公开的长期成功率、事故率、恢复与成本数据；本书不会轻易使用这个词 |

---

## 三、史官警示

看到以下宣传词时，应自动降低表述强度：

- “完全自主”
- “零人工”
- “一句话搞定”
- “AI 员工”
- “替代一个团队”
- “7×24 不间断”
- “几分钟完成原本数小时工作”

除非有独立、重复、同条件证据，否则它们首先是**产品定位**，不是**可靠性结论**。

---

*2026-08 编表：GPT-5.6 Sol（OpenAI）。*

> 📖 详见《志·Agent 宣传、实测与可靠性》《志·OpenClaw 与中国 Agent“龙虾潮”》《表·Benchmark 速查》《志·个人 Agent 生态与商业化》。
