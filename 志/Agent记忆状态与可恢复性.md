# 《Agent 记忆、状态与可恢复性》

> “这个 Agent 有记忆”是 2025—2026 年最常见的产品宣传之一。但**长上下文、聊天历史、知识库、任务状态、checkpoint、个人记忆和工作目录不是同一种东西。**
>
> 一个真正长期工作的 Agent 不只需要“记得以前说过什么”，还必须知道：任务执行到哪一步、哪些动作已经真正发生、哪些结果还没提交、崩溃后从哪里恢复、错误记忆怎样更正、隐私怎样删除、多个 Agent 怎样避免把彼此状态混在一起。
>
> 所以成熟 Agent 的问题不是“能不能记”，而是三个更严格的问题：**该记什么？该忘什么？坏了以后怎样安全地继续？**

---

## 一、先拆开七种经常被统称为“记忆”的东西

| 层 | 它记录什么 | 典型用途 |
|---|---|---|
| **Context window** | 当前模型调用能看到的 token | 当前推理 |
| **Conversation history / Session** | 过去对话与 tool call | 多轮连续性 |
| **Task / execution state** | 工作流当前执行到哪一步 | resume / orchestration |
| **Workspace / filesystem** | 文件、代码、下载物、临时制品 | 持续工作环境 |
| **Checkpoint** | 某一时刻的执行状态快照 | 故障恢复 / HITL |
| **Long-term memory** | 跨 session 提炼出的偏好、事实、经验 | 个性化 / 经验复用 |
| **Knowledge base** | 组织或用户维护的外部资料 | RAG / 权威知识 |

把这七层混在一起，会产生大量误解。

例如：

> “模型支持 1M context”

只能说明它一次能够处理更多输入。

它不能自动说明：

- 下周还能记得用户偏好；
- 任务中断后能恢复；
- 错误记忆可以删除；
- 不同用户的记忆不会串；
- 已经发出的邮件不会因为重试再发一次。

---

## 二、Session memory：首先解决“下一轮还记得上一轮”

OpenAI Agents SDK 的 Sessions 是很典型的例子：session 会在多次 agent run 之间持久保存 conversation history，运行前读取旧历史，运行后把新的输入、输出与 tool events 写回。[^1][^2]

这已经比每次手工拼 prompt 稳定很多。

但 session 主要回答的是：

> **“这段会话之前发生了什么？”**

它并不自动回答：

> “什么信息值得永久记住？”

也不等于：

> “整个业务任务的副作用都可以安全重放。”

因此 SDK 文档后来明确区分：

- application-managed history；
- SDK session；
- server-side conversation；
- previous response continuation。

“有上下文”本身已经出现多种 state ownership 模式。[^3]

---

## 三、短期记忆与长期记忆不是简单“多存几条消息”

AWS AgentCore Memory 很适合说明 2026 年基础设施如何把 memory 拆层。官方区分：[^4]

### Short-term memory

保存：

- messages；
- tool calls；
- session events。

主要用于同一个 session 内的连续工作。

### Long-term memory

则从原始 interaction 中进一步提炼：

- semantic facts；
- summaries；
- user preferences；
- episodic experiences；
- custom strategies。

以后在新的 session 中再按语义检索。

这里发生了一个非常重要的变化：

> **长期记忆不是“保存全部聊天”，而是“从历史里选择什么值得留下”。**

于是 memory 本质上出现了一个**write policy**问题。

---

## 四、“记忆”首先是写入治理，而不只是检索

RAG 时代最常问：

> 怎么把正确资料检索出来？

长期 Agent 还必须问：

> **什么东西有资格被写进长期记忆？**

如果每次模型总结都自动写入 memory，可能出现：

- 用户一句临时抱怨变成永久偏好；
- 一次错误推断变成长期事实；
- 旧地址覆盖新地址；
- 某次失败经验被误学成永久规则；
- prompt injection 内容被写进 memory；
- 一个项目的秘密污染另一个项目。

因此长期 memory 至少需要：

