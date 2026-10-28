"""L(p) = p^7 (1-p)^3 for 7 successes in 10 Bernoulli trials; the peak is at p-hat = 0.7."""
import sys
sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
import numpy as np
from scipy import stats
from playdeck_fig import Plot, BLUE, ORANGE, GREEN, INK

p = Plot(xlim=(-0.05, 1.12), ylim=(-0.0006, 0.0027), xticks={0.7: r"\hat{p}=0.7", 1: "1"}, yticks=[], xlabel="p", ylabel=r"L(p)")
p.fn(lambda x: x**7 * (1 - x)**3, domain=(0, 1))
p.vline(0.7, dashed=True)
p.points([0.7], [0.7**7 * 0.3**3])
p.save()
