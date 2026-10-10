"""PMF of a discrete variable as a stem plot (the reference style)."""

from playdeck_fig import Plot

p = Plot(xlim=(-0.25, 6.5), ylim=(-0.04, 0.47),
         xticks=[1, 2, 3, 4, 5, 6], yticks={1 / 3: r"\frac{1}{3}"},
         xlabel="t", ylabel="f(t)")
p.points([0, 1, 2, 3, 4, 5, 6], [0, 1 / 3, 1 / 3, 0, 1 / 3, 0, 0], stems=True)
p.save()
