"""Area under y = 4/x^3 from x = 1 onwards: an unbounded region with a finite area (2)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

p = Plot(xlim=(-0.3, 8.4), ylim=(-0.4, 4.7), xticks=[1], yticks={4: "4"}, xlabel="x", ylabel="y")
f = lambda x: 4 / x**3
p.shade(f, 1, 8.2)
p.fn(f, domain=(0.9, 8.2))
p.label(2.6, 3.0, r"$y=\dfrac{4}{x^{3}}$", ha="left")
p.save()
