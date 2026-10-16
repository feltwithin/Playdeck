"""Normal density N(mu, sigma^2) with the area left of x shaded: P(X < x) = P(Z < (x - mu)/sigma)."""
import numpy as np
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: np.exp(-x * x / 2) / np.sqrt(2 * np.pi)
p = Plot(xlim=(-3.6, 3.6), ylim=(-0.03, 0.46), xticks={-1: r"\mu - \sigma", 0: r"\mu", 1: r"\mu + \sigma", 2: "x"}, yticks={}, xlabel="x", ylabel="f(x)", origin=False)
p.shade(f, -3.6, 2)
p.fn(f, domain=(-3.6, 3.6))
p.vguide(2, 0, f(2))
p.label(-0.5, 0.1, r"P(X < x)")
p.save()
