"""Shared helper: a shaded polygon D on axes with integer ticks.

    from region_fig import region_figure
    region_figure([(1, 1), (5, 1), (2, 4)], xmax=6, ymax=5)
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))

from playdeck_fig import Plot, BLUE  # noqa: E402


def region_figure(pts, xmax=7, ymax=6, size=(4.4, 3.4), label_at=None):
    p = Plot(xlim=(-0.4, xmax), ylim=(-0.4, ymax), xticks=range(1, xmax), yticks=range(1, ymax),
             xlabel="x", ylabel="y", size=size)
    xs = [q[0] for q in pts] + [pts[0][0]]
    ys = [q[1] for q in pts] + [pts[0][1]]
    p.ax.fill(xs, ys, color=BLUE, alpha=0.14, lw=0, zorder=1)
    p.ax.plot(xs, ys, color=BLUE, lw=2.0, zorder=3, solid_joinstyle="round")
    cx = sum(q[0] for q in pts) / len(pts)
    cy = sum(q[1] for q in pts) / len(pts)
    lx, ly = label_at or (cx, cy)
    p.label(lx, ly, "D", color=BLUE)
    return p
