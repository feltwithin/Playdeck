"""PMF of the number of failed solder joints: 0.1, 0.3, 0.4, 0.2 at x = 0..3."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-0.6, 3.8), ylim=(-0.04, 0.5), xticks=[0, 1, 2, 3], yticks={0.1: "0.1", 0.2: "0.2", 0.3: "0.3", 0.4: "0.4"},
         xlabel="x", ylabel="f(x)")
p.points([0, 1, 2, 3], [0.1, 0.3, 0.4, 0.2], stems=True)
p.save()
