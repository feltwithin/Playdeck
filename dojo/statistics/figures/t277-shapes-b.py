"""Five histograms labelled A-E; exactly one is bell-shaped and symmetric (C)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

shapes = {
    "left": [0.02, 0.05, 0.09, 0.15, 0.25, 0.38, 0.55, 0.78, 0.97, 0.8, 0.35],
    "ushape": [0.95, 0.6, 0.34, 0.2, 0.12, 0.1, 0.13, 0.22, 0.36, 0.62, 0.93],
    "bell": [0.05, 0.1, 0.3, 0.46, 0.83, 0.95, 0.85, 0.49, 0.28, 0.13, 0.04],
    "uniform": [0.4, 0.45, 0.42, 0.47, 0.41, 0.46, 0.43, 0.45, 0.4, 0.44, 0.42],
    "right": [0.3, 0.75, 0.97, 0.8, 0.52, 0.33, 0.22, 0.13, 0.08, 0.04, 0.02],
}
order = ["left","ushape","bell","uniform","right"]
p = Plot(xlim=(0.4, 27.2), ylim=(-0.3, 1.08), xticks={}, yticks={}, xlabel="", ylabel="", size=(9.0, 2.6), origin=False)
for k, name in enumerate(order):
    c = 5 * k + 3.2
    xs = [c - 2.0 + 0.4 * i for i in range(11)]
    p.bars(xs, shapes[name], width=0.4)
    p.label(c, -0.17, "ABCDE"[k], size=14)
p.save()
