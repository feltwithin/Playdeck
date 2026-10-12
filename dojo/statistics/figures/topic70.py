"""Figures for topic 70 (time-and-scatter-plots). Run: python3 topic70.py  ->  out/*.svg + out/topic70.json"""

import json
import os

import stats_fig as f
import stats_fig2 as g

F = []


def ts(name, ys, alt, **kw):
    g.timeplot(name, ys, **kw)
    F.append((name, alt))


def sc(name, pts, alt, **kw):
    g.scatter(name, pts, **kw)
    F.append((name, alt))


# ------------------------------------------------------------ lesson: time-sequence plots
stable = [50, 52, 49, 51, 53, 50, 52, 51, 49, 52, 50, 51]
trend = [40, 42, 41, 45, 47, 46, 50, 52, 51, 55, 57, 58]
shift = [50, 49, 51, 50, 52, 50, 60, 61, 59, 62, 60, 61]
cycle = [50, 56, 60, 56, 50, 44, 40, 44, 50, 56, 60, 56]
g.panels("t70-l-ts-patterns", [stable, trend, shift, cycle], ["stable", "trend", "shift", "cycle"])
F.append(("t70-l-ts-patterns", "Four small time-sequence plots: a stable plot wobbling around a flat level, a steady upward trend, a sudden jump to a higher level that stays there, and a repeating up-and-down cycle"))

ts("t70-l-ts-ex1", [50, 52, 49, 51, 53, 50, 52, 51], "Time-sequence plot of eight hourly output readings joined in order, wobbling between 49 and 53 around 51",
   ylim=(46, 55), yticks=[46, 48, 50, 52, 54], xlabel="hour", ylabel="mV")
ts("t70-l-ts-ex2", [12, 14, 13, 17, 19, 18, 22, 24, 23, 27], "Time-sequence plot of ten weekly drift readings climbing from 12 at week 1 to 27 at week 10",
   ylim=(8, 30), yticks=[10, 15, 20, 25, 30], xlabel="week", ylabel="ppm")
ts("t70-l-ts-c2", [48, 46, 47, 43, 41, 42, 38, 36, 37, 33], "Time-sequence plot of ten weekly readings falling from 48 at week 1 to 33 at week 10",
   ylim=(30, 52), yticks=[30, 35, 40, 45, 50], xlabel="week", ylabel="ppm")
ts("t70-l-ts-ex3", [100, 102, 99, 101, 100, 98, 109, 107, 110, 106, 108, 108], "Time-sequence plot of twelve thicknesses: six readings near 100, then a jump to about 108 that stays for the last six",
   ylim=(94, 114), yticks=[96, 100, 104, 108, 112], xlabel="sample", ylabel="nm")
ts("t70-l-ts-c3", [20, 22, 21, 19, 23, 27, 28, 26, 29, 30], "Time-sequence plot of ten readings: five near 21, then five near 28",
   ylim=(16, 34), yticks=[16, 20, 24, 28, 32], xlabel="reading", ylabel="V")
ts("t70-l-ts-ex4", [201, 206, 210, 204, 199, 195, 200, 207, 211, 205, 199, 194, 201, 206, 209, 205, 200, 196],
   "Time-sequence plot of eighteen oven temperatures rising and falling in a repeating wave, with peaks at hours 3, 9 and 15",
   ylim=(190, 214), yticks=[190, 195, 200, 205, 210], xlabel="hour", ylabel=r"$^{\circ}$C", xticks=[1, 3, 5, 7, 9, 11, 13, 15, 17])
ts("t70-l-ts-c4", [12, 18, 13, 8, 12, 19, 14, 8, 11, 18, 13, 9, 12, 19, 13, 8],
   "Time-sequence plot of sixteen readings with peaks at 18, 19, 18 and 19, each peak four readings after the last",
   ylim=(4, 22), yticks=[4, 8, 12, 16, 20], xlabel="reading", ylabel="units", xticks=[2, 4, 6, 8, 10, 12, 14, 16])

# ------------------------------------------------------------ practice: time-sequence plots
ts("t70-p-ts-stable", [75, 78, 74, 77, 76, 79, 75, 77, 76, 78, 74, 77], "Twelve readings wobbling between 74 and 79 around a flat level",
   ylim=(70, 82), yticks=[70, 74, 78, 82], xlabel="hour", ylabel="mV")
