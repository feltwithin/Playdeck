"""y = 1/x with unit-width rectangles of heights 1/2, 1/3, 1/4, 1/5 under it (right-end heights)."""

from playdeck_fig import Plot, BLUE

p = Plot(xlim=(0, 6.0), ylim=(-0.06, 1.2), xticks=[1, 2, 3, 4, 5],
         yticks={1: "1", 1 / 2: r"\frac{1}{2}", 1 / 3: r"\frac{1}{3}"}, xlabel="x", ylabel="y", size=(5.4, 3.8))
p.ax.bar([1, 2, 3, 4], [1 / 2, 1 / 3, 1 / 4, 1 / 5], width=1, align="edge", color=BLUE, alpha=0.22,
         edgecolor=BLUE, lw=1.1, zorder=2)
p.fn(lambda x: 1 / x, domain=(0.85, 5.8))
p.label(5.7, 1 / 5.7, r"y=\frac{1}{x}", dy=14, ha="center")
p.save()
