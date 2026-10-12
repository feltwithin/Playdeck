"""More statistics figures: time-sequence plots, scatter diagrams and panels of small plots.

Same house style as stats_fig.py (arrow axes, key ticks, ink lines, one blue accent).
"""

import matplotlib.pyplot as plt

import stats_fig as f
from stats_fig import BLUE, GUIDE, INK, ORANGE, _tex, _word, save


def _grid(ax, xs, ys, xlim, ylim):
    for x in xs:
        if xlim[0] < x < xlim[1]:
            ax.axvline(x, color=GUIDE, lw=0.6, alpha=0.45, zorder=0)
    for y in ys:
        if ylim[0] < y < ylim[1]:
            ax.axhline(y, color=GUIDE, lw=0.6, alpha=0.45, zorder=0)


def timeplot(name, ys, ylim, yticks, xlabel="time", ylabel="", xticks=None, ref=None, size=(5.8, 3.0)):
    """Observations 1..n joined in order. `ref` draws a dashed horizontal line at that value."""
    n = len(ys)
    xs = list(range(1, n + 1))
    xticks = xticks or xs
    xlim = (0.4, n + 0.9)
    fig, ax = f._axes(size, xlim, ylim, xticks, yticks, xlabel, ylabel)
    _grid(ax, xticks, yticks, xlim, ylim)
    if ref is not None:
        ax.axhline(ref, color=ORANGE, lw=1.4, ls=(0, (5, 3)), zorder=2)
    ax.plot(xs, ys, color=BLUE, lw=1.6, zorder=4)
    ax.plot(xs, ys, "o", color=BLUE, ms=6, zorder=5)
    save(fig, name)


def scatter(name, pts, xlim, ylim, xticks, yticks, xlabel="", ylabel="", size=(5.4, 3.5), grid=True):
    fig, ax = f._axes(size, xlim, ylim, xticks, yticks, xlabel, ylabel)
    if grid:
        _grid(ax, xticks, yticks, xlim, ylim)
    ax.plot([p[0] for p in pts], [p[1] for p in pts], "o", color=BLUE, ms=7.5, zorder=5)
    save(fig, name)


def panels(name, series, titles, kind="line", cols=2, size=None):
    """Small unlabelled plots in a grid. kind='line': series are lists of y (x = 1..n);
    kind='scatter': series are (xs, ys) pairs."""
    rows = -(-len(series) // cols)
    size = size or (2.9 * cols, 2.1 * rows)
    fig, axes = plt.subplots(rows, cols, figsize=size)
    axes = axes.flatten() if hasattr(axes, "flatten") else [axes]
    for ax, s, t in zip(axes, series, titles):
        for side in ("top", "right"):
            ax.spines[side].set_visible(False)
        for side in ("left", "bottom"):
            ax.spines[side].set_color(INK)
            ax.spines[side].set_linewidth(1.0)
        ax.set_xticks([])
        ax.set_yticks([])
        ax.set_facecolor("none")
        if kind == "line":
            xs = list(range(1, len(s) + 1))
            ax.plot(xs, s, color=BLUE, lw=1.4, zorder=3)
            ax.plot(xs, s, "o", color=BLUE, ms=4.2, zorder=4)
        else:
            ax.plot(s[0], s[1], "o", color=BLUE, ms=5, zorder=3)
        ax.set_title(_word(t), fontsize=12, color=INK, pad=6)
    for ax in axes[len(series):]:
        ax.axis("off")
    fig.tight_layout()
    save(fig, name)
