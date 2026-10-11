"""Shared helper: a grid of small dot plots (terms of a sequence against n) in the house style."""

import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))

import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402

from playdeck_fig import BLUE, GUIDE, INK, ORANGE  # noqa: E402,F401


def style_axes(ax, xmax, ylo, yhi, xlabel="n"):
    """Arrow axes along the bottom and left, only n ticked."""
    ax.set_xlim(0.2, xmax + 0.9)
    ax.set_ylim(ylo, yhi)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    ax.spines["left"].set_position(("data", 0.2))
    ax.spines["bottom"].set_position(("data", ylo))
    for side in ("left", "bottom"):
        ax.spines[side].set_color(INK)
        ax.spines[side].set_linewidth(1.0)
    ax.plot(1, ylo, ">", color=INK, ms=5, transform=ax.get_yaxis_transform(), clip_on=False)
    ax.plot(0, 1, "^", color=INK, ms=5, transform=ax.get_xaxis_transform(), clip_on=False)
    ax.set_xticks(range(1, xmax + 1), [f"${k}$" for k in range(1, xmax + 1)])
    ax.set_yticks([])
    ax.tick_params(direction="inout", length=5, width=1.0, color=INK, labelcolor=INK, labelsize=10, pad=3)
    ax.text(1.03, ylo, "$n$", transform=ax.get_yaxis_transform(), ha="left", va="center", color=INK, fontsize=12)
    ax.set_facecolor("none")


def dot_panel(ax, ys, title, xlabel_extra=None, joined=True, label_dots=None, hlines=(), pad=0.18):
    n = len(ys)
    lo, hi = min(min(ys), 0), max(ys)
    span = hi - lo
    ylo = lo - 0.12 * span if lo < 0 else -0.1 * span
    yhi = hi + pad * span
    style_axes(ax, n, ylo, yhi)
    xs = list(range(1, n + 1))
    for h in hlines:
        ax.axhline(h, ls=(0, (4, 3)), color=GUIDE, lw=1.0, zorder=1)
    if lo < 0:
        ax.axhline(0, ls=(0, (4, 3)), color=GUIDE, lw=1.0, zorder=1)
    if joined:
        ax.plot(xs, ys, ls=(0, (1, 3)), color=GUIDE, lw=1.3, zorder=2)
    ax.plot(xs, ys, "o", color=BLUE, ms=6.5, zorder=5, clip_on=False)
    if label_dots:
        for k, y in zip(xs, ys):
            ax.annotate(f"${label_dots}_{{{k}}}$", (k, y), textcoords="offset points", xytext=(0, 7),
                        ha="center", fontsize=9, color=INK)
    ax.set_title(title, fontsize=13, color=INK, pad=6)


def grid(datasets, titles, rows, cols, size, path=None, **kw):
    fig, axes = plt.subplots(rows, cols, figsize=size)
    axes = np.atleast_1d(axes).ravel()
    for ax, ys, title in zip(axes, datasets, titles):
        dot_panel(ax, ys, title, **kw)
    fig.tight_layout(w_pad=2.0, h_pad=1.4)
    stem = os.environ.get("PLAYDECK_FIG_OUT") or os.path.splitext(os.path.abspath(sys.argv[0]))[0]
    fig.savefig(stem + ".svg", bbox_inches="tight", pad_inches=0.08, metadata={"Date": None})
    if os.environ.get("PLAYDECK_FIG_PNG") == "1":
        fig.savefig(stem + ".png", bbox_inches="tight", pad_inches=0.08, dpi=160, transparent=False, facecolor="white")
    plt.close(fig)
