"""f(x) = (x-3)^2 with the sequence dots c_1..c_5 and its turning point at x = 3."""

from playdeck_fig import Plot, ORANGE

p = Plot(xlim=(0, 5.9), ylim=(-0.4, 4.9), xticks=[1, 2, 3, 4, 5], yticks=[1, 4], xlabel="x", ylabel="y",
         size=(5.0, 3.8))
p.fn(lambda x: (x - 3) ** 2, domain=(1, 5.5))
p.points([1, 2, 3, 4, 5], [4, 1, 0, 1, 4], stems=True)
for k, y in zip([1, 2, 3, 4, 5], [4, 1, 0, 1, 4]):
    p.label(k, y, f"c_{k}", dy=12 if y else 14, dx=-10 if k == 1 else (10 if k == 5 else 0))
p.vline(3)
p.save()
