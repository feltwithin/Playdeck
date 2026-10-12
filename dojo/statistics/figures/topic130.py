"""Figures for topic 130 (conditional-probability). Run: python3 topic130.py -> out/*.svg + out/topic130.json"""

import json
import os

import stats_fig as f
import venn_fig as v

F = []


def fig(name, alt, **kw):
    v.venn(name, **kw)
    F.append((name, alt))


AB = dict(a_name="$A$", b_name="$B$")


def regions(name, a_only, both, b_only, outside, names=AB):
    first, second = names["a_name"].strip("$"), names["b_name"].strip("$")
    fig(
        name,
        f"Venn diagram of {first} and {second}: {a_only} only in the first circle, {both} in the overlap, "
        f"{b_only} only in the second circle, {outside} outside both",
        a_only=[str(a_only)], both=[str(both)], b_only=[str(b_only)], outside=[str(outside)], **names,
    )


# Lesson examples.
regions("t130-l-prob", 0.24, 0.16, 0.3, 0.3)
regions("t130-l-counts", 36, 12, 20, 32, names=dict(a_name="$D$", b_name="$N$"))
regions("t130-l-compl", 45, 15, 10, 30, names=dict(a_name="$S$", b_name="$K$"))

# Lesson checks.
regions("t130-c-prob-a", 0.2, 0.15, 0.25, 0.4)
regions("t130-c-prob-b", 0.3, 0.3, 0.1, 0.3)
regions("t130-c-cnt-a", 18, 6, 12, 64)
regions("t130-c-cnt-b", 30, 20, 25, 25)
regions("t130-c-cmp-a", 30, 20, 10, 20)
regions("t130-c-cmp-b", 15, 25, 10, 30)

# Practice items.
regions("t130-p-1", 0.25, 0.15, 0.1, 0.5)
regions("t130-p-2", 0.3, 0.2, 0.15, 0.35)
regions("t130-p-3", 36, 9, 15, 40)
regions("t130-p-4", 28, 12, 20, 40)
regions("t130-p-5", 50, 20, 30, 100)
regions("t130-p-6", 36, 10, 30, 24)
regions("t130-p-7", 20, 10, 30, 40)
regions("t130-p-8", 35, 25, 30, 10)
regions("t130-p-9", 0.2, 0.15, 0.25, 0.4)

json.dump([{"name": n, "alt": a} for n, a in F], open(os.path.join(f.OUT, "topic130.json"), "w"), indent=1)
print(len(F), "figures")
