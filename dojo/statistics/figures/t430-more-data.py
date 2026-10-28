"""Posterior of a Beta(2,38) prior when the observed rate is 0.10, for n = 10, 60, 600."""
import sys
sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
import numpy as np
from scipy import stats
from playdeck_fig import Plot, BLUE, ORANGE, GREEN, INK

p = Plot(xlim=(-0.01, 0.31), ylim=(-1.5, 38), xticks=[0.05, 0.1, 0.15, 0.2, 0.25, 0.3], yticks=[], xlabel="p", ylabel="density")
p.fn(lambda x: stats.beta.pdf(x, 2, 38), domain=(0.001, 0.3), color=GREEN)
for n, col in ((10, ORANGE), (60, BLUE), (600, INK)):
    x = n // 10
    p.fn(lambda t, n=n, x=x: stats.beta.pdf(t, 2 + x, 38 + n - x), domain=(0.001, 0.3), color=col)
p.label(0.255, 15, r"\mathrm{prior}", color=GREEN)
p.label(0.255, 20, r"n=10", color=ORANGE)
p.label(0.255, 25, r"n=60", color=BLUE)
p.label(0.255, 30, r"n=600", color=INK)
p.vline(0.1, dashed=True)
p.save()
