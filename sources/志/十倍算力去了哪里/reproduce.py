"""离线复核《十倍算力去了哪里》。用法：python3 reproduce.py。"""
import csv
from pathlib import Path

root = Path(__file__).resolve().parent
prior = root.parent / "国产替代与算力差距"


def read(file):
    with file.open(encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


arrivals = read(prior / "arrivals.csv")
scores = {row["Model"]: row for row in read(prior / "eci.csv")}
rows = []


def add(item, a, b, unit):
    rows.append([item, a, b, f"{b/a:.4f}", f"{b-a:.2f}", unit])


for key, periods in (("2026 上半年新增", ["2026 Q1", "2026 Q2"]),
                     ("2022 起至 2026 Q2 累计", ["2026 Q2"])):
    metric = ("Quarterly" if len(periods) == 2 else "Cumulative") + " compute capacity (H100e)"
    pair = []
    for c in ["CN", "US"]:
        parts = [float(r[metric]) for r in arrivals if r["Country code"] == c and r["Quarter"] in periods]
        assert len(parts) == len(periods)
        pair.append(round(sum(parts), 1))
    add(key + "（中国、美国）", *pair, "H100e")

models = read(root / "llama.csv")
for a, b in [(models[0], models[1]), (models[1], models[2]), (models[0], models[2])]:
    label = a["model"].split("-")[-1] + " 到 " + b["model"].split("-")[-1]
    add(label, int(a["hours"]), int(b["hours"]), "H100 GPU 小时")
    for metric, values in [("MMLU 百分点", [float(x["mmlu"]) for x in [a,b]]),
                           ("ECI 分", [float(scores[x["model"]]["eci"]) for x in [a,b]])]:
        rows.append([label, *values, "", f"{values[1]-values[0]:.2f}", metric])

add("DeepSeek 67B 到 V2（每万亿 token）", 300600, 172800, "H800 GPU 小时")
with (root / "comparisons.csv").open("w", encoding="utf-8", newline="") as fh:
    writer = csv.writer(fh, lineterminator="\n")
    writer.writerow(["比较","甲","乙","乙除以甲","乙减甲","单位"])
    writer.writerows(rows)
for model in ("Qwen3.7-Max", "Claude Fable 5"):
    print(model, scores[model]["date"], scores[model]["eci"])
