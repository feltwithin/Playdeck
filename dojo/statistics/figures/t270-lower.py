"""Standard normal density with the area to the left of z shaded: P(Z <= z) = Phi(z)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
p = Plot(xlim=(-3.6, 3.6), ylim=(-0.03, 0.46), xticks={1: "z"}, yticks={}, xlabel="z", ylabel="f(z)", origin=True)
p.shade(f, -3.6, 1)
p.fn(f, domain=(-3.6, 3.6))
p.vguide(1, 0, f(1))
p.label(-0.8, 0.13, r"\Phi(z)")
p.save()
