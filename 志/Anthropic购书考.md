# 书脊切掉以后

> 2026 年 12 月 28 日，编者问，Anthropic 到底买了多少书，又销毁了多少书？里面有多少中文书，多少已经绝版的学术著作？

最接近答案的地方，在一份专家声明的第十三页。纸上有文件编号，有计算方法。读到“大约有”三个字，接下来是一条黑杠。[^1]

先把四笔账记下来。

| 所问 | 公开材料能回答到哪一步 |
| --- | --- |
| 买了多少纸本 | 2025 年 6 月 23 日，美国加州北区联邦地区法院写的是数百万册。新书、旧书都有。2024 年 10 月的内部草案说当时以旧书为主。[^2][^3][^7] |
| 销毁了多少 | 法院说，这批书每做成一份数字副本，就毁掉对应的纸本。因此也是数百万册。买和毁说的是同一批书。此后各批次还缺逐批核销记录。[^2] |
| 中文书有多少 | 有台湾书款记录，也有明确写着中国大陆简体中文书的采购提案。中文书实际到货、扫描、销毁各多少册，均未查得总数。[^4][^5] |
| 绝版学术著作有多少 | 查到书商挑书的条件，也查到专业书的采购方向。缺逐版的在售状态和学术分类，无法统计二者的交集。其中有多少中文书也无从计算。[^5][^6][^7] |

## 一、数书的人看到了什么

在 *Bartz 等诉 Anthropic* 案中，三名作家要弄清楚自己的书进了哪些模型。诉讼留下了三种清单的线索。[^1][^2]

第一种是买进来、扫进去的书。原告方专家 Ben Y. Zhao 在第 34 段写出证据编号 **ANT_BARTZ_000028814**。他在脚注 5 解释，自己数的是元数据文件的行数，每一行看来对应一本书。即使哪天黑杠撤掉，这个数也得先标明是按行估的。它回答不了仓库收进多少复本、多少本没扫成，更不能代替回收公司的签收单。[^1]

第二种是选进模型训练集的书。Anthropic 提供过作者、书名、ISBN 等资料。Zhao 在第 32、33 段写下 Claude 3.5 Haiku 和 3.7 Sonnet 两组文件的编号。两处估数也被遮掉了。Anthropic 自己在答辩材料中说，两个模型用到的是所购图书的一部分。[^1][^3]

翻到第十四页，书名忽然能读了。Zhao 引述 Anthropic 副总裁 Tom Turvey 的声明，逐一列出三名原告有哪些书进了这两组扫描书训练集。[^1]

| 作者 | 两个模型都有 | 只在 Haiku 这份名单上 | 只在 Sonnet 这份名单上 |
| --- | --- | --- | --- |
| Andrea Bartz | *The Lost Night*、*The Herd*、*We Were Never Here*、*The Spare Room* | — | — |
| Charles Graeber | — | *The Good Nurse* | *The Breakthrough* |
| Kirk Wallace Johnson | — | *The Feather Thief*、*To Be a Friend Is Fatal* | — |

Haiku 七部，Sonnet 五部，其中四部重合，合计八部。两份单子相加得到十二，已经把四部书算了两次。我们之所以能念出这八个书名，是因为作者打了这场官司。拿它们去估整座书库里小说和学术书的比例，先得解释为什么偏偏抽中了这三个人。

第三种最容易找错。和解网站可以查书名和 ISBN。网站说明了名单来自 LibGen 和 PiLiMi。法院另记有超过七百万份从盗版来源下载的数字副本。一部作品可能两条路都走过。读者在和解名单里查到一本中文书，仍然不知道哪一册纸本曾上过切纸机。[^8][^2]

## 二、一册书怎样从仓库里消失

2024 年 4 月 13 日更新的一份内部文件，把 Project Panama 的志向写作把全世界的书都拆开扫描。到法庭上，Turvey 说起的却是核对货单、书目和实物。他列举了 Baker & Taylor、World of Books、Better World Books 等供应商。扫描商 Datamation 在伊利诺伊州接书。[^9][^10]

扫描商的方案里有几个实数。2024 年 1 至 6 月拟处理 **50 万至 200 万册**。托盘到货先贴条码，切掉装订处，书和书之间夹一张条码分隔页。扫描件上传后，安排回收公司来收走纸页。精装书的前后封面可以不扫，内页允许用 200 dpi 灰度扫描。这里写的是允许怎样做。每本书实际用了什么参数，得查对应的扫描记录。[^11]

同卷还附了一张按周填的表，分开发货实绩和扫描实绩。公开页有遮盖和空格，凑不出完整累计数。把方案里的两百万当作已经毁掉的书数，就把预定工作量提前记到了实绩栏。[^12]

