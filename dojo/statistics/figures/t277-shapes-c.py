"""Five histograms labelled A-E; exactly one is bell-shaped and symmetric (E)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

shapes = {
    "bimodal": [0.25, 0.65, 0.9, 0.6, 0.28, 0.15, 0.3, 0.62, 0.95, 0.66, 0.24],
    "right": [0.28, 0.72, 0.96, 0.82, 0.55, 0.35, 0.2, 0.12, 0.07, 0.04, 0.02],
    "left": [0.02, 0.04, 0.07, 0.12, 0.2, 0.33, 0.52, 0.8, 0.97, 0.72, 0.3],
    "uniform": [0.55, 0.6, 0.57, 0.62, 0.56, 0.6, 0.58, 0.61, 0.55, 0.59, 0.57],
    "bell": [0.03, 0.09, 0.24, 0.52, 0.8, 0.96, 0.78, 0.5, 0.25, 0.1, 0.04],
}
order = ["bimodal","right","left","uniform","bell"]
p = Plot(xlim=(0.4, 27.2), ylim=(-0.3, 1.08), xticks={}, yticks={}, xlabel="", ylabel="", size=(9.0, 2.6), origin=False)
for k, name in enumerate(order):
    c = 5 * k + 3.2
    xs = [c - 2.0 + 0.4 * i for i in range(11)]
    p.bars(xs, shapes[name], width=0.4)
    p.label(c, -0.17, "ABCDE"[k], size=14)
p.save()
