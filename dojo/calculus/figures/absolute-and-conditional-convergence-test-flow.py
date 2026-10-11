"""'Which test?' flow chart: yellow question diamonds down the middle, pink test boxes on the right."""

import os
import sys

import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Polygon

from playdeck_fig import INK

YELLOW, PINK, GREY = "#f7e08a", "#f3b9c4", "#eeeeee"

steps = [
    ("$a_n \\to 0$ ?", "Series diverges\n(nth-term test)", "left"),
    ("Geometric or\n$p$-series?", "Geometric / $p$-series\ntest", "right"),
    ("Factorials or\nexponentials?", "Ratio test", "right"),
    ("Whole term\nraised to the\n$n$th power?", "Root test", "right"),
    ("Signs alternate?", "Alternating series test,\nafter checking $|b_n|$ for\nabsolute convergence", "right"),
    ("Comparable to a\nknown series?", "Comparison tests\n(direct or limit)", "right"),
]

fig, ax = plt.subplots(figsize=(7.6, 10.4))
ax.set_xlim(-5.6, 6.4)
ax.set_ylim(-2.9, 13.4)
ax.axis("off")

DY = 1.95
HW, HH = 1.75, 0.8
top = 12.4


def arrow(x0, y0, x1, y1):
    ax.annotate("", xy=(x1, y1), xytext=(x0, y0), arrowprops=dict(arrowstyle="-|>", color=INK, lw=1.3, mutation_scale=13))


def box(cx, cy, w, h, text, color, size=11.5):
    ax.add_patch(FancyBboxPatch((cx - w / 2, cy - h / 2), w, h, boxstyle="round,pad=0.02,rounding_size=0.12",
                                fc=color, ec=INK, lw=1.2, zorder=3))
    ax.text(cx, cy, text, ha="center", va="center", fontsize=size, color=INK, zorder=4)


# Start
box(0, top, 1.5, 0.6, "Start", GREY)
ys = []
for i, (q, t, side) in enumerate(steps):
    cy = top - 1.6 - i * DY
    ys.append(cy)
    ax.add_patch(Polygon([(-HW, cy), (0, cy + HH), (HW, cy), (0, cy - HH)], closed=True, fc=YELLOW, ec=INK, lw=1.2,
                         zorder=3))
    ax.text(0, cy, q, ha="center", va="center", fontsize=11.5, color=INK, zorder=4)
    if i > 0:
        arrow(0, ys[i - 1] - HH, 0, cy + HH)
        ax.text(0.12, (ys[i - 1] - HH + cy + HH) / 2, "yes" if i == 1 else "no", fontsize=10.5, color=INK, va="center",
                ha="left")
    else:
        arrow(0, top - 0.3, 0, cy + HH)
    if side == "left":
        arrow(-HW, cy, -2.7, cy)
        ax.text(-HW - 0.45, cy + 0.2, "no", fontsize=10.5, ha="center", color=INK)
        box(-4.0, cy, 2.4, 1.0, t, PINK, 10.5)
    else:
        arrow(HW, cy, 2.55, cy)
        ax.text(HW + 0.4, cy + 0.2, "yes", fontsize=10.5, ha="center", color=INK)
        box(4.4, cy, 3.9, 1.1, t, PINK, 10.5)
# bracket for the last diamond
by = ys[-1]
ax.text(-3.4, by, "Positive\nterms only", ha="center", va="center", fontsize=10.5, color=INK, style="italic")
ax.plot([-2.05, -2.05], [by - 0.5, by + 0.5], color=INK, lw=1.3)
ax.plot([-2.05, -1.95], [by + 0.5, by + 0.5], color=INK, lw=1.3)
ax.plot([-2.05, -1.95], [by - 0.5, by - 0.5], color=INK, lw=1.3)

# Closing note for alternating series
box(0.2, ys[-1] - 2.3, 9.4, 2.2,
    "Alternating series: test $|b_n|$ first.\n"
    "Converges: absolutely convergent.\n"
    "Diverges, but $b_n$ converges: conditionally convergent.\n"
    "Neither: divergent.", GREY, 10.5)

stem = os.environ.get("PLAYDECK_FIG_OUT") or os.path.splitext(os.path.abspath(sys.argv[0]))[0]
fig.savefig(stem + ".svg", bbox_inches="tight", pad_inches=0.08, metadata={"Date": None})
if os.environ.get("PLAYDECK_FIG_PNG") == "1":
    fig.savefig(stem + ".png", bbox_inches="tight", pad_inches=0.08, dpi=130, transparent=False, facecolor="white")
plt.close(fig)
