"""Concentrated PMF: 0.25, 0.5, 0.25 at x = 2, 3, 4 (mean 3)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(0.4, 5.8), ylim=(-0.04, 0.6), xticks=[1, 2, 3, 4, 5], yticks={0.25: "0.25", 0.5: "0.5"}, xlabel="x", ylabel="f(x)")
p.points([2, 3, 4], [0.25, 0.5, 0.25], stems=True)
p.save()
