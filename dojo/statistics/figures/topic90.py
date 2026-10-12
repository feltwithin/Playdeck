"""Figures for topic 90 (sample-spaces-and-events). Run: python3 topic90.py -> out/*.svg + out/topic90.json"""

import json
import os

import stats_fig as f
import venn_fig as v

F = []


def fig(name, alt, **kw):
    v.venn(name, **kw)
    F.append((name, alt))


# Union example: P = {3, 5, 8, 12}, Q = {5, 8, 9}.
kw = dict(a_name="$P$", b_name="$Q$", a_only=["3", "12"], both=["5", "8"], b_only=["9"])
fig("t90-l-union-ex", "Venn diagram of P and Q: 3 and 12 only in P, 5 and 8 in both, 9 only in Q", **kw)
fig("t90-l-union-sol", "The same Venn diagram with every part of both circles shaded", shade="union", **kw)

# Intersection example: M = {2, 4, 7, 11}, N = {4, 7, 13, 15}.
kw = dict(a_name="$M$", b_name="$N$", a_only=["2", "11"], both=["4", "7"], b_only=["13", "15"])
fig("t90-l-inter-ex", "Venn diagram of M and N: 2 and 11 only in M, 4 and 7 in both, 13 and 15 only in N", **kw)
fig("t90-l-inter-sol", "The same Venn diagram with only the overlap of the two circles shaded", shade="intersection", **kw)

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic90.json"), "w"), indent=1)
print(len(F), "figures")
