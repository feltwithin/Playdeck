"""Lesson check: a line from (-2, -2) to the origin, an upper semicircle (centre (1, 0), radius 1), then a line to (5, -3)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-3.2, 6.2), ylim=(-3.8, 2.2), xticks=[-2, -1, 1, 2, 3, 4, 5], yticks=[-3, -2, -1, 1], xlabel="x", ylabel="y", origin=True)
p.line([-2, 0], [-2, 0])
p.fn(lambda x: np.sqrt(np.clip(1 - (x - 1) ** 2, 0, None)), domain=(0, 2))
p.line([2, 5], [0, -3])
p.points([-2, 0, 2, 5], [-2, 0, 0, -3])
p.save()
