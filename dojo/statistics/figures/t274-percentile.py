"""Standard normal density with the area p to the left of z shaded: z = Phi^{-1}(p)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
p = Plot(xlim=(-3.6, 3.6), ylim=(-0.03, 0.46), xticks={0.8: "z"}, yticks={}, xlabel="", ylabel="f", origin=True)
p.shade(f, -3.6, 0.8)
p.fn(f, domain=(-3.6, 3.6))
p.vguide(0.8, 0, f(0.8))
p.label(-0.7, 0.1, "p = \\Phi(z)")
p.save()
