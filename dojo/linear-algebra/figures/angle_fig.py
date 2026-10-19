"""Shared helper: a 2D vector from the origin with its angle marked, in the house style.

    from angle_fig import angle_figure
    angle_figure((4, 3), name="a", theta="\\theta").save()

`frm` picks the axis the angle is measured from: "x" (positive x-axis, counterclockwise)
or "y" (positive y-axis, the short way round to the vector). `legs=True` drops dashed guides
to the axes and names the legs X and the head A, as in a right-triangle diagram.
"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))

from playdeck_fig import Plot, BLUE, ORANGE, INK  # noqa: E402


def angle_figure(head, name="a", theta=r"\theta", frm="x", legs=True, head_label="", foot_label="",
                 xlim=None, ylim=None, size=(4.6, 3.6), ticks=True, arc_r=None, label_legs=False):
    hx, hy = head
    xlim = xlim or (min(-0.6, hx - 1.2), max(hx + 1.0, 1.4))
    ylim = ylim or (min(-0.6, hy - 1.0), max(hy + 1.0, 1.4))
    xt = [hx] if ticks else []
    yt = [hy] if ticks else []
    p = Plot(xlim=xlim, ylim=ylim, xticks=xt, yticks=yt, xlabel="x", ylabel="y", size=size)
    ax = p.ax
    ax.annotate("", xy=(hx, hy), xytext=(0, 0),
                arrowprops=dict(arrowstyle="-|>", color=BLUE, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
    if legs:
        p.vguide(hx, 0, hy)
        p.hguide(hy, 0, hx)
    mx, my = hx / 2, hy / 2
    # unit normal pointing away from the axes' quadrant side for the vector label
    n = math.hypot(hx, hy)
    nx, ny = -hy / n, hx / n
    side = 1 if hy >= 0 else -1
    p.label(mx, my, rf"\vec{{{name}}}", color=BLUE, dx=nx * 14 * side, dy=ny * 14 * side)
    ang = math.degrees(math.atan2(hy, hx)) % 360
    r = arc_r or min(0.9, 0.45 * n)
    if frm == "x":
        a0, a1 = 0, ang
    else:
        a0, a1 = (90, ang) if ang > 90 else (ang, 90)
        if ang < 90 and ang >= 0:
            a0, a1 = ang, 90
        if ang > 270:
            a0, a1 = 90 - 360, ang - 360
            a0, a1 = ang - 360, 90
    ts = [math.radians(a0 + (a1 - a0) * i / 60) for i in range(61)]
    ax.plot([r * math.cos(t) for t in ts], [r * math.sin(t) for t in ts], color=ORANGE, lw=1.8, zorder=5)
    mid = math.radians((a0 + a1) / 2)
    p.label((r + 0.32) * math.cos(mid), (r + 0.32) * math.sin(mid), theta, color=ORANGE)
    if head_label:
        ax.plot([hx], [hy], "o", color=BLUE, ms=5, zorder=7)
        p.label(hx, hy, head_label, dx=9 if hx >= 0 else -9, dy=9 if hy >= 0 else -9)
    if foot_label:
        ax.plot([hx], [0], "o", color=INK, ms=4, zorder=7)
        p.label(hx, 0, foot_label, dx=0, dy=-12 if hy >= 0 else 12)
    ax.plot([0], [0], "o", color=INK, ms=4, zorder=7)
    return p
