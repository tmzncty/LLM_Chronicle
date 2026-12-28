# 十倍算力去了哪里 · 复核说明

[回到正文](../../../志/十倍算力去了哪里.md) · [23 项来源与网页文字节选](index.json) · 2026 年 12 月 28 日

在本目录运行 `python3 reproduce.py`，仅需标准库，离线写出 [comparisons.csv](comparisons.csv)，另打印两款模型的日期和 ECI。脚本和两个专题的目录宜一起保留。

- 到货数据取自前篇的 [arrivals.csv](../国产替代与算力差距/arrivals.csv)。新增量将 2026 年头两季相加，累计量直接读第二季度累计列。计算比值时保留原值，正文保留两位小数。不能用万为单位的已取整数字倒推比值。
- [llama.csv](llama.csv) 手录自[官方模型卡](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct)。训练列用 H100 GPU 小时。MMLU 用 Base pretrained models 表的 5-shot、macro_avg/acc_char 一行。以 100 减成绩求宏平均错误率，再以 5.9 除以 20.7 得相对降幅，约 28.5%。绝对差用百分点。没有用指令模型表拼接。
- 同系列模型名与前篇 [eci.csv](../国产替代与算力差距/eci.csv) 的 Model 列精确匹配。70B 估计区间为 121.92 至 128.02，405B 为 125.28 至 130.93。ECI 和 MMLU 来自不同评测。比较表对两者仅作差，不计算分数倍数。
- DeepSeek 两数来自[技术报告](https://arxiv.org/html/2405.04434v5)中 H800 集群每万亿 token 的实际训练时数。卡时之比减一即相对变化。计费、电费及研发总成本未纳入。
- [前篇出处与授权](../国产替代与算力差距/README.md)列出 Epoch AI 两项原始数据集。涉及 Epoch AI 的衍生数据依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名使用，本篇另做筛选、比较和比值计算。其余第三方材料各归原权利人。部分站点限制直接下载，另据公开可读页面提取短引，详见索引。
