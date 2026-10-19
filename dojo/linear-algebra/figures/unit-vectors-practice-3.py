"""q then r placed head to tail: q + r runs from the tail of q to the head of r."""
from vec_fig import Plot, BLUE, ORANGE

p = Plot(xlim=(-0.4, 7), ylim=(-0.4, 6), xticks=range(1, 7), yticks=range(1, 6),
         xlabel="x", ylabel="y", size=(4.6, 3.6))
for (t, h, col, name, dx, dy) in (((1, 1), (4, 2), BLUE, "q", 0, -12), ((4, 2), (5, 6), ORANGE, "r", 10, 0)):
    p.ax.annotate("", xy=h, xytext=t, arrowprops=dict(arrowstyle="-|>", color=col, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
    mx, my = (t[0] + h[0]) / 2, (t[1] + h[1]) / 2
    p.label(mx, my, rf"\vec{{{name}}}", color=col, dx=dx, dy=dy)
for (x, y, tag, dx, dy) in ((1, 1, "P", -9, -9), (4, 2, "Q", 9, -9), (5, 6, "R", 9, 5)):
    p.ax.plot([x], [y], "o", color="#1a1a1a", ms=5, zorder=7)
    p.label(x, y, tag, dx=dx, dy=dy)
for x, y in ((1, 1), (4, 2), (5, 6)):
    p.vguide(x, 0, y)
    p.hguide(y, 0, x)
p.save()
