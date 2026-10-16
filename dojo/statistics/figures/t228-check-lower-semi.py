"""Lesson check: a lower semicircle (centre (-1, 0), radius 1), then a line from the origin to (2, 2), then flat to x = 4."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-2.8, 5.4), ylim=(-1.6, 3.2), xticks=[-2, -1, 1, 2, 3, 4], yticks=[-1, 1, 2], xlabel="x", ylabel="y", origin=True)
p.fn(lambda x: -np.sqrt(np.clip(1 - (x + 1) ** 2, 0, None)), domain=(-2, 0))
p.line([0, 2, 4], [0, 2, 2])
p.points([-2, 0, 2, 4], [0, 0, 2, 2])
p.save()
