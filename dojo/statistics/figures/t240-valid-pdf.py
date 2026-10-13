"""f(x) = 3/32 (4 - x^2) on [-2, 2], zero elsewhere."""
import sys

import numpy as np

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: 3 / 32 * (4 - x**2)
p = Plot(xlim=(-3, 3.2), ylim=(-0.03, 0.47), xticks=[-2, -1, 1, 2],
         yticks={0.375: r"\frac{3}{8}"}, xlabel="x", ylabel="f(x)")
p.shade(f, -2, 2)
p.fn(f, domain=(-2, 2))
p.line([-3, -2], [0, 0])
p.line([2, 3.2], [0, 0])
p.save()