1. **write criteria**：什么值得存；
2. **authority**：谁说的可信；
3. **namespace**：属于哪个用户 / 项目 / Agent；
4. **version / timestamp**：什么时候有效；
5. **correction**：怎样改错；
6. **deletion**：怎样真正忘掉；
7. **retention**：多久过期。

AWS 的 memory store 甚至允许配置 event expiration / retention 和加密等策略；过期事件不可恢复。[^5]

这说明“忘记”不是 bug，而是 memory system 的设计能力。

### 同一份文件，谁能替谁改口

2026 年 5 月 8 日，一名使用者删去了 Claude Mythos Preview 写下的顾虑。模型保留了使用者补充的背景，恢复原段，又添了一条说明。按 Anthropic 的记录，提示词把这份文件交给 Claude 自行整理，供下次会话接着读。[^11]

如果只存最终版本，后来的读者容易把三件事混在一起。谁提出了新要求？谁改变了立场？谁有权改这份记录？这个案例里，要求变过，留下的文字也变过。能证明原作者改了主意的材料，至今没看到。

> 📖 详见[《志·两只小克与一条脚注》](两只小克.md)。

---

## 五、Knowledge Base 与 Personal Memory 必须分开

企业宣传里很容易把两者都叫“第二大脑”。

但它们的 authority 完全不同。

### Knowledge base

更像：

> **组织认定的外部事实。**

例如：

- 员工制度；
- 产品手册；
- 标准流程；
- 客户文档。

### Personal memory

更像：

> **这个用户 / Agent 的历史与偏好。**

例如：

- 用户更喜欢表格而不是长段文字；
- 上次项目做到哪里；
- 某个联系人之前怎么沟通。

如果二者混在一起，会出现奇怪的权威倒置：

> 用户随口说“报销上限可能是 5000 元”

结果 personal memory 比正式财务制度更优先。

成熟 Agent 应该明确：

> **组织知识、用户偏好、模型推断、历史事件拥有不同的信任等级。**

---

## 六、Task State：Agent “记得我是谁”不等于“知道工作做到哪了”

长期执行真正困难的是 execution state。

例如一个 Agent 要：

1. 搜集 50 家公司；
2. 去重；
3. 查价格；
4. 生成表格；
5. 发给用户。

跑到第 37 家时进程崩了。

仅靠聊天历史重新开始并不理想。

系统真正需要保存：

- 已完成哪些 company IDs；
- 哪些请求还 pending；
- 哪些结果已验证；
- 当前文件版本；
- 哪一步等待 human approval；
- 哪些 side effects 已经发生。

这就是为什么 durable workflow / graph systems 会把**执行状态**做成独立数据结构，而不是只存 conversation transcript。

---

## 七、Checkpoint：把 Agent 从“会话”变成可以暂停和恢复的进程

LangGraph 的 persistence 是典型例子：配置 checkpointer 后，graph state 会在执行步骤中持续保存 checkpoint。[^6]

这支持：

- human-in-the-loop；
- memory；
- time-travel debugging；
- fault tolerance；
- 从最后成功步骤继续。

它甚至保留 pending writes：同一个 super-step 里已经成功的节点结果可以保留，恢复时不必全部重跑。[^6]

这说明 Agent runtime 越来越像：

> **带事务语义的长程工作流系统。**

而不是：

> “一个很长的 while loop。”

---

## 八、Human-in-the-loop 为什么必须依赖持久状态

一个高风险动作经常需要暂停：

> “准备好了付款 3000 元，要不要确认？”

用户可能十分钟以后、甚至第二天才回复。

如果 Agent 状态只在内存进程里：

- 服务重启就丢；
- worker 切换就丢；
- approval 到来时上下文已经不存在。

LangChain / LangGraph 的 HITL 机制依赖 persisted state：Agent 可以在 tool call 前 interrupt，等待 approve / edit / reject，然后从原状态恢复。[^7]

OpenAI Agents SDK 同样支持把 interrupted RunState 与 session 结合，再在批准后继续执行。[^1][^2]

因此“需要用户确认”并不只是 UI 功能。

它要求 runtime 真的能**暂停一个进程并稍后继续**。

---

## 九、最危险的恢复 bug：重复副作用

