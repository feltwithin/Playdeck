"""Two-level circuit figures for the CA lessons, drawn from specs.CIRCUITS.

Textbook layout (Mano): one vertical rail per input down the left, one inverter
per complemented input feeding its own rail, gates tapping the rails with dots.
The drawing and the asserts read the same term lists, so each picture is
simulated against the function it claims (and an MCQ distractor against it not).
"""
import re

from ca_fig import new, save, G, outp, logic, elm
from specs import CIRCUITS

GATES = {"AND": logic.And, "OR": logic.Or, "XOR": logic.Xor}
OPS = {"AND": all, "OR": any, "XOR": lambda xs: sum(xs) % 2 == 1}
PIN_GAP = {2: 0.5, 3: 0.33}  # 4+ inputs are 0.4 apart
RAIL = 0.6
NOT_ROW = 1.1  # an inverter is about 1 unit tall


def lit_value(vars, lit, m):
    v = lit.rstrip("'")
    bit = (m >> (len(vars) - 1 - vars.index(v))) & 1
    return bool(bit) != lit.endswith("'")


def simulate(vars, outer, terms):
    def term(inner, lits, m):
        xs = [lit_value(vars, lit, m) for lit in lits]
        return xs[0] if inner is None else OPS[inner](xs)
    out = []
    for m in range(2 ** len(vars)):
        ts = [term(inner, lits, m) for inner, lits in terms]
        if ts[0] if outer is None else OPS[outer](ts):
            out.append(m)
    return out


def tex(s):
    return "$" + re.sub(r"_(\w)", r"_{\1}", s) + "$"


def draw(name, vars, outputs):
    lits = {lit for _, _, terms, _ in outputs for _, ls in terms for lit in ls}
    plain = [v for v in vars if v in {l.rstrip("'") for l in lits}]
    primed = [v for v in plain if v + "'" in lits]
    d = new()
    rail = {v: (i * RAIL, 0.0) for i, v in enumerate(plain)}
    for v, (x, _) in rail.items():
        d += elm.Label().at((x, 0.4)).label(tex(v))
    xn = len(plain) * RAIL + 0.2
    for k, v in enumerate(primed):
        y = -NOT_ROW * (k + 1)
        x = rail[v][0]
        d += elm.Dot().at((x, y))
        d += elm.Line().at((x, y)).to((xn, y))
        n = G(d, logic.Not, (xn, y))
        xr = n.out[0] + 0.6 + k * RAIL  # past the end of the inverter's own output lead
        d += elm.Line().at(n.out).to((xr, y))
        rail[v + "'"] = (xr, y)
    gx = max(x for x, _ in rail.values()) + 1.0
    y = -NOT_ROW * len(primed) - 0.9
    lowest = {r: top for r, (_, top) in rail.items()}
    for v in primed:
        lowest[v] = min(lowest[v], rail[v + "'"][1])

    def tap(lit, at):
        x = rail[lit][0]
        d.add(elm.Dot().at((x, at[1])))
        d.add(elm.Line().at((x, at[1])).to(at))
        lowest[lit] = min(lowest[lit], at[1])

    for out, outer, terms, _ in outputs:
        ends = []
        for inner, ls in terms:
            if inner is None:
                tap(ls[0], (gx + 1.85, y))
                ends.append((gx + 1.85, y))
                y -= 0.7
                continue
            g = G(d, GATES[inner], (gx, y), n=len(ls))
            for k, lit in enumerate(ls):
                tap(lit, getattr(g, f"in{k + 1}"))
            ends.append(g.out)
            y = getattr(g, f"in{len(ls)}")[1] - 0.9
        if outer is None:
            outp(d, ends[0], tex(out))
        else:
            n = len(ends)
            gap = PIN_GAP.get(n, 0.4)
            mid = sum(e[1] for e in ends) / n
            ox = gx + 1.85 + 1.0 + 0.25 * n
            o = G(d, GATES[outer], (ox, mid + gap * (n - 1) / 2), n=n)
            # Wires farther from the middle turn later, so no two cross.
            for k, e in enumerate(ends):
                pin = getattr(o, f"in{k + 1}")
                xt = gx + 1.85 + 0.4 + 0.25 * abs(k - (n - 1) / 2)
                d += elm.Line().at(e).to((xt, e[1]))
                d += elm.Line().at((xt, e[1])).to((xt, pin[1]))
                d += elm.Line().at((xt, pin[1])).to(pin)
            outp(d, o.out, tex(out))
        y -= 0.6
    for r, (x, top) in rail.items():
        d += elm.Line().at((x, top)).to((x, lowest[r]))
    save(d, name)


for name, _lesson, vars, outputs, x in CIRCUITS:
    for out, outer, terms, ones in outputs:
        got = simulate(vars, outer, terms)
        if x.get("wrong"):
            assert got != ones, (name, out, "distractor equals the key")
        else:
            assert got == ones, (name, out, got, ones)
    draw(name, vars, outputs)
    print("ok", name)
