"""PMF of the repair time (days) of a sensor: 0.1, 0.3, 0.4, 0.2 at x = 1..4, with the mean 2.7 marked."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(0.4, 4.8), ylim=(-0.04, 0.5), xticks=[1, 2, 3, 4], yticks={0.1: "0.1", 0.2: "0.2", 0.3: "0.3", 0.4: "0.4"},
         xlabel="x", ylabel="f(x)")
p.points([1, 2, 3, 4], [0.1, 0.3, 0.4, 0.2], stems=True)
p.vline(2.7)
p.label(2.7, 0.46, r"$E[X]=2.7$")
p.save()
