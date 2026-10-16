"""Normal bell with the empirical-rule band percentages from mu - 3 sigma to mu + 3 sigma."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
ticks = {-3: r"\mu-3\sigma", -2: r"\mu-2\sigma", -1: r"\mu-\sigma", 0: r"\mu", 1: r"\mu+\sigma", 2: r"\mu+2\sigma", 3: r"\mu+3\sigma"}
p = Plot(xlim=(-3.9, 3.9), ylim=(-0.03, 0.46), xticks=ticks, yticks={}, xlabel="", ylabel="", size=(8.4, 4.0), origin=False)
p.fn(f, domain=(-3.9, 3.9))
for k in (-3, -2, -1, 0, 1, 2, 3):
    p.vguide(k, 0, f(k))
for x, t in [(-3.5, "0.15"), (-2.5, "2.35"), (-1.5, "13.5"), (-0.5, "34"), (0.5, "34"), (1.5, "13.5"), (2.5, "2.35"), (3.5, "0.15")]:
    p.label(x, 0.05 if abs(x) < 3 else 0.035, t + r"\%", size=12)
p.save()