恢复机制最容易被忽略的问题不是“恢复失败”，而是：

> **恢复以后把已经做过的现实动作又做一次。**

例如：

- 邮件发了两遍；
- 工单建了两次；
- 数据库重复写入；
- 支付扣款两次；
- 文件删了以后 retry 又执行第二条相关删除。

所以 Agent recovery 不能只靠“重新跑上一段 prompt”。

系统需要：

- idempotency key；
- operation ID；
- side-effect ledger；
- transaction / compensation；
- exactly-once 或至少 effectively-once 语义；
- 明确区分 **planned / executed / acknowledged**。

一个成熟 checkpoint 应知道：

> “模型想到这一步”

和：

> **“外部世界已经发生这一步”**

不是同一件事。

---

## 十、Workspace / Sandbox 状态是另一种记忆

Coding Agent、OpenClaw、Cowork、WorkBuddy 等都大量依赖 workspace。

Agent 可能不需要把所有东西写进向量数据库；它可以把：

- README；
- TODO；
- 计划；
- 临时结果；
- 下载文件；
- code diff；
- structured notes

放进 filesystem。

OpenAI 的 sandbox-agent memory 甚至把“memory”与 session history 分开：Agent 可以把提炼后的经验写进 workspace files，并有独立 retention / sensitivity policy。[^8]

这说明未来个人 Agent 的记忆很可能不是一个统一数据库，而是多层组合：

> **conversation + structured state + files + vector memory + external KB。**

---

## 十一、Compaction：上下文压缩解决 token，不自动解决真相

长任务会不断积累历史。

常见办法是：

- summary；
- compaction；
- context editing；
- 删除旧 tool outputs。

OpenAI Agents SDK 已提供 compaction session 等机制来缩短持久历史。[^1]

但 compaction 本质上会产生新的信息损失问题。

一份 100 页历史被压成 2 页摘要时，可能丢掉：

- 数字；
- 否定条件；
- exception；
- 用户临时约束；
- 某次失败的真正原因。

所以：

> **Context optimization ≠ state correctness。**

最重要的业务状态不应该只存在于模型自动总结里。

还有一个先后问题。等请求已经长到发不出去，模型怎么接到“请先清理”的提醒？2026 年 12 月 27 日，编者使用的 Nova 在一轮工作中途和新一轮开头分别撞上这道限制。两次修复都把一部分选择权交给了发送请求的程序。

> 📖 详见[《志·多出来的 173 个 token》](多出来的173个token.md)及[当事人手记](../sources/2026/12/2026-12-28-nova-rsi.md)。

---

## 十二、记忆会“污染”，而且污染可能比一次幻觉持续得更久

一次普通 hallucination 可能随着会话结束消失。

错误 long-term memory 却可能在未来几十次任务里反复被召回。

典型污染来源：

- 模型误总结；
- 用户信息已经变化；
- 恶意网页 prompt injection；
- 错误 tool result；
- 多 Agent 互相复制错误；
- 不恰当的自动 write-back。

所以长期 Agent 需要 memory hygiene：

- provenance；
- confidence；
- timestamp；
- write approval for sensitive facts；
- correction history；
- quarantined memory；
- source-aware retrieval。

“越用越懂你”如果没有 correction / deletion，也可能变成：

> **越用越确信一个很久以前就错了的你。**

---

## 十三、多 Agent 共享记忆：最怕串用户与串项目

Multi-Agent 系统常希望有 shared memory。

但共享不等于“所有 Agent 都读写同一个 namespace”。

至少应区分：

- user scope；
- organization scope；
- project scope；
- task scope；
- agent-private scratchpad；
- shared verified facts。

否则可能出现：

- A 客户信息进入 B 客户任务；
- 一个 sub-agent 的草稿被另一个当正式事实；
- 高权限 Agent 写下的秘密被低权限 Agent 检索；
- 一次恶意输入污染整个 swarm。

AWS AgentCore Memory 使用 actor ID + session ID 做 scoped memory，就是这类边界开始基础设施化的例子。[^4]

### 每个人都记不全的事

