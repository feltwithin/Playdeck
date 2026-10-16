"""Practice: two segments through (-3, -2), (0, 4), (3, 1)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-4.2, 4.6), ylim=(-3.0, 5.2), xticks=[-3, -2, -1, 1, 2, 3], yticks=[-2, -1, 1, 2, 3, 4], xlabel="x", ylabel="y", origin=True)
p.line([-3, 0, 3], [-2, 4, 1])
p.points([-3, 0, 3], [-2, 4, 1])
p.save()
