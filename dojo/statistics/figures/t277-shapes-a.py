"""Five histograms labelled A-E; exactly one is bell-shaped and symmetric (B)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

shapes = {
    "uniform": [0.62, 0.7, 0.66, 0.72, 0.64, 0.7, 0.66, 0.71, 0.63, 0.69, 0.65],
    "bell": [0.04, 0.12, 0.27, 0.5, 0.78, 0.97, 0.8, 0.52, 0.26, 0.11, 0.03],
    "right": [0.35, 0.8, 0.97, 0.78, 0.55, 0.38, 0.25, 0.15, 0.09, 0.05, 0.02],
    "bimodal": [0.3, 0.7, 0.95, 0.65, 0.25, 0.1, 0.27, 0.68, 0.93, 0.6, 0.22],
    "decay": [0.97, 0.72, 0.53, 0.38, 0.28, 0.2, 0.14, 0.1, 0.07, 0.05, 0.03],
}
order = ["uniform","bell","right","bimodal","decay"]
p = Plot(xlim=(0.4, 27.2), ylim=(-0.3, 1.08), xticks={}, yticks={}, xlabel="", ylabel="", size=(9.0, 2.6), origin=False)
for k, name in enumerate(order):
    c = 5 * k + 3.2
    xs = [c - 2.0 + 0.4 * i for i in range(11)]
    p.bars(xs, shapes[name], width=0.4)
    p.label(c, -0.17, "ABCDE"[k], size=14)
p.save()