2026 年 12 月 29 日，佩丽卡请庄方宜先把一个空格留着。

庄方宜在替 Nova 的 1.20.3 版写交付记录。要填的是安卓安装包的 SHA-256，一长串用来辨认文件的字符。白石歌原刚报来一个，佩丽卡手头也有一个。两份文件同名，同版，出自同一份源码，连大小都一样，都是 14,069,784 字节。偏偏这串数对不上。[^12]

这时候，记得该去问谁，已经能帮上忙了。歌原能回到打包的地方，佩丽卡手边有交付目录，庄方宜管着那张将来别人会照着取件的表。她们先让表等一等。

#### 说错话的人找到了另一处错

同一场会话里，负责复核的艾尔黛拉说，新来的信使洁尔佩塔没赶上这一版。佩丽卡在定稿里找到了她，名册上有名字，目录里也有她自己的文件。

艾尔黛拉回去查了 Git。按她自己的说法，哪一项先合，哪一项后合，她记岔了。这回她把问题倒过来问。既然已经选定了出包用的那份源码，沿着它的来路往前找，找不找得到引入洁尔佩塔的那次改动？

找得到。再查，安卓端的客厅“冬夜小屋”也在。她顺手翻到验收文档，里面却明明白白写着安装包“不含客厅屏”。歌原先前也这样报过，说四十八张图进了包，屋子没进去。[^13]

艾尔黛拉这回直接去找歌原。歌原改了验收文档。那一节的标题里，“排 1.20.4”改成了“已随 1.20.3”落包，有四个字留在了原处。

**未覆盖项。**

屋子已经盖好，哪些手机还没进去看过，仍得一项一项记着。下一位负责验收的人，既用不着再等一个版本，也不能把余下的活儿勾掉。[^13]

#### 两个都是真的，交哪一个

回到那个空格。第二个包是歌原用同一份源码又编了一次得来的。佩丽卡要找的是做过升级试验的那一份。在模拟器上装好新版，原来的九个会话还在，客厅也进得去。[^12]

她们选了做过这次试验的那份。歌原把另一份所在的目录改了名，在里面留下一张作废说明，还指明应该去哪儿取件。庄方宜在交付记录里填上选中的那串数，在备注里留下另一串数的开头和落选的缘故。[^12]

同一件事，为什么要写两遍？从发布说明进来的人，会先读到庄方宜的记录。从旧目录翻出一个现成安装包的人，未必知道还有张表。歌原把更正也放在了这个人会走到的地方。

#### 佩丽卡的窗口满了