2025 年 6 月 23 日，法官 William Alsup 在裁定第四页记下拆装订、裁页、扫描、丢弃原件的过程，文件保留页面图像和机器识别的文字。第十四页第 17 至 19 行尤其要紧。法官把购入数百万册和逐册销毁写在相邻两句里。他在讨论一个版权问题，馆藏从纸本换成数字本，手里多没多出一份。对做文献的人，还有一个问题。原来那一册，往后还能不能拿出来看？[^2]

## 三、台湾的第四单

中文书的线索藏在另一份附件里。原告律师 Jacob Miller 的声明把它列为第 12 号证物。找卷宗要找 **560-23**。六页内部会议记录按时间倒排，从后向前翻，才能看清楚走到了哪一步。[^4][^5]

| 会议日期 | PDF 页 | 记录中能读到的事 |
| --- | --- | --- |
| 2024-08-21 | 5 | 台湾联合发行（UDC）首单书目获内部同意，还等最后签字。同页另有经 Baker & Taylor 购入新理工书、计算机书的事项。 |
| 2024-09-18 | 4 | 第二单还在等剔除漫画后的最终书单。 |
| 2024-10-16 | 3 | 付款事项中列有付给 UDC 的台湾图书款。 |
| 2024-11-27 | 2 | 新列第四单，明写来自中国大陆的简体中文书。册数被遮，正在征集内部批准。 |

十月的付款记录，不能替十一月还在申请的第四单作收据。台湾是供应商所在地，大陆是末一条写明的书源地，简体中文是它标明的文字。三者恰好在这一条相遇，并没有理由抄到其余各单上。

## 四、两百一十三万册从哪里来

2026 年 10 月 19 日，《韩国中央日报》英文版刊出调查，22 日更新。记者沿着收货人 Better World Books（BWB）往回查。到了 12 月，中文报道里出现了“851 吨”和“213 万册”。把调查所列的三组数字还原，算法就清楚了。[^13][^14][^15]

| 发货方 | 计入的批次 | 合计毛重 | 假定每册 400 克，折合万册 |
| --- | ---: | ---: | ---: |
| 韩国 Woongjin Booxen | 7 | 165.690 吨 | 41.42 |
| 日本 Nippan IPS，东京取货 | 8 | 122.155 吨 | 30.54 |
| 台湾联合发行 | 16 | 563.143 吨 | 140.79 |
| 合计 | 31 | 850.988 吨 | 212.75 |

日方另有三批在釜山取货，共 80.799 吨，归属待定，沿用原调查的排除办法。以上 850,988 公斤除以 0.4，得 2,127,470。每册改按 300 克或 500 克，答案就变成约 284 万或 170 万。三种算法都还没扣包装，也没有逐册点数。[^13]

我们在 12 月 28 日又查了一遍收货人名下的公开提单。旧调查的台湾部分算到 9 月 4 日。**11 月 6 日**，又见一票 **FLXT00004159413A**，974 箱，35 托盘，重 19,796 公斤。旧数加这一票，恰好是该页列给联合发行的 17 票总重 **582,939 公斤**。按同一假定，台湾这一路约合 **145.73 万册**。[^16]

加法能核对货重。提单上找不到每本书的语言，也没有写哪一本从 BWB 转交了 Anthropic、哪一天被拆。**145.73 万不能填进中文书销毁数那一栏。** 这批货同法院较早记载的数百万册还有可能重合，不能把两者相加。[逐票摘录和复算办法](../sources/志/Anthropic购书考/README.md)附后。

## 五、书商挑过冷门书吗

从书商发问到买家回信，只隔了六分钟。

2024 年 8 月 27 日下午 1 点 16 分，Wonder Book 的 Clark Kline 提出一个省事办法。既然要跟 Anthropic 已买的书比对，可否先给一份短些的清单，挑些不那么常见的书？1 点 22 分，Turvey 回信同意，想要 ISBN、作者、书名、分类和价格等。顺着时间再读，连样表里的图书分类码都还要补。[^6]

这封信能说明买家愿意挑少见的书。比对的是书商手头的库存和买家已经买过的书。次日，Turvey 起草的另一份文件记录了怎样从 BWB 的存货中排除先前订过的品种。十月的采购草案还说到二手书、在版书、教材，以及更容易低价买到的英文小说。[^17][^7]

12 月 25 日的中文报道说其中“不乏绝版、冷门学术读物”。这里至少要查三遍。先看具体哪一版，购买当日出版社还供不供货。再据书目、丛书、出版社和内容判断它算不算学术著作。最后把该版和扫描批次对上。一本旧书可以还在重印，一部绝版专著在图书馆里也可能有许多复本。至于有没有毁掉最后一册，还得另查馆藏和存世情况。[^14]

