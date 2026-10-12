"""Figures for topic 60 (box-plots). Run: python3 topic60.py  ->  out/*.svg + out/topic60.json"""

import json
import os

import stats_fig as f

F = []


def box(name, five, lo, hi, tick, alt, **kw):
    f.boxplot(name, five, lo, hi, tick, **kw)
    F.append((name, alt))


# ---------------------------------------------------------------- lesson
box("t60-l-box-ex1", (6, 12, 18, 26, 40), 4, 40, 2, "Box plot of settling times: whiskers at 6 and 40, box from 12 to 26, median line at 18", xlabel="ms")
box("t60-l-box-c1", (10, 15, 20, 30, 45), 5, 45, 5, "Box plot: whiskers at 10 and 45, box from 15 to 30, median at 20")
box("t60-l-box-c1b", (0, 4, 10, 18, 22), 0, 22, 2, "Box plot: whiskers at 0 and 22, box from 4 to 18, median at 10")
box("t60-l-box-ex2", (10, 20, 30, 50, 70), 0, 70, 10, "Box plot: whiskers at 10 and 70, box from 20 to 50, median at 30")
box("t60-l-box-c2", (0, 10, 15, 25, 40), 0, 40, 5, "Box plot: whiskers at 0 and 40, box from 10 to 25, median at 15")
box("t60-l-box-c2b", (20, 35, 40, 55, 80), 20, 80, 5, "Box plot: whiskers at 20 and 80, box from 35 to 55, median at 40")
box("t60-l-box-ex3", (4, 8, 10, 16, 20), 0, 22, 2, "Box plot drawn from the summary 4, 8, 10, 16, 20: box from 8 to 16 with median at 10")
box("t60-l-box-ex4", (12, 15, 23, 30, 31), 10, 35, 5, "Box plot of the seven values: whiskers at 12 and 31, box from 15 to 30, median at 23")
box("t60-l-box-ex5", (5, 25, 45, 50, 55), 0, 55, 5, "Box plot with the median at 45 close to the upper quartile 50 and far from the lower quartile 25")
box("t60-l-box-c5", (10, 15, 20, 35, 45), 5, 45, 5, "Box plot with the median at 20 close to the lower quartile 15 and far from the upper quartile 35")
box("t60-l-box-c5b", (10, 20, 30, 40, 50), 0, 50, 10, "Box plot with the median at 30, exactly midway between the quartiles 20 and 40")
box("t60-l-box-out-ex", (22, 25, 28, 31, 33), 20, 60, 5, "Box plot with whiskers at 22 and 33, box from 25 to 31, median at 28, and a separate open dot at 60", outliers=[60])
box("t60-l-box-out-c1", (45, 55, 60, 65, 75), 30, 90, 5, "Box plot with whiskers at 45 and 75, box from 55 to 65, and open dots at 30 and 90", outliers=[30, 90])
box("t60-l-box-out-c1b", (20, 30, 35, 40, 50), 20, 80, 5, "Box plot with whiskers at 20 and 50, box from 30 to 40, and one open dot at 80", outliers=[80])

# ---------------------------------------------------------------- practice
box("t60-p-box-a", (6, 10, 14, 20, 26), 4, 26, 2, "Box plot of ages: whiskers at 6 and 26, box from 10 to 20, median at 14")
box("t60-p-box-b", (28, 36, 44, 52, 60), 28, 60, 4, "Box plot: whiskers at 28 and 60, box from 36 to 52, median at 44")
box("t60-p-box-c", (10, 20, 35, 45, 70), 10, 70, 5, "Box plot: whiskers at 10 and 70, box from 20 to 45, median at 35")
box("t60-p-box-d", (2, 6, 8, 14, 16), 2, 16, 2, "Box plot: whiskers at 2 and 16, box from 6 to 14, median at 8")
box("t60-p-box-e", (4, 6, 8, 14, 24), 4, 24, 2, "Box plot with a short left half of the box and a long right half; whiskers at 4 and 24")
box("t60-p-box-f", (12, 28, 40, 44, 48), 12, 48, 4, "Box plot with the median near the upper quartile; whiskers at 12 and 48")
box("t60-p-box-g", (20, 30, 40, 50, 60), 20, 60, 10, "Symmetric box plot: whiskers at 20 and 60, box from 30 to 50, median at 40")
box("t60-p-box-h", (15, 30, 40, 60, 85), 15, 85, 5, "Box plot: whiskers at 15 and 85, box from 30 to 60, median at 40")
box("t60-p-box-i", (0, 12, 20, 32, 44), 0, 44, 4, "Box plot: whiskers at 0 and 44, box from 12 to 32, median at 20")
box("t60-p-box-j", (6, 12, 18, 30, 42), 6, 42, 6, "Box plot: whiskers at 6 and 42, box from 12 to 30, median at 18")
box("t60-p-box-out", (10, 20, 25, 30, 40), 5, 65, 5, "Box plot with whiskers at 10 and 40, box from 20 to 30, median at 25, and open dots at 55 and 65", outliers=[55, 65])

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic60.json"), "w"), indent=1)
print(len(F), "figures")
