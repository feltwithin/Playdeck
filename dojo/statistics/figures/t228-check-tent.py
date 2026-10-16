"""Lesson check: a tent, two segments through (-2, 0), (0, 4), (4, 0)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-3.2, 5.4), ylim=(-0.8, 5.0), xticks=[-2, -1, 1, 2, 3, 4], yticks=[1, 2, 3, 4], xlabel="x", ylabel="y", origin=True)
p.line([-2, 0, 4], [0, 4, 0])
p.points([-2, 0, 4], [0, 4, 0])
p.save()
