"""Sampling distribution of the sample mean of a N(mu, sigma^2) population: n = 1, 4, 16."""
import sys
sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
import numpy as np
from scipy import stats
from playdeck_fig import Plot, BLUE, ORANGE, GREEN, INK

p = Plot(xlim=(-3.4, 3.8), ylim=(-0.25, 2.1), xticks={0: r"\mu"}, yticks=[], xlabel=r"\bar{x}", ylabel="f")
for n, col in ((1, GREEN), (4, ORANGE), (16, BLUE)):
    p.fn(lambda x, n=n: stats.norm.pdf(x, 0, 1 / np.sqrt(n)), color=col)
p.label(2.3, 0.3, r"n=1", color=GREEN)
p.label(0.95, 0.75, r"n=4", color=ORANGE)
p.label(0.55, 1.75, r"n=16", color=BLUE)
p.save()
