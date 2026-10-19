"""Shared helper: a 2D vector drawn from A to B on axes with integer ticks.

Usage in a figure script (run through render.py so playdeck_fig is importable):

    from vec_fig import vector_figure
    vector_figure((1, 1), (6, 3), name="a")
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))

from playdeck_fig import Plot, BLUE, ORANGE  # noqa: E402


def vector_figure(*vectors, xmax=7, ymax=6, size=(4.6, 3.6)):
    """Each vector is (tail, head, name, colour?). Dashed guides to the axes show the coordinates."""
    p = Plot(xlim=(-0.4, xmax), ylim=(-0.4, ymax), xticks=range(1, xmax), yticks=range(1, ymax),
             xlabel="x", ylabel="y", size=size)
    colours = [BLUE, ORANGE]
    for i, v in enumerate(vectors):
        (ax_, ay_), (bx_, by_), name = v[:3]
        col = colours[i % 2]
        p.ax.annotate("", xy=(bx_, by_), xytext=(ax_, ay_),
                      arrowprops=dict(arrowstyle="-|>", color=col, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
        for (px, py, tag, dx, dy) in ((ax_, ay_, "A" if i == 0 else v[3] if len(v) > 3 else "", -9, -9),
                                      (bx_, by_, "B" if i == 0 else v[4] if len(v) > 4 else "", 8, 8)):
            if tag:
                p.ax.plot([px], [py], "o", color=col, ms=5, zorder=7)
                p.label(px, py, tag, dx=dx, dy=dy)
        mx, my = (ax_ + bx_) / 2, (ay_ + by_) / 2
        up = by_ >= ay_
        p.label(mx, my, rf"\vec{{{name}}}", color=col, dx=-8 if up else 8, dy=10 if up else 12)
        p.vguide(bx_, 0, by_)
        p.hguide(by_, 0, bx_)
        p.vguide(ax_, 0, ay_)
        p.hguide(ay_, 0, ax_)
    return p
