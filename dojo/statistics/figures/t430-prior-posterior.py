"""Welding-style example: prior Beta(2,38), likelihood of 6 defects in 60 (scaled), posterior Beta(8,92)."""
import sys
sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
import numpy as np
from scipy import stats
from playdeck_fig import Plot, BLUE, ORANGE, GREEN, INK

pk = stats.beta.pdf(0.0717, 8, 92)
lk = lambda x: x**6 * (1 - x)**54
sc = pk / lk(0.1)
p = Plot(xlim=(-0.01, 0.31), ylim=(-1.2, 20), xticks=[0.05, 0.1, 0.15, 0.2, 0.25, 0.3], yticks=[], xlabel="p", ylabel="density")
p.fn(lambda x: stats.beta.pdf(x, 2, 38), domain=(0.001, 0.3), color=GREEN)
p.fn(lambda x: lk(x) * sc, domain=(0, 0.3), color=ORANGE, dashed=True)
p.fn(lambda x: stats.beta.pdf(x, 8, 92), domain=(0.001, 0.3), color=BLUE)
p.label(0.255, 4.0, r"\mathrm{prior}", color=GREEN)
p.label(0.2, 7.2, r"\mathrm{likelihood}", color=ORANGE)
p.label(0.072, 18.2, r"\mathrm{posterior}", color=BLUE)
p.save()
