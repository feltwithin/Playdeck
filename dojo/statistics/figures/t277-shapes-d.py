"""Five histograms labelled A-E; exactly one is bell-shaped and symmetric (D)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

shapes = {
    "uniform": [0.5, 0.56, 0.52, 0.58, 0.51, 0.57, 0.53, 0.58, 0.5, 0.55, 0.52],
    "bell": [0.04, 0.11, 0.28, 0.51, 0.82, 0.97, 0.8, 0.49, 0.27, 0.12, 0.04],
    "right": [0.3, 0.78, 0.97, 0.8, 0.52, 0.34, 0.22, 0.14, 0.08, 0.04, 0.02],
    "left": [0.02, 0.04, 0.08, 0.14, 0.22, 0.35, 0.54, 0.79, 0.97, 0.74, 0.32],
    "bimodal": [0.28, 0.68, 0.93, 0.62, 0.26, 0.12, 0.29, 0.66, 0.94, 0.64, 0.23],
    "decay": [0.97, 0.7, 0.5, 0.36, 0.27, 0.19, 0.13, 0.09, 0.06, 0.04, 0.02],
    "ushape": [0.94, 0.62, 0.36, 0.21, 0.13, 0.1, 0.14, 0.23, 0.38, 0.63, 0.95],
}
order = ["right","left","uniform","bell","bimodal"]
p = Plot(xlim=(0.4, 27.2), ylim=(-0.3, 1.08), xticks={}, yticks={}, xlabel="", ylabel="", size=(9.0, 2.6), origin=False)
for k, name in enumerate(order):
    c = 5 * k + 3.2
    xs = [c - 2.0 + 0.4 * i for i in range(11)]
    p.bars(xs, shapes[name], width=0.4)
    p.label(c, -0.17, "ABCDE"[k], size=14)
p.save()
