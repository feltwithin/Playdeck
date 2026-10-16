"""Standard normal density with the two equal tails shaded: P(Z < -a) = P(Z > a)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
p = Plot(xlim=(-3.6, 3.6), ylim=(-0.03, 0.46), xticks={-1.3: "-a", 1.3: "a"}, yticks={}, xlabel="z", ylabel="f(z)", origin=True)
p.shade(f, -3.6, -1.3)
p.shade(f, 1.3, 3.6)
p.fn(f, domain=(-3.6, 3.6))
p.vguide(-1.3, 0, f(-1.3))
p.vguide(1.3, 0, f(1.3))
p.label(-2.7, 0.12, r"\Phi(-a)")
p.label(2.7, 0.12, r"1 - \Phi(a)")
p.save()
