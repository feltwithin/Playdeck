"""Practice: y = 2 on [-2, 1) with a jump down to the origin, then an upper semicircle (centre (3, 0), radius 2)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-3.2, 6.4), ylim=(-0.8, 3.0), xticks=[-2, -1, 1, 2, 3, 4, 5], yticks=[1, 2], xlabel="x", ylabel="y", origin=True)
p.line([-2, 1], [2, 2])
p.fn(lambda x: np.sqrt(np.clip(4 - (x - 3) ** 2, 0, None)), domain=(1, 5))
p.closed_point(-2, 2)
p.open_point(1, 2)
p.points([1, 5], [0, 0])
p.save()
