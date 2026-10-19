import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))
from playdeck_fig import Plot, BLUE, ORANGE, INK  # noqa: E402

t = math.radians(35)
c, s = math.cos(t), math.sin(t)
p = Plot(xlim=(-1.25, 1.45), ylim=(-0.2, 1.4), xticks={}, yticks={}, xlabel="x", ylabel="y", size=(4.8, 3.9))
ts = [math.radians(a) for a in range(0, 126)]
p.ax.plot([math.cos(a) for a in ts], [math.sin(a) for a in ts], color="#b8b8b8", lw=1.1, ls=(0, (4, 3)), zorder=1)
for head, name, col, dx, dy in (((1, 0), r"\mathbf{i}", INK, 6, -14), ((0, 1), r"\mathbf{j}", INK, 12, 2),
                                 ((c, s), r"\mathbf{i}'", BLUE, 12, 6), ((-s, c), r"\mathbf{j}'", ORANGE, -14, 6)):
    p.ax.annotate("", xy=head, xytext=(0, 0),
                  arrowprops=dict(arrowstyle="-|>", color=col, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
    p.label(head[0], head[1], name, color=col, dx=dx, dy=dy)
p.vguide(c, 0, s)
p.hguide(s, 0, c)
p.vguide(-s, 0, c)
p.hguide(c, -s, 0)
p.label(c, 0, r"\cos\theta", dy=-16)
p.label(0, s, r"\sin\theta", dx=-30, dy=-12)
p.label(-s, 0, r"-\sin\theta", dy=-16)
a2 = [math.radians(a) for a in range(0, 36)]
p.ax.plot([0.3 * math.cos(a) for a in a2], [0.3 * math.sin(a) for a in a2], color=ORANGE, lw=1.8, zorder=5)
p.label(0.4 * math.cos(math.radians(17)), 0.4 * math.sin(math.radians(17)), r"\theta", color=ORANGE, dx=4)
p.save()
