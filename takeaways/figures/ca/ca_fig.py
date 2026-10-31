"""Computer Architecture figures: logic circuits drawn with schemdraw in PlayDeck ink.

A figure script builds drawings and calls save(d, name), which writes name.svg
(and name.png with --png). Every gate points right; place it by its in1 pin:

    d = new()
    g = G(d, logic.And, (0, 0))            # 2-input AND, in1 at (0, 0)
    inp(d, g.in1, "A")                     # labelled input stub
    wire(d, g.out, other.in1)              # elbow wire between two points
    outp(d, g.out, "F")
"""
import sys

import schemdraw
import schemdraw.logic as logic  # noqa: F401
from schemdraw import elements as elm  # noqa: F401

INK = "#1a1a1a"


def new(fontsize=15):
    schemdraw.config(bgcolor=None)
    d = schemdraw.Drawing(show=False)
    d.config(unit=2, fontsize=fontsize, color=INK, lw=1.6, font="serif")
    return d


def G(d, cls, at, n=2, anchor="in1", **kw):
    if cls not in (logic.Not, logic.Buf):
        kw["inputs"] = n
    g = cls(**kw).right().anchor(anchor).at(at)
    d += g
    return g


def inp(d, pin, name, length=0.8):
    d += elm.Line().at(pin).left(length).label(name, "left")


def outp(d, pin, name, length=0.8):
    d += elm.Line().at(pin).right(length).label(name, "right")


def wire(d, a, b):
    """An elbow wire from a to b: across to half way, then up or down, then across."""
    mx = (a[0] + b[0]) / 2
    d += elm.Line().at(a).to((mx, a[1]))
    d += elm.Line().at((mx, a[1])).to((mx, b[1]))
    d += elm.Line().at((mx, b[1])).to(b)


def late(d, a, b, back=0.5):
    """A wire from a that runs across and turns just before b (keeps clear of gates in between)."""
    x = b[0] - back
    d += elm.Line().at(a).to((x, a[1]))
    d += elm.Line().at((x, a[1])).to((x, b[1]))
    d += elm.Line().at((x, b[1])).to(b)


def tie(d, g, x_back=0.35):
    """Join a gate's in1 and in2 (NAND/NOR used as an inverter)."""
    p = (g.in1[0] - x_back, g.in1[1])
    d += elm.Dot().at(p)
    d += elm.Line().at(p).to(g.in1)
    d += elm.Line().at(p).to((p[0], g.in2[1]))
    d += elm.Line().at((p[0], g.in2[1])).to(g.in2)
    return p


def caption(d, x, y, text):
    d += elm.Label().at((x, y)).label(text)


def save(d, name):
    d.save(f"{name}.svg", transparent=True)
    if "--png" in sys.argv:
        d.save(f"{name}.png", dpi=110)
