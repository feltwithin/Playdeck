"""K-map figures for the CA lessons, looped from the key's own terms (specs.KMAPS).

Each loop is the set of cells its term covers, so the picture shows exactly the
answer the lesson keys. The asserts check the loops cover every 1 (every 0 for
a POS) and nothing that must not be covered.
"""
import re

from kmap_fig import kmap
from specs import KMAPS


def term_cells(vars, term, pos):
    # SOP product: x is 1, x' is 0. POS sum: the term is 0 where x is 0 and x' is 1.
    fixed = {v: (p == "'") ^ (not pos) for v, p in re.findall(r"([A-Za-z])('?)", term)}
    n = len(vars)
    return [m for m in range(2 ** n) if all(((m >> (n - 1 - vars.index(v))) & 1) == fixed[v] for v in fixed)]


for name, _lesson, vars, ones, terms, x in KMAPS:
    pos = x.get("form") == "pos"
    dcs = x.get("dcs", [])
    target = set(range(2 ** len(vars))) - set(ones) - set(dcs) if pos else set(ones)
    loops = [term_cells(vars, t, pos) for t in terms]
    covered = set().union(*loops)
    assert target <= covered, (name, "uncovered", target - covered)
    assert covered <= target | set(dcs), (name, "loops a wrong cell", covered - target - set(dcs))
    kmap(name, vars, ones, dcs=dcs, loops=loops, terms=terms, rows=x.get("rows"), cols=x.get("cols"), pos=pos)
    print("ok", name)
