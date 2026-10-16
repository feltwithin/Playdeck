"""Type I example: 0 <= x <= 1, x^2 <= y <= x + 2, with a vertical arrow entering at the lower curve and leaving at the upper."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot, ORANGE

p = Plot(xlim=(-0.4, 2.9), ylim=(-0.4, 4.0), xticks=[1], yticks=[1, 2, 3], xlabel="x", ylabel="y")
f = lambda x: x + 2
g = lambda x: x**2
p.shade(f, 0, 1, g=g)
p.fn(f, domain=(0, 1.8))
p.fn(g, domain=(0, 1.5))
p.line([1, 1], [1, 3], dashed=False)
p.ax.annotate("", xy=(0.5, 2.5), xytext=(0.5, 0.25), arrowprops=dict(arrowstyle="->", color=ORANGE, lw=2))
p.label(1.8, 3.8, r"y=x+2", ha="left", dx=6)
p.label(1.5, 2.25, r"y=x^{2}", ha="left", dx=6)
p.save()
