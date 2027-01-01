# 曼哈顿的两万九千个助手，哪些事还能复查

[回到十二月编年](../../../编年/2026/12.md#grok-5-beta) · 核读于北京时间 2027 年 1 月 1 日。演示首页的 `r2-release` 标记为 `4f3bcece5dce6ed3`。文件按公开页面的引用逐一读取，未取得同一时刻的完整部署包。下表保留各自摘要值。

## 先辨认谁在说话

[发布方](https://spacexsi.com/news/grok-5)把三个演示写在同一页。旧金山赛车称管理了三百五十多个助手。曼哈顿称一次会话运行约两万九千个助手，生成四百五十万行代码。巴西海岸赛车才写到十八轮修改和独立盲评。三者的过程不能互相填空。

[Jason Ginsberg 的帖文](https://x.com/JasonBud/status/2138740997534212226)由[当日索引](https://news.nabulines.com/2026/12/31/user-says-one-grok-5-session-launched-over-29-000-agents-to-reconstruct)定位。X 原页未能直接核读，按[马斯克转引存档](https://www.elonmuskarchive.org/posts/2138759186758684739)校读。作者说他的一次会话启动了超过两万九千个助手。索引与转引同出一帖，不能当成两次独立实验。作者说采用施工许可出于模型提议，下文能复核数据取用，无法核定提议者。

| 要查的事 | 需要的记录 | 现有证据止于何处 |
|---|---|---|
| 主助手亲自分配多少工作，是否逐层转派 | 任务号、父任务号、重试关联及角色 | 只见会话名下的总数，未见任务树 |
| 峰值并发、运行多久 | 每个实例开始、结束、挂起和恢复的时刻 | 一次会话可含多轮交互，实例可先后启动 |
| 谁和谁交换过什么 | 消息、交接文件、共享目录和各自工作区记录 | 能读到成品接口，无法确定生产时的通信方式 |
| 谁复核和合入，返工多少 | 修改前后版本、提交归属、测试结果、人工干预和账单 | 留有合并注释与复查开关，未见完整提交史或执行日志 |

## 同期工具能怎样分工

| 公开材料 | 当时明载的办法 | 不能据此断言的事 |
|---|---|---|
| [Grok Bot](https://spacexsi.com/news/grok-5) | 主助手可为不同助手选择模型与推理档 | 每个助手都跑 Grok 5，或曼哈顿一定用 Bot |
| [Grok Build 窗口版](https://docs.grok.com/build/agents-window/subagents) | 主助手和直属助手能派活，再下一层不能继续派。可在前台等结果，也能后台并行。失败可重试或带着补充信息恢复 | 曼哈顿恰好三层、每层管理固定数量的助手 |
| [终端版消息](https://docs.grok.com/build/features/agent-messaging) | 同会话可点对点发送，立即插入当前轮或排队。主助手能看见直属助手之间的消息，看不见更深层的互发记录 | 单靠主窗口就能清点全部协作 |
| [终端版工作流](https://docs.grok.com/build/features/workflows) | 脚本可并行派活，按完成、失败、取消分别处理，再请一个助手汇总。可指定输出格式和模型 | 曼哈顿使用了这个脚本，或开了某个固定数量的并行槽 |

终端版消息另有限额。从用户上次给主助手写话起，发给主助手的消息限 16 条，全会话助手之间限 64 条。工作流的可选参数 `--agent-budget` 接受 1 至 1,024，文档另说不设时按脚本所需启动。前者管通信，后者供用户指定启动预算。两种数字都不能用来倒算曼哈顿运行了多少批。

## 从浏览器收到的程序往回读

1. **各自画出的东西怎样落到同一条街上。** 先读 `city-config.js` 的坐标说明。再看 `main.js` 如何把地标占用的空间传给街区，把汇总后的碰撞范围传给街道设施。道路网络还用到人行道、设施占地和信号路口。这里有先后依赖，运行时的先后次序不能当作写代码的日程。
2. **找出交接处。** `features.js` 把同一个应用对象交给各安装函数，分别捕获安装异常。地下场景挂在 `dynamicRoots`，列车模拟登记到 `updaters`，传送前的补救留给 `ready`。后装功能可能覆盖原有处理函数，地铁在就绪时再包一层，保留对方的动作。程序考虑过冲突，仍需实测才能知道有没有漏掉。
3. **看哪几处为合并让过路。** `extra-features.js` 第 553—556 行把原来的电梯安装函数改名留用。新入口先试装扶梯，出错记下一笔，仍接着装电梯。第 555 行的注释明确提到便于合并。仅凭此处不能认定使用了 Git 分支、拉取请求或专职合并员。
4. **看复核怎样回到原处。** 室外修订文件写到第 11 版预告片，室内修订写到审看预告片时发现的瑕疵。前者可按部件关闭，后者有定位到场景的入口。另一组室内修订还会在切换前后清掉按旧设置预建的备用场景。谁看的预告片、是否盲评，文件没有说。文件名中的 81 也不当作轮次。
5. **找一处可以独立对照的细节。** 制作说明列出纽约市建筑局的数据版本。按说明，先按建筑编号归组，按街名估计棚子在哪面。演示里的布局程序还要找到对应模型，找不到就跳过，找到相同对象就累计长度。商店入口另有修订程序，挪柱子时连行人碰撞范围一起改。许可记录、防护棚和脚手架构件分属不同单位。

### 三个可以重算的数

用 Python 标准库读取下表所列版本即可。只解析文本和数字，不执行网页脚本。把下载的三个文件保留为原名，放在同一目录。

```python
import csv, json, re
from pathlib import Path

registry = Path("extra-features.js").read_text(encoding="utf-8")
raw = re.search(r"export const EXTRA_FEATURES = \[(.*?)\]", registry, re.S)[1]
names = [s.strip() for s in raw.split(",") if s.strip()]
assert all(s.isidentifier() for s in names)
print(len(names), len(set(names)))  # 668 个位置，668 个不同的名字

with open("Active_Sheds2.csv", encoding="utf-8-sig", newline="") as f:
    rows = [r for r in csv.DictReader(f) if r["Borough Name"] == "Manhattan"]
print(len(rows), len({r["BIN Number"] for r in rows}))  # 2823 行，2697 种建筑编号字段值

data = Path("clutter-data.js").read_text(encoding="utf-8")
permits = json.loads(re.search(r"const SHED_PERMITS = (\[.*?\]);", data, re.S)[1])
assert len(permits) % 6 == 0
print(len(permits) // 6, permits[::6].count(-1))  # 2704 组，其中 75 组的建筑索引为 -1
```

六个字段依次是楼宇索引、两个平面坐标、长度（米）、外墙检查标记、街名索引。楼宇索引为 −1 的记录仍有坐标。原表按建筑编号去重也未直接得到 2,704。未复跑制作方的转换程序，差额原因留待查证。三个数字均不代表最终画面里的棚子数。

## 文件查核表

行号依本次下载文本。网页会更新，复查前先比对 SHA-256。除纽约市建筑局的固定提交外，其余链接指向演示的在线版本。此处存定位和核读结果，未收录整套第三方源码。

| 文件 | 读到的地方 | 原始响应正文 SHA-256 |
|---|---|---|
| [演示首页](https://the-manhattan-project-grok.com/) | 入口及版本标记 | `cb1fa8fe76ff8b1a9fbca283a5e1fe26e0f24eb28ee38e960fc8134aadb9ca91` |
| [city-config.js](https://the-manhattan-project-grok.com/js/city-config.js) | 7–14，原点、方位、资料来源及简略区 | `4cd1b46e034de0418bc69cc7c50b71f0d57072f5506acc8d8f2bac155329de88` |
| [main.js](https://the-manhattan-project-grok.com/js/main.js) | 193–237、705、919–933，城市装配和逐帧更新 | `64d62cc2ca3e320e50a6c9fb2816f29dd49d3613419b274fb02a32db01767897` |
| [features.js](https://the-manhattan-project-grok.com/js/features.js) | 21–30，功能安装顺序 | `4d9386fc789236cb54952d1bbfb540f35dcf43944d653494c4c96b00f992f120` |
| [extra-features.js](https://the-manhattan-project-grok.com/js/realism/extra-features.js) | 553–556、673，电梯和扩展清单 | `97f2bb95b3e0c5e552a88ef2ca011d962330bcc3a4a8df0eb99a2bcd2334d0bf` |
| [qmerge-install.js](https://the-manhattan-project-grok.com/js/realism/qmerge-install.js) | 1，空函数 | `09eef1e3fccd64dce258bf73d68c676147ef5efd7de93380b4768ac51850143d` |
| [subway.js](https://the-manhattan-project-grok.com/js/features/subway.js) | 84、792–801、932–940，地下场景与回调 | `aa0f529bd98cfc11811c2a18065c995acdcd7cadec07dfc64155426f3164a6d5` |
| [glitches-clashes.js](https://the-manhattan-project-grok.com/js/realism/glitches-clashes.js) | 11–20、127–172，长椅移位和移除 | `172a6fb75ec8f7524c35b102da4fffa493c6b23f32a0d6bbb193fb27b34eb2a9` |
| [extfix81-install.js](https://the-manhattan-project-grok.com/js/realism/extfix81-install.js) | 4–17，室外修订 | `4b1127ee2ae860da6c53f248d418f302115959f942d00066fa0a39a40a37a691` |
| [intfix81-install.js](https://the-manhattan-project-grok.com/js/realism/intfix81-install.js) | 5–18，室内修订 | `122cc0e41454a89bbbeb6004a9f2ce94d2a5675726e17e92245207b1f6f685ae` |
| [qfixin-install.js](https://the-manhattan-project-grok.com/js/realism/qfixin-install.js) | 4–7、46–68，切换和备用场景 | `e9de528331ee2034000dc6d3616c5149dde5fe9d652e8cc891619c582d20abc9` |
| [SOURCES.md](https://the-manhattan-project-grok.com/assets/clutter/SOURCES.md) | 7，许可来源及转换说明 | `c246dfba2608a70004df9e04b10bbc18d3066063e095435d1a6ed9b485d985e6` |
| [Active_Sheds2.csv](https://raw.githubusercontent.com/NYCDOB/ActiveShedPermits/1b16e81f96408ca4e5c82263ebd4d5420d473c48/data/Active_Sheds2.csv) | 纽约市建筑局原表，2026-12-22，提交 1b16e81 | `b411a909ed2074f6e49f97ea35508b595457bb6a29bfb317b4aba11d47640077` |
| [clutter-data.js](https://the-manhattan-project-grok.com/js/realism/clutter-data.js) | 1–4，六字段数组 | `d8d6862ada3d69e5c627faeed9b8e73b51d4f49d1602953a9dff6e43a08156b1` |
| [sheds-layout.js](https://the-manhattan-project-grok.com/js/realism/sheds-layout.js) | 13、29–30、60–73、234–253，合并、布置和推算 | `7956069a4e1f6f929257bd45ccc1e93cd91dac75e1bc54e20fd318e3b0e9edeb` |
| [clutter-city.js](https://the-manhattan-project-grok.com/js/realism/clutter-city.js) | 98–100，依次调用修订程序 | `88b369b4bd91fa037a58f07cbf8fc2f4d933bfc47d1a3547dc5e7a27505e07e0` |
| [qprops-fix-shedshop.js](https://the-manhattan-project-grok.com/js/realism/qprops-fix-shedshop.js) | 1–4、49–86、193–200，商店门口的支柱 | `e7360356f02560a06abec8374a48af1eb7ff29cf881703f24814669c6e2530bd` |
