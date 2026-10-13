"""f(x) = 2 e^{-2x} for x >= 0: the curve never reaches 0, but the total area under it is 1."""
import sys

import numpy as np

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

f = lambda x: 2 * np.exp(-2 * x)
p = Plot(xlim=(-0.6, 3.4), ylim=(-0.08, 2.3), xticks=[1, 2, 3],
         yticks=[1, 2], xlabel="x", ylabel="f(x)")
p.shade(f, 0, 3.4)
p.fn(f, domain=(0, 3.4))
p.line([-0.6, 0], [0, 0])
p.label(1.1, 0.95, r"y = 2e^{-2x}")
p.label(0.36, 0.22, r"\text{area} = 1")
p.save()
