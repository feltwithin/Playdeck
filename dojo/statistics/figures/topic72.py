"""Figures for topic 72 (scatter-diagrams), extra practice. Run: python3 topic72.py  ->  out/*.svg + out/topic72.json"""

import json
import os

import stats_fig as f
import stats_fig2 as g

F = []


def sc(name, pts, alt, **kw):
    g.scatter(name, pts, **kw)
    F.append((name, alt))


sc("t72-p-sc-read5", [(20, 12), (30, 15), (40, 21), (50, 24), (60, 30), (70, 33)],
   "Scatter diagram of six cutting speeds and tool wear: 20 m/min 12, 30 m/min 15, 40 m/min 21, 50 m/min 24, 60 m/min 30, 70 m/min 33 micrometres",
   xlim=(0, 76), ylim=(0, 36), xticks=list(range(0, 71, 10)), yticks=list(range(0, 37, 3)), xlabel="cutting speed (m/min)", ylabel="wear (µm)")
sc("t72-p-sc-read6", [(1, 3), (2, 5), (3, 6), (4, 9), (5, 10), (6, 12)],
   "Scatter diagram of six beams: loads 1 to 6 kN with deflections 3, 5, 6, 9, 10 and 12 mm",
   xlim=(0, 6.6), ylim=(0, 13.5), xticks=list(range(0, 7)), yticks=list(range(0, 13, 3)), xlabel="load (kN)", ylabel="deflection (mm)")
sc("t72-p-sc-read7", [(50, 18), (55, 22), (60, 26), (65, 28), (70, 32), (75, 36)],
   "Scatter diagram of six pumps: pressures 50 to 75 kPa with outputs 18, 22, 26, 28, 32 and 36 litres per minute; the horizontal axis starts at 45",
   xlim=(45, 78), ylim=(14, 38), xticks=list(range(45, 76, 5)), yticks=list(range(14, 39, 2)), xlabel="pressure (kPa)", ylabel="output (L/min)")
sc("t72-p-sc-int4", [(1, 40), (2, 45), (3, 45), (4, 60), (5, 65), (6, 65), (7, 80), (8, 85)],
   "Scatter diagram of eight students: hours studied 1 to 8 with test scores 40, 45, 45, 60, 65, 65, 80 and 85",
   xlim=(0, 8.8), ylim=(30, 90), xticks=list(range(0, 9)), yticks=list(range(30, 91, 5)), xlabel="hours studied", ylabel="score")
sc("t72-p-sc-int5", [(10, 5), (20, 9), (20, 7), (30, 12), (40, 11), (50, 16), (60, 15), (60, 19)],
   "Scatter diagram of eight batches: sizes 10, 20, 20, 30, 40, 50, 60 and 60 with scrap counts 5, 9, 7, 12, 11, 16, 15 and 19",
   xlim=(0, 66), ylim=(0, 21), xticks=list(range(0, 61, 10)), yticks=list(range(0, 21, 2)) + [21], xlabel="batch size", ylabel="scrap")
sc("t72-p-sc-int6", [(50, 4), (55, 5), (60, 5), (65, 7), (70, 8), (75, 8), (80, 10)],
   "Scatter diagram of seven machines: speeds 50 to 80 rpm in steps of 5 with energy costs 4, 5, 5, 7, 8, 8 and 10 thousand dollars; the horizontal axis starts at 45",
   xlim=(45, 83), ylim=(0, 11), xticks=list(range(45, 81, 5)), yticks=list(range(0, 11)), xlabel="speed (rpm)", ylabel="cost ($1000s)")

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic72.json"), "w"), indent=1)
print(len(F), "figures")
