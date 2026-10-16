"""Practice: three segments through (-3, 2), (0, 2), (3, -1), (5, -1)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-4.2, 6.4), ylim=(-2.4, 3.4), xticks=[-3, -2, -1, 1, 2, 3, 4, 5], yticks=[-2, -1, 1, 2, 3], xlabel="x", ylabel="y", origin=True)
p.line([-3, 0, 3, 5], [2, 2, -1, -1])
p.points([-3, 0, 3, 5], [2, 2, -1, -1])
p.save()
