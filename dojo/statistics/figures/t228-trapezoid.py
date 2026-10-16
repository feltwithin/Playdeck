"""Practice: three segments through (-3, 0), (-1, 2), (2, 2), (4, 0)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-4.2, 5.4), ylim=(-0.8, 3.2), xticks=[-3, -2, -1, 1, 2, 3, 4], yticks=[1, 2], xlabel="x", ylabel="y", origin=True)
p.line([-3, -1, 2, 4], [0, 2, 2, 0])
p.points([-3, -1, 2, 4], [0, 2, 2, 0])
p.save()
