# 《忘了密码以后》校记

[回正文](../../../志/忘了密码以后.md) · [来源索引](index.json) · [132 份记录的字段摘录](records.json)

底本为 2027 年 1 月 1 日收到的《2026 IT 运维教程（节选）》转录，末署 `#MaintainerGuide@acgdaily`。未核首发时间、作者与后续修订。保存栏目、行序、原号、合列和重出，省去外链目录。下表短语为编者校记，非原文。网页资料的题名和地址见来源索引，未取得的整页快照标为待补。

本次摘存了[年度统计的两行](stack-watch-years.html)、[同季度的比较](safeguard-quarter.html)与[微软的年龄统计原句](microsoft-age.html)。均为局部摘录，抓取时响应与摘录文件的摘要分列于索引。

## 怎样复算

以 [CVE List 固定版本](https://github.com/CVEProject/cvelistV5/tree/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7)（2027-01-01 10:08:49 UTC）为准。逐一读取 CVE JSON，确认文件内编号与所求编号一致，取状态、登记方、首次发布日期的日期部分和文件标识。下表每个编号链接到该版本中的原记录。审读产品及说明，不运行验证程序，不凭刊登认定利用后果。官方记录日后可能修订。

- 130 行中 126 行给出数字编号，拆行内合列多 10 次，得 136 次。Apache 一号重出一次，macOS 三号各重出一次，余 132 号。全部为 PUBLISHED。另四行的横杠表示原文 UNASSIGNED。
- 132 号按编号年份分为 2016 年 1、2022 年 2、2024 年 1、2025 年 2、2026 年 126。按记录发布日期分为 2016 年 1、2022 年 1、2024 年 2、2025 年 2、2026 年 126。发布日不能代替缺陷引入日。
- 对 Linux 栏 46 号的完整 CNA 描述检索 AI、LLM、语言模型及工具名称，逐处回读确认语义。限定 2026 年的 41 个内核号，其中 39 个由 Linux 登记，微软和 Red Hat 各登记 1 个。7 个有明文，另 6 个有补证。补证逐项见[正文](../../../志/忘了密码以后.md)，不把补丁写作自动算作发现。空白仅表示本次未计入，其他栏目未做 AI 归因。
- 下面保留错误年份以便校对。未指出冲突的行也只代表查到对应记录。原帖的别名、环境、攻击链、具体权限及版本范围没有逐项获得独立确认。

## Linux

| 行 | 原号与记录 | 校记 | AI 参与出处 |
|---:|---|---|---|
| 1 | [CVE-2016-5195](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2016/5xxx/CVE-2016-5195.json) | Dirty COW · 内核内存管理 |  |
| 2 | [CVE-2022-0847](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2022/0xxx/CVE-2022-0847.json) | Dirty Pipe · 内核管道 |  |
| 3 | [CVE-2022-2602](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2022/2xxx/CVE-2022-2602.json) | io_uring · 记录到 2024 年才发布 |  |
| 4 | [CVE-2026-31431](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/31xxx/CVE-2026-31431.json) | Copy Fail · 内核，Theori 另有说明 | Theori |
| 5 | [CVE-2026-43121](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43121.json) | io_uring · 竞争条件 |  |
| 6 | [CVE-2026-43284](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43284.json)、[CVE-2026-43500](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43500.json) | Dirty Frag · 两号合列 |  |
| 7 | [CVE-2026-46300](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/46xxx/CVE-2026-46300.json) | Fragnesia · 网络栈 | SC Media |
| 8 | [CVE-2026-46333](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/46xxx/CVE-2026-46333.json) | 记录归在内核 ptrace，非 OpenSSH 自身公告 |  |
| 9 | [CVE-2026-31635](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/31xxx/CVE-2026-31635.json) | DirtyCBC · 内核 RxRPC |  |
| 10 | [CVE-2026-43494](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43494.json) | PinTheft · 内核 RDS | V12 引文 |
| 11 | [CVE-2026-43503](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43503.json) | DirtyClone · 网络栈 |  |
| 12 | [CVE-2026-46331](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/46xxx/CVE-2026-46331.json) | pedit · 内核网络调度 |  |
| 13 | [CVE-2026-46242](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/46xxx/CVE-2026-46242.json) | Bad epoll · 内核事件通知 |  |
| 14 | [CVE-2026-145930](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/145xxx/CVE-2026-145930.json) | Dirty Wrap · TLS | 记录明写 |
| 15 | [CVE-2026-157839](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/157xxx/CVE-2026-157839.json) | TCP 地址族问题之一 |  |
| 16 | [CVE-2026-157840](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/157xxx/CVE-2026-157840.json) | TCP 地址族问题之二，AI 仅明确涉及变体 | 记录明写 |
| 17 | [CVE-2026-146221](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/146xxx/CVE-2026-146221.json) | TCP 与 MPTCP | 记录明写 |
| 18 | [CVE-2026-157797](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/157xxx/CVE-2026-157797.json)、[CVE-2026-157796](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/157xxx/CVE-2026-157796.json) | MPTCP · 两份记录说到数据重复，不能据此认定提权 | 记录明写 |
| 19 | [CVE-2026-143152](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/143xxx/CVE-2026-143152.json) | TCP · 序列处理 |  |
| 20 | [CVE-2026-23240](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/23xxx/CVE-2026-23240.json) | 内核 TLS · 竞争条件 |  |
| 21 | [CVE-2026-80521](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/80xxx/CVE-2026-80521.json) | AF_UNIX · depthfirst 补证 | depthfirst |
| 22 | [CVE-2026-53359](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/53xxx/CVE-2026-53359.json) | Januscape · KVM |  |
| 23 | [CVE-2026-99999](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/99xxx/CVE-2026-99999.json) | PwnEscape · 修复归 IPv4，研究者讨论虚拟化影响 |  |
| 24 | [CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43499.json) | GhostLock · rtmutex |  |
| 25 | [CVE-2026-68169](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/68xxx/CVE-2026-68169.json) | MPTCP · 内核路径 |  |
| 26 | [CVE-2026-99460](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/99xxx/CVE-2026-99460.json) | MPTCP · 引用管理 |  |
| 27 | [CVE-2026-136270](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/136xxx/CVE-2026-136270.json) | glibc 用户态，剔出内核口径 |  |
| 28 | [CVE-2026-80530](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/80xxx/CVE-2026-80530.json) | XFSTango · XFS | Corvus AI |
| 29 | [CVE-2026-64600](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/64xxx/CVE-2026-64600.json) | RefluXFS · XFS |  |
| 30 | [CVE-2026-43502](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43502.json) | ZcopyReaper · RDS |  |
| 31 | [CVE-2026-62840](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/62xxx/CVE-2026-62840.json) | 微软登记 Linux 内核本地提权 |  |
| 32 | [CVE-2026-17523](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/17xxx/CVE-2026-17523.json) | Red Hat 登记内核 CAN，原帖特定版本和后果另证 |  |
| 33 | [CVE-2026-146388](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/146xxx/CVE-2026-146388.json) | TUN · 内核生命周期问题 |  |
| 34 | [CVE-2026-43074](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43074.json) | epollution · 内核事件通知 |  |
| 35 | [CVE-2026-31554](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/31xxx/CVE-2026-31554.json) | futex · 记录明载 LLM，标题所称具体情形另证 | 记录明写 |
| 36 | [CVE-2026-23278](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/23xxx/CVE-2026-23278.json) | nf_tables · 对象管理 |  |
| 37 | [CVE-2026-23111](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/23xxx/CVE-2026-23111.json) | nf_tables · 记录明确提及本地提权 |  |
| 38 | [CVE-2026-23231](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/23xxx/CVE-2026-23231.json) | nf_tables · 对象生命周期 |  |
| 39 | [CVE-2026-64564](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/64xxx/CVE-2026-64564.json) | SCTP · 传输对象 |  |
| 40 | [CVE-2026-143534](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/143xxx/CVE-2026-143534.json) | SCTP · 关联对象 | 记录明写 |
| 41 | [CVE-2026-74580](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/74xxx/CVE-2026-74580.json) | Vghost · vhost | Corvus AI |
| 42 | [CVE-2026-41054](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/41xxx/CVE-2026-41054.json) | haveged 用户态服务，剔出内核口径 |  |
| 43 | [CVE-2026-98248](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/98xxx/CVE-2026-98248.json) | arm64 · 每 CPU 数据 |  |
| 44 | [CVE-2026-90177](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/90xxx/CVE-2026-90177.json) | BPF · 类型检查 |  |

## Windows

| 行 | 原号与记录 | 校记 |
|---:|---|---|
| 1 | [CVE-2026-40369](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/40xxx/CVE-2026-40369.json) | Windows 内核 |
| 2 | [CVE-2026-68820](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/68xxx/CVE-2026-68820.json)、[CVE-2026-61348](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/61xxx/CVE-2026-61348.json)、[CVE-2026-70307](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/70xxx/CVE-2026-70307.json) | WinSock AFD · 三号 |
| 3 | [CVE-2026-62832](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/62xxx/CVE-2026-62832.json) | 用户配置文件服务 |
| 4 | [CVE-2026-81963](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/81xxx/CVE-2026-81963.json) | 更新栈 |
| 5 | — | MiniPlasma · 后续报道关联旧号，未加计 |
| 6 | [CVE-2026-69840](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/69xxx/CVE-2026-69840.json) | 证书组件 |
| 7 | [CVE-2026-122537](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/122xxx/CVE-2026-122537.json) | NTFS |
| 8 | [CVE-2026-68834](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/68xxx/CVE-2026-68834.json) | NTFS |
| 9 | [CVE-2026-85880](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/85xxx/CVE-2026-85880.json) | ALPC |
| 10 | [CVE-2026-137213](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/137xxx/CVE-2026-137213.json) | Windows 内核 |
| 11 | [CVE-2026-50343](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/50xxx/CVE-2026-50343.json) | 安装服务 |
| 12 | [CVE-2026-69433](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/69xxx/CVE-2026-69433.json) | 错误报告 |
| 13 | [CVE-2026-66804](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/66xxx/CVE-2026-66804.json) | 跨设备服务 |
| 14 | [CVE-2026-62737](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/62xxx/CVE-2026-62737.json) | Windows 内核 |
| 15 | [CVE-2026-83690](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/83xxx/CVE-2026-83690.json) | Windows 内核 |
| 16 | [CVE-2026-21519](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/21xxx/CVE-2026-21519.json) | 桌面窗口管理器 |
| 17 | [CVE-2026-33825](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/33xxx/CVE-2026-33825.json) | Defender |
| 18 | — | SignDrop · 转帖未给号 |
| 19 | [CVE-2026-85868](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/85xxx/CVE-2026-85868.json) | CLFS |
| 20 | [CVE-2026-85870](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/85xxx/CVE-2026-85870.json) | CLFS |

## macOS

| 行 | 原号与记录 | 校记 |
|---:|---|---|
| 1 | [CVE-2026-112445](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/112xxx/CVE-2026-112445.json) | macOS · 权限 |
| 2 | [CVE-2026-113929](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/113xxx/CVE-2026-113929.json) | macOS · 逻辑 |
| 3 | [CVE-2026-39875](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/39xxx/CVE-2026-39875.json) | macOS · 权限 |
| 4 | [CVE-2026-0299](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/0xxx/CVE-2026-0299.json) | GlobalProtect · 跨平台第三方软件 |
| 5 | [CVE-2026-0246](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/0xxx/CVE-2026-0246.json) | Prisma Access Agent · 跨平台第三方软件 |

## 苹果手机管家

| 行 | 原号与记录 | 校记 |
|---:|---|---|
| 1 | [CVE-2026-43689](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/43xxx/CVE-2026-43689.json) | Apple 多平台，含 iOS |
| 2 | — | Chollima · 演示名称，转帖未给号 |
| 3 | [CVE-2026-112705](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/112xxx/CVE-2026-112705.json) | Apple 写系统意外终止，提权另证 |
| 4 | [CVE-2025-31277](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2025/31xxx/CVE-2025-31277.json) | 组件错配 · Apple 列 WebKit |
| 5 | [CVE-2026-20700](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/20xxx/CVE-2026-20700.json) | 组件错配 · Apple 列 dyld |
| 6 | [CVE-2026-132409](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/132xxx/CVE-2026-132409.json) | Apple 多平台，含 iOS |
| 7 | [CVE-2026-28951](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/28xxx/CVE-2026-28951.json) | Apple 多平台，含 iOS |
| 8 | [CVE-2026-64747](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/64xxx/CVE-2026-64747.json) | Apple 多平台，含 iOS |
| 9 | [CVE-2026-28858](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/28xxx/CVE-2026-28858.json)、[CVE-2026-132377](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/132xxx/CVE-2026-132377.json) | 两号均涉及 iOS，后果分开看 |
| 10 | [CVE-2026-20631](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/20xxx/CVE-2026-20631.json) | 平台错配 · 记录只列 macOS，公告为 PackageKit |
| 11 | [CVE-2026-145421](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/145xxx/CVE-2026-145421.json) | 多平台，未由记录单独确认 root |
| 12 | [CVE-2026-112445](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/112xxx/CVE-2026-112445.json) | 与 macOS 栏重复，记录只列 macOS |
| 13 | [CVE-2026-113929](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/113xxx/CVE-2026-113929.json) | 与 macOS 栏重复，记录只列 macOS |
| 14 | [CVE-2026-39875](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/39xxx/CVE-2026-39875.json) | 与 macOS 栏重复，记录只列 macOS |

## 免费运维服务

| 行 | 原号与记录 | 校记 |
|---:|---|---|
| 1 | [CVE-2024-3094](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2024/3xxx/CVE-2024-3094.json) | xz · 旧号 |
| 2 | [CVE-2026-42945](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/42xxx/CVE-2026-42945.json) | NGINX · rewrite |
| 3 | [CVE-2025-9256](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2025/9xxx/CVE-2025-9256.json) | 年份错配 · 原号归 WebITR，NGINX 对应 2026-9256 |
| 4 | [CVE-2026-42530](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/42xxx/CVE-2026-42530.json) | NGINX · HTTP/3 |
| 5 | [CVE-2026-42533](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/42xxx/CVE-2026-42533.json) | NGINX · map |
| 6 | [CVE-2026-123007](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/123xxx/CVE-2026-123007.json) | NGINX · HTTP/2 |
| 7 | [CVE-2026-123633](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/123xxx/CVE-2026-123633.json) | NGINX · HTTP/2 |
| 8 | [CVE-2026-63030](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/63xxx/CVE-2026-63030.json)、[CVE-2026-60137](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/60xxx/CVE-2026-60137.json) | WordPress · 两号合列 |
| 9 | [CVE-2026-159651](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/159xxx/CVE-2026-159651.json) | anacron |
| 10 | [CVE-2026-109618](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/109xxx/CVE-2026-109618.json) | PHP |
| 11 | [CVE-2026-109619](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/109xxx/CVE-2026-109619.json) | PHP |
| 12 | [CVE-2026-128988](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/128xxx/CVE-2026-128988.json) | PHP |
| 13 | [CVE-2026-143945](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/143xxx/CVE-2026-143945.json) | Node.js |
| 14 | [CVE-2026-58043](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/58xxx/CVE-2026-58043.json) | Node.js · 权限模型 |
| 15 | [CVE-2026-106073](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/106xxx/CVE-2026-106073.json) | Node.js · 权限模型 |
| 16 | [CVE-2026-143946](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/143xxx/CVE-2026-143946.json) | Node.js · 权限模型 |
| 17 | [CVE-2026-123634](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/123xxx/CVE-2026-123634.json) | NGINX · 名称解析 |
| 18 | [CVE-2026-121810](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/121xxx/CVE-2026-121810.json) | NGINX · HTTP/3 |
| 19 | [CVE-2026-113425](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/113xxx/CVE-2026-113425.json) | NGINX · 邮件代理 |
| 20 | [CVE-2026-137827](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/137xxx/CVE-2026-137827.json) | Apache HTTP Server |
| 21 | [CVE-2026-119618](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/119xxx/CVE-2026-119618.json) | Apache HTTP Server |
| 22 | [CVE-2026-86805](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/86xxx/CVE-2026-86805.json) | glibc · 本地问题 |
| 23 | [CVE-2026-142748](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/142xxx/CVE-2026-142748.json) | .NET Framework |
| 24 | [CVE-2026-119618](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/119xxx/CVE-2026-119618.json) | 重复本栏第 21 行 |
| 25 | [CVE-2026-87902](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/87xxx/CVE-2026-87902.json) | WordPress |
| 26 | [CVE-2026-34980](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/34xxx/CVE-2026-34980.json)、[CVE-2026-34990](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/34xxx/CVE-2026-34990.json) | CUPS · 两号合列 |
| 27 | [CVE-2026-111497](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/111xxx/CVE-2026-111497.json) | 官方登记为 Brotli，应用影响另证 |
| 28 | [CVE-2026-101337](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/101xxx/CVE-2026-101337.json) | NSD |
| 29 | [CVE-2026-110264](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/110xxx/CVE-2026-110264.json) | GitLab |
| 30 | [CVE-2026-145700](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/145xxx/CVE-2026-145700.json) | Intune |
| 31 | [CVE-2026-114938](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/114xxx/CVE-2026-114938.json) | Oracle 登记 Java SE 等，具体说法另证 |
| 32 | [CVE-2026-76964](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/76xxx/CVE-2026-76964.json)、[CVE-2026-89126](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/89xxx/CVE-2026-89126.json) | SAP · 两号，亦见下行 |
| 33 | — | ICM2SHELL · 披露方已关联上一行两号 |
| 34 | [CVE-2026-123912](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/123xxx/CVE-2026-123912.json) | VMware · 虚拟机设备 |
| 35 | [CVE-2026-50685](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/50xxx/CVE-2026-50685.json)、[CVE-2026-50518](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/50xxx/CVE-2026-50518.json) | Windows DHCP · 两号 |
| 36 | [CVE-2026-69852](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/69xxx/CVE-2026-69852.json) | Windows RRAS |
| 37 | [CVE-2026-69910](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/69xxx/CVE-2026-69910.json) | Hyper-V |
| 38 | [CVE-2026-73921](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/73xxx/CVE-2026-73921.json) | Helidon |
| 39 | [CVE-2026-48710](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/48xxx/CVE-2026-48710.json)、[CVE-2026-42271](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/42xxx/CVE-2026-42271.json) | 分别登记为 Starlette 与 LiteLLM，组合后果另证 |
| 40 | [CVE-2026-123158](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/123xxx/CVE-2026-123158.json) | OpenSSH · 配置相关，不能概括成通用远程执行 |

## 免费数据托管

| 行 | 原号与记录 | 校记 |
|---:|---|---|
| 1 | [CVE-2026-108015](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/108xxx/CVE-2026-108015.json) | HCL Notes 客户端记录，事件与产品范围分开看 |
| 2 | [CVE-2026-109141](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/109xxx/CVE-2026-109141.json) | Krill |
| 3 | [CVE-2026-42769](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/42xxx/CVE-2026-42769.json) | OpenSSL |
| 4 | [CVE-2026-54121](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/54xxx/CVE-2026-54121.json) | AD CS |
| 5 | [CVE-2026-76234](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/76xxx/CVE-2026-76234.json) | libcrux |
| 6 | [CVE-2026-4115](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/4xxx/CVE-2026-4115.json) | PuTTY |
| 7 | [CVE-2026-54872](https://github.com/CVEProject/cvelistV5/blob/4597e1639bfeb9f90574bd9cccdfffafbb53b6e7/cves/2026/54xxx/CVE-2026-54872.json) | OpenSSL |
