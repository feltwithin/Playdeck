"""PMF of Hypergeometric(20, 10, 8) (orange) against Binomial(8, 0.5) (blue), x = 0..8."""
import sys
from math import comb

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot, BLUE, ORANGE

xs = list(range(0, 9))
hyp = [comb(10, x) * comb(10, 8 - x) / comb(20, 8) for x in xs]
binom = [comb(8, x) * 0.5**8 for x in xs]
p = Plot(xlim=(-0.6, 8.8), ylim=(-0.03, 0.4), xticks=xs, yticks={0.1: "0.1", 0.2: "0.2", 0.3: "0.3"},
         xlabel="x", ylabel="f(x)")
p.points([x - 0.12 for x in xs], binom, stems=True, color=BLUE)
p.points([x + 0.12 for x in xs], hyp, stems=True, color=ORANGE)
p.label(7.4, 0.33, r"\text{hypergeometric}", color=ORANGE)
p.label(7.4, 0.29, r"\text{binomial}", color=BLUE)
p.save()
