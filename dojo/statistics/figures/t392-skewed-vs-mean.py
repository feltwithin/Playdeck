"""Skewed (exponential) population next to the sampling distribution of the mean for n = 30."""
import sys
sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
import numpy as np
from scipy import stats
from playdeck_fig import Plot, BLUE, ORANGE, GREEN, INK

p = Plot(xlim=(-0.3, 4.6), ylim=(-0.2, 4.0), xticks={1: r"\mu"}, yticks=[], xlabel="x", ylabel="f")
p.fn(lambda x: np.where(x >= 0, np.exp(-x), 0), color=ORANGE)
p.fn(lambda x: stats.norm.pdf(x, 1, 1 / np.sqrt(30)), color=BLUE)
p.label(1.9, 0.75, r"population", color=ORANGE)
p.label(2.15, 2.2, r"\bar{x},\ n=30", color=BLUE)
p.vline(1, dashed=True)
p.save()
