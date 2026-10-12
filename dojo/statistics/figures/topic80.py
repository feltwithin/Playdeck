"""Figures for topic 80 (normal-probability-plots). Run: python3 topic80.py  ->  out/*.svg + out/topic80.json"""

import json
import os
from statistics import NormalDist

import stats_fig as f
import stats_fig2 as g

N = NormalDist()
F = []


def quantiles(n):
    return [N.inv_cdf((j - 0.5) / n) for j in range(1, n + 1)]


def interp(xs, zs, z0):
    """x at height z0 along the plotted points (zs increasing)."""
    for i in range(len(zs) - 1):
        if zs[i] <= z0 <= zs[i + 1]:
            t = (z0 - zs[i]) / (zs[i + 1] - zs[i])
            return xs[i] + t * (xs[i + 1] - xs[i])
    return xs[-1]


def npp(name, xs, xlim, xticks, alt, xlabel="", line=None, size=(5.6, 3.6)):
    """Normal probability plot of sorted data. `line` = (mean, sd) draws that exact line;
    otherwise a line through the points at the quartile heights z = +-0.674."""
    xs = sorted(xs)
    zs = quantiles(len(xs))
    ylim = (-2.3, 2.3)
    fig, ax = f._axes(size, xlim, ylim, xticks, [-2, -1, 0, 1, 2], xlabel, "z")
    g._grid(ax, xticks, [-2, -1, 0, 1, 2], xlim, ylim)
    if line is not None:
        mu, sd = line
        a, b = mu - 2.2 * sd, mu + 2.2 * sd
        ax.plot([a, b], [-2.2, 2.2], color=f.ORANGE, lw=1.6, zorder=3)
    else:
        lo, hi = interp(xs, zs, -0.6745), interp(xs, zs, 0.6745)
        slope = (hi - lo) / (2 * 0.6745)
        a, b = lo - 1.7 * slope, lo + (2.0 + 0.6745) * slope
        ax.plot([a, b], [-0.6745 - 1.7, 2.0], color=f.ORANGE, lw=1.6, zorder=3)
    ax.plot(xs, zs, "o", color=f.BLUE, ms=7.5, zorder=5)
    f.save(fig, name)
    F.append((name, alt))


# ------------------------------------------------------------ lesson
npp("t80-l-npp-ex1", [47, 49, 50, 52, 55], (44, 58), list(range(44, 59, 2)),
    "Normal probability plot of five response times: points at (47, -1.3), (49, -0.5), (50, 0), (52, 0.5) and (55, 1.3), close to a straight line",
    xlabel="x")
npp("t80-l-npp-straight", [43, 45, 47, 48, 49, 50, 50, 51, 52, 53, 55, 57], (40, 60), list(range(40, 61, 5)),
    "Normal probability plot of twelve values whose points lie close to a straight line", xlabel="x")
npp("t80-l-npp-right", [2, 3, 3, 4, 5, 5, 6, 8, 9, 12, 17, 25], (0, 28), list(range(0, 29, 4)),
    "Normal probability plot of twelve values whose points curve upward to the right, bending away from a straight line", xlabel="x")
npp("t80-l-npp-outlier", [48, 49, 50, 50, 51, 52, 52, 53, 54, 71], (44, 74), list(range(44, 75, 5)),
    "Normal probability plot of ten values: nine points near a straight line and one point far to the right of it", xlabel="x")
npp("t80-l-npp-read", [37, 42, 45, 47, 49, 51, 53, 55, 58, 63], (30, 70), list(range(30, 71, 5)),
    "Normal probability plot of ten values with a straight line that crosses z = 0 at x = 50 and z = 1 at x = 58", xlabel="x", line=(50, 8))
npp("t80-l-npp-c3", [30, 33, 34, 35, 35, 36, 37, 38, 39, 58], (26, 62), list(range(26, 63, 4)),
    "Normal probability plot of ten values: nine points along a straight line and one point far above it at the right", xlabel="x")
npp("t80-l-npp-c4", [95, 100, 105, 108, 112, 115, 118, 120, 127, 135], (90, 140), list(range(90, 141, 10)),
    "Normal probability plot of ten values with a straight line that crosses z = 0 at x = 115 and z = 1 at x = 125", xlabel="x", line=(115, 10))

# ------------------------------------------------------------ practice
npp("t80-p-npp-straight", [38, 43, 45, 48, 50, 52, 54, 56, 59, 63], (34, 68), list(range(34, 69, 4)),
    "Normal probability plot of ten values whose points lie close to a straight line", xlabel="x")
npp("t80-p-npp-right", [4, 5, 5, 6, 7, 8, 10, 13, 18, 27], (0, 30), list(range(0, 31, 5)),
    "Normal probability plot of ten values whose points start flat and then curve steeply upward to the right", xlabel="x")
npp("t80-p-npp-outlier", [44, 46, 47, 48, 49, 50, 51, 52, 53, 76], (40, 80), list(range(40, 81, 5)),
    "Normal probability plot of ten values: nine points near a straight line and one point far to the right", xlabel="x")
npp("t80-p-npp-left", [10, 15, 18, 21, 23, 24, 25, 26, 27, 27], (6, 30), list(range(6, 31, 4)),
    "Normal probability plot of ten values whose points rise steeply at first and then flatten, curving away from a straight line", xlabel="x")
npp("t80-p-npp-read1", [90, 103, 112, 118, 123, 128, 134, 140, 148, 160], (80, 170), list(range(80, 171, 10)),
    "Normal probability plot of ten values with a straight line that crosses z = 0 at x = 125 and z = 1 at x = 140", xlabel="x", line=(125, 15))
npp("t80-p-npp-read2", [31, 38, 42, 45, 48, 52, 55, 58, 63, 71], (24, 80), list(range(24, 81, 4)),
    "Normal probability plot of ten values with a straight line through the points (44, -1) and (60, 1)", xlabel="x", line=(52, 8))

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic80.json"), "w"), indent=1)
print(len(F), "figures")
