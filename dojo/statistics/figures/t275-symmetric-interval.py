"""Normal density centred at mu with the interval mu - c < X < mu + c shaded, two equal halves."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
c = 1.4
p = Plot(xlim=(-3.6, 3.6), ylim=(-0.03, 0.46), xticks={-c: r"\mu - c", 0: r"\mu", c: r"\mu + c"}, yticks={}, xlabel="x", ylabel="", origin=False)
p.shade(f, -c, c)
p.fn(f, domain=(-3.6, 3.6))
p.vguide(-c, 0, f(-c))
p.vguide(c, 0, f(c))
p.vguide(0, 0, f(0))
p.label(-0.65, 0.12, r"\mathrm{half}")
p.label(0.65, 0.12, r"\mathrm{half}")
p.save()
