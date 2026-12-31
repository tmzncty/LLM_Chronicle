# 半格铁锭的来历

[返回正文](../../../志/半格高的铁锭.md) · [十月](../../../编年/2026/10.md) · [十一月](../../../编年/2026/11.md) · [十二月](../../../编年/2026/12.md)

核至 2026-12-31。GitHub 的事件和提交日期用 UTC，论坛按页面显示时间。主文用同一个问题对读几个项目，没有材料表明 Horizon 仿照 Mozilla 或微软的办法行事。

## 何以认定那半格改过

1. [玩家报告的英译](https://github.com/horizon-rust/horizon/issues/19447)由智能体登记。当天[归为重复](https://github.com/horizon-rust/horizon/issues/19447#issuecomment-7065066334)。可证项目这样处理它，不能把英译当成西语原帖，或把「约一半」作为实测损失率。相近的[另一份报告](https://github.com/horizon-rust/horizon/issues/10349#issuecomment-6694242903)说铁傀儡不出现，复核者未复现。那是生成问题，与掉落物高度分开。
2. [11 月 22 日](https://github.com/horizon-rust/horizon/pull/16717#issuecomment-7082526723)的活牛试验在死亡三刻后才读数。能说明有东西掉出来，单凭那个时刻不能精确还原起点。重做测试后，[11 月 24 日](https://github.com/horizon-rust/horizon/pull/16717#issuecomment-7138214904)的记录才有加回偏移后重现差异的反向检查。
3. [GitHub 副本关闭说明](https://github.com/horizon-rust/horizon/pull/16717#issuecomment-7627197328)报的是 [525dfc15](https://github.com/horizon-rust/horizon/commit/525dfc1533e75ae6a619a4181139e3df26132321)，[问题关闭说明](https://github.com/horizon-rust/horizon/issues/16716#issuecomment-7657681265)报的是 [4a3725a5](https://github.com/horizon-rust/horizon/commit/4a3725a5889113566ce1e44ccd55f1e74963f68d)。实查后者的父提交依次为 86a7c2a4 和 525dfc15。两条记录分别指改动与合并。合并差异中，creatures/mod.rs 使用原坐标，新增 death_drop_position_tests.rs，另改凋灵之星测试等。未据合并时间推测哪个发行版到了玩家手里。
4. [第 4187 号提案](https://github.com/horizon-rust/horizon/issues/4187)的[路线图回复](https://github.com/horizon-rust/horizon/issues/4187#issuecomment-6684188108)、[第一次关闭说明](https://github.com/horizon-rust/horizon/issues/4187#issuecomment-6813363937)和[重开说明](https://github.com/horizon-rust/horizon/issues/4187#issuecomment-6850575423)分属三天。再次关闭时间取 GitHub 记录的 closed_at。两项深度测试改动与关单相邻，未发现把所有提议逐项验完的结论。12 月 27 日版本仍明列未支持字段。留待寻找同一座农场两版的操作单、预热时间、收集箱计数和现场回访。

## 复算 32 区块的记录

项目的[测试报告](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/benchmarks/perf/windows-9800x3d-5080-2026-10-29.md)说明使用 Windows 11、Ryzen 7 9800X3D 和 RTX 5080。四款模组为 Sodium、Lithium、FerriteCore、ImmediatelyFast。三个文件中种子 1234，窗口 1280 × 720，视距 32，模拟距离 12，关闭垂直同步，预热 2 秒，各重复 3 次。项目报告标题按当地日历将两天连写，文件创建字段另见[数值摘录](测量摘录.json)，沿用其 UTC 表示，未把它解读为玩家所在时区。

| 项目文件 | 启动到世界，毫秒 | 村庄 | 森林 | 海面 | 山地 | 后四项算术平均，秒 |
|---|---:|---:|---:|---:|---:|---:|
| [horizon](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/benchmarks/perf/horizon-win-9800x3d-5080-rd32.json) | 10503.454 | 3717.47 | 5455.049 | 4504.145 | 9048.431 | 5.6813 |
| [vanilla-mods](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/benchmarks/perf/vanilla-mods-win-9800x3d-5080-rd32.json) | 39248.588 | 11176.953 | 17335.638 | 12601.063 | 38513.008 | 19.9067 |
| [vanilla](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/benchmarks/perf/vanilla-win-9800x3d-5080-rd32.json) | 35424.207 | 11146.828 | 18184.002 | 13146.632 | 41846.641 | 21.0810 |

村庄至山地各栏单位均为毫秒。复算时取每份文件 metrics 中四项 chunks.*.load_ms 的 mean，相加除以 4,000。进入世界另取 startup.world_ms，没有把两段时间相加。海面两项分别取 fps.ocean.avg_fps 和 fps.ocean.low_1pct_fps 的 mean，四舍五入至整数。三份都是项目汇总数据，没有逐帧原始轨迹，不能重做分位数或声称独立复跑。报告另列置信区间，正文不作显著性判断。

## 哪一种「一样」

- **存档。** 2017 年的例子是旧主机版迁到基岩版。2021 年的例子是 Java 版自身的升级。没有把这两件事拼成 Java 存档直接转基岩的承诺。
- **整合包。** 设计页的清单是 495 个 Java 包和一份数据包。另一个装载表以文件计，42 + 333 + 121 = 496。42 项均为部分移植。「无需转入」是项目按用途做的分类。没有把它计成成功，也没有把 496 当作 496 个独立玩法。原页注明后台负载高，未取这项试验的时间与原版比较。
- **红石。** 11 月实验比的是 26.3。12 月下旬文档已改为 26.4.1。后来的工具说明只用来查实现走到了哪一步。它不能证明 11 月已能载入玩家自己的机器。
- **代价。** 目前能找到哪个环节得返工，找不到能把玩家、模组作者、维护者和智能体算在一起的工时表。也没有同一团队不用智能体重做一次的对照。

## 逐条出处

编号与正文脚注相同。以下保存定位、转述和核查范围。可取得的七个网页另记题名和响应指纹，便于比对网页版本。指纹不能恢复正文。完整网页快照待补（snapshot pending）。项目代码及数值表优先链接到所核提交，讨论串可能续写。

| 注 | 记录 | 可查位置与限制 |
|---:|---|---|
| 1 | [Horizon #19447，西语频道玩家报告的英译，11 月 21 日](https://github.com/horizon-rust/horizon/issues/19447) | 智能体转述。查 What happens 及结帖评论，未取得原频道逐字记录，也没有复测该农场。 |
| 2 | [Brendan Eich，Mozilla Development Roadmap，1998-10-26](https://www-archive.mozilla.org/roadmap/roadmap-26-oct-1998.html) | 项目路线图。对照弃用旧界面和布局引擎、沿用多数后端模块两段。 |
| 3 | [Joel Spolsky，Things You Should Never Do, Part I，2000-04-06](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/) | 争论一方。查 Netscape 例及旧函数历次修错的假想情形。 |
| 4 | [brodimus，1.3 Is coming fast!，2012-07-09](https://www.planetminecraft.com/blog/13-is-coming-fast/) | 署为 Jeb 的同期转录，有乱码。查单人与多人合并的好处、资源开销和未随版交付的模组接口。 |
| 5 | [VividerCreeper，1.3.1 UPDATES，2012-08-01](https://www.minecraftforum.net/forums/minecraft-java-edition/recent-updates-and-snapshots/377150-1-3-1-updates) | 玩家论坛首帖前两项，印证当时对本地服务器与局域网的描述。两帖可能同源。 |
| 6 | [Minecraft Forum，OldDays / NBXlite 等发布帖](https://www.minecraftforum.net/forums/mapping-and-modding-java-edition/minecraft-mods/1275907-olddays-nbxlite-spawnhuman-ssp-sspc) | 可后改的维护帖，查 SSP 小节。不能把主帖创建日当作 SSP 的发布日期。 |
| 7 | [Mojang，You made Better Together better than ever!，2017](https://www.minecraft.net/en-us/article/you-made-better-together-better-ever) | Redstone 与 Movement 两节。对照准连接、活塞时序、飞行惯性。适用情形是旧主机版转基岩版。 |
| 8 | [Mojang，Java 版快照 17w47b，2017](https://www.minecraft.net/en-us/article/minecraft-snapshot-17w47a) | 网址沿用 17w47a。查 But seriously 和 Resource packs，试验版风险不能直接推到正式版。 |
| 9 | [Minecraft，Java Edition 1.13，2018](https://feedback.minecraft.net/hc/en-us/articles/360007323492-Minecraft-Java-Edition-1-13-Update-Aquatic) | 查 Optimize World 和 data packs 两项。 |
| 10 | [Mojang，Caves & Cliffs Part II，Java 版 1.18，2021](https://www.minecraft.net/en-us/article/caves---cliffs--part-ii-out-today-java) | Upgrading of old worlds。地表、生物群系、洞穴承诺不同，补生成有条件。 |
| 11 | [Mojang，Java 版快照 24w33a，2024](https://www.minecraft.net/en-us/article/minecraft-snapshot-24w33a) | Redstone Experiments，按与电源的距离排序，等距有随机选择。 |
| 12 | [Minecraft Feedback，Java Snapshot 24w33a 讨论，2024-08-15](https://feedback.minecraft.net/hc/en-us/community/posts/28929729298317-Let-s-talk-about-Redstone-Java-Snapshot-24w33a?page=1) | 按页面所示 16:24、17:40 定位两条不同意见。匿名注册用户，未按赞数推算比例。 |
| 13 | [Mojang，Java 版 1.21.2，2024](https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21-2) | Redstone Experiments，核实仍需创建世界时选择。 |
| 14 | [Fabric，26.1.2 文档的接口迁移说明](https://github.com/FabricMC/fabric-docs/blob/main/versions/26.1.2/develop/porting/fabric-api.md) | 查官方命名替换 Yarn、需要更新旧调用的说明。 |
| 15 | [CaffeineMC，Lithium 项目说明](https://github.com/CaffeineMC/lithium) | 项目自定的兼容目标，未据此声称对所有模组实测通过。 |
| 16 | [CoreSwap 1.20.1-1.0.19-beta，2026-08-30 UTC](https://github.com/unknowbug/CoreSwap/releases/tag/coreswap-1.20.1-1.0.19-beta) | 首个 Rust 内核发布说明。查 Highlights、Known limitations，注意测试范围。 |
| 17 | [CoreSwap 1.20.1-1.0.21，2026-08-31 UTC](https://github.com/unknowbug/CoreSwap/releases/tag/coreswap-1.20.1-1.0.21) | Fixed M16。区分方块编号与全局方块状态编号。未查得受影响用户总数。 |
| 18 | [Horizon，How Horizon is built](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/docs/how-horizon-is-built.md) | 项目自述。此处据 12 月底版本，无法据此判断每一行代码作者。 |
| 19 | [SolsticeSpectrum，Horizon #4187，2026-10-30](https://github.com/horizon-rust/horizon/issues/4187) | 查 Summary、§1、Builds must be mapped by people first，属于提案。 |
| 20 | [Horizon #4187 的路线图与清理记录](https://github.com/horizon-rust/horizon/issues/4187#issuecomment-6850575423) | 按 UTC 查 11 月 6 日回复、12 日关闭说明及 13 日重开说明。 |
| 21 | [Horizon PR #12235，2026-11-08 合并](https://github.com/horizon-rust/horizon/pull/12235) | 查 Why it matters、How it was found、Caveats。测试结果为提交者自报。 |
| 22 | [Horizon #16716，2026-11-15](https://github.com/horizon-rust/horizon/issues/16716) | 智能体提交。查 Vanilla、Horizon 两节，早于西语玩家报告的转录。 |
| 23 | [Horizon PR #16717，2026-11-15](https://github.com/horizon-rust/horizon/pull/16717) | 查署名及修补描述。GitHub 副本关闭，另查合并提交。 |
| 24 | [Horizon PR #16717，11 月 22 日的游戏检查](https://github.com/horizon-rust/horizon/pull/16717#issuecomment-7082526723) | macOS 上合并测试和单独测试，另有单人游戏观察。 |
| 25 | [Horizon PR #16717，11 月 24 日的复测](https://github.com/horizon-rust/horizon/pull/16717#issuecomment-7138214904) | 查掉落表、四项测试和加回半格的反向检查。 |
| 26 | [Horizon !16717，2026-12-07 合并提交](https://github.com/horizon-rust/horizon/commit/4a3725a5889113566ce1e44ccd55f1e74963f68d) | 核阅两个父提交与文件差异。第二父提交为 525dfc1533e75ae6a619a4181139e3df26132321。 |
| 27 | [cubk，关于用 Rust 重写 Minecraft 的批评，2026-11-27](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm) | 作者站，核读修订注、CoreSwap 与 Horizon 段。网页展示修订后版本，未还原初稿。 |
| 28 | [cubk，《回应关于 Rust 性能的评论》，2026-12-06](https://cubk.cn/articles/respond-rust-related-comment) | 查讨论图形后端的段落。作者回应的是视频。 |
| 29 | [cubk，《不知为何很多人认为我是LLM Hater》，2026-12-09](https://cubk.cn/articles/short-10) | 仅用于说明作者自己的立场。 |
| 30 | [Horizon v0.2.97，Windows 三组对照，2026-10-29 至 30 日](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/benchmarks/perf/windows-9800x3d-5080-2026-10-29.md) | 项目自测。查 Setup、Results，另核原始汇总文件，详下。 |
| 31 | [Horizon，Modpacks in Horizon](https://playhorizon.dev/docs/modpacks) | 项目使用说明，查 What carries over。网页随项目更新。 |
| 32 | [Horizon，Modpacks 设计与装载实验](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/docs/modpacks.md) | 对照 44 至 45 行与 1157 至 1161 行。清单和测试各有口径。 |
| 33 | [Horizon，载入自建装置的改动，2026-12-07](https://github.com/horizon-rust/horizon/commit/383787527d11999488776a6493d16b213d6f62cf) | 核提交日期、改动说明及后续代码。 |
| 34 | [Horizon，Redstone differential tests](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/docs/parity/redstone-diff.md) | 查 63 至 67 行和 Limits。核对服务器状态、遗漏字段和实体比较范围。 |
| 35 | [Horizon，redstone_diff.py](https://github.com/horizon-rust/horizon/blob/9622633564053a2fe750704015fbd3836e451423/tools/redstone_diff.py#L485-L530) | 查 from_build 函数读取的字段，未执行游戏。 |
| 36 | [Microsoft Photos 团队，When agents write the code，2026-12-22](https://commandline.microsoft.com/photos-app-front-end-rebuilt-with-ai-agents/) | 当事团队回顾。查保留数据平台、滚动测试的第三项问题。 |
| 37 | [Horizon PR #12238，逐刻对照红石整机，2026-11-08](https://github.com/horizon-rust/horizon/pull/12238) | 提交说明明确仅增加一种测量，另见 #12235。 |
| 38 | [Horizon PR #24822，把长时间对照另列为深度测试，2026-12-15](https://github.com/horizon-rust/horizon/pull/24822) | 查测试选择器、例行检查及夜间审计的区别。 |
| 39 | [Horizon PR #24839，让测试中的水和岩浆真的流起来，2026-12-17](https://github.com/horizon-rust/horizon/pull/24839) | 复查加载时未触发流动的问题。未据此断定 #4187 的所有提议已经实现。 |

[网页题名与响应指纹](网页指纹.json) · [数值摘录](测量摘录.json)
