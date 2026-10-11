"""Partial sums of sum 1/5^n approaching 0.25."""

from playdeck_fig import Plot

ns = [1, 2, 3, 4, 5]
sums = [0.2, 0.24, 0.248, 0.2496, 0.24992]
p = Plot(xlim=(-0.2, 5.8), ylim=(-0.02, 0.33), xticks=ns, yticks={0.25: "0.25"}, xlabel="n", ylabel="s_n",
         size=(5.2, 3.4))
p.hline(0.25)
p.points(ns, sums, stems=True)
p.save()