ts("t70-p-ts-shift", [40, 42, 41, 39, 42, 41, 50, 52, 51, 49, 52, 50], "Twelve readings: six near 41, then a jump to about 51 for the last six",
   ylim=(36, 56), yticks=[36, 40, 44, 48, 52, 56], xlabel="day", ylabel="mA")
ts("t70-p-ts-cycle", [30, 36, 40, 35, 30, 24, 20, 25, 31, 37, 41, 35, 29, 23, 20, 26], "Sixteen readings rising and falling in a repeating wave with peaks at readings 3 and 11",
   ylim=(16, 44), yticks=[16, 24, 32, 40], xlabel="reading", ylabel="N", xticks=[1, 3, 5, 7, 9, 11, 13, 15])
ts("t70-p-ts-trend", [20, 24, 21, 25, 27, 24, 30, 28, 32, 31, 35, 34], "Twelve readings that wobble but climb steadily from about 20 to about 35",
   ylim=(16, 38), yticks=[16, 22, 28, 34], xlabel="week", ylabel="Hz")
ts("t70-p-ts-read1", [15, 18, 16, 21, 24, 22, 27, 25, 30, 33], "Ten weekly readings: 15, 18, 16, 21, 24, 22, 27, 25, 30, 33",
   ylim=(12, 36), yticks=[12, 15, 18, 21, 24, 27, 30, 33, 36], xlabel="week", ylabel="ms")
ts("t70-p-ts-read2", [32, 34, 33, 36, 35, 38, 37, 41, 40, 43, 42, 45], "Twelve hourly readings rising slowly, with a dashed limit line at 40",
   ylim=(30, 48), yticks=[30, 35, 40, 45], xlabel="hour", ylabel=r"$^{\circ}$C", ref=40)
ts("t70-p-ts-read3", [52, 55, 58, 61, 57, 63, 59, 64, 62, 56, 66, 60, 65, 58], "Fourteen readings between 52 and 66, with a dashed limit line at 60",
   ylim=(50, 68), yticks=[50, 55, 60, 65], xlabel="sample", ylabel="N", ref=60)

# ------------------------------------------------------------ lesson: scatter diagrams
sc("t70-l-sc-ex1", [(1, 12), (2, 10), (4, 8), (5, 6), (7, 4)], "Scatter diagram of five points sloping downward from (1, 12) to (7, 4)",
   xlim=(0, 8.5), ylim=(0, 14.5), xticks=list(range(0, 9)), yticks=[0, 2, 4, 6, 8, 10, 12, 14], xlabel="soak time (h)", ylabel="ppm")
sc("t70-l-sc-ex2", [(20, 70), (25, 65), (30, 50), (35, 55), (40, 40), (45, 35), (50, 30), (55, 35), (60, 25)],
   "Scatter diagram of nine points drifting downward as the temperature rises from 20 to 60, with response times from 70 down to 25",
   xlim=(15, 63), ylim=(20, 77), xticks=list(range(15, 61, 5)), yticks=list(range(20, 71, 10)), xlabel=r"temperature ($^{\circ}$C)", ylabel="ms")
sc("t70-l-sc-ex3", [(10, 3), (15, 5), (20, 4), (20, 8), (25, 6), (30, 9), (30, 12), (35, 10), (40, 14)],
   "Scatter diagram of nine boards: two at 20 units per minute (4 and 8 defects), two at 30 (9 and 12), and one at 40 with 14 defects",
   xlim=(5, 44), ylim=(0, 16.5), xticks=list(range(5, 46, 5)), yticks=list(range(0, 17, 2)), xlabel="line speed (units/min)", ylabel="defects")
sc("t70-l-sc-c2", [(2, 10), (4, 20), (6, 40), (8, 50), (10, 60), (12, 80)],
   "Scatter diagram of six points rising from (2, 10) to (12, 80)",
   xlim=(0, 13.5), ylim=(0, 90), xticks=list(range(0, 13, 2)), yticks=list(range(0, 91, 10)), xlabel="cure time (h)", ylabel="MPa")
sc("t70-l-sc-c3", [(1, 4), (2, 6), (2, 10), (3, 6), (4, 8), (5, 12), (5, 14), (6, 12)],
   "Scatter diagram of eight machines: two aged 2 years (costs 6 and 10), two aged 5 years (costs 12 and 14)",
   xlim=(0, 7.4), ylim=(0, 16.5), xticks=list(range(0, 8)), yticks=list(range(0, 17, 2)), xlabel="age (years)", ylabel="repair cost ($100s)")

