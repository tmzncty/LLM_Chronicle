"""用 Python 3 标准库重算正文。数据取自 Epoch AI，CC BY 4.0，来源及下载日期见 index.json。"""
import csv
from pathlib import Path

root = Path(__file__).resolve().parent

def read(name):
    with (root / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))

def write(name, fields, rows):
    with (root / name).open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, lineterminator="\n")
        writer.writerow(fields)
        writer.writerows(rows)

trade = read("arrivals.csv")
scores = read("eci.csv")
assert len(trade) == len({(r["Quarter"], r["Country code"]) for r in trade}) == 36
flows = {}
summary = []
for start, end, label in [
    ("2022 Q1","2022 Q4","2022"), ("2023 Q1","2023 Q4","2023"),
    ("2024 Q1","2024 Q4","2024"), ("2025 Q1","2025 Q4","2025"),
    ("2025 Q1","2025 Q2","2025H1"), ("2025 Q3","2025 Q4","2025H2"),
    ("2026 Q1","2026 Q2","2026H1")]:
    for c in ("CN","US"):
        selected = [r for r in trade if r["Country code"]==c and start<=r["Quarter"]<=end]
        assert len(selected)==int(end[-1])-int(start[-1])+1
        flows[c,label]=sum(float(r["Quarterly compute capacity (H100e)"]) for r in selected)
    cn,us=flows["CN",label],flows["US",label]
    summary.append([label,round(cn,1),round(us,1),round(us/cn,6)])
write("flows.csv",["period","CN_H100e","US_H100e","US_div_CN"],summary)
for c in ("CN","US"):
    print(c,"2026H1 vs 2025H1: {:.2%}".format(flows[c,"2026H1"]/flows[c,"2025H1"]-1))
    print(c,"2026H1 vs 2025H2: {:.2%}".format(flows[c,"2026H1"]/flows[c,"2025H2"]-1))
    total=sum(float(r["Quarterly compute capacity (H100e)"]) for r in trade if r["Country code"]==c)
    last=next(r for r in trade if r["Country code"]==c and r["Quarter"]=="2026 Q2")
    assert abs(total-float(last["Cumulative compute capacity (H100e)"]))<2
    print(c,"cumulative:",last["Cumulative compute capacity (H100e)"])
frontiers=[]
for day in ["2023-12-31","2024-12-31","2025-12-31","2026-06-30","2026-12-28"]:
    for mode in ("api_or_open","all"):
        best=[]
        for country in ("China","United States of America"):
            candidates=[r for r in scores if r["Country (of organization)"]==country and r["date"] and r["date"]<=day and r["eci"]]
            if mode=="api_or_open":
                candidates=[r for r in candidates if r["Model accessibility"]=="API access" or r["Model accessibility"].startswith("Open weights")]
            best.append(max(candidates,key=lambda r:float(r["eci"])))
        cn,us=best
        frontiers.append([day,mode,cn["Model"],cn["eci"],us["Model"],us["eci"],round(float(us["eci"])-float(cn["eci"]),2)])
write("frontiers.csv",["cutoff","sample","CN_model","CN_ECI","US_model","US_ECI","US_minus_CN"],frontiers)
