"""PlayDeck Dojo figure kit: minimal, LaTeX-looking graphs as SVG.

House style: arrow axes through the origin, only the key ticks labelled,
Computer Modern labels (mathtext, no TeX install needed), ink lines with one
blue accent, dashed light-grey guides, transparent background. Keep a figure
to the details the lesson talks about.

A figure is a short script:

    from playdeck_fig import Plot, BLUE

    p = Plot(xlim=(-0.3, 6.6), ylim=(-0.06, 0.45),
             xticks=[1, 2, 3, 4, 5, 6], yticks={1/3: r"\\frac{1}{3}"},
             xlabel="t", ylabel="f(t)")
    p.points([0, 1, 2, 3, 4, 5, 6], [0, 1/3, 1/3, 0, 1/3, 0, 0], stems=True)
    p.save()

Render it with `python render.py fig.py --png` (writes fig.svg and fig.png).
Labels are mathtext: pass TeX without `$`; plain text works too.
"""

from __future__ import annotations

import os
import sys
from typing import Callable, Iterable, Mapping, Sequence

import matplotlib

matplotlib.use("svg")

import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402

INK = "#1a1a1a"
BLUE = "#2f6db5"
ORANGE = "#d9822b"
GREEN = "#3a9a5b"
GUIDE = "#b8b8b8"
ACCENTS = (BLUE, ORANGE, GREEN)

plt.rcParams.update({
    "mathtext.fontset": "cm",
    "font.family": "serif",
    "font.serif": ["cmr10", "DejaVu Serif"],
    "axes.formatter.use_mathtext": True,
    "font.size": 13,
    "svg.fonttype": "path",  # text as outlines: renders the same everywhere
    "savefig.transparent": True,
    "axes.unicode_minus": True,
})

Ticks = Sequence[float] | Mapping[float, str]


def _tex(s: str) -> str:
    """Wrap a label in mathtext unless it already is, or is plain words."""
    if s.startswith("$") or s == "":
        return s
    return f"${s}$"


def _tick_labels(ticks: Ticks) -> tuple[list[float], list[str]]:
    if isinstance(ticks, Mapping):
        return list(ticks.keys()), [_tex(v) for v in ticks.values()]
    vals = list(ticks)
    return vals, [_tex(_fmt(v)) for v in vals]


def _fmt(v: float) -> str:
    return str(int(v)) if float(v).is_integer() else f"{v:g}"


