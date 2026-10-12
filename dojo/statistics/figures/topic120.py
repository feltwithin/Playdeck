"""Figures for topic 120 (addition-rules). Run: python3 topic120.py -> out/*.svg + out/topic120.json"""

import json
import os

import stats_fig as f
import venn_fig as v

F = []


def fig(name, alt, **kw):
    v.venn(name, **kw)
    F.append((name, alt))


AB = dict(a_name="$A$", b_name="$B$")


def counts(name, a_only, both, b_only, outside, what, shade=None, names=AB):
    fig(
        name,
        f"Venn diagram of {what}: {a_only} only in the first circle, {both} in the overlap, "
        f"{b_only} only in the second circle, {outside} outside both",
        a_only=[str(a_only)], both=[str(both)], b_only=[str(b_only)], outside=[str(outside)],
        shade=shade, **names,
    )


# Lesson 794/ex1: 60 chips, 24 fail heat, 18 fail vibration, 7 both.
counts("t120-l-venn-build", 17, 7, 11, 25, "heat failures A and vibration failures B")
# Lesson 794/ex2: counts given, find P(A or B).
counts("t120-l-venn-union", 18, 12, 25, 45, "A and B")
counts("t120-l-venn-union-shaded", 18, 12, 25, 45, "A and B with both circles shaded", shade="union")
# Lesson 794/ex3: 120 programmers, 70 Python, 55 C, 30 both.
counts("t120-l-venn-langs", 40, 30, 25, 25, "Python users P and C users C",
       names=dict(a_name="$P$", b_name="$C$"))
# Lesson checks that give a diagram.
counts("t120-c-venn-a", 14, 6, 20, 60, "A and B")
counts("t120-c-venn-b", 9, 16, 5, 70, "A and B")
# Lesson 4315 examples: region probabilities.
fig("t120-l-prob-inter", "Venn diagram with region probabilities: 0.4 only in A, 0.2 in the overlap, 0.15 only in B, 0.25 outside",
    a_only=["0.4"], both=["0.2"], b_only=["0.15"], outside=["0.25"], **AB)
fig("t120-l-prob-union", "Venn diagram with region probabilities: 0.1 only in A, 0.2 in the overlap, 0.35 only in B, 0.35 outside",
    a_only=["0.1"], both=["0.2"], b_only=["0.35"], outside=["0.35"], **AB)
fig("t120-l-prob-compl", "Venn diagram with region probabilities: 0.35 only in A, 0.3 in the overlap, 0.2 only in B, 0.15 outside",
    a_only=["0.35"], both=["0.3"], b_only=["0.2"], outside=["0.15"], **AB)

# Practice items that read a diagram.
counts("t120-p-venn-1", 14, 8, 22, 56, "A and B")
counts("t120-p-venn-2", 11, 6, 19, 64, "A and B")
counts("t120-p-venn-3", 12, 5, 23, 60, "A and B")
counts("t120-p-venn-4", 15, 10, 25, 30, "A and B")
counts("t120-p-venn-5", 18, 12, 6, 24, "A and B")
counts("t120-p-venn-6", 20, 9, 16, 35, "A and B")
fig("t120-p-venn-7", "Venn diagram with region probabilities: 0.22 only in A, 0.18 in the overlap, 0.31 only in B, 0.29 outside",
    a_only=["0.22"], both=["0.18"], b_only=["0.31"], outside=["0.29"], **AB)

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic120.json"), "w"), indent=1)
print(len(F), "figures")
