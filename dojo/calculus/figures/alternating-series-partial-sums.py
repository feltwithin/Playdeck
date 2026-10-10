"""Partial sums of sum (-1)^(n+1)/n^2 stepping above and below their limit pi^2/12."""

import math

from playdeck_fig import Plot, ORANGE

ns = list(range(1, 11))
sums, s = [], 0.0
for n in ns:
    s += (-1) ** (n + 1) / n**2
    sums.append(s)
limit = math.pi**2 / 12

p = Plot(xlim=(-0.3, 11), ylim=(-0.06, 1.12), xticks=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
         yticks={limit: r"\frac{\pi^2}{12}", 1: "1"}, xlabel="n", ylabel="S_n", size=(5.6, 3.6))
p.hline(limit)
p.line(ns, sums, color=ORANGE, lw=1.2)
p.points(ns, sums)
p.save()
