"""Neither type: the ring between x^2+y^2=1 and x^2+y^2=4, with the y-axis (vertical) and the x-axis (horizontal) crossing it in two pieces."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot, ORANGE

p = Plot(xlim=(-2.6, 2.8), ylim=(-2.5, 2.8), xticks=[-2, -1, 1, 2], yticks=[-2, -1, 1, 2], xlabel="x", ylabel="y")
t = np.linspace(0, 2 * np.pi, 400)
p.ax.fill(np.concatenate([2 * np.cos(t), np.cos(t[::-1])]), np.concatenate([2 * np.sin(t), np.sin(t[::-1])]), color="#2f6db5", alpha=0.18, lw=0, zorder=2)
p.ax.plot(2 * np.cos(t), 2 * np.sin(t), color="#2f6db5", lw=2, zorder=3)
p.ax.plot(np.cos(t), np.sin(t), color="#2f6db5", lw=2, zorder=3)
p.ax.plot([0, 0], [-2, -1], color=ORANGE, lw=3.5, zorder=5, solid_capstyle="butt")
p.ax.plot([0, 0], [1, 2], color=ORANGE, lw=3.5, zorder=5, solid_capstyle="butt")
p.save()
