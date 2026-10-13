"""A density curve with the area between x = a and x = b shaded: that area is P(a <= X <= b)."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: 3 / 32 * x * (4 - x)
p = Plot(xlim=(-0.3, 4.6), ylim=(-0.03, 0.47), xticks={1: "a", 2.6: "b", 4: "4"},
         yticks={}, xlabel="x", ylabel="f(x)", origin=True)
p.shade(f, 1, 2.6)
p.fn(f, domain=(0, 4))
p.vguide(1, 0, f(1))
p.vguide(2.6, 0, f(2.6))
p.label(1.8, 0.16, r"P(a \leq X \leq b)")
p.label(3.55, 0.3, "y = f(x)")
p.save()
