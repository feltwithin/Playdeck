"""Standard normal density with the area between a and b shaded: P(a < Z < b) = Phi(b) - Phi(a)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
p = Plot(xlim=(-3.6, 3.6), ylim=(-0.03, 0.46), xticks={-0.9: "a", 1.4: "b"}, yticks={}, xlabel="z", ylabel="f(z)", origin=True)
p.shade(f, -0.9, 1.4)
p.fn(f, domain=(-3.6, 3.6))
p.vguide(-0.9, 0, f(-0.9))
p.vguide(1.4, 0, f(1.4))
p.label(2.4, 0.2, r"\Phi(b) - \Phi(a)")
p.save()
