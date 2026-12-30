# 《AI 与学术平权》原文核对摘录

2026 年 12 月 26 日核读。编号对应[专题正文](../../../志/AI与学术平权.md)的脚注。以下为从网页或 PDF 提取的短句，保留原文措辞，合并空白。摘录仅供定位，完整上下文见各条链接。

## 1　[The Dartmouth，2026-09-21，九篇样本、Semafor 线索及 Schnell 书面回应](https://www.thedartmouth.com/article/2026/09/schnell-ai-writing)

> nine of his works published this year returned a median “AI-written” percentage of 96%

## 2　[Dartmouth，A Review and a Community Conversation on AI，2026-09-25](https://president.dartmouth.edu/news/2026/09/review-and-community-conversation-ai)

> I am initiating a rigorous, objective review of how Santiago has used AI

## 3　[The Dartmouth，2026-10-01，报道 9 月 29 日教学指引及院方对起草时间的说明](https://www.thedartmouth.com/article/2026/10/hyde-dean-of-faculty-authorizes-professors-to-use-ai-detector-pangram-to-review-student-work)

> permitting faculty to submit de-identified student works to artificial intelligence detector Pangram

## 4　[Dartmouth 咨询委员会，2026-10-27，导言、I 及调查发现 A.1–2，含当事人解释](https://president.dartmouth.edu/sites/president/files/2026-10/Advisory%20Committee%20Report%20to%20President%202026-10-27.pdf)

> The Committee did not use Pangram or other AI tools when determining whether and to what extent Provost Schnell used AI

## 5　[Dartmouth，An Update on the Provost Review，2026-10-28](https://president.dartmouth.edu/news/2026/10/update-provost-review)

> Santiago has resigned as provost and is leaving the university. This was his decision.

## 9　[Graham Straus、Andy Hall，2026-01-09，Executive Summary 及选举数据核查](https://andrewbenjaminhall.com/pdfs/Straus_Hall_Claude_Audit.pdf)

> coding Imperial County as treated in 2024 rather than 2025

## 11　[ICLR 2026 程序主席，2026-03-31，Taking Actions on Hallucinated References](https://blog.iclr.cc/2026/03/31/a-retrospective-on-the-iclr-2026-review-process/)

> Ultimately, each paper with flagged references was reviewed by at least three humans.

## 12　[Blacklight，2026-12-10，筛查范围、判断限制及 16—18 日修订记录](https://blacklight.science/posts/papers-report-rng-data/)

> We don’t know how these numbers came to be in each paper, and we make no claims about intent.

## 13　[STAT，2026-12-14，Derik Kauffman 的工作时间与使用工具](https://www.statnews.com/2026/12/14/science-sleuths-using-ai-flag-nobel-winner-david-baker-paper/)

> seven weeks cobbling together with Claude and other AI tools

## 16　[华盛顿大学蛋白质设计研究所，David Baker，2026-12-12、14、17 三次说明](https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/)

> To date, we have analyzed over 200 papers published in recent years.

## 17　[STAT，2026-12-17，Alexander Tsankov 对补充材料示意图的解释](https://www.statnews.com/2026/12/17/ai-sleuths-academic-fraud-scientists-push-back-blacklight-metascience-observatory/)

> It was made with simulated data, he said, to help readers interpret real data beneath.

## 18　[LessWrong 试跑自述，SSCI 转载，2026-12-13，见中止试跑及逐项结果](https://ssci.si/i/7a5cf3f889a9.html)

> Claude Code had only managed to fully or partially reproduce 28, but could not reproduce 10

## 19　[Quanta Magazine，2026-08-03，Problem 333、Problem 728 两节](https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/)

> Erdős himself had provided a resolution to 333 in a paper published in 1977

## 20　[Nat Sothanaphan，Resolution of Erdős Problem #728，摘要与证明整理](https://arxiv.org/abs/2601.07421)

> The final result of the system is a formal proof written in Lean

## 22　[Andy Hall，论文目录，页首对勾说明及 2015 年与 Snyder 合写的论文](https://www.andrewbenjaminhall.com/papers.html)

> A check mark (✓) means AI agents reproduced the paper's main estimates from its replication data in December 2026.

## 23　[Andy Hall，Known Errors in My Papers，Hall and Snyder (2015) 条](https://www.andrewbenjaminhall.com/errors.html)

> the two who raised the most money, not the two who won the most votes

## 25–29　2026 年 12 月 30 日增补

- 25　[截图节录、检索范围与代码核读](../../2026/12/2026-12-30-paper-code.md)。未见原帖全篇。
- 26　[原论文，第 7 页](https://arxiv.org/pdf/2101.06046)，“Original + CGN is additionally trained on counterfactual data”。对读第 8 页表 2。
- 27　[读取函数](https://github.com/autonomousvision/counterfactual_generative_networks/blob/335bebdb47e21a617db9c8ebddce07b670330e7c/mnists/dataloader.py#L191-L207)，先给 `ds_train` 赋值，再做 `dataset.replace('_counterfactual', '')`。另核[说明](https://github.com/autonomousvision/counterfactual_generative_networks/blob/335bebdb47e21a617db9c8ebddce07b670330e7c/README.md#L74-L87)、[生成](https://github.com/autonomousvision/counterfactual_generative_networks/blob/335bebdb47e21a617db9c8ebddce07b670330e7c/mnists/generate_data.py#L12-L34)和[训练](https://github.com/autonomousvision/counterfactual_generative_networks/blob/335bebdb47e21a617db9c8ebddce07b670330e7c/mnists/train_classifier.py#L56-L72)三处。
- 28　[复现报告，第 7 页](https://bpiyush.github.io/assets/pdf/re-cgn.pdf)，“we experiment with both”。正文 62.9，表 3 末行 W-MNIST 测试列 62.8。同页异文照录。
- 29　[SciCoQA 正式版](https://aclanthology.org/2026.acl-long.1795.pdf)，表 12 末例 “Code Omission / Data”。表 2 的统计单位见表题 “129 pooled discrepancies”。表 4 另计原标注未匹配的报告。
