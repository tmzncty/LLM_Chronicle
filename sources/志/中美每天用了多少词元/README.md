# 中美每天用了多少 Token · 数据说明

[回正文](../../../志/中美每天用了多少词元.md) · [来源索引](index.json) · 数据版本 2026-12-28

在本目录运行 `python3 reproduce.py`，只用标准库。程序读取两份 CSV，重写 [scenarios.csv](scenarios.csv)，并打印人均门槛、12 月美国估计、旧版中国外推和美国人均追平线。

## 两份输入

[Throughput](https://throughputindex.com/about/) 的估计数据依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用，编者摘行、换用官方人口分母、回推和计算情形。第三方源数据另循各自授权。动态站点会更新，索引中记录原始 CSV 的 SHA-256。

- [daily.csv](daily.csv) 来自 [world_tokens_daily.csv](https://throughputindex.com/csv/world_tokens_daily.csv)，选 11 月 30 日和 12 月 28 日。仅使用前三列。最后一列为 OpenRouter 平台实测量，未计入公式。
- [countries.csv](countries.csv) 来自 [countries.csv 原表](https://throughputindex.com/csv/countries.csv)，选中国和美国。美国的 share_outside_china_pct 的分母为中国以外用量，不能用全球总量去乘。12 月 28 日这份国别表的 184.931 可由地区页的 899 乘份额复现，逐日表则给 899.07。两表约差 0.014 万亿，12 月用国别表所列值，11 月直接按逐日表回推。

## 计算约定

以 1 万亿为单位，按 1,200 这个门槛作差和求比值。实际公报写的是“超过”。人口取 2025 年末中国 1,404,890,000 人和 2026 年 7 月美国 342,294,771 人。出处为正文注 1 至 3。美国国别份额暂假定 28 天间不变。各替代权重见正文注 4、9。没有从全球估计中扣除新的中国公告数来反推美国。

输出表依次列情形、美国份额百分数、美国日均万亿数、美国每人每天的 Token 数、中国门槛除美国估计的总量比与人均比、两者总量差（万亿）与人均差（Token）。差额统一以中国门槛减美国估计。低、高情形只改变分摊比例，未覆盖总量、跨境、缓存、非文本折算等误差。

原网页只保存文字短引。人口普查局、数字中国建设峰会及 Alphabet 的直接下载未获得可读正文，均另据公开网页检索结果核对并摘引。

## 原文怎样变成 Token

另用 Python 3 安装 `tiktoken==0.14.0` 后运行 `python3 count_tokens.py`。首次加载可能需要下载两份公开编码表。程序会重写 [token-examples.json](token-examples.json)。每条保留输入、Token 数、编号和每个编号对应的十六进制字节，并校验拼回的字节与原文 UTF-8 一致。单个 Token 可能不足以解码成一个字，须先合并字节。这个实验与上面的统计复算独立，无须用这两套编码重算厂商报表。
