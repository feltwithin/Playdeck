"""Practice: a lower semicircle (centre (-1, 0), radius 2), then a line from (1, 0) to (4, 3)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-4.2, 5.4), ylim=(-2.8, 3.8), xticks=[-3, -2, -1, 1, 2, 3, 4], yticks=[-2, -1, 1, 2, 3], xlabel="x", ylabel="y", origin=True)
p.fn(lambda x: -np.sqrt(np.clip(4 - (x + 1) ** 2, 0, None)), domain=(-3, 1))
p.line([1, 4], [0, 3])
p.points([-3, 1, 4], [0, 0, 3])
p.save()
