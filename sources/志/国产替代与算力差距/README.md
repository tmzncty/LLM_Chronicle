# 国产替代与算力差距 · 复算说明

[回到正文](../../../志/国产替代与算力差距.md) · [来源清单](index.json) · 资料截于 2026 年 12 月 28 日。

## 如何复算

在本目录运行 `python3 reproduce.py`，仅用标准库，离线读取两个 CSV。脚本会重写 [flows.csv](flows.csv) 和 [frontiers.csv](frontiers.csv)，并打印同比、环比和累计数。报告保留两位小数，先算后舍入。来源清单中 sha256_original 指筛选前的两个原始 CSV，第二个散列针对解压后文件。网页只存短引，PDF 记散列，未能留存正文的来源单列状态。第 27 项仅据公开摘要。

## 到货估计

Epoch AI，[Data on AI chip imports](https://epoch.ai/data/ai-chip-imports-documentation)，[原 CSV](https://epoch.ai/data/ai_chip_trade/ai_chip_trade_by_country.csv)，[方法](https://epoch.ai/data/ai-chip-imports-documentation/methodology)。[arrivals.csv](arrivals.csv) 保留 CN、US 两地 2022 Q1 至 2026 Q2 的 36 条记录。按季度新增 H100e 求和，用累计列核对。低、高估计直接取末季累计列。前后半年各自覆盖两季，半年行与全年行重叠，不重复相加。

中国 2026 年上半年颗数用季度数量列 396080.2 加 418359.2。与正文第一表的 IDC 数据覆盖不同。IDC 转引数据须回查正文注 4 至 9，未取得其原始付费数据库。2026 年上半年总量由本土 128.4、英伟达 67.8、AMD 4.6 相加，再以 128.4 除总量得到 63.9%。单位均为万颗。上年同期份额约 35%，差为 28.9 个百分点。

## 模型能力

Epoch AI，[Capabilities & benchmarking](https://epoch.ai/benchmarks/use-this-data)，[原始数据包](https://epoch.ai/data/benchmark_data.zip) 内 epoch_capabilities_index/eci_scores.csv。[eci.csv](eci.csv) 保留中美机构的 257 行、前十列，含区间及可访问性。按 date 截断，用机构国别字段分组，取 eci 最大者。api_or_open 收入 API access 及 Open weights 开头的标签，all 取消访问限制。年末以 12 月 28 日为末次观察日。机构归属不能指示训练地点。未入表模型不参与比较。

上述两个 Epoch AI 数据摘录及其衍生表依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名使用，本站作了筛选、汇总和比较。其余第三方材料权利归各自权利人。
