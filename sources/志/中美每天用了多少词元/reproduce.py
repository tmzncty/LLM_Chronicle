"""按日期分别复算。仅用 Python 3 标准库，各栏定义见 README。"""
from pathlib import Path
import csv

root = Path(__file__).resolve().parent

def read(file, key):
    with (root / file).open(encoding="utf-8", newline="") as f:
        return {r[key]:r for r in csv.DictReader(f)}

cn, us = 1_404_890_000, 342_294_771  # 注 2、3
threshold = 1200  # 万亿，中国 11 月末公布门槛，原文“超过”
world = read("daily.csv", "date")
countries = read("countries.csv", "country")
outside = float(world["2026-11-30"]["outside_china_t_estimated"])
usa = countries["United States"]
central = float(usa["share_outside_china_pct"])
assert abs(round(float(world["2026-12-28"]["outside_china_t_estimated"]))*central/100-float(usa["tokens_t_per_day"]))<.01
print("China floor per capita",threshold*1e12/cn)
print("Dec 28 US model",usa["tokens_t_per_day"],"per capita",float(usa["tokens_t_per_day"])*1e12/us)
print("Nov 30 China in original projection",float(world["2026-11-30"]["world_t_estimated"])-outside)
print("Nov 30 equal per capita at floor",threshold*us/cn,"share in percent",threshold*us/cn/outside*100)
with (root/"scenarios.csv").open("w",encoding="utf-8",newline="") as f:
    out = csv.writer(f,lineterminator="\n")
    out.writerow(["scenario","US_share_pct","US_trillion_per_day","US_per_resident","CN_floor_div_US","CN_floor_per_resident_div_US","floor_gap_trillion","floor_gap_per_resident"])
    for label, pct in [("low",16.6),("central",central),("high",28.5),("billing_proxy",47)]:
        total = outside*pct/100
        out.writerow([label,pct,round(total,4),round(total*1e12/us),round(threshold/total,4),
                      round(threshold*us/(cn*total),4),round(threshold-total,4),round(1e12*(threshold/cn-total/us))])
