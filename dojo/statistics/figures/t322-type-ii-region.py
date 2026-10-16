"""Type II example: 0 <= y <= 4, sqrt(y) <= x <= 2, with a horizontal arrow entering at the parabola and leaving at x = 2."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot, ORANGE

p = Plot(xlim=(-0.4, 3.0), ylim=(-0.5, 5.2), xticks=[1, 2], yticks=[1, 2, 3, 4], xlabel="x", ylabel="y")
ys = np.linspace(0, 4, 300)
p.ax.fill_betweenx(ys, np.sqrt(ys), 2, color="#2f6db5", alpha=0.18, lw=0, zorder=2)
p.fn(lambda x: x**2, domain=(0, 2))
p.line([2, 2], [0, 4])
p.ax.annotate("", xy=(1.75, 2.0), xytext=(0.9, 2.0), arrowprops=dict(arrowstyle="->", color=ORANGE, lw=2))
p.label(1.75, 4.6, r"y=x^{2}", ha="left", dx=4)
p.label(2.0, 0.6, r"x=2", ha="left", dx=6)
p.save()
