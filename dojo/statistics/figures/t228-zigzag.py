"""Practice: three segments through (-2, 0), (0, -3), (2, 0), (4, 3)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-3.2, 5.4), ylim=(-4.0, 4.2), xticks=[-2, -1, 1, 2, 3, 4], yticks=[-3, -2, -1, 1, 2, 3], xlabel="x", ylabel="y", origin=True)
p.line([-2, 0, 2, 4], [0, -3, 0, 3])
p.points([-2, 0, 2, 4], [0, -3, 0, 3])
p.save()
