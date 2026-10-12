"""Reliability block diagrams in the Dojo house style: ink boxes joined by lines, left to right.

A system is a label string (one component) or ("s", [parts]) for series or ("p", [parts]) for
parallel. Run: python3 rel_fig.py -> out/*.svg + out/topic150.json
"""

import json
import os

import stats_fig as f
from matplotlib.patches import Rectangle

plt = f.plt
INK = f.INK

BUS = 0.5
BW, BH, GAP, VGAP = 0.9, 0.55, 0.45, 0.35  # box width/height, horizontal and vertical gaps


def size(sys):
    """(width, height) of a system's layout."""
    if isinstance(sys, str):
        return BW, BH
    kind, parts = sys
    sizes = [size(p) for p in parts]
    if kind == "s":
        return sum(w for w, _ in sizes) + GAP * (len(parts) - 1), max(h for _, h in sizes)
    return max(w for w, _ in sizes) + 2 * (GAP + BUS), sum(h for _, h in sizes) + VGAP * (len(parts) - 1)


def draw(ax, sys, x, y):
    """Draw sys with its left edge at x and vertical centre y. Returns (x_in, x_out)."""
    w, h = size(sys)
    if isinstance(sys, str):
        ax.add_patch(Rectangle((x, y - BH / 2), BW, BH, fc="white", ec=INK, lw=1.3, zorder=3))
        ax.text(x + BW / 2, y, sys, ha="center", va="center", color=INK, fontsize=14, zorder=4)
        return x, x + BW
    kind, parts = sys
    if kind == "s":
        cx = x
        prev_out = None
        for p in parts:
            pw, _ = size(p)
            xi, xo = draw(ax, p, cx, y)
            if prev_out is not None:
                ax.plot([prev_out, xi], [y, y], color=INK, lw=1.3, zorder=2)
            prev_out = xo
            cx += pw + GAP
        return x, prev_out
    # parallel: stack the branches, join them with a bus on each side
    top = y + h / 2
    x_in, x_out = x + BUS, x + w - BUS
    ys = []
    for p in parts:
        _, ph = size(p)
        py = top - ph / 2
        pw, _ = size(p)
        off = (x_out - x_in - pw) / 2
        xi, xo = draw(ax, p, x_in + off, py)
        ax.plot([x_in, xi], [py, py], color=INK, lw=1.3, zorder=2)
        ax.plot([xo, x_out], [py, py], color=INK, lw=1.3, zorder=2)
        ys.append(py)
        top -= ph + VGAP
    for bx in (x_in, x_out):
        ax.plot([bx, bx], [min(ys), max(ys)], color=INK, lw=1.3, zorder=2)
    ax.plot([x, x_in], [y, y], color=INK, lw=1.3, zorder=2)
    ax.plot([x_out, x + w], [y, y], color=INK, lw=1.3, zorder=2)
    return x, x + w


def diagram(name, sys):
    w, h = size(sys)
    lead = 0.4
    fig, ax = plt.subplots(figsize=((w + 2 * lead) * 0.85, (h + 0.3) * 0.85))
    ax.set_xlim(-lead, w + lead)
    ax.set_ylim(-h / 2 - 0.15, h / 2 + 0.15)
    ax.set_aspect("equal")
    ax.axis("off")
    xi, xo = draw(ax, sys, 0, 0)
    ax.plot([-lead, xi], [0, 0], color=INK, lw=1.3, zorder=2)
    ax.plot([xo, w + lead], [0, 0], color=INK, lw=1.3, zorder=2)
    for ex in (-lead, w + lead):
        ax.plot(ex, 0, "o", color=INK, ms=5, zorder=5)
    f.save(fig, name)


F = []


def fig(name, alt, sys):
    diagram(name, sys)
    F.append({"name": name, "alt": alt})


def A(*labels):
    return [f"${c}$" for c in labels]


if __name__ == "__main__":
    a, b, c, d, e = A("A", "B", "C", "D", "E")
    # Lesson.
    fig("t150-l-series", "Components A and B in series: the signal passes through A then B", ("s", [a, b]))
    fig("t150-l-parallel", "Components A and B in parallel: two separate paths from left to right", ("p", [a, b]))
    fig("t150-l-mixed", "Component A in series with a parallel pair B and C",
        ("s", [a, ("p", [b, c])]))
    fig("t150-l-mixed2", "A parallel pair A and B in series with component C",
        ("s", [("p", [a, b]), c]))
    # Practice.
    fig("t150-p-s3", "Three components A, B and C in series", ("s", [a, b, c]))
    fig("t150-p-p3", "Three components A, B and C in parallel", ("p", [a, b, c]))
    fig("t150-p-s4", "Four components A, B, C and D in series", ("s", [a, b, c, d]))
    fig("t150-p-m1", "Component A in series with a parallel pair B and C", ("s", [a, ("p", [b, c])]))
    fig("t150-p-m2", "A parallel pair A and B in series with a parallel pair C and D",
        ("s", [("p", [a, b]), ("p", [c, d])]))
    fig("t150-p-m3", "A series pair A and B in parallel with component C", ("p", [("s", [a, b]), c]))
    fig("t150-p-m4", "Two series pairs, A with B and C with D, in parallel",
        ("p", [("s", [a, b]), ("s", [c, d])]))
    fig("t150-p-m5", "Component A, then a parallel triple B, C and D",
        ("s", [a, ("p", [b, c, d])]))
    fig("t150-p-m6", "A parallel pair A and B, then component C, then component D",
        ("s", [("p", [a, b]), c, d]))
    fig("t150-p-m7", "Component A in series with a parallel pair, where one branch is B alone and the other is C then D",
        ("s", [a, ("p", [b, ("s", [c, d])])]))
    fig("t150-p-m8", "Parallel pair A and B, then a parallel pair C and D, then component E",
        ("s", [("p", [a, b]), ("p", [c, d]), e]))
    json.dump(F, open(os.path.join(f.OUT, "topic150.json"), "w"), indent=1)
    print(len(F), "figures")
