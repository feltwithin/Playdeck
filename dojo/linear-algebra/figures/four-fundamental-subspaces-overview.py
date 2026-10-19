import math
from geo_fig import Geo, BLUE, ORANGE, INK

g = Geo(xlim=(-3.2, 10.2), ylim=(-3.6, 4.6), size=(7.0, 4.4))
t = math.radians(40)
row = (math.cos(t), math.sin(t))
nul = (math.sin(t), -math.cos(t))


def space(cx, top, bottom, top_dim, bottom_dim, top_lbl, bottom_lbl, side):
    o = (cx, 0)
    up = (cx + 2.5 * row[0], 2.5 * row[1])
    down = (cx + 2.2 * nul[0], 2.2 * nul[1])
    g.seg(o, up, color=BLUE, lw=5.5)
    g.seg(o, down, color=ORANGE, lw=5.5)
    g.right_angle(o, row, nul, s=0.3)
    g.dot(o, "", color=INK)
    g.label(cx - 0.9, 2.55, top_lbl, color=BLUE)
    g.label(cx - 0.9, 1.95, top_dim, color=BLUE, size=12)
    g.label(cx + 2.2 * nul[0] + 0.1, 2.2 * nul[1] - 0.5, bottom_lbl, color=ORANGE)
    g.label(cx + 2.2 * nul[0] + 0.1, 2.2 * nul[1] - 1.05, bottom_dim, color=ORANGE, size=12)


space(0, "", "", r"\dim = r", r"\dim = n - r", r"\mathrm{Col}(A^T)", r"\mathrm{Null}(A)", 1)
space(7, "", "", r"\dim = r", r"\dim = m - r", r"\mathrm{Col}(A)", r"\mathrm{Null}(A^T)", 1)
g.label(0.2, 3.9, r"\mathbb{R}^n", size=17)
g.label(7.2, 3.9, r"\mathbb{R}^m", size=17)
g.arrow((2.8, 0.6), (4.6, 0.6), "A", color=INK, dy=14)
g.arrow((4.6, -0.6), (2.8, -0.6), "A^T", color=INK, dy=-14)
g.save()
