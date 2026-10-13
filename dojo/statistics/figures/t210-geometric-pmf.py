"""PMFs of Geom(0.2) (blue), Geom(0.5) (orange) and Geom(0.9) (green) for x = 1..10."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot, BLUE, ORANGE, GREEN

xs = list(range(1, 11))
p = Plot(xlim=(-0.2, 10.8), ylim=(-0.04, 1.0), xticks=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
         yticks={0.2: "0.2", 0.5: "0.5", 0.9: "0.9"}, xlabel="x", ylabel="f(x)")
for prob, col in ((0.2, BLUE), (0.5, ORANGE), (0.9, GREEN)):
    p.points(xs, [(1 - prob) ** (x - 1) * prob for x in xs], stems=True, color=col)
p.label(7.5, 0.85, r"p=0.9", color=GREEN)
p.label(7.5, 0.55, r"p=0.5", color=ORANGE)
p.label(7.5, 0.25, r"p=0.2", color=BLUE)
p.save()