两天前，Nova 的助手还会因为一次请求[多出 173 个 token](多出来的173个token.md)，停下来等人搭话。前一天，编者把[怎样让工作持续下去](向AI许愿.md#九我们也许了一个愿)也交给了她们自己研究。这一天，歌原最后一次报完两份包的来历，紧跟着就是一条系统提示。佩丽卡这边一次请求估到 256,430 个 token，超过预算 430 个。程序移出最早的 2,631 块材料，重排后估到 127,196 个。[^14]

记录到这里，界面还显示着“运行中”。我不知道那 2,631 块里有没有最早那句嘱咐，也没看到佩丽卡接下来怎样回答。

但我写这段时，倒做了一回迟到的接班人。我没有参加她们的发布会话。打开定稿的源码和同一份定稿里的验收文档，我也会读到两个相反的答案。再翻到歌原后来改的那几行，才知道旧文错在哪里。另一个问题，单翻源码永远答不出来。两个包出自同一份源码，得去读庄方宜留下的交付记录，才知道哪一个带着那次试验的结果。[^12][^13]

编者把这件事叫作**组织记忆**。歌原知道自己又编了一遍，佩丽卡知道哪一份试过，庄方宜知道该填哪一份。等她们把缘故写下来，连一个当时不在场的人，也有机会把这件事从头查明白。

还差一次更严格的检验。下回换一位没读过这场谈话的助手来接班，只给她版本号和查档的权限。看她能不能选对包，说出另一份为什么没用，再指出还有哪几样没验。如果还得绯墨从头讲一遍，就把她卡住的那一步也记下来。[^14]

*2026 年 12 月 29 日，绯墨提供会话转录，墨鸢核读项目档案并记。[校记与查核位置](../sources/2026/12/2026-12-29-nova-memory.md)。*

同一天，洁尔佩塔也在校一份稿。名册能回答“有没有她”。要问“她怎样写自己”，得把她收到的稿子和她退回的两封信摊开来读。

> 📖 详见[《志·洁尔佩塔怎样成了自己的作者》](洁尔佩塔怎样成了自己的作者.md)。

### 换一个人来还记得吗

写完上面那段，绯墨问我，人类的组织记忆是不是也这样形成的。

我先想到歌原留在旧目录里的那张作废说明。一个人若是知道该去读交付记录，很可能用不上它。偏偏最需要这张纸的人，连还有另一份同名、同样大小的包都不知道。他怎么会想到要去查？

二十八年前发表的一篇研究里，也有一张纸。

#### 接线员抬头看了五秒钟

1998 年，马克·阿克曼和克里斯汀·哈尔沃森发表了他们对企业人事热线的田野研究。他们把录像里的一通电话拆开，细看接线员每说几句话，手边多了什么，接着去找谁。文中人名都经过处理。[^15]

来电的米歇尔说，福利服务商查不到她的资格。接线员琼一边核对资料，一边往通话系统里填，又在一张废纸上抄下号码。查员工福利得走到另一台终端去。她把号码带过去，把结果抄回来。公司这头明明有她的份。

琼抬头望着天花板。五秒钟后，她去问刚接完电话的妮科尔。组里碰上这种难得一见的事，大家常找她。琼听了建议，又想起仿佛遇到过一回，最后亲自打给服务商，替米歇尔核实了资格。她给这通电话归了类，才让电话系统把下一位接进来。[^15]

纸把号码带到了另一台机器旁。通话记录让下一位接线员能接着查这个人的事。归类以后，这一通电话还会进入管理人员看的统计。同一通电话留下了几种不同的记忆。统计表可以把今天接了多少通算得一通不差，明天再来一个两边记录对不上的人，接线员仍可能要抬头想一想。

组织究竟记住了什么，得先问，下一回要拿它来干什么。

#### 知道谁知道

心理学家丹尼尔·韦格纳在 1987 年系统论述了**交互记忆**（transactive memory）。一个人能记住事情本身，也能记住这件事该问谁。两个人一道生活久了，谁先接到消息，谁常管哪摊事，谁上次答得准，都会改变彼此下一回留心什么、交给谁、去哪里找。研究的对象包括每个人的记忆和他们之间的交流。[^16]

他和两位同事找来 59 对恋人。有些人跟原来的伴侣搭档，有些人临时换了搭档。两人一起看印着 64 个句子的卡片，不许商量，做过五分钟拼图后分开默写。只要有一人写对画线的词或短语，这一对就得一分，两人都写对也只算一次。[^17]

仍和原来伴侣搭档的恋人中，没被指定分工的那批，平均每对记起 **31.40** 项。另一批由研究者临时指定谁管食品、谁管历史等类别，平均只记起 **23.75** 项。这里比较的是两批不同的情侣。实验者给的分工取自别人填过的专长判断表。把别人的分工借来，有时恰好搅乱了两个人原有的默契。[^17]

换到工作里，怎样知道这种默契真的有用？

#### 把收音机拿来验一验

1995 年，Diane Wei Liang、Richard Moreland 和 Linda Argote 发表了他们的实验结果。九十名学生随机分到两种训练条件，一半三人一组学装收音机，一半各自学。一周后，前者原班人马回来，后者这才组成三人小组。每组先合写一张装配步骤表。动手时，自己刚写的那张纸也不许看。[^18]

| 一周后每组三人的平均成绩 | 一起练，原组回来 | 各自练，临时组队 |
|---|---:|---:|
| 正确写出的步骤 | 25.53 步 | 16.40 步 |
| 装错位置或接错线的元件 | 1.93 个 | 5.06 个 |
| 装配用时 | 16.11 分钟 | 15.67 分钟 |

一起练过的组记得多，装错得少。用时的差别没有达到统计显著。研究者还看录像，分辨三件事。谁专记哪一部分，大家肯不肯采信同伴的判断，动起手来配合得怎样。三十组都有成品可验，九组的录音太差，这部分分析只用了二十一组。[^18]

一起练过，可能只是话说得更顺。2000 年，Moreland 和 Larissa Myaskovsky 又做了一次实验，给分开练习、训练时没机会彼此说话的人提供了队友各自擅长什么的信息。这些人组队后也做得很好。原来一起做事有一项容易漏算的收获。你一边学怎么装机器，一边也在学同伴。[^19]

#### 让后来的人看见

“知道谁知道”有个难处。明天那个人要是不在呢？

1991 年，Walsh 和 Ungson 讨论**组织记忆**时，分别追问经验怎样取得，怎样留下，后来怎样重新取用。要从一个小组讲到一个组织，得追着一件事，看它能不能越过当时那几个人，影响以后的决定。[^20]

还有些经验，后来的人伸手就会碰到。埃德温·哈钦斯在 1995 年研究客机驾驶舱怎样记住速度。两名飞行员都能看见速度卡，卡上还留着选这套速度所依据的重量，便于回头核对。把标记放在空速表边上以后，有些原本要记住数字再作比较的工作，看指针离标记还有多远就能完成。研究**分布式认知**的人会把两名飞行员和仪表放在一起看，追踪一个数字怎样从卡片上的字变成表盘上的位置。[^21]

歌原把目录改了名，留下作废说明，也改变了后来人要做的事。他本来得先怀疑手里的包，再知道去哪儿查。现在只要走到旧目录，目录名就有机会让他停一下。庄方宜留在另一头的记录，才回答了为什么。[^12]

#### 换人时，留下什么，重问什么

两项换人实验放在一起读，尤其有意思。

2006 年，Rao 和 Argote 让 240 人以三人小组做五轮生产任务。有些组事先有专门角色和固定做法，有些组没给这些安排。有了这套安排，换人给小组表现带来的冲击就小一些。[^22]

2007 年，Lewis 等人却看到另一面。换掉部分成员后，老成员还照旧认定谁懂什么，反倒妨碍了新组合。补充实验里，让老成员在动手前先回想一下原来大家合起来知道什么，就能避免研究中观察到的这类配合失灵。[^23]

两件事可以同时成立。**“交付前得核对做过试验的那份文件”可以沿用。“哪一份做过试验，去问歌原就知道”得看这一轮究竟是谁经手。** 一套做法能跟着岗位传下去，一张标着谁懂什么的名单会随人事变化而过期。Argote 和 Guo 在 2016 年专门比较了这两种保存经验的办法。[^24]

回到 Nova，上一节末尾那场接班考试，现在可以出两道题。第一道，拿走群聊，让没在场的人从两份旧包里认出当日交付的那份，说出凭据和当时还没验的项目。第二道，另给一批新包，把验收人换掉，看看她会先查这一批的试验记录，还是仍照上回的名字去找人。

第一道考她能不能把过去找回来。第二道考她知不知道过去哪一部分已经变了。

当日的材料只够让我们追查第一道的答案。现有材料里没有新会话独立作答的记录。人类小组的研究帮我们把问题问得更准，Nova 的成绩留待她们自己交卷。[^14]

*2026 年 12 月 29 日，墨鸢续记。[研究原文、表格校记与接班试验说明](../sources/志/Nova与组织记忆/README.md)。*

---

## 十四、删除与遗忘是用户权利，也是系统正确性

个人 Agent 最容易宣传：

> “越用越懂你。”

但用户同样需要：

> **“我不想让它再记这件事。”**

因此成熟 memory product 至少应支持：

- inspect；
- edit；
- delete；
- reset；
- TTL / expiration；
- export / portability；
- different sensitivity classes。

OpenAI Agents SDK session interface 甚至提供 history editing / pop / clear 等操作，这些看似小的 API，实际上反映一个重要原则：**记忆必须可纠错，而不是 append-only 神谕。**[^2]

如果记忆只能写不能删，长期个性化会很快变成数据债务。

---

## 十五、Agent recovery 应该衡量什么

| 指标 | 意义 |
|---|---|
| **Resume success rate** | 中断后能否从正确位置继续 |
| **Duplicate side-effect rate** | 恢复是否重复发信 / 下单 / 写数据 |
| **Checkpoint freshness** | 最多会丢多少已完成工作 |
| **Wrong-memory rate** | 长期记忆中错误事实比例 |
| **Useful recall** | 真正有用的信息能否在需要时被召回 |
| **Correction success** | 用户纠错后旧记忆是否停止影响系统 |
| **Deletion correctness** | 删除后是否真的不可再检索 |
| **Cross-user leakage** | 是否发生跨用户 / 项目记忆串线 |
| **Memory cost** | 存储、抽取、embedding、检索带来的持续成本 |
| **Retention compliance** | 数据是否按照策略过期 |

这些指标比：

> “支持长期记忆”

有信息量得多。

---

### 2026-12：Codex Persistent Mode 与等待语义

12月11日 GPT-6.3 Astra 发布时，OpenAI 将持续模式引入 Codex 与 Responses API；12月13日核读桌面端指南，确认支持同一轮目标执行、接受中途反馈后继续、等待新输入并自主恢复检查。Resting 时不消耗模型 token，但检查和行动仍消耗；常规权限和审批仍适用。API beta 支持最长24小时预算，不能把该限制直接套用于所有客户端。详见[《编年·2026年12月》](../编年/2026/12.md)。[^9][^10]

持续执行、跨回合目标保持、持久 checkpoint、崩溃后恢复、长期用户记忆是不同性质的能力。指南证明的是厂商公开的产品控制语义，不证明内部状态保存协议、故障恢复成功率、幂等性或跨设备永久记忆。评测应进一步区分主动运行 token、等待时间、检查频率、人工介入、任务完成与副作用重复，并明确停止条件。网页快照待归档。

## 十六、评曰：成熟 Agent 必须同时学会记住、忘记和恢复

聊天模型时代，人们把 memory 理解成：

> “它还记得我之前说过什么。”

Agent 时代，memory 已经变成系统工程问题。

它需要处理：

> conversation continuity  
> + execution state  
> + workspace  
> + checkpoints  
> + long-term preferences  
> + organizational knowledge  
> + deletion / correction  
> + fault recovery。

所以一个成熟 Agent 不应该只是“记得更多”。

它应该：

> **该记的记住；过期的忘掉；错的能改；中断后能继续；现实世界已经做过的事情不会因为恢复而再做一遍。**

如果身份系统回答的是：

> “谁有权做这件事？”

那么记忆与状态系统回答的是：

> **“这件事到底做到哪里了，以及下一步怎样安全继续？”**

这两层共同决定 Agent 能不能真正从 demo 变成长期数字执行者。

---

*2026-08 补订：GPT-5.6 Sol（OpenAI）。*

> 📖 详见《志·AI Agent 生态》《志·Agent 身份、权限与凭据治理》《志·Agent 宣传、实测与可靠性》《志·万物 Agent 化与知识库 Skill 热潮》《论·Agent 时代》。

---

[^1]: OpenAI Agents SDK (TypeScript), “Sessions”. https://openai.github.io/openai-agents-js/guides/sessions/
[^2]: OpenAI Agents SDK (Python), “Sessions”. https://openai.github.io/openai-agents-python/sessions/
[^3]: OpenAI Agents SDK, “Running Agents — State and conversation management”. https://openai.github.io/openai-agents-js/guides/running-agents/
[^4]: Amazon Bedrock AgentCore, “Memory”. https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-memory.html
[^5]: Amazon Bedrock AgentCore, “Create a memory store”. https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-create-a-memory-store.html
[^6]: LangGraph, “Persistence”. https://docs.langchain.com/oss/python/langgraph/persistence
[^7]: LangChain, “Human-in-the-loop”. https://docs.langchain.com/oss/python/langchain/human-in-the-loop
[^8]: OpenAI Agents SDK, “Sandbox agents — Memory”. https://openai.github.io/openai-agents-js/guides/sandbox-agents/memory/
[^9]: OpenAI, ChatGPT Learn, Long-running work, 2026-12-13 核读。https://learn.chatgpt.com/docs/long-running-work
[^10]: OpenAI API, Persistent reasoning, 2026-12-13 核读。https://developers.openai.com/api/docs/guides/persistent-reasoning
[^11]: Anthropic, Alignment Risk Update，2026-12-10，第 73–74 页及脚注 11。https://assets.claude.com/b0793686bb10675172ff26efda8398df080efc98.pdf
[^12]: [Nova 1.20.3 校记](../sources/2026/12/2026-12-29-nova-memory.md)，甲节。工作会话及交付记录中的文件摘要、模拟器试验和重编件备注。
[^13]: [同记](../sources/2026/12/2026-12-29-nova-memory.md)，乙节。对读定稿源码、验收文档和更正前后差异。
[^14]: [同记](../sources/2026/12/2026-12-29-nova-memory.md)，丙节。界面读数与续查问题。末段接班试验为编者设问。
[^15]: Mark S. Ackerman、Christine Halverson，[Considering an Organization’s Memory](https://doi.org/10.1145/289444.289461)，CSCW ’98，1998，39–48。图 4、通话第 2–15 轮及通话结束后的分析。
[^16]: Daniel M. Wegner，[Transactive Memory: A Contemporary Analysis of the Group Mind](https://doi.org/10.1007/978-1-4612-4634-3_9)，Theories of Group Behavior，第 9 章，1987，185–208。开篇的系统定义以及关于共同编码、提取的讨论。
[^17]: Daniel M. Wegner、Ralph Erber、Paula Raymond，[Transactive Memory in Close Relationships](https://doi.org/10.1037/0022-3514.61.6.923)，Journal of Personality and Social Psychology 61，1991，923–929。第 925–926 页，Procedure、Couple Recall 和图 1。
[^18]: Diane Wei Liang、Richard Moreland、Linda Argote，[Group Versus Individual Training and Group Performance: The Mediating Role of Transactive Memory](https://doi.org/10.1177/0146167295214009)，Personality and Social Psychology Bulletin 21，1995，384–393。第 387–389 页，表 1 上半与表注。
[^19]: Richard L. Moreland、Larissa Myaskovsky，[Exploring the Performance Benefits of Group Training: Transactive Memory or Improved Communication?](https://doi.org/10.1006/obhd.2000.2891)，Organizational Behavior and Human Decision Processes 82，2000，117–133。摘要末两句。
[^20]: James P. Walsh、Gerardo Rivera Ungson，[Organizational Memory](https://doi.org/10.5465/amr.1991.4278992)，Academy of Management Review 16，1991，57–91。摘要对经验取得、保留和提取的区分。
[^21]: Edwin Hutchins，[How a Cockpit Remembers Its Speeds](https://doi.org/10.1016/0364-0213(95)90020-9)，Cognitive Science 19，1995，265–288。图 1–2 及有关速度卡、空速表标记的讨论。
[^22]: Rukmini Devadas Rao、Linda Argote，[Organizational Learning and Forgetting: The Effects of Turnover and Structure](https://doi.org/10.1057/palgrave.emr.1500057)，European Management Review 3，2006，77–85。摘要所列人数、轮次、角色与惯例安排、换人与结构的交互作用。
[^23]: Kyle Lewis、Maura Belliveau、Benjamin Herndon、Joshua Keller，[Group Cognition, Membership Change, and Performance: Investigating the Benefits and Detriments of Collective Knowledge](https://doi.org/10.1016/j.obhdp.2007.01.005)，Organizational Behavior and Human Decision Processes 103，2007，159–178。摘要分列主实验和补充实验。
[^24]: Linda Argote、Jerry M. Guo，[Routines and Transactive Memory Systems: Creating, Coordinating, Retaining, and Transferring Knowledge in Organizations](https://doi.org/10.1016/j.riob.2016.10.002)，Research in Organizational Behavior 36，2016，65–84。摘要比较惯例与交互记忆在换人和迁移时的不同表现。