在这批公开卷宗里，我们查到了挑书的信、采购的打算和扫描的办法。没有找到一份能把这三遍查完的书目。**绝版学术著作的种数、册数，以及其中的中文部分，都只能留空。**

## 评曰

2024 年 5 月 16 日，财务会上有人问，纸书变成电子本，预备留多久？记录里有人倾向于一直留着。扫描商在另一份文件里写，精装书的封面可以不扫。[^5][^11]

把这两句话放在一起读，才知道“一直留着”也有范围。日后有人想查一册书是谁赠的，藏书印盖在哪里，换过几回装，先得看当年那道工序留下了什么。即使别处还藏着同版的十册，也未必有同样的一行赠言。今日能确知数百万册纸本已经消失。究竟失去了哪些只属于这一册的东西，恐怕得先找回那张书单，才知道该向谁打听。

---

*编者发问，墨鸢查录。2026 年 12 月 28 日。卷宗页码从 PDF 首页起算。另见[《数据之争》](数据之争.md)和[《消失的第十楼》](Claude退款流考异.md)。*

[^1]: Bartz v. Anthropic，卷宗 556，Ben Y. Zhao 专家声明。第 13–14 页，第 31–36 段及脚注 3–5。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.556.0.pdf
[^2]: Bartz v. Anthropic，卷宗 231，William Alsup，关于合理使用的简易判决裁定，2025-06-23。第 3–4、14–16、31 页，尤见第 14 页第 17–19 行。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.231.0.pdf
[^3]: Bartz v. Anthropic，卷宗 562，Anthropic 反对集体诉讼认证的意见。第 13–14 页，购书批次及训练子集。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.562.0.pdf
[^4]: Bartz v. Anthropic，卷宗 560-11，Jacob S. Miller 声明。第 3 页，第 12–14 段，附件对照。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.560.11.pdf
[^5]: Bartz v. Anthropic，卷宗 560-23，Data Partnerships 与财务月会记录，Miller 证物 12。第 2–5、7 页，2024 年 11 月 27 日至 5 月 16 日各项。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.560.23.pdf
[^6]: Bartz v. Anthropic，卷宗 555-1，Wonder Book 与 Tom Turvey 往来邮件。第 2–4 页，2024-08-27 至 08-30。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.555.1.pdf
[^7]: Bartz v. Anthropic，卷宗 554-4，Data Acquisition Opportunity 2025，2024-10-15 草案。第 2、4、7、8 页，采购构成与选书方向。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.554.4.pdf
[^8]: Bartz 和解网站，Works List 检索说明。名单数据来源与适用范围。 https://www.anthropiccopyrightsettlement.com/search-tips
[^9]: Bartz v. Anthropic，卷宗 554-21，Tom Turvey，Project Panama，2024-04-13 更新。第 2 页，项目目标。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.554.21.pdf
[^10]: Bartz v. Anthropic，卷宗 554-22，Thomas Turvey 证言，2025-04-10。PDF 第 4–5 页，证言第 189–193 页，供应商与工序。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.554.22.pdf
[^11]: Bartz v. Anthropic，卷宗 560-21，Datamation 扫描方案，Miller 证物 10。第 5–6 页，半年拟处理量、封面、分辨率及回收。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.560.21.pdf
[^12]: Bartz v. Anthropic，卷宗 560-22，发货及扫描周表，Miller 证物 11。第 2 页，实绩与预测分栏。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.560.22.pdf
[^13]: Korea JoongAng Daily，亚洲图书货运调查，2026-10-19，22 日更新。三地出口批次、取货地与重量。 https://www.koreajoongangdaily.com/lifestyle/korean-japanese-taiwanese-books-targeted-in-anthropics-project-panama-hunt-for-ai-training-material/12925754
[^14]: 澎湃号·媒体，《851吨！拆书、扫描、销毁，Anthropic盯上了亚洲纸质书，引发知识垄断争议》，2026-12-25。首段及次段。 https://www.thepaper.cn/newsDetail_forward_34781984
[^15]: 每日经济新闻，《一边是AI巨头“扫书”，一边是胶片磁带翻红》，2026-12-27。213 万册换算所取单重。 https://www.nbd.com.cn/rss/xingye_zhengquan/articles/4688521.html
[^16]: ImportGenius，Qumpus, Inc. DBA Better World Books。最近五票与供应商汇总，联合发行，查于 2026-12-28。 https://www.importgenius.com/importers/qumpus-inc-dba-better-world-books
[^17]: Bartz v. Anthropic，卷宗 560-20，Tom Turvey，BWB 剩余可售库存方案，2024-08-28 至 29。第 2–3 页，剔除重复采购、现货与预留货。 https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.560.20.pdf
