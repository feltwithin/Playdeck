"""PMFs of Po(1) (blue), Po(4) (orange) and Po(9) (green), x = 0..16."""
import sys
from math import exp, factorial

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot, BLUE, ORANGE, GREEN

xs = list(range(0, 17))
f = lambda lam: [lam**x * exp(-lam) / factorial(x) for x in xs]
p = Plot(xlim=(-0.7, 16.8), ylim=(-0.03, 0.4), xticks=[0, 2, 4, 6, 8, 10, 12, 14, 16],
         yticks={0.1: "0.1", 0.2: "0.2", 0.3: "0.3"}, xlabel="x", ylabel="f(x)")
for lam, col, dx in ((1, BLUE, -0.18), (4, ORANGE, 0), (9, GREEN, 0.18)):
    p.points([x + dx for x in xs], f(lam), stems=True, color=col)
p.label(2.6, 0.36, r"\lambda = 1", color=BLUE)
p.label(5.2, 0.21, r"\lambda = 4", color=ORANGE)
p.label(12.2, 0.14, r"\lambda = 9", color=GREEN)
p.save()
