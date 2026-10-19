"""Shared helper: schematic geometry (vectors from a common tail, triangles, parallelograms) with no axes.

    from geo_fig import Geo
    g = Geo(xlim=(-0.5, 5), ylim=(-0.5, 4))
    g.arrow((0, 0), (4, 1), "a")
    g.save()
"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))

import matplotlib.pyplot as plt  # noqa: E402
from playdeck_fig import BLUE, ORANGE, INK, GUIDE, _offset, _tex  # noqa: E402,F401


class Geo:
    def __init__(self, xlim, ylim, size=(4.6, 3.4)):
        self.fig, self.ax = plt.subplots(figsize=size)
        self.ax.set_xlim(*xlim)
        self.ax.set_ylim(*ylim)
        self.ax.set_aspect("equal")
        self.ax.axis("off")

    def arrow(self, tail, head, name="", color=BLUE, dx=0, dy=0, lw=2.2):
        self.ax.annotate("", xy=head, xytext=tail,
                         arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, shrinkA=0, shrinkB=0), zorder=6)
        if name:
            self.label((tail[0] + head[0]) / 2, (tail[1] + head[1]) / 2, name, color=color, dx=dx, dy=dy)

    def seg(self, p, q, color=INK, lw=2.0, dashed=False):
        self.ax.plot([p[0], q[0]], [p[1], q[1]], color=color if not dashed else GUIDE, lw=lw if not dashed else 1.2,
                     ls=(0, (4, 3)) if dashed else "-", zorder=3, solid_capstyle="round")

    def poly(self, pts, color=BLUE, alpha=0.12):
        self.ax.fill([p[0] for p in pts], [p[1] for p in pts], color=color, alpha=alpha, zorder=1, lw=0)

    def dot(self, p, name="", dx=0, dy=0, color=INK):
        self.ax.plot([p[0]], [p[1]], "o", color=color, ms=5, zorder=7)
        if name:
            self.label(p[0], p[1], name, dx=dx, dy=dy)

    def arc(self, center, r, a0, a1, name="", color=ORANGE, lr=None, dx=0, dy=0):
        ts = [math.radians(a0 + (a1 - a0) * i / 60) for i in range(61)]
        self.ax.plot([center[0] + r * math.cos(t) for t in ts], [center[1] + r * math.sin(t) for t in ts],
                     color=color, lw=1.8, zorder=5)
        if name:
            m = math.radians((a0 + a1) / 2)
            lr = lr or r + 0.35
            self.label(center[0] + lr * math.cos(m), center[1] + lr * math.sin(m), name, color=color, dx=dx, dy=dy)

    def right_angle(self, corner, u, v, s=0.28):
        """Small square at `corner` between unit directions u and v."""
        p1 = (corner[0] + u[0] * s, corner[1] + u[1] * s)
        p3 = (corner[0] + v[0] * s, corner[1] + v[1] * s)
        p2 = (p1[0] + v[0] * s, p1[1] + v[1] * s)
        self.ax.plot([p1[0], p2[0], p3[0]], [p1[1], p2[1], p3[1]], color=INK, lw=1.2, zorder=4)

    def label(self, x, y, tex, color=INK, dx=0, dy=0, size=14):
        self.ax.text(x, y, _tex(tex), color=color, ha="center", va="center", fontsize=size, zorder=7,
                     transform=self.ax.transData + _offset(self.fig, dx, dy))

    def save(self, path=None):
        stem = path or os.environ.get("PLAYDECK_FIG_OUT") or os.path.splitext(os.path.abspath(sys.argv[0]))[0]
        stem = os.path.splitext(stem)[0]
        self.fig.savefig(stem + ".svg", bbox_inches="tight", pad_inches=0.08, metadata={"Date": None})
        if os.environ.get("PLAYDECK_FIG_PNG") == "1":
            self.fig.savefig(stem + ".png", bbox_inches="tight", pad_inches=0.08, dpi=160,
                             transparent=False, facecolor="white")
        plt.close(self.fig)
        return stem + ".svg"
