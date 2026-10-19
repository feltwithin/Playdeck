"""Shared helper: the standard basis vectors i, j and their images i', j' on integer axes.

    from basis_fig import basis_figure
    basis_figure((3, 1), (-1, 2))
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))

from playdeck_fig import Plot, BLUE, ORANGE, INK  # noqa: E402


def basis_figure(ip, jp, lim=4, size=(4.8, 4.4)):
    """Draw i=(1,0), j=(0,1) in ink and the images i'=ip (blue), j'=jp (orange), with dashed guides."""
    p = Plot(xlim=(-lim - 0.4, lim + 0.4), ylim=(-lim - 0.4, lim + 0.4),
             xticks=[t for t in range(-lim, lim + 1) if t], yticks=[t for t in range(-lim, lim + 1) if t],
             xlabel="x", ylabel="y", size=size)
    for tail_head, name, col, dx, dy in (((1, 0), "i", INK, 0, -14), ((0, 1), "j", INK, -12, 0)):
        p.ax.annotate("", xy=tail_head, xytext=(0, 0),
                      arrowprops=dict(arrowstyle="-|>", color=col, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
        p.label(tail_head[0] / 2, tail_head[1] / 2, rf"\mathbf{{{name}}}", color=col, dx=dx, dy=dy)
    for head, name, col in ((ip, "i'", BLUE), (jp, "j'", ORANGE)):
        p.ax.annotate("", xy=head, xytext=(0, 0),
                      arrowprops=dict(arrowstyle="-|>", color=col, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
        p.vguide(head[0], 0, head[1])
        p.hguide(head[1], 0, head[0])
        p.ax.plot([head[0]], [head[1]], "o", color=col, ms=5, zorder=7)
        sx = 1 if head[0] >= 0 else -1
        sy = 1 if head[1] >= 0 else -1
        p.label(head[0], head[1], rf"\mathbf{{{name}}}", color=col, dx=12 * sx, dy=10 * sy)
    return p