g.panels(
    "t70-l-sc-strength",
    [
        (list(range(1, 11)), [2, 3.5, 3, 5.5, 6, 7, 8.5, 8, 9.5, 10]),
        (list(range(1, 11)), [10, 9, 8.5, 7.2, 7, 5.5, 5, 3.5, 3, 2]),
        (list(range(1, 11)), [3, 6, 2, 7, 4, 8, 5, 9, 6, 8]),
        (list(range(1, 11)), [5, 2, 8, 3, 7, 4, 8, 3, 6, 5]),
    ],
    ["strong, positive", "strong, negative", "weak, positive", "negligible"],
    kind="scatter",
    cols=2,
)
F.append(("t70-l-sc-strength", "Four small scatter diagrams: points hugging a rising line, points hugging a falling line, points loosely following a rising line, and points with no pattern"))

# ------------------------------------------------------------ practice: scatter diagrams
sc("t70-p-sc-read1", [(10, 30), (20, 40), (30, 60), (40, 70), (50, 80), (60, 90)],
   "Scatter diagram of six anneal times and hardness values: 10 min 30, 20 min 40, 30 min 60, 40 min 70, 50 min 80, 60 min 90",
   xlim=(0, 66), ylim=(0, 100), xticks=list(range(0, 61, 10)), yticks=list(range(0, 101, 10)), xlabel="anneal time (min)", ylabel="HV")
sc("t70-p-sc-read2", [(5, 2), (10, 4), (15, 3), (20, 6), (25, 8), (30, 7), (35, 10)],
   "Scatter diagram of seven boards: line speeds 5 to 35 units per minute with 2, 4, 3, 6, 8, 7 and 10 defects",
   xlim=(0, 39), ylim=(0, 12.5), xticks=list(range(0, 36, 5)), yticks=list(range(0, 13, 2)), xlabel="line speed (units/min)", ylabel="defects")
sc("t70-p-sc-read3", [(2, 10), (4, 20), (6, 40), (8, 50), (10, 60)],
   "Scatter diagram of five cure times with strengths 10, 20, 40, 50 and 60 MPa at 2, 4, 6, 8 and 10 hours",
   xlim=(0, 11.5), ylim=(0, 70), xticks=list(range(0, 11, 2)), yticks=list(range(0, 71, 10)), xlabel="cure time (h)", ylabel="MPa")
sc("t70-p-sc-read4", [(3, 10), (4, 10), (5, 20), (6, 30), (7, 30), (8, 40), (9, 50)],
   "Scatter diagram of seven readings: current 10, 10, 20, 30, 30, 40 and 50 mA at voltages 3 to 9",
   xlim=(2, 10.2), ylim=(0, 56), xticks=list(range(2, 10)), yticks=list(range(0, 51, 10)), xlabel="voltage (V)", ylabel="mA")
sc("t70-p-sc-int1", [(1, 2), (2, 4), (2, 6), (3, 6), (4, 8), (5, 8), (6, 10), (7, 12)],
   "Scatter diagram of eight machines: ages 1 to 7 years with repair costs 2, 4, 6, 6, 8, 8, 10 and 12 hundred dollars",
   xlim=(0, 8), ylim=(0, 14.5), xticks=list(range(0, 8)), yticks=list(range(0, 15, 2)), xlabel="age (years)", ylabel="cost ($100s)")
sc("t70-p-sc-int2", [(10, 6), (20, 8), (20, 12), (30, 10), (40, 14), (50, 12), (60, 16), (70, 18)],
   "Scatter diagram of eight batches: sizes 10 to 70 with scrap counts 6, 8, 12, 10, 14, 12, 16 and 18",
   xlim=(0, 78), ylim=(0, 21), xticks=list(range(0, 71, 10)), yticks=list(range(0, 21, 2)), xlabel="batch size", ylabel="scrap")
sc("t70-p-sc-int3", [(2, 10), (4, 14), (6, 12), (8, 18), (10, 16), (12, 20), (12, 24), (14, 22)],
   "Scatter diagram of eight runs: run times 2 to 14 minutes with scores 10, 14, 12, 18, 16, 20, 24 and 22",
   xlim=(0, 15.5), ylim=(0, 27), xticks=list(range(0, 15, 2)), yticks=list(range(0, 27, 4)), xlabel="run time (min)", ylabel="score")

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic70.json"), "w"), indent=1)
print(len(F), "figures")
