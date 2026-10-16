"""Lesson check: two segments through (0, -2), (2, -2), (5, 4); the graph crosses the x-axis at x = 3."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-0.6, 6.0), ylim=(-3.2, 5.0), xticks=[1, 2, 3, 4, 5], yticks=[-2, -1, 1, 2, 3, 4], xlabel="x", ylabel="y", origin=True)
p.line([0, 2, 5], [-2, -2, 4])
p.points([0, 2, 5], [-2, -2, 4])
p.save()
