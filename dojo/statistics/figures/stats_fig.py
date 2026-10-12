"""Statistics figures in the Dojo house style: histogram, frequency polygon, dot plot, box plot.

Each helper writes <out>/<name>.svg and returns nothing. Axes are minimal: one baseline with an
arrowhead, key ticks only, ink lines with the blue accent, transparent background.
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", ".claude", "skills", "playdeck-dojo", "figures"))

import matplotlib  # noqa: E402

matplotlib.use("svg")
import matplotlib.pyplot as plt  # noqa: E402
from playdeck_fig import BLUE, GUIDE, INK, ORANGE, _tex  # noqa: E402,F401

OUT = os.path.join(HERE, "out")
os.makedirs(OUT, exist_ok=True)


def _word(s):
    """Axis words and units upright, not italic math."""
    return s if s.startswith("$") or "\\" in s else r"$\mathrm{" + s.replace(" ", r"\ ").replace("%", r"\%") + "}$"


def _axes(size, xlim, ylim, xticks, yticks=None, xlabel="", ylabel="", show_y=True):
    yx = xlim[0]
    fig, ax = plt.subplots(figsize=size)
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(INK)
        ax.spines[side].set_linewidth(1.1)
    ax.spines["left"].set_visible(show_y)
    ax.plot(1, ylim[0], ">", color=INK, ms=6, transform=ax.get_yaxis_transform(), clip_on=False)
    ax.spines["left"].set_position(("data", yx))
    if show_y:
        ax.plot(yx, 1, "^", color=INK, ms=6, transform=ax.get_xaxis_transform(), clip_on=False)
    ax.set_xticks(xticks, [_tex(f"{v:g}") for v in xticks])
    if show_y:
        ax.set_yticks(yticks, [_tex(f"{v:g}") for v in yticks])
    else:
        ax.set_yticks([])
    ax.tick_params(direction="inout", length=6, width=1.1, color=INK, labelcolor=INK, labelsize=13, pad=4)
    if xlabel:
        ax.text(1.02, ylim[0], _word(xlabel), transform=ax.get_yaxis_transform(), ha="left", va="center",
                color=INK, fontsize=14)
    if ylabel:
        ax.text(yx, 1.05, _word(ylabel), transform=ax.get_xaxis_transform(), ha="center", va="bottom",
                color=INK, fontsize=14)
    ax.set_facecolor("none")
    return fig, ax


def save(fig, name):
    path = os.path.join(OUT, name + ".svg")
    fig.savefig(path, bbox_inches="tight", pad_inches=0.08, metadata={"Date": None})
    if os.environ.get("PNG") == "1":
        fig.savefig(os.path.join(OUT, name + ".png"), bbox_inches="tight", pad_inches=0.08, dpi=130,
                    transparent=False, facecolor="white")
    plt.close(fig)


def histogram(name, lo, width, freqs, xlabel="x", ylabel="frequency", ystep=None, size=(5.4, 3.3)):
    """Touching bars; class edges on the x axis."""
    edges = [lo + i * width for i in range(len(freqs) + 1)]
    top = max(freqs)
    ystep = ystep or (1 if top <= 8 else 2 if top <= 16 else 5)
    yticks = list(range(0, top + ystep, ystep))
    fig, ax = _axes(size, (lo - 0.35 * width, edges[-1] + 0.45 * width), (0, top * 1.18 + 0.4),
                    edges, yticks, xlabel, ylabel)
    centres = [e + width / 2 for e in edges[:-1]]
    ax.bar(centres, freqs, width=width, color=BLUE, alpha=0.85, edgecolor="white", lw=1.2, zorder=3)
    save(fig, name)


def polygon(name, lo, width, freqs, xlabel="x", ylabel="frequency", ystep=None, size=(5.4, 3.3)):
    """Frequency polygon: a point at each class midpoint, joined by segments."""
    mids = [lo + (i + 0.5) * width for i in range(len(freqs))]
    top = max(freqs)
    ystep = ystep or (1 if top <= 8 else 2 if top <= 16 else 5)
    yticks = list(range(0, top + ystep, ystep))
    x0 = lo - 0.6 * width
    fig, ax = _axes(size, (x0, mids[-1] + 0.9 * width), (0, top * 1.18 + 0.4), mids, yticks, xlabel, ylabel)
    ax.plot(mids, freqs, color=BLUE, lw=2, zorder=4)
    ax.plot(mids, freqs, "o", color=BLUE, ms=6, zorder=5)
    save(fig, name)


def dotplot(name, counts, tick_step=1, lo=None, hi=None, xlabel="", size=(5.6, 2.3)):
    """counts: {value: how many dots}. One dot per observation, stacked."""
    vals = sorted(counts)
    lo = vals[0] - 1 if lo is None else lo
    hi = vals[-1] + 1 if hi is None else hi
    ticks = [t for t in range(int(lo), int(hi) + 1) if (t - int(lo)) % tick_step == 0]
    tall = max(counts.values())
    fig, ax = _axes(size, (lo - 0.4, hi + 0.8), (0, tall + 0.9), ticks, show_y=False, xlabel=xlabel)
    for v, c in counts.items():
        ax.plot([v] * c, [0.62 + i for i in range(c)], "o", color=BLUE, ms=9, zorder=4)
    save(fig, name)


def boxplot(name, five, lo, hi, tick_step=5, outliers=(), xlabel="", size=(5.8, 1.9), whiskers=None):
    """five = (min, Q1, median, Q3, max). Whiskers reach min and max unless `whiskers` = (low, high)
    is given; `outliers` are drawn as separate dots."""
    mn, q1, med, q3, mx = five
    wl, wh = whiskers if whiskers else (mn, mx)
    ticks = [t for t in range(lo, hi + 1) if (t - lo) % tick_step == 0]
    fig, ax = _axes(size, (lo - 0.02 * (hi - lo), hi + 0.04 * (hi - lo)), (0, 2.1), ticks, show_y=False,
                    xlabel=xlabel)
    y0, y1, ym = 0.65, 1.55, 1.1
    ax.plot([wl, q1], [ym, ym], color=INK, lw=1.8, zorder=3)
    ax.plot([q3, wh], [ym, ym], color=INK, lw=1.8, zorder=3)
    ax.plot([wl, wl], [ym - 0.22, ym + 0.22], color=INK, lw=1.8, zorder=3)
    ax.plot([wh, wh], [ym - 0.22, ym + 0.22], color=INK, lw=1.8, zorder=3)
    ax.fill([q1, q3, q3, q1], [y0, y0, y1, y1], color=BLUE, alpha=0.18, lw=0, zorder=2)
    ax.plot([q1, q3, q3, q1, q1], [y0, y0, y1, y1, y0], color=INK, lw=1.8, zorder=4)
    ax.plot([med, med], [y0, y1], color=BLUE, lw=3, zorder=5)
    for o in outliers:
        ax.plot([o], [ym], "o", mfc="white", mec=INK, mew=1.6, ms=8, zorder=5)
    save(fig, name)
