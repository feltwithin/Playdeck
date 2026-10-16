"""Lesson example: two line segments with a jump at x = 3 (rectangle above the axis, triangle below)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-0.6, 5.8), ylim=(-2.8, 3.8), xticks=[1, 2, 3, 4, 5], yticks=[-2, -1, 1, 2, 3], xlabel="x", ylabel="y", origin=True)
p.line([0, 3], [3, 3])
p.line([3, 5], [0, -2])
p.closed_point(0, 3)
p.open_point(3, 3)
p.closed_point(3, 0)
p.closed_point(5, -2)
p.save()