class Plot:
    """One set of axes in the house style. Coordinates are data units."""

    def __init__(
        self,
        xlim: tuple[float, float],
        ylim: tuple[float, float],
        xticks: Ticks = (),
        yticks: Ticks = (),
        xlabel: str = "x",
        ylabel: str = "y",
        size: tuple[float, float] = (5.2, 4.0),
        origin: bool = False,
    ):
        """`origin=True` labels the origin `0` once, at its corner."""
        self.fig, self.ax = plt.subplots(figsize=size)
        ax = self.ax
        ax.set_xlim(*xlim)
        ax.set_ylim(*ylim)
        for side in ("top", "right"):
            ax.spines[side].set_visible(False)
        for side in ("left", "bottom"):
            ax.spines[side].set_position(("data", 0))
            ax.spines[side].set_color(INK)
            ax.spines[side].set_linewidth(1.1)
        # Arrowheads at the positive ends of both axes.
        ax.plot(1, 0, ">", color=INK, ms=6, transform=ax.get_yaxis_transform(), clip_on=False)
        ax.plot(0, 1, "^", color=INK, ms=6, transform=ax.get_xaxis_transform(), clip_on=False)
        ax.text(1.02, 0, _tex(xlabel), transform=ax.get_yaxis_transform(),
                ha="left", va="center", color=INK, fontsize=15)
        ax.text(0, 1.04, _tex(ylabel), transform=ax.get_xaxis_transform(),
                ha="center", va="bottom", color=INK, fontsize=15)

        xs, xl = _tick_labels(xticks)
        ys, yl = _tick_labels(yticks)
        ax.set_xticks(xs, xl)
        ax.set_yticks(ys, yl)
        ax.tick_params(direction="inout", length=6, width=1.1, color=INK,
                       labelcolor=INK, labelsize=14, pad=4)
        if origin:
            ax.text(0, 0, r"$0$", ha="right", va="top", color=INK, fontsize=14,
                    transform=ax.transData + _offset(self.fig, -4, -4))
        ax.set_facecolor("none")

    # ---- marks ---------------------------------------------------------

    def fn(self, f: Callable[[np.ndarray], np.ndarray], domain: tuple[float, float] | None = None,
           color: str = BLUE, lw: float = 2.0, n: int = 600, dashed: bool = False, label: str | None = None):
        """Plot y = f(x). NaN/inf breaks the line (use for asymptotes)."""
        a, b = domain or self.ax.get_xlim()
        x = np.linspace(a, b, n)
        with np.errstate(all="ignore"):
            y = np.asarray(f(x), dtype=float)
        y[~np.isfinite(y)] = np.nan
        self.ax.plot(x, y, color=color, lw=lw, ls="--" if dashed else "-", solid_capstyle="round", zorder=3)
        if label:
            self.label(b, y[-1], label, color=color, ha="left", dx=6)
        return self

    def line(self, xs: Sequence[float], ys: Sequence[float], color: str = BLUE, lw: float = 2.0,
             dashed: bool = False):
        """A polyline through the given points (segments, polygons, piecewise)."""
        self.ax.plot(xs, ys, color=color, lw=lw, ls="--" if dashed else "-", zorder=3)
        return self

    def points(self, xs: Iterable[float], ys: Iterable[float], stems: bool = False,
               color: str = BLUE, size: float = 9, guides_to: str = "x"):
        """Filled dots. `stems=True` draws dashed guides to the x-axis
        (`guides_to="y"`: to the y-axis, `"both"`: to both)."""
        xs, ys = list(xs), list(ys)
        if stems:
            for x, y in zip(xs, ys):
                if y == 0:
                    continue
                if guides_to in ("x", "both"):
                    self.vguide(x, 0, y)
                if guides_to in ("y", "both"):
                    self.hguide(y, 0, x)
        self.ax.plot(xs, ys, "o", color=color, ms=size, zorder=5, clip_on=False)
        return self

    def closed_point(self, x: float, y: float, color: str = BLUE):
        return self.points([x], [y], color=color)

    def open_point(self, x: float, y: float, color: str = BLUE):
        self.ax.plot([x], [y], "o", ms=8, mfc="white", mec=color, mew=2, zorder=6, clip_on=False)
        return self

    def shade(self, f: Callable[[np.ndarray], np.ndarray], a: float, b: float,
              g: Callable[[np.ndarray], np.ndarray] | None = None, color: str = BLUE, alpha: float = 0.18):
        """Fill between f and g (default the x-axis) for a ≤ x ≤ b."""
        x = np.linspace(a, b, 400)
        lower = g(x) if g else np.zeros_like(x)
        self.ax.fill_between(x, f(x), lower, color=color, alpha=alpha, lw=0, zorder=2)
        return self

    def bars(self, xs: Sequence[float], heights: Sequence[float], width: float = 0.8,
             color: str = BLUE, alpha: float = 0.85):
        """Histogram/probability bars centred on xs."""
        self.ax.bar(xs, heights, width=width, color=color, alpha=alpha, edgecolor="white", lw=1, zorder=3)
        return self

    def vguide(self, x: float, y0: float, y1: float):
        """Dashed light-grey vertical guide from y0 to y1."""
        self.ax.plot([x, x], [y0, y1], ls=(0, (4, 3)), color=GUIDE, lw=1.1, zorder=1)
        return self

    def hguide(self, y: float, x0: float, x1: float):
        self.ax.plot([x0, x1], [y, y], ls=(0, (4, 3)), color=GUIDE, lw=1.1, zorder=1)
        return self

    def vline(self, x: float, dashed: bool = True, color: str = GUIDE):
        """Full-height line, e.g. an asymptote."""
        self.ax.axvline(x, ls=(0, (4, 3)) if dashed else "-", color=color, lw=1.2, zorder=1)
        return self

    def hline(self, y: float, dashed: bool = True, color: str = GUIDE):
        self.ax.axhline(y, ls=(0, (4, 3)) if dashed else "-", color=color, lw=1.2, zorder=1)
        return self

    def label(self, x: float, y: float, tex: str, color: str = INK, ha: str = "center",
              va: str = "center", dx: float = 0, dy: float = 0, size: float = 14):
        """Text at a data point, nudged by (dx, dy) points."""
        self.ax.text(x, y, _tex(tex), color=color, ha=ha, va=va, fontsize=size, zorder=7,
                     transform=self.ax.transData + _offset(self.fig, dx, dy))
        return self

    # ---- output --------------------------------------------------------

    def save(self, path: str | None = None):
        """Write the SVG (and a PNG preview when PLAYDECK_FIG_PNG=1).

        Defaults to PLAYDECK_FIG_OUT (set by render.py) or the script's name."""
        stem = path or os.environ.get("PLAYDECK_FIG_OUT") or os.path.splitext(os.path.abspath(sys.argv[0]))[0]
        stem = os.path.splitext(stem)[0]
        self.fig.savefig(stem + ".svg", bbox_inches="tight", pad_inches=0.08, metadata={"Date": None})
        if os.environ.get("PLAYDECK_FIG_PNG") == "1":
            self.fig.savefig(stem + ".png", bbox_inches="tight", pad_inches=0.08, dpi=160,
                             transparent=False, facecolor="white")
        plt.close(self.fig)
        return stem + ".svg"


def _offset(fig, dx: float, dy: float):
    from matplotlib.transforms import ScaledTranslation
    return ScaledTranslation(dx / 72, dy / 72, fig.dpi_scale_trans)
