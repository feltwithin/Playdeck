"""Practice: three semicircles of radius 1 on [0, 6]: up, down, up."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-0.8, 7.2), ylim=(-1.6, 1.8), xticks=[1, 2, 3, 4, 5, 6], yticks=[-1, 1], xlabel="x", ylabel="y", origin=True)
semi = lambda c, s: (lambda x: s * np.sqrt(np.clip(1 - (x - c) ** 2, 0, None)))
p.fn(semi(1, 1), domain=(0, 2))
p.fn(semi(3, -1), domain=(2, 4))
p.fn(semi(5, 1), domain=(4, 6))
p.points([0, 2, 4, 6], [0, 0, 0, 0])
p.save()
