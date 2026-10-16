"""Lesson example: a line down to the origin, an upper semicircle (centre (2, 0), radius 2), then a line to (6, -2)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-3.6, 7.0), ylim=(-2.8, 3.0), xticks=[-3, -2, -1, 1, 2, 3, 4, 5, 6], yticks=[-2, -1, 1, 2], xlabel="x", ylabel="y", origin=True)
p.line([-3, 0], [2, 0])
p.fn(lambda x: np.sqrt(np.clip(4 - (x - 2) ** 2, 0, None)), domain=(0, 4))
p.line([4, 6], [0, -2])
p.points([-3, 0, 4, 6], [2, 0, 0, -2])
p.save()
