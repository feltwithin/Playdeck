"""Standard normal density with the area to the right of a shaded: P(Z >= a) = 1 - Phi(a)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
p = Plot(xlim=(-3.6, 3.6), ylim=(-0.03, 0.46), xticks={-0.8: "a"}, yticks={}, xlabel="z", ylabel="f(z)", origin=True)
p.shade(f, -0.8, 3.6)
p.fn(f, domain=(-3.6, 3.6))
p.vguide(-0.8, 0, f(-0.8))
p.label(0.9, 0.1, r"1 - \Phi(a)")
p.save()
